# SPDX-License-Identifier: GPL-3.0-only
"""Persistent HA execution. No timers, profiles or measurements in the browser."""
import asyncio
import copy
import json
import math
import re
from datetime import timedelta
from homeassistant.core import Context
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.storage import Store
from homeassistant.helpers.event import async_track_state_change_event, async_track_time_interval
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.util import dt as dt_util

# Roles describe an installation; no entity IDs or device discovery are included.
ROLES = {
    "co_enable": ("switch", "input_boolean"), "mode": ("select", "input_select"),
    "actual_mode": ("sensor",), "co_target": ("number", "input_number"),
    "compensation": ("switch", "input_boolean"), "factory_curve": ("select", "number", "input_select", "input_number"),
    "outdoor": ("sensor",), "upstairs": ("sensor",), "downstairs": ("sensor",),
    "room": ("sensor",), "wind": ("sensor",), "battery": ("sensor",),
    "present": ("binary_sensor", "input_boolean"), "cheap": ("binary_sensor", "input_boolean"),
    "holiday": ("binary_sensor", "input_boolean"), "heat_allowed": ("binary_sensor", "input_boolean"),
    "cool_allowed": ("binary_sensor", "input_boolean"), "cool_protection": ("binary_sensor", "input_boolean"),
    "dew_limit": ("sensor", "number", "input_number"),
    "heat_min": ("sensor", "number", "input_number"), "heat_max": ("sensor", "number", "input_number"),
    "cool_min": ("sensor", "number", "input_number"), "cool_max": ("sensor", "number", "input_number"),
    "cwu_enable": ("switch", "input_boolean"), "cwu_target": ("number", "input_number"),
    "tank": ("sensor",), "eco": ("switch", "input_boolean"), "quiet": ("switch", "input_boolean"),
}

def defaults():
    return {"entities": {}, "mode_options": {"heat": "", "cool": "", "auto": ""}, "actual_options": {"heat": "", "cool": "", "idle": "", "cwu": "", "defrost": ""},
            "co": {"regulation": "factory", "corrections": False, "profiles": [], "active": {"heat": "", "cool": ""}},
            "cwu": {"enabled": False, "schedule": False, "rows": [], "boost_target": None}}

def numeric(value):
    if isinstance(value, bool):
        raise ValueError("A finite number is required")
    n = float(value)
    if not math.isfinite(n):
        raise ValueError("A finite number is required")
    return n

def bounded(value, lo, hi):
    n = numeric(value)
    if not lo <= n <= hi:
        raise ValueError(f"Value outside {lo}..{hi}")
    return n

def clock(value):
    if not isinstance(value, str) or not re.fullmatch(r"(?:[01][0-9]|2[0-3]):[0-5][0-9]", value):
        raise ValueError("Use HH:mm")
    return int(value[:2]) * 60 + int(value[3:])

def boolean(value):
    if not isinstance(value, bool):
        raise ValueError("A boolean is required")
    return value

