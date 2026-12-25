// HeatPump Panel: fixed Lovelace entity configuration and native HA history.
const languages=["pl","en","de"];
const language=(config,hass)=>{
  const wanted=String(config?.language==="auto"||!config?.language?hass?.language??"en":config.language).toLowerCase().split(/[-_]/)[0];
  return languages.includes(wanted)?wanted:"en";
};
const create=(tag,text)=>{const node=document.createElement(tag);if(text!=null)node.textContent=text;return node;};
const pumpKeys={tryb:"mode",outdoor:"outdoor",waterOut:"supply",waterIn:"return",flow:"flow",hz:"frequency",rpm:"fan",high:"high_pressure",low:"low_pressure",moc:"power",hydraulika:"thermal_power",cop:"cop",odszranianie:"defrost",alarm:"alarm",sprezarka:"compressor_on",pompa:"pump_on",grzalka:"heater",hz_zadane:"frequency_target",pmv:"pmv",coil:"coil",discharge:"discharge",suction:"suction",gas:"gas",liquid:"liquid",delta:"delta",cichy:"quiet",eco:"eco"};
const pumpFields=[
  ["mode","Tryb pracy","Operating mode","Betriebsmodus"],
  ["outdoor","Temperatura zewnętrzna","Outdoor temperature","Außentemperatur"],
  ["supply","Zasilanie","Supply temperature","Vorlauftemperatur"],
  ["return","Powrót","Return temperature","Rücklauftemperatur"],
  ["flow","Przepływ","Water flow","Durchfluss"],
  ["frequency","Sprężarka","Compressor","Verdichter"],
  ["fan","Wentylator","Fan","Lüfter"],
  ["high_pressure","Wysokie ciśnienie","High pressure","Hochdruck"],
  ["low_pressure","Niskie ciśnienie","Low pressure","Niederdruck"],
  ["power","Pobór mocy","Electrical power","Elektrische Leistung"],
  ["thermal_power","Moc cieplna","Heat output","Wärmeleistung"],
  ["cop","COP","COP","COP"],["defrost","Odszranianie","Defrost","Abtauung"],
  ["compressor_on","Praca sprężarki"],["pump_on","Pompa obiegowa"],["heater","Grzałka"],
  ["frequency_target","Częstotliwość zadana"],["pmv","Otwarcie PMV"],
  ["coil","Temperatura wymiennika (T3)"],["discharge","Temperatura tłoczenia (Tp)"],
  ["suction","Temperatura ssania (Th)"],["gas","Temperatura przewodu gazowego (T2B)"],
  ["liquid","Temperatura przewodu ciekłego (T2)"],["delta","Różnica temperatur"],
  ["quiet","Tryb cichy"],["eco","ECO"],["alarm","Alarm","Alarm","Alarm"],
];
const hppFixedPumpEntities=entities=>({...entities,...Object.fromEntries(
  Object.values(pumpKeys).map(key=>[key,typeof entities?.[key]==="string"?entities[key]:""]))});

