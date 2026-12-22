const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const source=fs.readFileSync(path.join(__dirname,"..","heatpump-panel.js"),"utf8");
const elements=new Map();
const ctx=vm.createContext({HTMLElement:class {},window:{},customElements:{get:name=>elements.get(name),define:(name,cls)=>elements.set(name,cls)}});
vm.runInContext(source,ctx);
const value=js=>JSON.parse(JSON.stringify(vm.runInContext(js,ctx)));
test("registers exactly one Lovelace card and bundles no fixed entity IDs or write calls",()=>{
  assert.equal(ctx.window.customCards[0].type,"heatpump-panel");
  assert.doesNotMatch(source,/(callService|hass-more-info|cwu\/save|cwu\/entities)\b/);
  assert.doesNotMatch(source,/(sensor|binary_sensor|switch|number)\.(sterownik_|serwerownia_|cwu_|pc_)/);
});
test("does not count the same energy twice when short and hourly statistics overlap",()=>{
  assert.deepEqual(value("statPoints([{start:0,end:3600000,change:7}],[{start:0,end:300000,change:2},{start:3600000,end:3900000,change:1},{start:3900000,end:4200000,change:3}],0,4000000).map(v=>v.change)"),[7,1]);
});
test("uses HA timezone and respects the DST gap",()=>{
  assert.equal(value(`wallEpoch("2026-03-29T02:05","Europe/Warsaw")`),null);
  assert.deepEqual(value(`presetRange({preset:"today"}, Date.UTC(2026,2,29,12),"Europe/Warsaw")`),{start:Date.UTC(2026,2,28,23),end:Date.UTC(2026,2,29,22)});
  assert.equal(value(`presetRange({preset:"month"}, Date.UTC(2026,11,29),"Europe/Warsaw").end`),Date.UTC(2026,11,31,23));
});
test("validates schedule and recognizes real device modes in three languages",()=>{
  assert.equal(value(`parseSchedule({state:'[{"day":"work","start":2411,"mode":"off"}]'})`),null);
  assert.equal(value(`parseSchedule({attributes:{rows:[{day:"work",start:"00:00",mode:"minimum",minimum:30,target:45}]}}).length`),1);
  assert.deepEqual(value(`["Grzanie","Cooling","Warmwasserbereitung"].map(modeKind)`),["heat","cool","dhw"]);
  assert.equal(value(`translator("de")("Wybór okresu")`),"Zeitraumauswahl");
});
