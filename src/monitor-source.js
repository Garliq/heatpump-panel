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
const hppManualConfig=config=>{
  const {auto_entities,device_id,...manual}=config;
  return {...manual,entities:{...config.entities}};
};
const hppCardStyle=`
  :host{display:block;min-width:0}
  ha-card{display:block;box-sizing:border-box;height:auto;padding:16px;overflow:visible;--ha-card-background:#0d1b25;--primary-text-color:#edf4fa;--secondary-text-color:#b9c9d6;background:#0d1b25;color:#edf4fa;box-shadow:none}
  h2{flex:none;margin:0 0 12px;font:600 18px/1.3 system-ui;overflow-wrap:anywhere}
  .card-content{display:block;overflow:visible}
  .hint{margin:0 0 12px;font:12px/1.4 system-ui}
  button{color:inherit;font:inherit;cursor:pointer;background:var(--secondary-background-color);border:1px solid var(--divider-color);border-radius:8px;padding:8px 10px}
`;

class HeatPumpPanel extends HTMLElement {
  static getStubConfig(){
    return {title:"HeatPump Panel",language:"auto",entities:hppFixedPumpEntities({})};
  }
  static getConfigElement(){return create("heatpump-panel-editor");}
  get defaultTitle(){return "HeatPump Panel";}
  get cardTitle(){return typeof this.config.title==="string"?this.config.title.trim():this.defaultTitle;}
  setConfig(config){
    this.config=hppManualConfig(config);
    if(!this.shadowRoot)this.attachShadow({mode:"open"});
    this.render();
  }
  set hass(value){
    const before=this._hass;this._hass=value;hppUpdateCatalog(value?.language);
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
    const style=create("style",hppCardStyle);
    const card=create("ha-card");card.classList.add("pump-overview");
    if(this.cardTitle)card.append(create("h2",this.cardTitle));
    const content=create("section"),entities=this.config.entities??{};
    content.className="card-content";
    if(!Object.values(pumpKeys).some(key=>!!entities[key])){const hint=create("p",this.t("Wybierz encje w edytorze karty"));hint.className="hint";card.append(hint);}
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
  static getStubConfig(){
    return {title:"Parametry pompy",language:"auto",entities:Object.fromEntries(hppParameterFields.map(({key})=>[key,""]))};
  }
  static getConfigElement(){return create("heatpump-parameters-editor");}
  get defaultTitle(){return this.t("Parametry pompy");}
  render(){
    const style=create("style",hppCardStyle);
    const card=create("ha-card");if(this.cardTitle)card.append(create("h2",this.cardTitle));
    const entities=this.config.entities??{};
    if(!hppParameterFields.some(({key})=>!!entities[key])){const hint=create("p",this.t("Wybierz encje w edytorze karty"));hint.className="hint";card.append(hint);}
    const content=create("section");content.className="card-content";
    const el=this.widget=create("hpp-pump-parameters-view");
    el.inspect=id=>this.details(id);
    el.setConfig({t:this.t,locale:language(this.config,this._hass),entities});
    content.append(el);card.append(content);this.shadowRoot.replaceChildren(style,card);el.hass=this._hass??{states:{}};
  }
}

class HeatPumpPanelEditor extends HTMLElement {
  get fields(){return pumpFields.filter(([key])=>!["power","thermal_power","cop"].includes(key));}
  get displayOptions(){return [
    {name:"show_heater",selector:{boolean:{}}},{name:"show_logo",default:true,selector:{boolean:{}}},
  ];}
  get defaultTitle(){return "HeatPump Panel";}
  setConfig(config){this.config=hppManualConfig(config);this.update();}
  set hass(hass){
    const before=this._hass;this._hass=hass;
    if(!this.form||before?.language!==hass.language)this.update();
    else this.form.hass=hass;
  }
  publish(){
    this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this.config},bubbles:true,composed:true}));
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
        this.config={...this.config,...data,entities:hppFixedPumpEntities({...hidden,...data.entities})};
        this.update();this.publish();
      });
      this.append(this.status,this.form);
    }
    this.status.textContent=tr("Wybierz encje ręcznie. Zapisane przypisania pozostają stałe.");
    this.form.hass=this._hass;
    this.form.data={...this.config,title:this.config.title??this.defaultTitle,language:this.config.language??"auto",entities:this.config.entities??{}};
    this.form.schema=[
      {name:"title",selector:{text:{}}},
      {name:"language",selector:{select:{options:[{value:"auto",label:tr("Język Home Assistant")},{value:"pl",label:"Polski"},{value:"en",label:"English"},{value:"de",label:"Deutsch"}]}}},
      ...this.displayOptions,
      {name:"entities",type:"expandable",title:tr("Przypisane encje"),schema:this.fields.map(([name])=>({name,selector:{entity:{}}}))},
    ];
    const labels=Object.fromEntries(this.fields.map(field=>[field[0],field[idx]??tr(field[1])]));
    this.form.computeLabel=({name})=>labels[name]??tr(({title:"Tytuł karty",language:"Język",show_heater:"Pokaż grzałkę",show_logo:"Pokaż logo"})[name]??name);
  }
}
class HeatPumpParametersEditor extends HeatPumpPanelEditor {
  get defaultTitle(){return translator(language(this.config,this._hass))("Parametry pompy");}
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
  window.customCards.push({type:"heatpump-panel",name:"HeatPump Panel",version:HPP_VERSION,description:"Schemat pompy, legenda i historia HA · ręczne encje · PL / EN / DE"});
}
if(!customElements.get("heatpump-parameters")){
  customElements.define("heatpump-parameters",HeatPumpParameters);
  window.customCards??=[];
  window.customCards.push({type:"heatpump-parameters",name:"Parametry pompy",version:HPP_VERSION,description:"17 odczytów i stanów, w tym moc i COP · ręczne encje · PL / EN / DE"});
}