class HeatPumpPanel extends HTMLElement {
  static getStubConfig(hass){
    // Called once by the HA card picker. HA saves these IDs with the card.
    const defaults=hppDetectPumpEntities(hass,{auto_entities:true,entities:{}});
    return {language:"auto",auto_entities:false,entities:hppFixedPumpEntities(defaults.entities)};
  }
  static getConfigElement(){return create("heatpump-panel-editor");}
  setConfig(config){
    this.config={...config,entities:{...config.entities}};
    if(!this.shadowRoot)this.attachShadow({mode:"open"});
    this.render();
  }
  set hass(value){
    const before=this._hass;this._hass=value;
    if(!this.config)return;
    if(before?.language!==value?.language)this.render();
    else if(this.widget)this.widget.hass=value;
  }
  getGridOptions(){return {columns:12,rows:"auto"};}
  getCardSize(){return 6;}
  get t(){return translator(language(this.config,this._hass));}
  details(id){
    if(!id)return;
    if(this.widget?.zoomDialog?.open)this.widget.zoomDialog.close();
    this.dispatchEvent(new CustomEvent("hass-more-info",{
      detail:{entityId:id,view:"history",tab:"history"},bubbles:true,composed:true,
    }));
  }
  render(){
    const style=create("style",`
      :host{display:block;min-width:0;container:heatpump-panel / inline-size}
      ha-card{padding:16px} h2{margin:0 0 12px;font-size:20px}
      ha-card.pump-overview{--ha-card-background:#0d1b25;--primary-text-color:#edf4fa;--secondary-text-color:#b9c9d6;background:#0d1b25;color:#edf4fa;box-shadow:none}
      button{color:inherit;font:inherit;cursor:pointer;background:var(--secondary-background-color);border:1px solid var(--divider-color);border-radius:8px;padding:8px 10px}
    `);
    const card=create("ha-card");card.classList.add("pump-overview");
    card.append(create("h2","HeatPump Panel"));
    const content=create("section"),entities=this.config.entities??{};
    if(!Object.values(pumpKeys).some(key=>!!entities[key]))content.append(create("p",this.t("Otwórz edytor i zapisz domyślne encje.")));
    const el=this.widget=create("hpp-pump-view");
    el.inspect=id=>this.details(id);
    el.setConfig({t:this.t,locale:language(this.config,this._hass),pokaz_grzalke:this.config.show_heater,
      marka:this.config.show_logo===false?"none":"york",
      encje:Object.fromEntries(Object.entries(pumpKeys).map(([key,field])=>[key,entities[field]]))});
    content.append(el);card.append(content);this.shadowRoot.replaceChildren(style,card);
    el.hass=this._hass??{states:{}};
  }
}

class HeatPumpParameters extends HeatPumpPanel {
  static getStubConfig(hass){
    const config=super.getStubConfig(hass);
    return {...config,entities:Object.fromEntries(hppParameterFields.map(({key})=>[key,config.entities[key]]))};
  }
  static getConfigElement(){return create("heatpump-parameters-editor");}
  getCardSize(){return 4;}
  render(){
    const style=create("style",`
      :host{display:block;min-width:0}
      ha-card{padding:16px;--ha-card-background:#0d1b25;--primary-text-color:#edf4fa;--secondary-text-color:#b9c9d6;background:#0d1b25;color:#edf4fa;box-shadow:none}
      h2{margin:0 0 8px;font:600 18px/1.3 system-ui}
    `);
    const card=create("ha-card");card.append(create("h2",this.t("Parametry pompy")));
    const entities=this.config.entities??{};
    if(!hppParameterFields.some(({key})=>!!entities[key]))card.append(create("p",this.t("Otwórz edytor i zapisz domyślne encje.")));
    const el=this.widget=create("hpp-pump-parameters-view");
    el.inspect=id=>this.details(id);
    el.setConfig({t:this.t,locale:language(this.config,this._hass),entities});
    card.append(el);this.shadowRoot.replaceChildren(style,card);el.hass=this._hass??{states:{}};
  }
}

