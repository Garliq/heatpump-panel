// York ESPHome field profile. No installation-specific entity IDs or exports.
const hppPumpRules = {
  mode:["sensor",[],["rzeczywisty_tryb_pracy","operating_mode"]],
  outdoor:["sensor",["°c"],["temperatura_zewnetrzna","outdoor_temperature"]],
  supply:["sensor",["°c"],["temperatura_wody_na_zasilaniu","water_outlet_temperature"]],
  return:["sensor",["°c"],["temperatura_wody_na_powrocie","water_inlet_temperature"]],
  flow:["sensor",["m³/h","m3/h"],["przeplyw_wody","water_flow"]],
  frequency:["sensor",["hz"],["czestotliwosc_pracy_sprezarki","compressor_operating_frequency"]],
  frequency_target:["sensor",["hz"],["docelowa_czestotliwosc_sprezarki","compressor_target_frequency"]],
  fan:["sensor",["r/min","rpm","obr./min","obr/min"],["predkosc_wentylatora","fan_speed"]],
  high_pressure:["sensor",["kpa"],["wysokie_cisnienie_jednostki_zewnetrznej","outdoor_unit_high_pressure"]],
  low_pressure:["sensor",["kpa"],["niskie_cisnienie_jednostki_zewnetrznej","outdoor_unit_low_pressure"]],
  power:["sensor",["w","kw"],["licznik_moc_czynna_calkowita","power_meter_active_power_total"]],
  thermal_power:["sensor",["kw"],["moc_modulu_hydraulicznego","ability_of_hydraulic_module"]],
  cop:["sensor",["","cop"],["wspolczynnik_cop","coefficient_of_performance"]],
  defrost:["binary_sensor",[],["stan_1_odszranianie","status_bit_1_defrosting"]],
  compressor_on:["binary_sensor",[],["sprezarka_pracuje","compressor_running"]],
  pump_on:["binary_sensor",[],["wyjscie_obciazenia_pompa_obiegowa_wewnetrzna_pump_i","load_output_internal_circulation_pump_pump_i"]],
  heater:["binary_sensor",[],["wyjscie_grzalki_elektrycznej_ibh_1","load_output_electric_heater_ibh1"]],
  pmv:["sensor",["%"],["otwarcie_pmv","pmv_openness"]],
  coil:["sensor",["°c"],["temperatura_skraplacza_t3","condenser_temperature_t3"]],
  discharge:["sensor",["°c"],["temperatura_tloczenia","discharge_temperature"]],
  // Return-air temperature has not been confirmed to be suction temperature Th.
  // Do not infer this field from that source. An explicit selection still works.
  suction:["sensor",["°c"],[]],
  gas:["sensor",["°c"],["temperatura_czynnika_po_stronie_gazowej_t2b","refrigerant_gas_side_temperature_t2b"]],
  liquid:["sensor",["°c"],["temperatura_czynnika_po_stronie_cieklej_t2","refrigerant_liquid_side_temperature_t2"]],
  delta:["sensor",["°c","k"],["delta_temperatury_wody","water_temperature_delta"]],
  quiet:["switch",[],["tryb_cichy","function_setting_silent_mode"]],
  eco:["switch",[],["tryb_eco","function_setting_eco_mode"]],
  alarm:["binary_sensor",[],["wyjscie_obciazenia_alarm","load_output_alarm"]],
};
const hppPumpNormalize = value => String(value??"").replace(/ł/g,"l").replace(/Ł/g,"L")
  .normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"");
