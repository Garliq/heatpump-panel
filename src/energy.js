const energyModes=[["heat","CO","#ef5350"],["dhw","CWU","#ffa726"],["cool","Chłodzenie","#42a5f5"],["idle","Postój","#78909c"],["other","Nieprzypisane","#9e9e9e"]];
const energyMetrics=[["energy","Zużycie"],["cost","Koszt z PV"],["pv","Z PV"],["saving","Oszczędność"]];
const energyFields=energyModes.flatMap(([k,label])=>energyMetrics.filter(([m])=>k!=="other"||m==="energy").map(([m,title])=>[k+"_"+m,title+" · "+label]));
const HOUR=3600000, FIVE=300000;
function statPoints(hours, recent, start, end){
  const normalize=(rows,step)=>[...new Map((rows??[]).filter(r=>Number.isFinite(r.start)&&Number.isFinite(r.change)&&r.start>=start&&(r.end??r.start+step)<=end).map(r=>[r.start,{...r,end:r.end??r.start+step}])).values()];
  const h=normalize(hours,HOUR);
  return [...h,...normalize(recent,FIVE).filter(r=>!h.some(x=>x.start<r.end&&x.end>r.start))].sort((a,b)=>a.start-b.start);
}
const svgNode=(name,attrs={},label)=>{
  const el=document.createElementNS("http://www.w3.org/2000/svg",name);
  for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
  if(label!=null)el.textContent=label;
  return el;
};
function drawLine(parent,pts,start,end,t){
  const visible=pts.filter(([x])=>x>=start&&x<=end);
  const before=pts.filter(([x])=>x<start).at(-1);
  if(before)visible.unshift([start,before[1]]);
  if(!visible.length){parent.textContent=t("Brak danych w wybranym okresie.");return;}
  const values=visible.map(p=>p[1]),min=Math.min(...values),max=Math.max(...values);
  const svg=svgNode("svg",{viewBox:"0 0 640 200",role:"img","aria-label":t("Historia")});
  const x=v=>35+(v-start)/(end-start)*590,y=v=>174-(v-min)/(max-min||1)*150;
  svg.append(svgNode("polyline",{points:visible.map(([a,b])=>x(a)+","+y(b)).join(" "),fill:"none",stroke:"#38bdf8","stroke-width":2}));
  const last=visible.at(-1);
  svg.append(svgNode("circle",{cx:x(last[0]),cy:y(last[1]),r:3,fill:"#38bdf8"}));
  svg.append(svgNode("text",{x:5,y:18,fill:"currentColor"},max),svgNode("text",{x:5,y:183,fill:"currentColor"},min));
  parent.append(svg);
}
class EnergyView{
  constructor(parent,hass,entities,t,locale,currency,zone){
    Object.assign(this,{entities,t,locale,currency,zone,hass});
    this.body=create("div");parent.append(this.body);
    this.format=new Intl.NumberFormat(locale,{minimumFractionDigits:2,maximumFractionDigits:2});
  }
  async load({start,end},refresh=true){
    const token=this.token={},t=this.t;
    const ids=[...new Set(energyFields.map(([k])=>this.entities[k]).filter(Boolean))];
    if(!ids.length){this.body.textContent=t("Wybierz encje w edytorze karty");return;}
    if(refresh)this.body.textContent=t("Wczytywanie statystyk…");
    const until=Math.min(end,Date.now());
    if(!(until>start)){this.body.textContent=t("Brak danych w wybranym okresie.");return;}
    // Recent and partial-hour samples are read at 5-minute resolution; complete
    // hourly buckets take precedence over overlapping short-term samples.
    const request=(period,a,b)=>a<b?this.hass.callWS({type:"recorder/statistics_during_period",start_time:new Date(a).toISOString(),end_time:new Date(b).toISOString(),statistic_ids:ids,period,types:["change"]}):Promise.resolve({});
    try{
      const tail=Math.max(start,Math.floor(until/HOUR)*HOUR-HOUR);
      const firstHour=Math.ceil(start/HOUR)*HOUR;
      const [hours,recent,edge]=await Promise.all([
        request("hour",firstHour,Math.floor(until/HOUR)*HOUR),
        request("5minute",tail,until),
        start<firstHour&&start<tail?request("5minute",start,Math.min(firstHour,tail,until)):{},
      ]);
      if(token!==this.token||!this.body.isConnected)return;
      const points=id=>id?statPoints(hours[id],[...(recent[id]??[]),...(edge[id]??[])],start,until):[];
      this.render(points,start,until);
    }catch{if(token===this.token)this.body.textContent=t("Nie udało się odczytać statystyk.");}
  }
  render(points,start,end){
    const t=this.t,f=this.format,chart=create("div");chart.className="chart";
    const active=energyModes.filter(([k])=>energyMetrics.some(([m])=>this.entities[k+"_"+m]));
    const plot=active.filter(([k])=>this.entities[k+"_energy"]);
    const step=HOUR*Math.max(1,Math.ceil((end-start)/HOUR/36)), bins=new Map();
    for(const [i,[k]] of plot.entries())for(const r of points(this.entities[k+"_energy"])){
      const n=Math.floor((r.start-start)/step);
      if(!bins.has(n))bins.set(n,Array(plot.length).fill(0));
      bins.get(n)[i]+=r.change;
    }
    chart.append(create("h3",t("Zużycie pompy według trybu")));
    if(bins.size){
      const peak=Math.max(0.01,...[...bins.values()].map(row=>row.reduce((a,b)=>a+Math.max(0,b),0)));
      const span=Math.max(1,Math.ceil((end-start)/step)), dx=560/span,y=v=>170-140*v/peak;
      const svg=svgNode("svg",{viewBox:"0 0 632 200",role:"img","aria-label":t("Zużycie pompy według trybu")+" (kWh)",fill:"currentColor","font-size":12});
      for(let i=0;i<=4;i++){const v=peak*i/4;svg.append(svgNode("path",{d:`M60 ${y(v)}H620`,stroke:"currentColor",opacity:.18}),svgNode("text",{x:54,y:y(v)+4,"text-anchor":"end"},f.format(v)));}
      for(const [x,row] of bins){
        let acc=0;
        row.forEach((v,i)=>{if(v<=0)return;acc+=v;const bar=svgNode("rect",{x:61+x*dx,y:y(acc),width:Math.max(1,dx-2),height:v/peak*140,fill:plot[i][2]});bar.append(svgNode("title",{},t(plot[i][1])+": "+f.format(v)+" kWh"));svg.append(bar);});
      }
      const date=new Intl.DateTimeFormat(this.locale,{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",timeZone:this.zone});
      svg.append(svgNode("text",{x:60,y:192},date.format(start)),svgNode("text",{x:620,y:192,"text-anchor":"end"},date.format(end)));
      chart.append(svg);
      const legend=create("div");for(const [,label,color] of plot){const p=create("span","● "+t(label)+"  ");p.style.color=color;legend.append(p);}chart.append(legend);
    }else chart.append(create("p",t("Brak danych w wybranym okresie.")));
    const wrap=create("div");wrap.className="energy-table";
    const table=create("table"), head=create("tr"), tbody=create("tbody"),thead=create("thead");
    for(const [i,label] of ["Tryb","Zużycie","Koszt z PV","Koszt bez PV","Z PV","Oszczędność"].entries()){
      const h=create("th",t(label)+(i===1||i===4?" (kWh)":i&&this.currency?" ("+this.currency+")":""));h.scope="col";head.append(h);
    }
    thead.append(head);table.append(thead,tbody);wrap.append(table);
    const metricRows=active.map(([k,label])=>[label,energyMetrics.map(([m])=>{const data=points(this.entities[k+"_"+m]);return data.length?data.reduce((a,b)=>a+b.change,0):null;})]);
    const totals=energyMetrics.map(([metric],i)=>{
      const values=metricRows.filter((_,idx)=>metric==="energy"||active[idx][0]!=="other").map(([,row])=>row[i]);
      return values.length&&values.every(Number.isFinite)?values.reduce((a,b)=>a+b,0):null;
    });
    for(const [label,[e,c,p,s]] of [...metricRows,["Razem",totals]]){
      const row=create("tr"),h=create("th",t(label));h.scope="row";row.append(h);
      for(const value of [e,c,Number.isFinite(c)&&Number.isFinite(s)?c+s:null,p,s])row.append(create("td",Number.isFinite(value)?f.format(value):"—"));
      tbody.append(row);
    }
    this.body.replaceChildren(chart,create("h3",t("Bilans wybranego okresu")),wrap,create("small",t("Koszt bez PV = koszt z PV + oszczędność. — brak statystyk lub wyceny.")));
  }
}