class HeatPumpPanelEditor extends HTMLElement {
  get fields(){return pumpFields;}
  get displayOptions(){return [
    {name:"show_heater",selector:{boolean:{}}},{name:"show_logo",default:true,selector:{boolean:{}}},
  ];}
  setConfig(config){this.config={...config,entities:{...config.entities}};this.update();}
  set hass(hass){
    const before=this._hass;this._hass=hass;
    if(!this.form||before?.language!==hass.language)this.update();
    else this.form.hass=hass;
  }
  disconnectedCallback(){this.defaultsTicket=null;this.busy=false;}
  publish(){
    this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this.config},bubbles:true,composed:true}));
  }
  async useDefaults(){
    if(this.busy||!this.config||!this._hass)return;
    this.busy=true;this.message="Wczytywanie domyślnych encji…";this.update();
    const ticket=this.defaultsTicket={};
    const connection=this._hass.connection??this._hass;
    const registry=await hppLoadPumpRegistry(this._hass,true);
    if(this.defaultsTicket!==ticket)return;
    if((this._hass.connection??this._hass)!==connection){
      this.busy=false;this.message="Połączenie HA zmieniło się. Spróbuj ponownie.";this.update();return;
    }
    // Explicit user action: fill empty fields, never overwrite a configured ID.
    const existing=Object.fromEntries(Object.entries(this.config.entities??{}).filter(([,id])=>!!id));
    const defaults=hppDetectPumpEntities(this._hass,{...this.config,auto_entities:true,entities:existing},registry);
    if(defaults.ambiguousDevice){
      this.message="Znaleziono kilka pomp. Wybierz urządzenie.";
    }else if(!Object.values(pumpKeys).some(key=>!!defaults.entities[key])){
      this.message="Nie znaleziono domyślnych encji. Wybierz je ręcznie.";
    }else{
      this.config={...this.config,auto_entities:false,entities:hppFixedPumpEntities(defaults.entities)};
      this.message=defaults.ambiguousFields.length?"Domyślne encje wpisane. Uzupełnij niejednoznaczne pola i kliknij Zapisz.":"Domyślne encje wpisane. Kliknij Zapisz.";
      this.publish();
    }
    this.busy=false;this.update();
  }
  update(){
    if(!this.config||!this._hass)return;
    const lang=language(this.config,this._hass),tr=translator(lang),idx=1+languages.indexOf(lang);
    if(!this.form){
      this.status=create("p");this.form=create("ha-form");
      this.form.addEventListener("value-changed",event=>{
        const data=event.detail.value;
        const editable=new Set(this.fields.map(([key])=>key));
        const hidden=Object.fromEntries(Object.entries(this.config.entities??{}).filter(([key])=>!editable.has(key)));
        this.config={...this.config,...data,auto_entities:false,entities:hppFixedPumpEntities({...hidden,...data.entities})};
        this.message=null;this.update();this.publish();
      });
      this.defaultsButton=create("button");this.defaultsButton.type="button";
      this.defaultsButton.onclick=()=>this.useDefaults();
      this.append(this.status,this.form,this.defaultsButton);
    }
    this.status.textContent=tr(this.message??"Encje są zapisane w konfiguracji karty. Aktualizacja HACS ich nie zmienia.");
    this.defaultsButton.textContent=tr("Wpisz domyślne encje do pustych pól");
    this.defaultsButton.disabled=!!this.busy;
    this.form.hass=this._hass;
    this.form.data={...this.config,language:this.config.language??"auto",entities:this.config.entities??{}};
    this.form.schema=[
      {name:"language",selector:{select:{options:[{value:"auto",label:tr("Język Home Assistant")},{value:"pl",label:"Polski"},{value:"en",label:"English"},{value:"de",label:"Deutsch"}]}}},
      ...this.displayOptions,
      {name:"device_id",selector:{device:{}}},
      {name:"entities",type:"expandable",title:tr("Przypisane encje"),schema:this.fields.map(([name])=>({name,selector:{entity:{}}}))},
    ];
    const labels=Object.fromEntries(this.fields.map(field=>[field[0],field[idx]??tr(field[1])]));
    this.form.computeLabel=({name})=>labels[name]??tr(({language:"Język",show_heater:"Pokaż grzałkę",show_logo:"Pokaż logo",device_id:"Urządzenie do uzupełnienia domyślnych encji (opcjonalne)"})[name]??name);
  }
}
class HeatPumpParametersEditor extends HeatPumpPanelEditor {
  get fields(){return hppParameterFields.map(({key})=>pumpFields.find(field=>field[0]===key));}
  get displayOptions(){return [];}
}
if(!customElements.get("hpp-pump-view"))customElements.define("hpp-pump-view",PumpView);
if(!customElements.get("hpp-pump-parameters-view"))customElements.define("hpp-pump-parameters-view",PumpParametersView);
if(!customElements.get("heatpump-panel-editor"))customElements.define("heatpump-panel-editor",HeatPumpPanelEditor);
if(!customElements.get("heatpump-parameters-editor"))customElements.define("heatpump-parameters-editor",HeatPumpParametersEditor);
if(!customElements.get("heatpump-panel")){
  customElements.define("heatpump-panel",HeatPumpPanel);
  window.customCards??=[];
  window.customCards.push({type:"heatpump-panel",name:"HeatPump Panel",version:HPP_VERSION,description:"Pump overview · PL / EN / DE"});
}
if(!customElements.get("heatpump-parameters")){
  customElements.define("heatpump-parameters",HeatPumpParameters);
  window.customCards??=[];
  window.customCards.push({type:"heatpump-parameters",name:"Parametry pompy",version:HPP_VERSION,description:"Parametry pompy pod schematem · PL / EN / DE"});
}