def validate(data):
    if not isinstance(data, dict) or len(json.dumps(data, allow_nan=False)) > 100000:
        raise ValueError("Invalid settings")
    result = defaults()
    for key, entity in data.get("entities", {}).items():
        if key not in ROLES or not isinstance(entity, str):
            raise ValueError("Unknown entity role")
        if entity:
            if not re.fullmatch(r"[a-z_]+\.[a-z0-9_]+", entity) or entity.split(".")[0] not in ROLES[key]:
                raise ValueError(f"Unsupported entity for {key}")
            result["entities"][key] = entity
    actuators = [result["entities"][r] for r in ("co_enable", "mode", "co_target", "compensation", "factory_curve", "cwu_enable", "cwu_target") if r in result["entities"]]
    if len(actuators) != len(set(actuators)):
        raise ValueError("Assign distinct device actuators to distinct roles")
    for group in ("mode_options", "actual_options"):
        for key in result[group]:
            value = data.get(group, {}).get(key, "")
            if not isinstance(value, str) or len(value) > 100:
                raise ValueError("Invalid mode mapping")
            result[group][key] = value
        values = [v for v in result[group].values() if v]
        if len(values) != len(set(values)):
            raise ValueError("Mode mappings must be distinct")
    co = data.get("co", {})
    if co.get("regulation", "factory") not in ("factory", "own", "constant"):
        raise ValueError("Invalid regulation")
    result["co"]["regulation"] = co.get("regulation", "factory")
    result["co"]["corrections"] = boolean(co.get("corrections", False))
    profiles = co.get("profiles", [])
    if not isinstance(profiles, list) or len(profiles) > 20:
        raise ValueError("At most 20 profiles")
    ids = set()
    for item in profiles:
        key = item.get("id", "")
        if not isinstance(key, str) or not re.fullmatch(r"[a-zA-Z0-9_-]{1,60}", key) or key in ids:
            raise ValueError("Profile IDs must be unique")
        ids.add(key)
        name = item.get("name", "").strip()
        mode = item.get("mode")
        if not name or len(name) > 60 or mode not in ("heat", "cool"):
            raise ValueError("Profile name and mode required")
        points = item.get("points", [])
        if not isinstance(points, list) or not 2 <= len(points) <= 64:
            raise ValueError("Use 2..64 points")
        points = sorted([[bounded(x, -50, 60), bounded(y, 5, 80)] for x, y in points])
        if len({x for x, _ in points}) != len(points):
            raise ValueError("Outdoor temperatures must be distinct")
        profile = {"id": key, "name": name, "mode": mode, "points": points,
                   "room_goal": bounded(item.get("room_goal", 21), 5, 35),
                   "room_reaction": bounded(item.get("room_reaction", 0), 0, 10),
                   "room_max": bounded(item.get("room_max", 0), 0, 15),
                   "wind_threshold": bounded(item.get("wind_threshold", 0), 0, 50),
                   "wind_reaction": bounded(item.get("wind_reaction", 0), 0, 5),
                   "wind_max": bounded(item.get("wind_max", 0), 0, 15), "windows": []}
        windows = item.get("windows", [])
        if not isinstance(windows, list) or len(windows) > 50:
            raise ValueError("At most 50 windows")
        for w in windows:
            clock(w["start"]); clock(w["end"])
            if w["start"] == w["end"]:
                raise ValueError("A correction window needs a duration")
            days = w.get("days", list(range(7)))
            if not days or any(type(d) is not int or d not in range(7) for d in days):
                raise ValueError("Invalid weekdays")
            energy = w.get("energy", "none")
            if energy not in ("none", "cheap", "battery", "both", "either"):
                raise ValueError("Invalid energy condition")
            present = w.get("present", "any")
            day_type = w.get("day_type", "all")
            if present not in ("any", "yes", "no") or day_type not in ("all", "work", "free"):
                raise ValueError("Invalid window condition")
            profile["windows"].append({"name": str(w.get("name", ""))[:60], "start": w["start"], "end": w["end"],
                "enabled": boolean(w.get("enabled", True)), "correction": bounded(w["correction"], -15, 15),
                "priority": bounded(w.get("priority", 0), 0, 100), "days": days, "day_type": day_type,
                "present": present, "energy": energy, "battery": bounded(w.get("battery", 0), 0, 100),
                "outdoor": None if w.get("outdoor") is None else bounded(w["outdoor"], -50, 60)})
        result["co"]["profiles"].append(profile)
    for mode in ("heat", "cool"):
        key = co.get("active", {}).get(mode, "")
        if key and not any(p["id"] == key and p["mode"] == mode for p in result["co"]["profiles"]):
            raise ValueError("Active profile does not match mode")
        result["co"]["active"][mode] = key
    dhw = data.get("cwu", {})
    result["cwu"].update(enabled=boolean(dhw.get("enabled", False)), schedule=boolean(dhw.get("schedule", False)))
    target = dhw.get("boost_target")
    result["cwu"]["boost_target"] = None if target is None else bounded(target, 20, 80)
    rows = dhw.get("rows", [])
    if not isinstance(rows, list) or len(rows) > 100:
        raise ValueError("At most 100 schedule rows")
    seen = set()
    for row in rows:
        day = row["day"]
        if type(day) is not int or day not in range(7):
            raise ValueError("Invalid weekday")
        start = row["start"]; clock(start)
        if (day, start) in seen or row["mode"] not in ("off", "maintain", "minimum"):
            raise ValueError("Duplicate time or invalid schedule mode")
        seen.add((day, start))
        minimum = bounded(row.get("minimum", 20), 5, 80)
        target = bounded(row.get("target", 40), 5, 80)
        if row["mode"] == "minimum" and minimum >= target:
            raise ValueError("Minimum must be below target")
        result["cwu"]["rows"].append({"day": day, "start": start, "mode": row["mode"], "minimum": minimum, "target": target})
    if result["cwu"]["schedule"] and set(r["day"] for r in rows) != set(range(7)):
        raise ValueError("Add at least one interval for each weekday")
    return result

