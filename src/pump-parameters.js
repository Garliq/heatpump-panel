// SPDX-License-Identifier: GPL-3.0-only
// One open parameter table, arranged to sit below the pump diagram.
const hppParameterGroups=[
  {label:"Moc i sprawność",className:"energy",fields:[
    {key:"power",label:"Pobór mocy",icon:"power",color:"#ffca65",unit:"kW"},
    {key:"thermal_power",label:"Moc cieplna",icon:"thermal",color:"#ffaf55",unit:"kW"},
    {key:"cop",label:"COP",icon:"cop",color:"#77deea",unit:""},
  ]},
  {label:"Obieg wody",className:"water",fields:[
    {key:"supply",label:"Zasilanie",icon:"supply",color:"#ff7665",unit:"°C"},
    {key:"return",label:"Powrót",icon:"return",color:"#6bd1fa",unit:"°C"},
    {key:"flow",label:"Przepływ wody",icon:"flow",color:"#77deea",unit:"m³/h"},
    {key:"delta",label:"Różnica temperatur",icon:"delta",color:"#c7adef",unit:"K"},
    {key:"pump_on",label:"Pompa obiegowa",icon:"pump",color:"#77deea",words:["Aktywna","Nieaktywna"]},
    {key:"heater",label:"Grzałka elektryczna",icon:"heater",color:"#ffca65",words:["Aktywna","Nieaktywna"]},
  ]},
  {label:"Sprężarka i ciśnienia",className:"compressor",fields:[
    {key:"compressor_on",label:"Praca sprężarki",icon:"compressor",color:"#c7adef",words:["Aktywna","Nieaktywna"]},
    {key:"frequency",label:"Sprężarka",icon:"compressor",color:"#c7adef",unit:"Hz",zeroInactive:true},
    {key:"high_pressure",label:"Wysokie ciśnienie",icon:"high",color:"#ff7665",unit:"kPa"},
    {key:"low_pressure",label:"Niskie ciśnienie",icon:"low",color:"#6bd1fa",unit:"kPa"},
  ]},
  {label:"Wentylator i tryby",className:"modes",fields:[
    {key:"fan",label:"Wentylator",icon:"fan",color:"#8ccfe9",unit:"obr./min",zeroInactive:true},
    {key:"defrost",label:"Odszranianie",icon:"defrost",color:"#77deea",words:["Aktywne","Nieaktywne"]},
    {key:"eco",label:"ECO",icon:"eco",color:"#83df4c",words:["Aktywny","Nieaktywny"]},
    {key:"quiet",label:"Tryb cichy",icon:"quiet",color:"#c3ceda",words:["Aktywny","Nieaktywny"]},
  ]},
];
const hppParameterFields=hppParameterGroups.flatMap(group=>group.fields);
class PumpParametersView extends HTMLElement {
  setConfig(config){
    this.cfg=config;
    if(!this.shadowRoot)this.attachShadow({mode:"open"});
    this.shadowRoot.innerHTML=`<style>
      :host{display:block;min-width:0;container:pump-parameters / inline-size;color:#edf4fa;font:12px/1.35 system-ui}
      *{box-sizing:border-box}
      .group{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}
      .energy{grid-template-columns:repeat(3,minmax(0,1fr))}
      .group:not(:last-child){border-bottom:1px solid #425d6b}
      .reading{display:grid;grid-template-columns:24px minmax(0,1fr);align-items:center;gap:10px;min-width:0;min-height:54px;padding:8px 10px;border:0;border-radius:0;background:transparent;color:inherit;text-align:start;font:inherit;cursor:pointer}
      .copy{display:grid;gap:3px;min-width:0}
      .label{font-size:11px;line-height:1.3;color:#b9d8e9;overflow-wrap:anywhere}
      .value{display:flex;align-items:center;gap:7px;min-width:0;font-size:12px;line-height:1.35;font-weight:500;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
      .pc-icon{display:block;width:24px;height:24px;flex:none}
      .water .reading:nth-child(-n+4){border-bottom:1px solid #425d6b}
      .water .reading:nth-child(n+5){grid-column:span 2}
      .state .value::before{content:"";flex:none;width:6px;height:6px;border-radius:50%;background:#89959e}
      [data-status="active"] .value::before{background:#83df4c}
      [data-status="unknown"].state .value::before{width:7px;height:1px;border-radius:0}
      [data-status="inactive"] .pc-icon [stroke],[data-status="unknown"] .pc-icon [stroke]{stroke:currentColor}
      .reading:disabled{opacity:1;cursor:default}
      .reading:not(:disabled):hover .value{color:#8ce7f1}
      .reading:focus-visible{outline:2px solid #91dfff;outline-offset:-2px}
      @container pump-parameters (max-width:620px){
        .group{grid-template-columns:repeat(2,minmax(0,1fr))}
        .energy{grid-template-columns:repeat(3,minmax(0,1fr))}
        .water .reading:nth-child(n+5){grid-column:auto}
        .compressor .reading:nth-child(-n+2),.modes .reading:nth-child(-n+2){border-bottom:1px solid #425d6b}
        .reading{gap:8px;padding:8px 6px}
      }
      @container pump-parameters (max-width:280px){
        .group{grid-template-columns:minmax(0,1fr)}
        .group .reading:not(:last-child){border-bottom:1px solid #425d6b}
      }
    </style>`;
    this.nodes=new Map();
    for(const group of hppParameterGroups){
      const container=document.createElement("div");
      container.className="group "+group.className;
      container.setAttribute("role","group");container.setAttribute("aria-label",config.t(group.label));
      for(const field of group.fields){
        const button=document.createElement("button");button.type="button";
        button.className="reading"+(field.words?" state":"");button.dataset.key=field.key;
        button.innerHTML=hppPumpIcon(field.icon,field.color)+'<span class="copy"><span class="label"></span><span class="value"></span></span>';
        button.querySelector(".label").textContent=config.t(field.label);
        button.onclick=()=>this.inspect?.(this.cfg.entities?.[field.key]);
        container.append(button);this.nodes.set(field.key,button);
      }
      this.shadowRoot.append(container);
    }
    this.render();
  }
  set hass(value){this.h=value;this.render();}
  state(key){return this.h?.states?.[this.cfg.entities?.[key]];}
  number(key){
    const raw=this.state(key)?.state;
    if(raw==null||String(raw).trim()==="")return null;
    const value=Number(raw);
    return Number.isFinite(value)&&(!["supply","return"].includes(key)||value!==255)?value:null;
  }
  format(value,unit){
    return value==null?"—":value.toLocaleString(this.cfg.locale,{maximumFractionDigits:2})+(unit?" "+unit:"");
  }
  render(){
    if(!this.cfg||!this.nodes)return;
    for(const field of hppParameterFields){
      const node=this.nodes.get(field.key),state=this.state(field.key);
      let value,status,color=field.color;
      node.removeAttribute("title");
      if(field.words){
        status=state?.state==="on"?"active":state?.state==="off"?"inactive":"unknown";
        value=this.cfg.t(status==="active"?field.words[0]:status==="inactive"?field.words[1]:"Brak danych");
      }else{
        let numeric=this.number(field.key);
        if(field.key==="power"&&numeric!=null){
          const unit=String(state?.attributes?.unit_of_measurement??"").trim().toLowerCase();
          numeric=unit==="w"?numeric/1000:unit==="kw"?numeric:null;
        }
        if(field.key==="delta"&&!this.cfg.entities?.delta){
          const supply=this.number("supply"),back=this.number("return");
          numeric=supply==null||back==null?null:supply-back;
          node.title=this.cfg.t("Wartość wyliczona z zasilania i powrotu");
        }
        status=numeric==null?"unknown":field.zeroInactive&&numeric===0?"inactive":"measured";
        value=this.format(numeric,this.cfg.t(field.unit));
      }
      if(status==="inactive"||status==="unknown")color="#89959e";
      node.dataset.status=status;node.querySelector(".pc-icon").style.color=color;
      node.querySelector(".value").textContent=value;
      node.disabled=!(this.cfg.entities?.[field.key]&&state);
    }
  }
}