const hppPumpUnit = value => String(value??"").toLowerCase().replace(/\s/g,"");
const hppPumpRegistryCache = new WeakMap();
function hppLoadPumpRegistry(hass, refresh=false){
  const key=hass?.connection??hass;
  if(!key||!hass?.callWS)return Promise.resolve([]);
  if(refresh)hppPumpRegistryCache.delete(key);
  if(!hppPumpRegistryCache.has(key))hppPumpRegistryCache.set(key,
    Promise.resolve().then(()=>hass.callWS({type:"config/entity_registry/list"}))
      .then(rows=>Array.isArray(rows)?rows:[]).catch(()=>[]));
  return hppPumpRegistryCache.get(key);
}
function hppDetectPumpEntities(hass, config={}, registry=[]){
  const explicit=config.entities??{}, result={...explicit};
  const empty={entities:result,automatic:{},device:null,ambiguousDevice:false,ambiguousFields:[]};
  if(config.auto_entities===false||!hass?.states)return empty;
  const records=new Map(Object.entries(hass.entities??{}).map(([id,row])=>[row.entity_id??id,row]));
  for(const row of registry)records.set(row.entity_id,{...records.get(row.entity_id),...row});
  const groups=new Map(), locations=new Map();
  for(const [id,state] of Object.entries(hass.states)){
    const record=records.get(id)??{};
    if(record.disabled_by)continue;
    const domain=id.split(".")[0], objectId=hppPumpNormalize(id.slice(id.indexOf(".")+1));
    const descriptions=[objectId,record.original_name,record.unique_id,state.attributes?.friendly_name].filter(Boolean).map(hppPumpNormalize);
    for(const [field,[wantedDomain,units,aliases]] of Object.entries(hppPumpRules)){
      if(domain!==wantedDomain||!aliases.length||units.length&&!units.includes(hppPumpUnit(state.attributes?.unit_of_measurement)))continue;
      let score=0, prefix="";
      for(const alias of aliases){
        const key=hppPumpNormalize(alias);
        for(const description of descriptions){
          if(description===key)score=Math.max(score,3);
          else if(description.endsWith("_"+key))score=Math.max(score,2);
        }
        if(objectId.endsWith("_"+key))prefix=objectId.slice(0,-key.length-1);
      }
      if(!score)continue;
      const group=record.device_id?"device:"+record.device_id:prefix?"prefix:"+prefix:null;
      if(!group)continue;
      locations.set(id,group);
      if(!groups.has(group))groups.set(group,{device:record.device_id??null,fields:new Map()});
      const fields=groups.get(group).fields;
      if(!fields.has(field))fields.set(field,[]);
      fields.get(field).push({id,score});
    }
  }
  let selected=config.device_id?"device:"+config.device_id:null;
  if(!selected){
    const anchors=["mode","supply","return","frequency","flow"].map(key=>locations.get(explicit[key])).filter(Boolean);
    const unique=[...new Set(anchors)];
    if(unique.length===1)selected=unique[0];
  }
  if(!selected){
    const suitable=[...groups].filter(([,group])=>group.fields.size>=4&&
      ["frequency","flow","high_pressure","low_pressure","pmv"].some(key=>group.fields.has(key)));
    if(suitable.length>1)return {...empty,ambiguousDevice:true};
    selected=suitable[0]?.[0];
  }
  const group=groups.get(selected);
  if(!group)return empty;
  const automatic={}, ambiguousFields=[];
  for(const [field,candidates] of group.fields){
    if(Object.hasOwn(explicit,field))continue; // Includes an intentionally empty field.
    const best=Math.max(...candidates.map(candidate=>candidate.score));
    const ids=[...new Set(candidates.filter(candidate=>candidate.score===best).map(candidate=>candidate.id))];
    if(ids.length===1)automatic[field]=ids[0];
    else ambiguousFields.push(field);
  }
  const counts=new Map();
  for(const id of Object.values(automatic))counts.set(id,(counts.get(id)??0)+1);
  for(const [field,id] of Object.entries(automatic))if(counts.get(id)>1){delete automatic[field];ambiguousFields.push(field);}
  return {entities:{...automatic,...explicit},automatic,device:group.device,ambiguousDevice:false,ambiguousFields};
}
function hppCreatePumpResolver(){
  let cached=null;
  return {
    invalidate(){cached=null;},
    resolve(hass,config,registry){
      const key=JSON.stringify([config.auto_entities!==false,config.device_id??null,config.entities??{}]);
      const count=Object.keys(hass?.states??{}).length, now=Date.now();
      if(cached&&cached.key===key&&cached.count===count&&cached.registry===registry&&
          cached.entities===hass?.entities&&now-cached.at<15000)return cached.value;
      const value=hppDetectPumpEntities(hass,config,registry);
      cached={key,count,registry,entities:hass?.entities,at:now,value};return value;
    },
  };
}
