// SPDX-License-Identifier: GPL-3.0-only
// Local sample data for the real HeatPump Panel bundle; no HA connection.
(() => {
  const showError = error => {
    const box = document.querySelector("#preview-error");
    box.hidden = false;
    box.textContent = "Nie udało się wyświetlić podglądu: " + (error?.message ?? error);
  };
  addEventListener("error", e => showError(e.error ?? e.message));
  addEventListener("unhandledrejection", e => showError(e.reason));
  if (!customElements.get("ha-card")) customElements.define("ha-card", class extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({mode:"open"}).innerHTML = "<style>:host{display:block;background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:16px;box-shadow:0 12px 35px #0002}</style><slot></slot>";
    }
  });
  if (!customElements.get("ha-icon")) customElements.define("ha-icon", class extends HTMLElement {
    connectedCallback() { this.textContent = this.getAttribute("icon") === "mdi:leaf" ? "♧" : "♬"; }
  });
  const hour = 3600000;
  const values = {
    mode:["Heating","","Tryb pracy"],outdoor:[-3.5,"°C","Temperatura zewnętrzna"],
    supply:[35.8,"°C","Temperatura zasilania"],return:[31.2,"°C","Temperatura powrotu"],
    flow:[1.22,"m³/h","Przepływ wody"],frequency:[46,"Hz","Sprężarka"],fan:[610,"obr./min","Wentylator"],
    high_pressure:[2150,"kPa","Wysokie ciśnienie"],low_pressure:[530,"kPa","Niskie ciśnienie"],
    power:[2.15,"kW","Pobór mocy"],thermal_power:[7.4,"kW","Moc cieplna"],cop:[3.44,"","COP"],
    defrost:["off","","Odszranianie"],compressor_on:["on","","Praca sprężarki"],pump_on:["on","","Pompa obiegowa"],
    heater:["off","","Grzałka"],frequency_target:[48,"Hz","Częstotliwość zadana"],pmv:[43,"%","Otwarcie PMV"],
    coil:[-7,"°C","Temperatura wymiennika T3"],discharge:[67,"°C","Temperatura tłoczenia"],suction:[-1.8,"°C","Temperatura ssania"],
    gas:[40,"°C","Temperatura gazu"],liquid:[29,"°C","Temperatura cieczy"],delta:[4.6,"K","Różnica temperatur"],
    quiet:["off","","Tryb cichy"],eco:["on","","ECO"],tank:[46.2,"°C","Temperatura zbiornika CWU"],
    dhw_target:[48,"°C","Nastawa CWU"],dhw_enabled:["on","","Zezwolenie CWU"],boost:["off","","Dogrzanie"],
    schedule_target:[48,"°C","Cel harmonogramu"],threshold:[40,"°C","Próg załączenia"],next_slot:["18:00","","Następny przedział"],
    workday:["on","","Dzień roboczy"],schedule_enabled:["on","","Automatyka CWU"],
    enabled1:["on","","Strefa 1"],target1:[35,"°C","Cel strefy 1"],curve1:[3,"","Krzywa strefy 1"],weather1:["on","","Kompensacja pogodowa strefy 1"],
    heating_emitter1:["Podłogówka","","Odbiornik strefy 1"],cooling_emitter1:["Klimakonwektory","","Chłodzenie strefy 1"],
    enabled2:["on","","Strefa 2"],target2:[42,"°C","Cel strefy 2"],curve2:[5,"","Krzywa strefy 2"],weather2:["on","","Kompensacja pogodowa strefy 2"],
    heating_emitter2:["Grzejniki","","Odbiornik strefy 2"],cooling_emitter2:["Wyłączone","","Chłodzenie strefy 2"],
    alarm:["off","","Alarm"],fault:["0","","Bieżący kod usterki"],fault_text:["Brak usterek","","Opis usterki"],
    fault1:["0","","Usterka 1"],fault2:["0","","Usterka 2"],fault3:["0","","Usterka 3"],meter_alarm:["0","","Alarm licznika"],
  };
  const schedule = [
    {day:"work",start:"00:00",mode:"off"},{day:"work",start:"05:00",mode:"maintain",target:48},
    {day:"work",start:"08:00",mode:"minimum",minimum:38,target:45},{day:"work",start:"13:00",mode:"maintain",target:50},
    {day:"work",start:"18:00",mode:"minimum",minimum:40,target:48},{day:"work",start:"22:00",mode:"off"},
    {day:"free",start:"00:00",mode:"minimum",minimum:38,target:45},{day:"free",start:"07:00",mode:"maintain",target:49},
    {day:"free",start:"12:00",mode:"maintain",target:50},{day:"free",start:"22:00",mode:"minimum",minimum:38,target:45},
  ];
  values.schedule = ["Plan dzienny","","Harmonogram CWU"];
  for (const [mode, title] of [["heat","CO"],["dhw","CWU"],["cool","Chłodzenie"],["idle","Postój"],["other","Pozostałe"]]) {
    for (const metric of ["energy","cost","pv","saving"]) {
      if (mode === "other" && metric !== "energy") continue;
      values[mode+"_"+metric] = [125.6,metric === "energy" || metric === "pv" ? "kWh" : "PLN",title+" · "+metric];
    }
  }
  const ids = Object.fromEntries(Object.keys(values).map(key => [key,"sensor.hpp_demo_"+key]));
  const keys = Object.fromEntries(Object.entries(ids).map(([key,id])=>[id,key]));
  const baseStates = Object.fromEntries(Object.entries(values).map(([key,[value,unit,name]]) => [ids[key],{
    entity_id:ids[key],state:String(value),attributes:{friendly_name:name,...(unit?{unit_of_measurement:unit}:{})},
  }]));
  baseStates[ids.schedule].attributes.rows = schedule;
  const connection = { subscribeEvents: async () => () => {} };
  const card = document.createElement("heatpump-panel");
  const config = () => ({type:"custom:heatpump-panel",language:document.querySelector("#language").value,currency:"PLN",show_heater:true,entities:ids});

  function history(apiPath, states) {
    const url = new URL(apiPath,"http://preview/");
    const start = Date.parse(decodeURIComponent(url.pathname.slice("/history/period/".length)));
    const end = Math.min(Date.now(),Date.parse(url.searchParams.get("end_time")));
    const step = Math.max(300000,Math.ceil((end-start)/200));
    return url.searchParams.get("filter_entity_id").split(",").map(id => {
      const state = states[id];
      if (!state) return [];
      const key = keys[id], numeric = Number(state.state), rows=[];
      for (let at=start;at<=end;at+=step) {
        let value=state.state;
        if (key === "tank") value=(45.5+3.1*Math.sin(at/hour*.7)).toFixed(1);
        else if (Number.isFinite(numeric) && !["dhw_target","threshold","schedule_target"].includes(key)) value=(numeric*(1+.07*Math.sin(at/hour*.8))).toFixed(2);
        else if (["boost","dhw_enabled"].includes(key)) value=key==="boost"?"off":Math.floor(at/hour)%6===0?"off":"on";
        rows.push({entity_id:id,state:value,last_changed:new Date(at).toISOString(),attributes:state.attributes});
      }
      return rows;
    });
  }
  function statistics(msg) {
    const step=msg.period==="hour"?hour:300000;
    const start=Math.ceil(Date.parse(msg.start_time)/step)*step, end=Date.parse(msg.end_time);
    return Object.fromEntries(msg.statistic_ids.map(id => {
      const [mode,metric] = keys[id].split("_"), rows=[];
      for(let at=start;at+step<=end;at+=step) {
        const time=new Date(at), h=time.getUTCHours();
        const rate={heat:.9,dhw:.25,cool:.06,idle:.025,other:.02}[mode];
        const energy=rate*(.9+.3*Math.sin(at/hour*.65))*(step/hour);
        const pvFraction=h>=8&&h<15?.3:0;
        const amount={energy,cost:energy*(1-pvFraction)*.95,pv:energy*pvFraction,saving:energy*pvFraction*.95}[metric];
        rows.push({start:at,end:at+step,change:amount});
      }
      return [id,rows];
    }));
  }
  function makeHass(scenario) {
    const states=structuredClone(baseStates);
    const set=(key,value)=>{states[ids[key]].state=String(value);};
    if(scenario==="dhw"){set("mode","DHW Heating");set("supply",52);set("return",47);set("discharge",79);}
    if(scenario==="cool"){set("mode","Cooling");set("outdoor",29);set("supply",14);set("return",18);set("coil",42);set("delta",-4);}
    if(scenario==="defrost"){set("defrost","on");set("outdoor",-7);set("supply",28);set("return",30);set("fan",0);}
    if(scenario==="idle"){for(const k of ["compressor_on","pump_on","eco"])set(k,"off");for(const k of ["frequency","frequency_target","fan","flow","thermal_power"])set(k,0);set("power",.025);set("mode","Off");}
    if(scenario==="alarm"){set("alarm","on");set("fault","E8");set("fault_text","Przykładowy alarm przepływu");set("fault1","E8");set("flow",0);}
    return {
      states,connection,language:document.querySelector("#language").value,config:{time_zone:"Europe/Warsaw"},
      formatEntityState(s){return [s.state==="on"?"Włączone":s.state==="off"?"Wyłączone":s.state,s.attributes.unit_of_measurement].filter(Boolean).join(" ");},
      async callApi(method,apiPath){if(method!=="GET"||!apiPath.startsWith("history/period/"))throw Error("Unsupported preview request");return history(apiPath,states);},
      async callWS(msg){if(msg.type!=="recorder/statistics_during_period")throw Error("Unsupported preview request");return statistics(msg);},
    };
  }
  try {
    card.setConfig(config());
    document.querySelector("#stage").append(card);
    const update=()=>{card.hass=makeHass(document.querySelector("#scenario").value);};
    update();
    document.querySelector("#scenario").addEventListener("change",update);
    document.querySelector("#language").addEventListener("change",()=>{card.setConfig(config());update();});
    document.querySelector("#width").addEventListener("change",e=>{
      document.querySelector("#stage").classList.toggle("phone",e.target.value==="phone");
      dispatchEvent(new Event("resize"));
    });
    window.heatPumpPreview = {card};
  } catch(error) { showError(error); }
})();
