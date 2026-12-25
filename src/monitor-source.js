// HeatPump Panel: configurable read-only Lovelace dashboard.
const copy = {
  pl: ["Podgląd pompy","CWU","Harmonogram CWU","Strefy CO","Energia i koszty","Diagnostyka","Język","Język Home Assistant","Wybierz encje w edytorze karty","Encja niedostępna","Historia","Brak danych","Nie udało się pobrać historii"],
  en: ["Heat pump overview","Domestic hot water","DHW schedule","Climate zones","Energy and costs","Diagnostics","Language","Home Assistant language","Choose entities in the card editor","Entity unavailable","History","No data","Could not load history"],
  de: ["Wärmepumpenübersicht","Warmwasser","Warmwasser-Zeitplan","Heiz- und Kühlzonen","Energie und Kosten","Diagnose","Sprache","Sprache von Home Assistant","Entitäten im Karteneditor auswählen","Entität nicht verfügbar","Verlauf","Keine Daten","Verlauf konnte nicht geladen werden"],
};
const pages = [
  [["mode","Tryb pracy","Operating mode","Betriebsmodus"],["outdoor","Temperatura zewnętrzna","Outdoor temperature","Außentemperatur"],["supply","Zasilanie","Supply temperature","Vorlauftemperatur"],["return","Powrót","Return temperature","Rücklauftemperatur"],["flow","Przepływ","Water flow","Durchfluss"],["frequency","Sprężarka","Compressor","Verdichter"],["fan","Wentylator","Fan","Lüfter"],["high_pressure","Wysokie ciśnienie","High pressure","Hochdruck"],["low_pressure","Niskie ciśnienie","Low pressure","Niederdruck"],["power","Pobór mocy","Electrical power","Elektrische Leistung"],["thermal_power","Moc cieplna","Heat output","Wärmeleistung"],["cop","COP","COP","COP"],["defrost","Odszranianie","Defrost","Abtauung"]],
  [["tank","Temperatura zbiornika","Tank temperature","Speichertemperatur"],["dhw_target","Nastawa CWU","DHW target","Warmwasser-Sollwert"],["dhw_enabled","Zezwolenie CWU","DHW enabled","Warmwasserfreigabe"],["boost","Dogrzanie","DHW boost","Warmwasser-Schnellladung"]],
  [["schedule","Stan harmonogramu","Schedule status","Zeitplanstatus"],["schedule_target","Cel harmonogramu","Scheduled target","Zeitplan-Sollwert"],["threshold","Próg załączenia","Start threshold","Einschaltschwelle"],["next_slot","Następny przedział","Next interval","Nächster Zeitraum"]],
  [1,2].flatMap(n=>[["enabled","Włączona","Enabled","Aktiviert"],["target","Temperatura zadana","Target temperature","Solltemperatur"],["curve","Numer krzywej","Curve number","Kurvennummer"],["weather","Kompensacja pogodowa","Weather compensation","Witterungsführung"],["heating_emitter","Odbiornik grzania","Heating emitter","Heizfläche"],["cooling_emitter","Odbiornik chłodzenia","Cooling emitter","Kühlfläche"]].map(([key,pl,en,de])=>[key+n,`Strefa ${n} · ${pl}`,`Zone ${n} · ${en}`,`Zone ${n} · ${de}`])),
  [["energy","Licznik energii","Energy meter","Energiezähler"],["heat_energy","Zużycie CO","Heating energy","Heizenergie"],["dhw_energy","Zużycie CWU","DHW energy","Warmwasserenergie"],["cool_energy","Zużycie chłodzenia","Cooling energy","Kühlenergie"],["idle_energy","Zużycie w postoju","Standby energy","Bereitschaftsenergie"],["cost","Koszt","Cost","Kosten"],["pv","Energia z PV","PV energy","PV-Energie"],["saving","Oszczędność PV","PV savings","PV-Ersparnis"]],
  [["alarm","Alarm","Alarm","Alarm"],["fault","Bieżący kod usterki","Current fault code","Aktueller Fehlercode"],["fault_text","Opis usterki","Fault description","Fehlerbeschreibung"],["fault1","Usterka 1","Fault 1","Fehler 1"],["fault2","Usterka 2","Fault 2","Fehler 2"],["fault3","Usterka 3","Fault 3","Fehler 3"],["meter_alarm","Maska alarmów licznika","Meter alarm mask","Alarmmaske des Zählers"]],
];
const languages=["pl","en","de"];
const language=(config,hass)=>{
  const wanted=String(config?.language==="auto"||!config?.language?hass?.language??"en":config.language).toLowerCase().split(/[-_]/)[0];
  return languages.includes(wanted)?wanted:"en";
};
const create=(tag,text)=>{const node=document.createElement(tag);if(text!=null)node.textContent=text;return node;};
const pumpKeys={tryb:"mode",outdoor:"outdoor",waterOut:"supply",waterIn:"return",flow:"flow",hz:"frequency",rpm:"fan",high:"high_pressure",low:"low_pressure",moc:"power",hydraulika:"thermal_power",cop:"cop",odszranianie:"defrost",alarm:"alarm",sprezarka:"compressor_on",pompa:"pump_on",grzalka:"heater",hz_zadane:"frequency_target",pmv:"pmv",coil:"coil",discharge:"discharge",suction:"suction",gas:"gas",liquid:"liquid",delta:"delta",cichy:"quiet",eco:"eco"};
for(const [key,label] of Object.entries({compressor_on:"Praca sprężarki",pump_on:"Pompa obiegowa",heater:"Grzałka",frequency_target:"Częstotliwość zadana",pmv:"Otwarcie PMV",coil:"Temperatura wymiennika (T3)",discharge:"Temperatura tłoczenia (Tp)",suction:"Temperatura ssania (Th)",gas:"Temperatura przewodu gazowego (T2B)",liquid:"Temperatura przewodu ciekłego (T2)",delta:"Różnica temperatur",quiet:"Tryb cichy",eco:"ECO"}))pages[0].push([key,label]);
pages[0].push(["alarm","Alarm","Alarm","Alarm"]);
pages[2].push(["workday","Dzień roboczy","Workday","Werktag"],["schedule_enabled","Automatyka CWU","DHW automation","Warmwasser-Automatik"]);
pages[4]=energyFields;
const uniqueFields=Object.fromEntries([...pages].reverse().flat().map(field=>[field[0],field]));
const clockMinute=s=>typeof s==="string"&&/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(s)?Number(s.slice(0,2))*60+Number(s.slice(3)):null;
const wallTime=(date,zone)=>Object.fromEntries(new Intl.DateTimeFormat("en-GB",{timeZone:zone,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(date).map(p=>[p.type,p.value]));
const wallInput=(d,z)=>{const p=wallTime(d,z);return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;};
function wallEpoch(s,zone){
  const wanted=Date.parse(s+"Z");
  if(!Number.isFinite(wanted))return NaN;
  let guess=wanted;
  for(let i=0;i<4;i++){const diff=wanted-Date.parse(wallInput(guess,zone)+"Z");if(!diff)return guess;guess+=diff;}
  return NaN; // DST gap rather than silently shifting the requested wall time.
}
function presetRange(saved,now,zone){
  if(saved.start!=null)return saved;
  const {preset,shift=0}=saved,d=86400000;
  const hours=Number(preset);
  if(hours){const end=now+shift*hours*3600000;return {start:end-hours*3600000,end};}
  const day=Date.parse(wallInput(now,zone).slice(0,10)+"T00:00Z");
  const date=new Date(day),y=date.getUTCFullYear(),m=date.getUTCMonth();
  let a,b;
  if(preset==="week"){a=day-((date.getUTCDay()+6)%7)*d+shift*7*d;b=a+7*d;}
  else if(preset==="month"){a=Date.UTC(y,m+shift,1);b=Date.UTC(y,m+shift+1,1);}
  else if(preset==="year"){a=Date.UTC(y+shift,0,1);b=Date.UTC(y+shift+1,0,1);}
  else {a=day+((preset==="yesterday"?-1:0)+shift)*d;b=a+d;}
  const epoch=stamp=>wallEpoch(new Date(stamp).toISOString().slice(0,16),zone);
  return {start:epoch(a),end:epoch(b)};
}
function parseSchedule(state){
  let rows=state?.attributes?.rows;
  if(!Array.isArray(rows)){
    try {const payload=JSON.parse(state?.state);rows=Array.isArray(payload)?payload:payload?.rows;}catch{}
  }
  if(!Array.isArray(rows))return null;
  if(!rows.every(r=>r&&["work","free"].includes(r.day)&&clockMinute(r.start)!==null&&
      ["off","maintain","minimum"].includes(r.mode)&&
      (r.mode==="off"||(r.target!=null&&Number.isFinite(Number(r.target))&&(r.mode!=="minimum"||(r.minimum!=null&&Number.isFinite(Number(r.minimum))))))))return null;
  if(new Set(rows.map(r=>r.day+":"+r.start)).size!==rows.length)return null;
  return rows;
}

class HeatPumpPanel extends HTMLElement {
  constructor(){super();this.pumpResolver=hppCreatePumpResolver();this.pumpRegistry=[];}
  static getStubConfig(){return {language:"auto",auto_entities:true,entities:{}};}
  static getConfigElement(){return create("heatpump-panel-editor");}
  setConfig(config){
    this.config=config;
    this.pumpResolver.invalidate();this.pumpMapSignature=null;
    this.stopRange();
    this.scheduleRequest=null;this.scheduleData=null;
    if(!this.shadowRoot)this.attachShadow({mode:"open"});
    this.page=0;
    this.render();
    this.loadPumpRegistry();
  }
  set hass(v){
    const previous=this._hass;
    this._hass=v;
    if(!this.config)return;
    if(previous?.language!==v?.language)this.render();
    else this.updatePumpView();
    this.loadPumpRegistry(previous?.entities!==v?.entities&&!!previous);
  }
  connectedCallback(){this.loadPumpRegistry();}
  disconnectedCallback(){this.registryTicket=null;this.registryConnection=null;this.stopStatistics();this.stopRange();}
  loadPumpRegistry(refresh=false){
    if(!this._hass?.callWS||this.config?.auto_entities===false)return;
    const connection=this._hass.connection??this._hass;
    if(!refresh&&this.registryConnection===connection)return;
    this.registryConnection=connection;
    const ticket=this.registryTicket={};
    hppLoadPumpRegistry(this._hass,refresh).then(rows=>{
      if(this.registryTicket!==ticket)return;
      this.pumpRegistry=rows;this.pumpResolver.invalidate();this.updatePumpView();
    });
  }
  updatePumpView(){
    if(!(this.widget instanceof PumpView))return;
    const match=this.pumpResolver.resolve(this._hass,this.config,this.pumpRegistry), entities=match.entities;
    const signature=JSON.stringify(Object.values(pumpKeys).map(key=>entities[key]??null));
    if(signature!==this.pumpMapSignature){
      this.widget.setConfig({t:this.t,locale:language(this.config,this._hass),pokaz_grzalke:this.config.show_heater,
        pokaz_numery:this.widget.shadowRoot?.querySelector("#pc-part-toggle")?.checked??false,
        marka:this.config.show_logo===false?"none":"york",
        encje:Object.fromEntries(Object.entries(pumpKeys).map(([key,field])=>[key,entities[field]]))});
      this.pumpMapSignature=signature;
    }
    this.widget.hass=this._hass??{states:{}};
    if(this.pumpHint){
      this.pumpHint.hidden=Object.values(pumpKeys).some(key=>!!entities[key]);
      this.pumpHint.textContent=this.t(match.ambiguousDevice?"Wybierz urządzenie pompy w edytorze karty":"Wybierz encje w edytorze karty");
    }
  }
  stopRange(){clearTimeout(this.rangeRetry);this.rangeRetry=null;this.rangeStop?.();this.rangeStop=null;this.rangeCollection=null;this.sharedRange=null;}
  bindRange(){
    const key=this.config?.collection_key;
    if(!this.isConnected||!/^energy_[a-z0-9_]+$/.test(key??"")||![1,4].includes(this.page))return;
    const collection=this._hass?.connection?.["_"+key];
    if(!collection?.subscribe){
      this.rangeRetry??=setTimeout(()=>{this.rangeRetry=null;this.bindRange();},1500);
      return;
    }
    if(this.rangeCollection===collection)return;
    this.stopRange();
    this.rangeCollection=collection;
    const accept=(period)=>{
      if(this.rangeCollection!==collection||!period?.start)return;
      const {start,end}=period;
      const a=+new Date(start),b=end==null?Date.now():+new Date(end);
      if(!Number.isFinite(a)||!(b>a))return;
      this.sharedRange={start:a,end:b};
      const controls=this.content?.querySelector(".period");
      if(controls)controls.hidden=true;
      this.loadPeriod(false);
    };
    if(collection.start)accept(collection);
    this.rangeStop=collection.subscribe(accept);
  }
  stopStatistics(){this.statToken={};this.statStop?.();this.statStop=null;}
  listenStatistics(){
    this.stopStatistics();
    const token=this.statToken;
    this._hass?.connection?.subscribeEvents?.(()=>{
      if(this.isConnected&&this.page===4&&token===this.statToken)this.loadPeriod(false);
    },"recorder_5min_statistics_generated").then(stop=>{if(token===this.statToken)this.statStop=stop;else stop();}).catch(()=>{});
  }
  getGridOptions(){return {columns:12,rows:"auto"};}
  getCardSize(){return 6;}
  get zone(){return this._hass?.config?.time_zone;}
  get t(){return translator(language(this.config,this._hass));}
  state(key){return this._hass?.states?.[this.config.entities?.[key]];}
  details(id){
    if(!id||!this._hass?.states?.[id])return;
    this.historyEntity=id;
    const dialog=create("dialog"),title=create("h3",this._hass.states[id].attributes?.friendly_name??id);
    const area=create("div"),close=create("button",this.t("Zamknij"));close.onclick=()=>dialog.close();
    dialog.append(title,close,area);this.shadowRoot.append(dialog);
    dialog.addEventListener("close",()=>dialog.remove(),{once:true});
    dialog.showModal();
    const end=Date.now();area.append(this.periodControls("detail",(range)=>this.loadDetail(area,id,range),false));
    this.loadDetail(area,id,{start:end-86400000,end});
  }
  async loadDetail(area,id,{start,end}){
    const token=area.historyToken={};area.querySelector(".chart")?.remove();
    const result=create("div",this.t("Wczytywanie historii…"));result.className="chart";area.append(result);
    try{
      const endTime=Math.min(end,Date.now());
      const q=new URLSearchParams({filter_entity_id:id,end_time:new Date(endTime).toISOString()});
      const rows=endTime>start?await this._hass.callApi("GET","history/period/"+encodeURIComponent(new Date(start).toISOString())+"?"+q):[];
      if(token!==area.historyToken||!area.isConnected)return;
      const items=(rows[0]??[]).map(r=>[Date.parse(r.last_changed??r.last_updated),r.state]).filter(([at])=>Number.isFinite(at));
      result.replaceChildren();
      const numeric=items.filter(([,v])=>v!==""&&Number.isFinite(Number(v))).map(([x,y])=>[x,Number(y)]);
      if(numeric.length)drawLine(result,numeric,start,end,this.t);
      else if(items.length){
        const list=create("ul"),format=new Intl.DateTimeFormat(language(this.config,this._hass),{dateStyle:"short",timeStyle:"short",timeZone:this.zone});
        for(const [at,value] of items.slice(-100).reverse())list.append(create("li",format.format(at)+" · "+value));
        result.append(list);
      }else result.textContent=this.t("Brak danych w wybranym okresie.");
    }catch{if(token===area.historyToken)result.textContent=this.t("Nie udało się odczytać historii.");}
  }
  range(key){
    return presetRange(this.ranges?.[key]??{preset:"today"},Date.now(),this.zone);
  }
  periodControls(key,apply,live=true){
    const t=this.t, box=create("div"), select=create("select");box.className="period";
    const local=live?(this.ranges??={}) : {};
    for(const [v,label] of [["today","Dziś"],["yesterday","Wczoraj"],["week","Ten tydzień"],["month","Bieżący miesiąc"],["year","Bieżący rok"],["1","Ostatnia godzina"],["6","Ostatnie 6 h"],["12","Ostatnie 12 h"],["24","Ostatnie 24 h"],["168","Ostatnie 7 dni"],["720","Ostatnie 30 dni"],["custom","Własny zakres"]]){
      const o=create("option",t(label));o.value=v;select.append(o);
    }
    select.setAttribute("aria-label",t("Wybór okresu"));
    select.value=local[key]?.preset??(live?"today":"24");
    const pair=create("div");pair.className="period custom";
    const inputs=["Od","Do"].map(label=>{const wrapper=create("label",t(label)+" ");const i=create("input");i.type="datetime-local";wrapper.append(i);pair.append(wrapper);return i;});
    const get=()=>live?this.range(key):presetRange(local[key]??{preset:"24"},Date.now(),this.zone);
    const fields=()=>{const r=get();if(Number.isFinite(r.start)&&Number.isFinite(r.end)){inputs[0].value=wallInput(r.start,this.zone);inputs[1].value=wallInput(r.end,this.zone);}};
    fields();pair.hidden=select.value!=="custom";
    const status=create("small");
    const submit=create("button",t("Zastosuj"));
    submit.onclick=()=>{const [start,end]=inputs.map(i=>wallEpoch(i.value,this.zone));if(!(end>start)){status.textContent=t("Nieprawidłowy okres");return;}local[key]={preset:"custom",start,end};status.textContent="";apply({start,end});};
    pair.append(submit,status);
    select.onchange=()=>{
      if(select.value==="custom"){pair.hidden=false;return;}
      pair.hidden=true;
      local[key]={preset:select.value,shift:0};apply(get());fields();
    };
    box.append(select);
    if(live){const now=create("button",t("Teraz"));now.onclick=()=>{local[key]={preset:"today"};select.value="today";pair.hidden=true;apply(get());fields();};box.append(now);}
    if(live)for(const step of [-1,1]){
      const b=create("button",step<0?"‹":"›");b.setAttribute("aria-label",t(step<0?"Poprzedni okres":"Następny okres"));
      b.onclick=()=>{const pref=local[key]??{preset:"today",shift:0};const r=get();if(step>0&&r.end>=Date.now())return;if(pref.preset==="custom"){const span=r.end-r.start;local[key]={...pref,start:r.start+step*span,end:r.end+step*span};}else local[key]={...pref,shift:(pref.shift??0)+step};apply(get());fields();};box.append(b);
    }
    box.append(pair);return box;
  }
  loadPeriod(refresh=true){
    if(!this._hass||!this.widget)return;
    const range=this.sharedRange??this.range(this.page);
    if(this.page===1){this.widget.selection=range;this.widget.loadHistory();}
    if(this.page===4)this.widget.load(range,refresh);
  }
  render(){
    const lang=language(this.config,this._hass), t=copy[lang], idx=1+languages.indexOf(lang);
    const style=create("style",`
      :host{display:block;min-width:0;container:heatpump-panel / inline-size}
      ha-card{padding:16px} h2{margin:0 0 12px;font-size:20px}
      ha-card.pump-overview{--ha-card-background:#0d1b25;--primary-text-color:#edf4fa;--secondary-text-color:#b9c9d6;background:#0d1b25;color:#edf4fa;box-shadow:none}
      button{color:inherit;font:inherit;cursor:pointer;background:var(--secondary-background-color);border:1px solid var(--divider-color);border-radius:8px;padding:8px 10px}
      .row{display:flex;justify-content:space-between;align-items:center;text-align:start;width:100%;margin-bottom:5px;gap:12px}
      .value{text-align:end;font-variant-numeric:tabular-nums}
      .missing{color:var(--secondary-text-color)} 
      .period{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:8px}
      .period[hidden]{display:none} input,select{font:inherit;color:inherit;background:var(--card-background-color);padding:7px;border:1px solid var(--divider-color)}
      dialog{color:inherit;background:var(--card-background-color);max-width:min(90vw,760px);max-height:85vh;overflow:auto;border:1px solid var(--divider-color);border-radius:12px}
      dialog::backdrop{background:#0008}.chart svg{width:100%;height:auto}
      .timeline{position:relative;display:flex;height:12px;border-radius:8px;overflow:hidden}.marker{position:absolute;height:100%;width:2px;background:#fff}.axis{display:flex;justify-content:space-between;font-size:12px}
      .active{border-inline-start:3px solid var(--primary-color);padding-inline-start:8px}.schedule-row{padding-block:7px;border-bottom:1px solid var(--divider-color)}
      .energy-table{overflow:auto}table{width:100%;border-collapse:collapse}th,td{text-align:end;padding:6px;border-bottom:1px solid var(--divider-color)}th:first-child{text-align:start}
    `);
    const card=create("ha-card");
    if(this.page===0)card.classList.add("pump-overview");
    card.append(create("h2","HeatPump Panel"));
    this.widget=null;this.stopStatistics();
    const dedicated=[0,1,4].includes(this.page);
    this.content=create("section");card.append(this.content);
    this.shadowRoot.replaceChildren(style,card);
    if(dedicated){
      const inspect=id=>this.details(id),locale=lang,tt=this.t, entities=this.config.entities??{};
      if(this.page===0){
        const el=this.widget=create("hpp-pump-view");
        el.inspect=inspect;this.pumpMapSignature=null;
        this.pumpHint=create("p",t[8]);
        this.content.append(this.pumpHint,el);this.updatePumpView();
        return;
      }
      const controls=this.periodControls(this.page,()=>this.loadPeriod());
      controls.hidden=!!this.sharedRange;this.content.append(controls);
      if(this.page===1){
        const el=this.widget=create("hpp-dhw-view");el.inspect=inspect;el.rangeManaged=true;
        el.setConfig({t:tt,locale,encje:{zbiornik:entities.tank,nastawa:entities.dhw_target,prog:entities.threshold,cwu:entities.dhw_enabled,tryb:entities.mode,dogrzanie:entities.boost,cel:entities.schedule_target}});
        el.shadowRoot.querySelector(".periods").style.display="none";
        this.content.append(el);if(this._hass)el.hass=this._hass;
      }else this.widget=new EnergyView(this.content,this._hass,entities,tt,locale,this.config.currency??"",this.zone);
      this.bindRange();this.loadPeriod();if(this.page===4)this.listenStatistics();return;
    }
    if(this.page===2){this.renderSchedule();this.fetchSchedule();}
    const rows=pages[this.page].filter(([key])=>this.config.entities?.[key]&&key!=="schedule");
    if(!rows.length&&this.page!==2)card.append(create("p",t[8]));
    for(const field of rows){
      const id=this.config.entities[field[0]], s=this._hass?.states?.[id];
      const missing=!s||["unknown","unavailable"].includes(s.state);
      const button=create("button");button.className="row";button.type="button";button.onclick=()=>this.details(id);
      const formatted=s&&(this._hass?.formatEntityState?.(s)??[s.state,s.attributes?.unit_of_measurement].filter(Boolean).join(" "));
      const value=create("span",missing?t[9]:formatted);value.className=missing?"value missing":"value";
      button.append(create("span",field[idx]??this.t(field[1])),value);this.content.append(button);
    }
  }
  async fetchSchedule(refresh=false){
    if(!this.config.legacy_schedule||this.config.entities?.schedule||!this._hass||this.scheduleRequest||(!refresh&&this.scheduleData))return;
    const token=this.scheduleRequest={};
    try{
      const data=await this._hass.callWS({type:"sterowanie_pc/cwu/get"});
      if(token===this.scheduleRequest)this.scheduleData=data;
    }catch{if(token===this.scheduleRequest)this.scheduleData=null;}
    finally{if(token===this.scheduleRequest){this.scheduleRequest=null;if(this.page===2)this.renderSchedule();}}
  }
  renderSchedule(){
    if(!this.content)return;
    this.content.querySelector(".schedule")?.remove();
    const t=this.t, area=create("div");area.className="schedule";this.content.prepend(area);
    const rows=parseSchedule(this.config.entities?.schedule?this.state("schedule"):{attributes:{rows:this.scheduleData?.rows}});
    if(!rows){area.append(create("p",t("Brak danych harmonogramu")));return;}
    const clock=wallTime(Date.now(),this.zone), time=clock.hour+":"+clock.minute;
    const work=this.state("workday")?.state??this._hass?.states?.[this.scheduleData?.entities?.workday]?.state,enabled=this.state("schedule_enabled")?.state??(this.scheduleData?.enabled===false?"off":undefined);
    const day=work==="on"?"work":work==="off"?"free":null;
    const color={off:"#78909c",maintain:"#39bde0",minimum:"#ffb660"};
    const modes={off:"Wyłączone",maintain:"Utrzymuj temperaturę",minimum:"Dogrzewaj od minimum"};
    const format=new Intl.NumberFormat(language(this.config,this._hass));
    const describe=r=>t(modes[r.mode])+(r.mode==="off"?"":r.mode==="minimum"?" "+format.format(r.minimum)+" → "+format.format(r.target)+" °C":" "+format.format(r.target)+" °C");
    for(const group of ["work","free"]){
      const list=rows.filter(r=>r.day===group).sort((a,b)=>a.start.localeCompare(b.start));
      area.append(create("h3",t(group==="work"?"Dni robocze":"Weekendy i święta")));
      if(!list.length){area.append(create("p",t("Brak przedziałów")));continue;}
      const cur=enabled!=="off"&&day===group?list.findLast(r=>r.start<=time)??list.at(-1):null;
      const strip=create("div");strip.className="timeline";strip.setAttribute("aria-hidden","true");
      const blocks=[{start:"00:00",mode:list.at(-1).mode},...list];
      blocks.forEach((r,i)=>{
        const width=(i+1<blocks.length?clockMinute(blocks[i+1].start):1440)-clockMinute(r.start);
        if(width>0){const s=create("span");s.style.flex=String(width);s.style.background=color[r.mode];strip.append(s);}
      });
      if(cur){const m=create("span");m.className="marker";m.style.left=clockMinute(time)/14.4+"%";strip.append(m);}
      const axis=create("div");axis.className="axis";axis.append(...["00:00","06:00","12:00","18:00","24:00"].map(x=>create("span",x)));
      area.append(strip,axis);
      list.forEach((r,i)=>{
        const next=list[(i+1)%list.length],row=create("div");row.className="schedule-row"+(r===cur?" active":"");
        const interval=list.length===1?t("Cały profil"):r.start+"–"+next.start+(i===list.length-1?" (+1)":"");
        row.append(create("strong",interval+" · "),create("span",describe(r)));
        if(r===cur)row.append(create("strong"," · "+t("Teraz")));
        area.append(row);
      });
      const next=cur&&list.find(r=>r.start>time);if(next)area.append(create("p",t("Następny przedział")+" "+next.start+" · "+describe(next)));
    }
  }
}

class HeatPumpPanelEditor extends HTMLElement {
  constructor(){super();this.pumpResolver=hppCreatePumpResolver();this.pumpRegistry=[];}
  setConfig(config){this.config=config;this.update();}
  set hass(hass){
    const before=this._hass;this._hass=hass;
    if(!this.form||before?.language!==hass.language||before?.entities!==hass.entities)this.update();
    else this.form.hass=hass;
    this.loadPumpRegistry(before?.entities!==hass.entities&&!!before);
  }
  disconnectedCallback(){this.registryTicket=null;this.registryConnection=null;}
  connectedCallback(){this.loadPumpRegistry();}
  loadPumpRegistry(refresh=false){
    if(!this._hass?.callWS||this.config?.auto_entities===false)return;
    const connection=this._hass.connection??this._hass;
    if(!refresh&&this.registryConnection===connection)return;
    this.registryConnection=connection;
    const ticket=this.registryTicket={};
    hppLoadPumpRegistry(this._hass,refresh).then(rows=>{
      if(this.registryTicket!==ticket)return;
      this.pumpRegistry=rows;this.pumpResolver.invalidate();this.update();
    });
  }
  update(){
    if(!this.config||!this._hass)return;
    const lang=language(this.config,this._hass), t=copy[lang], idx=1+languages.indexOf(lang);
    if(!this.form){
      this.form=create("ha-form");
      this.form.addEventListener("value-changed",e=>{
        const data=e.detail.value;
        const entities={...this.config.entities}, before=this.shownEntities??{};
        for(const [key] of pages[0])if((data.entities?.[key]??"")!==(before[key]??""))entities[key]=data.entities?.[key]??"";
        this.config={...this.config,...data,entities};
        this.pumpResolver.invalidate();
        this.update();
        this.loadPumpRegistry();
        this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this.config},bubbles:true,composed:true}));
      });
      this.status=create("p");this.refreshButton=create("button");this.refreshButton.type="button";
      this.refreshButton.onclick=()=>{this.pumpResolver.invalidate();this.loadPumpRegistry(true);this.update();};
      this.automaticButton=create("button");this.automaticButton.type="button";
      this.automaticButton.onclick=()=>{
        const entities={...this.config.entities};
        for(const key of Object.values(pumpKeys))delete entities[key];
        this.config={...this.config,auto_entities:true,entities};
        this.pumpResolver.invalidate();this.update();this.loadPumpRegistry(true);
        this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this.config},bubbles:true,composed:true}));
      };
      this.append(this.status,this.form,this.refreshButton,this.automaticButton);
    }
    const match=this.pumpResolver.resolve(this._hass,this.config,this.pumpRegistry), tr=translator(lang);
    const automatic=Object.keys(match.automatic).length;
    this.status.textContent=match.ambiguousDevice?tr("Znaleziono kilka pomp. Wybierz urządzenie."):
      tr("Automatycznie przypisane odczyty")+": "+automatic+". "+tr("Ręczne przypisania mają pierwszeństwo.");
    if(match.ambiguousFields.length)this.status.textContent+=" "+tr("Niejednoznaczne odczyty pozostawiono do wyboru ręcznego.");
    this.refreshButton.textContent=tr("Rozpoznaj encje ponownie");
    this.refreshButton.disabled=this.config.auto_entities===false;
    this.automaticButton.textContent=tr("Przywróć automatyczne przypisania (usuwa ręczne)");
    this.form.hass=this._hass;
    this.shownEntities={...match.entities};
    this.form.data={...this.config,language:this.config.language??"auto",auto_entities:this.config.auto_entities!==false,entities:match.entities};
    this.form.schema=[
      {name:"language",selector:{select:{options:[{value:"auto",label:t[7]},{value:"pl",label:"Polski"},{value:"en",label:"English"},{value:"de",label:"Deutsch"}]}}},
      {name:"show_heater",selector:{boolean:{}}},{name:"show_logo",default:true,selector:{boolean:{}}},
      {name:"auto_entities",selector:{boolean:{}}},{name:"device_id",selector:{device:{}}},
      {name:"entities",type:"expandable",title:t[8],schema:pages.slice(0,1).map((fields,i)=>({
        name:"",type:"expandable",title:t[i],flatten:true,schema:fields.filter(field=>uniqueFields[field[0]]===field).map(([name])=>({name,selector:{entity:i===4?{domain:"sensor"}:{}}})),
      }))},
    ];
    const labels=Object.fromEntries(pages.flat().map(field=>[field[0],field[idx]??tr(field[1])]));
    this.form.computeLabel=({name})=>name==="language"?t[6]:labels[name]??tr(({show_heater:"Pokaż grzałkę",show_logo:"Pokaż logo",auto_entities:"Automatycznie przypisuj encje",device_id:"Urządzenie pompy (opcjonalne)"})[name]??name);
  }
}
if(!customElements.get("hpp-pump-view"))customElements.define("hpp-pump-view",PumpView);

if(!customElements.get("heatpump-panel-editor"))customElements.define("heatpump-panel-editor",HeatPumpPanelEditor);
if(!customElements.get("heatpump-panel")){
  customElements.define("heatpump-panel",HeatPumpPanel);
  window.customCards??=[];
  window.customCards.push({type:"heatpump-panel",name:"HeatPump Panel",version:HPP_VERSION,description:"Pump overview · PL / EN / DE"});
}