def pchip(points, x):
    p = sorted(points)
    if x <= p[0][0]: return p[0][1]
    if x >= p[-1][0]: return p[-1][1]
    h = [b[0]-a[0] for a, b in zip(p, p[1:])]
    d = [(b[1]-a[1])/w for a, b, w in zip(p, p[1:], h)]
    def edge(h0, h1, d0, d1):
        s = ((2*h0+h1)*d0-h0*d1)/(h0+h1)
        return 0 if s*d0 <= 0 else 3*d0 if d0*d1 < 0 and abs(s)>3*abs(d0) else s
    m = [d[0] if len(d)==1 else edge(h[0],h[1],d[0],d[1])]
    for i in range(1,len(d)):
        a,b = 2*h[i]+h[i-1],h[i]+2*h[i-1]
        m.append((a+b)/(a/d[i-1]+b/d[i]) if d[i-1]*d[i]>0 else 0)
    m.append(d[-1] if len(d)==1 else edge(h[-1],h[-2],d[-1],d[-2]))
    i = next(i for i in range(len(h)) if x <= p[i+1][0])
    t = (x-p[i][0])/h[i]
    return (2*t**3-3*t*t+1)*p[i][1]+(t**3-2*t*t+t)*h[i]*m[i]+(-2*t**3+3*t*t)*p[i+1][1]+(t**3-t*t)*h[i]*m[i+1]

class Controller:
    def __init__(self, hass, entry):
        self.hass, self.entry = hass, entry
        self.store = Store(hass, 1, "heatpump_controller." + entry.entry_id)
        self.settings = defaults()
        self.revision = 0
        self.boost = None
        self.restore = None
        self.status = {"code": "unconfigured"}
        self.signal = "heatpump_controller_" + entry.entry_id
        self.lock = asyncio.Lock()
        self.unlisten = None
        self.untimer = None
        self.running = False
        self.heating = False
        self.row_key = None
        self.mode_stamp = dt_util.utcnow()
        self.last_mode = None
        self.context = Context()
        self.holiday_days = {}

    async def load(self):
        data = await self.store.async_load()
        if data:
            self.settings = validate(data["settings"])
            self.revision = data.get("revision", 0)
            self.boost = data.get("boost")
            self.restore = data.get("restore")
            self.holiday_days = data.get("holiday_days", {})
            self.heating = data.get("heating", False)
            self.row_key = tuple(data["row_key"]) if data.get("row_key") else None

    async def persist(self):
        await self.store.async_save({"settings": self.settings, "revision": self.revision, "boost": self.boost, "restore": self.restore, "holiday_days": self.holiday_days, "heating": self.heating, "row_key": self.row_key})

    def snapshot(self):
        return {"settings": copy.deepcopy(self.settings), "revision": self.revision, "status": copy.deepcopy(self.status)}

    async def start(self):
        self.running = True
        self.listen()
        self.untimer = async_track_time_interval(self.hass, self.tick, timedelta(seconds=15))
        await self.tick()

    def listen(self):
        if self.unlisten: self.unlisten(); self.unlisten = None
        entities = list(set(self.settings["entities"].values()))
        if entities: self.unlisten = async_track_state_change_event(self.hass, entities, self.tick)

    def stop(self):
        self.running = False
        if self.unlisten: self.unlisten()
        if self.untimer: self.untimer()

    def entity(self, role):
        return self.hass.states.get(self.settings["entities"].get(role, ""))

    def available(self, role):
        e = self.entity(role)
        if e is None or e.state in ("unknown", "unavailable"):
            raise ValueError("Missing or unavailable: " + role)
        return e

    def flag(self, role):
        e = self.available(role)
        if e.state not in ("on", "off"):
            raise ValueError("Expected on/off: " + role)
        return e.state == "on"

    def number(self, role, unit=None):
        e = self.available(role)
        if unit is not None and e.attributes.get("unit_of_measurement") != unit:
            raise ValueError("Unexpected unit: " + role)
        return numeric(e.state)

    async def switch(self, role, value):
        if not self.running: raise HomeAssistantError("Controller stopped")
        current = self.flag(role)
        if current == value: return
        entity = self.settings["entities"][role]
        await self.hass.services.async_call(entity.split(".")[0], "turn_on" if value else "turn_off", {"entity_id": entity}, blocking=True, context=self.context)

    def number_bounds(self, role):
        entity = self.available(role)
        low, high = numeric(entity.attributes.get("min")), numeric(entity.attributes.get("max"))
        step = numeric(entity.attributes.get("step", 1))
        if low > high or step <= 0: raise ValueError("Invalid target range")
        return low, high, step

    async def set_number(self, role, value):
        if not self.running: raise HomeAssistantError("Controller stopped")
        low, high, step = self.number_bounds(role)
        value = numeric(value)
        if not low <= value <= high: raise ValueError("Target outside device range")
        aligned = low + round((value-low)/step)*step
        if abs(aligned-value) > 1e-5: raise ValueError("Target does not match device step")
        if abs(self.number(role,"°C" if role in ("co_target","cwu_target") else None)-value) < step/2: return
        entity = self.settings["entities"][role]
        await self.hass.services.async_call(entity.split(".")[0], "set_value", {"entity_id": entity, "value": value}, blocking=True, context=self.context)

    def selected_mode(self):
        raw = self.available("mode").state
        mapped = next((k for k,v in self.settings["mode_options"].items() if v and raw == v), None)
        if mapped == "auto":
            return self.actual_mode()
        return mapped

    def actual_mode(self):
        raw = self.available("actual_mode").state
        return next((k for k,v in self.settings["actual_options"].items() if v and raw == v), None)

    def co_bounds(self, mode):
        low, high, step = self.number_bounds("co_target")
        low = max(low, self.number(mode + "_min", "°C"))
        high = min(high, self.number(mode + "_max", "°C"))
        if not self.flag(mode + "_allowed"): raise ValueError("Mode is not permitted")
        if mode == "cool":
            if not self.flag("cool_protection"): raise ValueError("Cooling protection not confirmed")
            low = max(low, self.number("dew_limit", "°C"))
        low = math.ceil((low-self.number_bounds("co_target")[0])/step)*step+self.number_bounds("co_target")[0]
        origin = self.number_bounds("co_target")[0]
        high = origin + math.floor((high-origin)/step)*step
        if low > high: raise ValueError("No valid target range")
        return low, high, step

    def co_write_ready(self, mode):
        if self.actual_mode() not in (mode, "idle"):
            raise ValueError("CO writes suspended in the actual operating mode")
        entity = self.available("co_target")
        if getattr(entity, "last_reported", entity.last_updated) < self.mode_stamp:
            raise ValueError("Waiting for a fresh target after mode change")

    async def save(self, data, revision, context):
        async with self.lock:
            if revision != self.revision: raise ValueError("Settings changed; reload before saving")
            candidate = validate(data)
            changed_bindings = candidate["entities"] != self.settings["entities"]
            if changed_bindings:
                if self.boost or self.restore or self.settings["cwu"]["schedule"] or self.settings["cwu"]["enabled"]:
                    raise ValueError("Stop DHW and its schedule before changing bindings")
                old_co = self.settings["entities"].get("co_enable")
                if old_co and self.flag("co_enable"): raise ValueError("Stop CO before changing bindings")
                for entity in candidate["entities"].values():
                    if self.hass.states.get(entity) is None: raise ValueError("Entity not found: " + entity)
                write_roles = ("co_enable", "co_target", "compensation", "cwu_enable", "cwu_target")
                claimed = {candidate["entities"][r] for r in write_roles if r in candidate["entities"]}
                for entry in self.hass.config_entries.async_entries("heatpump_controller"):
                    other = getattr(entry, "runtime_data", None)
                    if other is not None and entry.entry_id != self.entry.entry_id:
                        used = {other.settings["entities"][r] for r in write_roles if r in other.settings["entities"]}
                        if claimed & used: raise ValueError("Another controller already uses this actuator")
            # Regulation and master switches are commands, not side effects of editing a profile.
            if candidate["co"]["regulation"] != self.settings["co"]["regulation"] or candidate["cwu"]["enabled"] != self.settings["cwu"]["enabled"]:
                raise ValueError("Use the control card to change operating state")
            self.settings = candidate
            self.context = context
            self.revision += 1
            await self.persist()
            self.listen()
        await self.tick()
        return self.snapshot()

    async def control(self, action, value, context):
        async with self.lock:
            self.context = context
            if action in ("co_enable", "eco", "quiet"):
                await self.switch(action, boolean(value))
            elif action == "mode":
                option = self.settings["mode_options"].get(value)
                entity = self.available("mode")
                if not option or option not in entity.attributes.get("options", []): raise ValueError("Configure the exact mode option")
                self.mode_stamp = dt_util.utcnow()
                await self.hass.services.async_call(entity.entity_id.split(".")[0], "select_option", {"entity_id": entity.entity_id, "option": option}, blocking=True, context=context)
            elif action == "regulation":
                if value not in ("factory", "own", "constant"): raise ValueError("Invalid regulation")
                if value == "own":
                    mode = self.selected_mode()
                    if not any(p["id"] == self.settings["co"]["active"].get(mode) for p in self.settings["co"]["profiles"]): raise ValueError("Create and select a profile first")
                await self.switch("compensation", value == "factory")
                self.settings["co"]["regulation"] = value
            elif action == "corrections":
                if not self.flag("co_enable") or self.settings["co"]["regulation"] != "own": raise ValueError("Corrections only apply to an active own curve")
                self.settings["co"]["corrections"] = boolean(value)
            elif action == "profile":
                profile = next((p for p in self.settings["co"]["profiles"] if p["id"] == value), None)
                if not profile: raise ValueError("Profile not found")
                self.settings["co"]["active"][profile["mode"]] = profile["id"]
            elif action == "factory_curve":
                if self.settings["co"]["regulation"] != "factory": raise ValueError("Select factory regulation first")
                entity = self.available("factory_curve")
                if entity.entity_id.split(".")[0] in ("select", "input_select"):
                    if value not in entity.attributes.get("options", []): raise ValueError("Unknown device option")
                    await self.hass.services.async_call(entity.entity_id.split(".")[0], "select_option", {"entity_id": entity.entity_id, "option": value}, blocking=True, context=context)
                else: await self.set_number("factory_curve", numeric(value))
            elif action == "co_target":
                if not self.flag("co_enable") or self.settings["co"]["regulation"] != "constant" or self.flag("compensation"): raise ValueError("Manual CO target is unavailable")
                mode = self.selected_mode()
                if mode not in ("heat", "cool"): raise ValueError("Mode unavailable")
                low, high, _ = self.co_bounds(mode)
                self.co_write_ready(mode)
                await self.set_number("co_target", bounded(value, low, high))
            elif action == "cwu_enable":
                enabled = boolean(value)
                await self.switch("cwu_enable", enabled)
                self.settings["cwu"]["enabled"] = enabled
                if not enabled and self.boost: await self.end_boost("stopped")
            elif action == "schedule":
                candidate = copy.deepcopy(self.settings)
                candidate["cwu"]["schedule"] = boolean(value)
                self.settings = validate(candidate)
            elif action == "cwu_target":
                if self.boost or self.settings["cwu"]["schedule"]: raise ValueError("Manual target is unavailable")
                await self.set_number("cwu_target", numeric(value))
            elif action == "boost_target":
                low, high, _ = self.number_bounds("cwu_target")
                target = bounded(value, low, high)
                self.settings["cwu"]["boost_target"] = target
                if self.boost: self.boost["target"] = target
            elif action == "boost":
                if boolean(value):
                    if self.boost: return self.snapshot()
                    if self.restore: raise ValueError("Previous settings are still being restored")
                    if not self.settings["cwu"]["enabled"]: raise ValueError("Enable DHW first")
                    target = self.settings["cwu"]["boost_target"]
                    if target is None: raise ValueError("Set the boost target first")
                    low, high, _ = self.number_bounds("cwu_target"); bounded(target, low, high)
                    if self.number("tank", "°C") >= target: raise ValueError("Boost target already reached")
                    self.boost = {"until": (dt_util.utcnow()+timedelta(hours=1)).isoformat(), "target": target,
                                  "previous_target": self.number("cwu_target", "°C"), "previous_on": self.flag("cwu_enable")}
                    await self.persist()  # Persist the original deadline before requesting heat.
                elif self.boost: await self.end_boost("stopped")
            else: raise ValueError("Unknown action")
            self.revision += 1
            await self.persist()
        await self.tick()
        return self.snapshot()

    async def end_boost(self, reason):
        self.restore = {"target": self.boost["previous_target"], "enabled": self.boost["previous_on"]}
        self.boost = None
        self.status["boost_end"] = reason
        self.revision += 1
        await self.persist()

    def matching_window(self, w, mode, now, outdoor):
        t, start, end = now.hour*60+now.minute, clock(w["start"]), clock(w["end"])
        crossing = start > end
        if not w["enabled"] or not (t >= start or t < end if crossing else start <= t < end): return False
        previous = crossing and t < end
        day = (now.weekday()-int(previous)) % 7
        if day not in w["days"]: return False
        if w["day_type"] != "all":
            free = day >= 5
            if not free and "holiday" in self.settings["entities"]:
                if previous:
                    date = (now.date()-timedelta(days=1)).isoformat()
                    if date not in self.holiday_days: raise ValueError("Previous-day holiday state unavailable")
                    free = self.holiday_days[date]
                else: free = self.flag("holiday")
            if (w["day_type"] == "free") != free: return False
        if w["present"] != "any" and self.flag("present") != (w["present"] == "yes"): return False
        energy = w["energy"]
        if energy != "none":
            cheap = self.flag("cheap") if energy in ("cheap", "both", "either") else False
            battery = self.number("battery", "%") >= w["battery"] if energy in ("battery", "both", "either") else False
            if not {"cheap":cheap,"battery":battery,"both":cheap and battery,"either":cheap or battery}[energy]: return False
        return w["outdoor"] is None or (outdoor <= w["outdoor"] if mode == "heat" else outdoor >= w["outdoor"])

    async def evaluate_co(self):
        if not self.settings["entities"].get("co_enable"): return {"co_code": "unconfigured"}
        if not self.flag("co_enable"): return {"co_code": "off", "co_on": False}
        mode = self.selected_mode()
        if mode not in ("heat", "cool"): raise ValueError("Actual heating/cooling mode unavailable")
        if mode != self.last_mode:
            self.last_mode, self.mode_stamp = mode, dt_util.utcnow()
        target = self.number("co_target", "°C")
        out = {"co_code":"ready", "co_on":True, "mode":mode, "co_target":target}
        regulation = self.settings["co"]["regulation"]
        if self.flag("compensation") != (regulation == "factory"): raise ValueError("Waiting for weather compensation state")
        if regulation != "own": return out
        profile = next((p for p in self.settings["co"]["profiles"] if p["id"] == self.settings["co"]["active"][mode] and p["mode"] == mode), None)
        if not profile: raise ValueError("Select an own profile")
        self.co_write_ready(mode)
        outdoor = self.number("outdoor", "°C")
        base = pchip(profile["points"], outdoor)
        room = wind = window_value = 0
        if self.settings["co"]["corrections"]:
            if profile["room_reaction"] and profile["room_max"]:
                room = max(-profile["room_max"], min(profile["room_max"], (profile["room_goal"]-self.number("room","°C"))*profile["room_reaction"]))
            if mode == "heat" and profile["wind_reaction"] and profile["wind_max"]:
                wind = min(profile["wind_max"],max(0,self.number("wind","m/s")-profile["wind_threshold"])*profile["wind_reaction"])
            window = max((w for w in profile["windows"] if self.matching_window(w,mode,dt_util.now(),outdoor)),key=lambda w:w["priority"],default=None)
            if window: window_value = window["correction"]
        low, high, step = self.co_bounds(mode)
        origin = self.number_bounds("co_target")[0]
        desired = origin + math.floor((base+room+wind+window_value-origin)/step+.5)*step
        desired = max(low, min(origin+math.floor((high-origin)/step)*step,desired))
        await self.set_number("co_target", desired)
        return {**out, "co_target":desired, "base":base, "room_correction":room, "wind_correction":wind, "window_correction":window_value, "points":profile["points"]}

    async def evaluate_cwu(self):
        if not self.settings["entities"].get("cwu_enable"): return {"cwu_code":"unconfigured"}
        dhw = self.settings["cwu"]
        if self.boost:
            deadline = dt_util.parse_datetime(self.boost["until"])
            if deadline is None or dt_util.utcnow() >= deadline: await self.end_boost("timeout")
            elif not dhw["enabled"]: await self.end_boost("stopped")
            elif self.number("tank","°C") >= self.boost["target"]: await self.end_boost("reached")
        if self.restore:
            if not dhw["schedule"] or not dhw["enabled"]:
                await self.set_number("cwu_target", self.restore["target"])
                await self.switch("cwu_enable", self.restore["enabled"] and dhw["enabled"])
            # With an enabled schedule, apply its current interval directly below.
            # Do not briefly write the pre-boost target before the scheduled one.
            self.restore = None
            await self.persist()
        if not dhw["enabled"]: return {"cwu_code":"off", "boost":False}
        if self.boost:
            await self.set_number("cwu_target", self.boost["target"])
            await self.switch("cwu_enable", True)
            return {"cwu_code":"boost", "boost":True, "boost_until":self.boost["until"], "boost_target":self.boost["target"]}
        if not dhw["schedule"]: return {"cwu_code":"manual", "boost":False}
        now = dt_util.now(); current = now.weekday()*1440+now.hour*60+now.minute
        rows = sorted(dhw["rows"],key=lambda r:r["day"]*1440+clock(r["start"]))
        row = next((r for r in reversed(rows) if r["day"]*1440+clock(r["start"]) <= current), rows[-1] if rows else None)
        if row is None: raise ValueError("Schedule is empty")
        key = (row["day"], row["start"], row["mode"], row["minimum"], row["target"])
        before = (self.row_key, self.heating)
        if self.row_key != key: self.row_key, self.heating = key, False
        if row["mode"] == "off":
            if before != (self.row_key, self.heating): await self.persist()
            await self.switch("cwu_enable",False)
            return {"cwu_code":"schedule_off", "boost":False}
        temperature = self.number("tank","°C")
        low, high, _ = self.number_bounds("cwu_target"); bounded(row["target"],low,high)
        if row["mode"] == "minimum":
            if temperature <= row["minimum"]: self.heating = True
            elif temperature >= row["target"]: self.heating = False
        else: self.heating = True  # PC controls its own hysteresis.
        if before != (self.row_key, self.heating): await self.persist()
        await self.set_number("cwu_target",row["target"])
        await self.switch("cwu_enable",self.heating)
        return {"cwu_code":"schedule", "boost":False, "cwu_target":row["target"], "cwu_minimum":row["minimum"] if row["mode"]=="minimum" else None}

    async def tick(self, event=None):
        if not self.running: return
        async with self.lock:
            if "holiday" in self.settings["entities"]:
                entity = self.entity("holiday")
                if entity and entity.state in ("on", "off"):
                    key = dt_util.now().date().isoformat()
                    value = entity.state == "on"
                    if self.holiday_days.get(key) is not value:
                        self.holiday_days[key] = value
                        self.holiday_days = dict(sorted(self.holiday_days.items())[-8:])
                        await self.persist()
            out = {"code":"ready"}
            for kind, evaluate in (("co",self.evaluate_co),("cwu",self.evaluate_cwu)):
                try: out.update(await evaluate())
                except (ValueError,TypeError,KeyError,HomeAssistantError) as err:
                    out[kind+"_code"] = "blocked"
                    out[kind+"_error"] = str(err)
                    out["code"] = "attention"
            if self.boost:
                out.update(boost=True,boost_until=self.boost["until"],boost_target=self.boost["target"])
            else: out["boost"] = False
            if self.status.get("boost_end"): out["boost_end"] = self.status["boost_end"]
            self.status = out
            async_dispatcher_send(self.hass,self.signal)
