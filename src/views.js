// Read-only views adapted from the original YORK YKF cards.
const PumpView=(()=>{
const icons={
 power:'<path d="m14 2-10 12h7l-1 8 10-12h-7z"/>',
 cop:'<path d="M3 19a10 10 0 1 1 18 0M12 5v2M5.5 8l1.5 1.5M18.5 8 17 9.5M3 14h2M19 14h2M12 16l4-5"/><circle cx="12" cy="16" r="1.5"/>',
 thermal:'<rect x="1" y="4" width="13" height="16" rx="2.5"/><path d="M4 8h7M4 12h7M4 16h7"/><path d="M14 10h9m-3-3 3 3-3 3" stroke="#77deea"/><text x="15" y="21" fill="#77deea" stroke="none" font-family="system-ui" font-weight="600" font-size="5.5">kW</text>',
 heating:'<path d="m2 10 10-8 10 8M4 9v13h16V9M7 13h8a2 2 0 0 1 0 4H9a2 2 0 0 0 0 4h8"/>',
 outdoor:'<path d="M15 14V5a3 3 0 0 0-6 0v9a5 5 0 1 0 6 0M12 7v11"/><circle cx="12" cy="18" r="1"/>',
 supply:'<path d="M8 14V5a3 3 0 0 0-6 0v9a5 5 0 1 0 6 0M5 7v11M12 9h10M18 5l4 4-4 4"/><circle cx="5" cy="18" r="1"/>',
 return:'<path d="M8 14V5a3 3 0 0 0-6 0v9a5 5 0 1 0 6 0M5 7v11M12 9h10M16 5l-4 4 4 4"/><circle cx="5" cy="18" r="1"/>',
 flow:'<path d="M2 6c4-5 8 5 12 0s6 0 8-2M2 12c4-5 8 5 12 0s6 0 8-2M2 18c4-5 8 5 12 0s6 0 8-2"/>',
 compressor:'<circle cx="12" cy="11" r="8"/><path d="M4 10H1v3h3M20 10h3v3h-3M7 18l-1 4h4v-2M17 18l1 4h-4v-2"/><path d="M17.5 11.5a5.5 5.5 0 1 0-5.5 5.5 4 4 0 1 0-4-4 2.5 2.5 0 1 0 2.5-2.5 1 1 0 1 0 1 1" stroke-width="1.2"/><path d="M6 8a7 7 0 0 1 5-4m-2-1 2 1-1 2" stroke="#88efcf"/>',
 fan:'<circle cx="12" cy="12" r="10"/><path d="M10 10C7 6 9 2 12 3c3 1 2 5 1 8Z"/><path d="M10 10C7 6 9 2 12 3c3 1 2 5 1 8Z" transform="rotate(120 12 12)"/><path d="M10 10C7 6 9 2 12 3c3 1 2 5 1 8Z" transform="rotate(240 12 12)"/><circle cx="12" cy="12" r="2" fill="currentColor"/>',
 eco:'<path d="M4 19C0 8 10 3 21 3c0 12-6 18-14 14M3 22 17 7"/>',
 quiet:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14M2 2l20 20"/>',
 defrost:'<path d="M3 3h18v7l-4-3-3 4-4-4-4 3-3-3zM12 12c-1 2-4 4-4 6a4 4 0 0 0 8 0c0-2-3-4-4-6z"/>',
 pump:'<circle cx="12" cy="12" r="8"/><path d="M1 12h3M20 12h3m-13-5 7 5-7 5z"/>',
 heater:'<circle cx="1" cy="12" r=".7"/><path d="M2 12h1l2-4 3 8 3-8 3 8 2-4h2M22 3l-4 6h3l-2 5 5-7h-3z"/>',
 cooling:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M8 4l4 4 4-4M8 20l4-4 4 4M3 11l5-1-1-5M21 13l-5 1 1 5M3 13l5 1-1 5M21 11l-5-1 1-5"/>',
 dhw:'<rect x="6" y="2" width="12" height="20" rx="4"/><path d="M3 7h3M18 17h3M9 10c3-3 3 3 6 0M9 14c3-3 3 3 6 0"/>',
 standby:'<path d="M12 2v9M6 5a9 9 0 1 0 12 0"/>',
 unknown:'<circle cx="12" cy="12" r="10"/><path d="M9 8a3 3 0 1 1 5 2c-2 1-2 2-2 4M12 18v.1"/>',
 delta:'<path d="M8 14V5a3 3 0 0 0-6 0v9a5 5 0 1 0 6 0M5 7v11M12 12l5-9 5 9z"/><circle cx="5" cy="18" r="1"/>',
 high:'<path d="M3 20a10 10 0 1 1 18 0M12 4v2M5 8l1.5 1M19 8l-1.5 1M2 15h2M20 15h2M12 16l5-6"/><circle cx="12" cy="16" r="1.5"/>',
 low:'<path d="M3 20a10 10 0 1 1 18 0M12 4v2M5 8l1.5 1M19 8l-1.5 1M2 15h2M20 15h2M12 16l-4-4"/><circle cx="12" cy="16" r="1.5"/>',
 enlarge:'<path d="M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5"/>',
};
const icon=(name,color)=>`<svg class="pc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="color:${color}" aria-hidden="true" focusable="false">${icons[name]}</svg>`;
const template=`<style>
:host{display:block;min-width:0;container:pump-overview / inline-size}
#pc-cooling{background:transparent;color:#edf4fa;padding:0;font:12px/1.35 system-ui}
#pc-cooling *{box-sizing:border-box}
#pc-cooling figure{margin:12px auto;min-width:0;max-width:680px}
#pc-cooling svg{display:block;width:100%;height:auto}
#pc-cooling .pc-icon{width:24px;height:24px;flex:none}
#pc-cooling .pc-context{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));padding-bottom:6px;margin-bottom:6px;border-bottom:1px solid #425d6b}
#pc-cooling .pc-context button{display:grid;grid-template-columns:24px minmax(0,1fr);align-items:center;gap:8px;min-width:0;min-height:38px;margin:0;padding:4px 8px;text-align:start;border:0;border-radius:0;background:transparent;color:#edf4fa;font:inherit}
#pc-cooling .pc-context button+button{border-inline-start:1px solid #425d6b}
#pc-cooling .pc-context .pc-copy{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:4px;row-gap:2px}
#pc-cooling .pc-context [data-value]{font-size:12px;line-height:1.3;font-weight:500}
#pc-cooling .pc-context button:hover{background:transparent}
#pc-cooling .pc-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding-bottom:10px;border-bottom:1px solid #425d6b}
#pc-cooling .pc-metrics button,#pc-cooling .pc-mobile-readings button{position:relative;display:grid;grid-template-columns:24px minmax(0,1fr);align-items:center;gap:10px;min-width:0;min-height:48px;margin:0;padding:6px 12px;text-align:start;border:0;border-radius:0;background:transparent;color:#edf4fa;font:inherit}
#pc-cooling .pc-copy{display:grid;gap:3px;min-width:0}
#pc-cooling .pc-label{color:#c3ceda;font-size:11px;line-height:1.3;overflow-wrap:anywhere}
#pc-cooling .pc-metrics strong,#pc-cooling .pc-mobile-readings strong{font-size:12px;line-height:1.3;font-weight:500;font-variant-numeric:tabular-nums;white-space:nowrap}
#pc-cooling .pc-metrics button+button:before,#pc-cooling .pc-mobile-readings button:nth-child(odd):before{content:"";position:absolute;top:10px;bottom:10px;width:1px;background:#425d6b}
#pc-cooling .pc-metrics button+button:before{left:0}
#pc-cooling .pc-mobile-readings button:nth-child(odd):before{right:0}
#pc-cooling button:disabled{opacity:1;cursor:default}
#pc-cooling button:not(:disabled):hover{border-color:#9bbfce;background:#253846}
#pc-cooling .pc-metrics button:hover,#pc-cooling .pc-mobile-readings button:hover{background:transparent}
#pc-cooling .pc-metrics button:not(:disabled):hover strong,#pc-cooling .pc-mobile-readings button:not(:disabled):hover strong{color:#8ce7f1}
#pc-cooling button:focus-visible,#pc-cooling input:focus-visible{outline:2px solid #91dfff;outline-offset:3px}
#pc-cooling .pc-footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:12px}
#pc-cooling .pc-footer-actions{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:8px}
#pc-cooling .pc-footer button{margin:0;min-height:36px}
#pc-cooling .pc-number-switch{display:inline-flex;align-items:center;gap:8px;min-height:36px;padding:0;border:0;background:transparent;color:#edf4fa;font-size:12px;font-weight:600;cursor:pointer}
#pc-cooling .pc-number-switch input{appearance:none;position:relative;flex:none;width:34px;height:20px;border:1px solid #5b7788;border-radius:99px;background:#3c5664;margin:0;cursor:pointer}
#pc-cooling .pc-number-switch input:before{content:"";position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:#fff}
#pc-cooling .pc-number-switch input:checked{background:#087d9a}
#pc-cooling .pc-number-switch input:checked:before{left:16px}
#pc-cooling #pc-zoom-open{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:36px;padding:6px 10px;border:1px solid #27839a;border-radius:8px;background:#0d4757;color:#e9fbff;font:500 12px system-ui}
#pc-cooling #pc-zoom-open:hover{background:#115b6d}
#pc-cooling #pc-zoom-open .pc-icon{width:16px;height:16px}
#pc-cooling .pc-mobile-readings{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border-top:1px solid #425d6b}
#pc-cooling .pc-mobile-readings button{min-height:52px;padding:9px 12px;border-bottom:1px solid #425d6b}
#pc-cooling .pc-extra{margin-top:5px;border-top:1px solid #425d6b;border-bottom:1px solid #425d6b}
#pc-cooling .pc-extra summary{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:38px;padding:8px;list-style:none;cursor:pointer;font-size:12px;font-weight:600}
#pc-cooling .pc-extra summary::-webkit-details-marker{display:none}
#pc-cooling .pc-extra summary::marker{content:""}
#pc-cooling .pc-extra summary::after{content:"";flex:none;width:7px;height:7px;margin:0 3px 4px 0;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg)}
#pc-cooling .pc-extra[open] summary::after{margin-bottom:0;transform:rotate(225deg)}
#pc-cooling .pc-extra summary:focus-visible{outline:2px solid #91dfff;outline-offset:-2px}
#pc-cooling .pc-status-row{display:grid;grid-template-columns:20px minmax(0,1fr) minmax(96px,.6fr);align-items:center;gap:9px;min-height:32px;padding:6px 8px;border-top:1px solid #354c59;font-size:11px}
#pc-cooling .pc-status-row .pc-icon{width:20px;height:20px}
#pc-cooling .pc-state{display:flex;align-items:center;gap:8px;min-width:0;font-size:12px}
#pc-cooling .pc-state::before{content:"";flex:none;width:6px;height:6px;border-radius:50%;background:#7d909c}
#pc-cooling [data-status="active"] .pc-state::before{background:#83df4c}
#pc-cooling [data-status="unknown"] .pc-state::before{width:7px;height:1px;border-radius:0}
#pc-cooling .pc-parts-menu{padding-top:10px;color:#c3d0db;line-height:1.7}
#pc-cooling[data-hide-logo] #pc-york-logo{display:none}
#pc-cooling ha-icon[hidden]{display:none}
#pc-cooling .pc-zoom{width:1200px;max-width:calc(100vw - 24px);max-height:calc(100dvh - 24px);padding:16px;border:1px solid #526674;border-radius:16px;background:#151a20;color:#edf4fa}
#pc-cooling .pc-zoom::backdrop{background:#060d16d9}
#pc-cooling .pc-zoom header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}
#pc-cooling .pc-zoom h3{margin:0;font:600 18px system-ui}
#pc-cooling .pc-zoom button{margin:0}
#pc-cooling .pc-zoom-scroll{overflow:auto;max-height:65dvh;overscroll-behavior:contain}
#pc-cooling .pc-zoom figure{margin:0}
#pc-cooling .pc-zoom svg{min-width:900px}
#pc-cooling .pc-zoom p{margin:12px 0 0;color:#b9c9d6;line-height:1.4}
#pc-cooling .pc-zoom .pc-parts-menu{margin-top:12px;padding-top:12px;border-top:1px solid #425d6b;font-size:12px}
#pc-cooling .pc-zoom .pc-parts-menu .pc-part-key{columns:220px 2;margin:0;padding-inline-start:24px}
#pc-cooling .pc-zoom .pc-part-key li{break-inside:avoid;padding-block:2px}
@container pump-overview (max-width:560px){
  #pc-cooling .pc-metrics button{grid-template-columns:20px minmax(0,1fr);gap:6px;padding:5px 7px}
  #pc-cooling .pc-metrics .pc-icon{width:20px;height:24px}
  #pc-cooling .pc-metrics button:first-child{padding-left:0}
  #pc-cooling .pc-metrics button:last-child{padding-right:0}
  #pc-cooling .pc-metrics .pc-label{font-size:10px}
  #pc-cooling .pc-mobile-readings button{padding:8px;gap:8px}
  #pc-cooling .pc-parts-menu .pc-part-key{columns:1}
}
@container pump-overview (max-width:280px){
  #pc-cooling .pc-metrics,#pc-cooling .pc-mobile-readings{grid-template-columns:1fr}
  #pc-cooling .pc-metrics button+button:before,#pc-cooling .pc-mobile-readings button:nth-child(odd):before{display:none}
}
</style>
<section id="pc-cooling" data-hide-parts>
<style>
#pc-cooling button{margin-top:10px;padding:8px 12px;min-height:44px;background:#233843;border:1px solid #6c93a4;border-radius:8px;color:#edf4fa;font:inherit}
#pc-cooling .rotor{animation:pc-cool-spin 1.15s linear infinite}#pc-cooling[data-fan="off"] .rotor{animation-play-state:paused}@keyframes pc-cool-spin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){#pc-cooling .rotor{animation:none}}
#pc-cooling .readout{paint-order:stroke;stroke:#17242d;stroke-width:4;stroke-linejoin:round;font-weight:600}
#pc-cooling .more{margin-top:12px;color:#c3d0db}#pc-cooling .more p{margin-top:7px}
#pc-cooling .moving-flow{marker-mid:none;stroke-dasharray:3 18;animation:pc-cool-flow 1s linear infinite;stroke-width:2;pointer-events:none}
#pc-cooling .water-flow{animation-duration:var(--water-period,1.55s)}
#pc-cooling[data-no-water] .water-flow{visibility:hidden}
#pc-cooling[data-no-water] .pump-rotor{animation-play-state:paused}
#pc-cooling .compressor-pulse{animation:pc-cool-pulse 1.2s ease-out infinite;transform-box:fill-box;transform-origin:center}
#pc-cooling .compressor-pulse-late{animation-delay:-.6s}
#pc-cooling .pump-rotor{animation:pc-cool-spin 1.35s linear infinite;transform-origin:574px 210px}
#pc-cooling[data-paused="yes"] .moving-flow,#pc-cooling[data-paused="yes"] .compressor-pulse,#pc-cooling[data-paused="yes"] .pump-rotor,#pc-cooling[data-paused="yes"] .rotor{animation-play-state:paused}
@keyframes pc-cool-flow{to{stroke-dashoffset:-21}}@keyframes pc-cool-pulse{0%{opacity:1;transform:scale(.62)}75%,100%{opacity:0;transform:scale(1.18)}}
@media(prefers-reduced-motion:reduce){#pc-cooling .moving-flow{display:none}#pc-cooling .compressor-pulse,#pc-cooling .pump-rotor{animation:none}}
</style>
<style>
#pc-cooling .thermal-controls{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:12px;margin-top:12px}#pc-cooling fieldset{min-width:0;margin:0;border:1px solid #465765;border-radius:8px}#pc-cooling .thermal-controls label{display:grid;gap:3px;margin:6px 0}#pc-cooling .thermal-controls input{width:100%;margin:0;accent-color:#83d9f4}#pc-cooling output{font-variant-numeric:tabular-nums}#pc-cooling .heater-toggle{display:inline-flex;gap:7px;align-items:center;margin-left:10px}#pc-cooling [data-heater]{display:none}#pc-cooling[data-show-heater="yes"] [data-heater]{display:inline}
</style>







<style>
#pc-cooling:not([data-defrost]) #pc-defrost-mark{display:none}
#pc-cooling[data-heater-running] [data-heater] rect{fill:#8a3b17;stroke:#ffd18b;stroke-width:2}
#pc-cooling[data-heater-running] [data-heater] path{stroke:#fff0a5;stroke-width:2.5}
</style>
<div class="pc-context">
  <button id="pc-operation" type="button" aria-label="Tryb pracy"><span id="pc-operation-icon">${icon("heating","#ffca65")}</span><strong data-value>Brak danych</strong></button>
  <button type="button" data-reading="outdoor">${icon("outdoor","#77deea")}<span class="pc-copy"><span class="pc-label">Na zewnątrz</span><strong data-value>—</strong></span></button>
</div>
<div class="pc-metrics">
  <button id="pc-pobor" type="button">${icon("power","#ffca65")}<span class="pc-copy"><span class="pc-label">Pobór mocy</span><strong data-value>—</strong></span></button>
  <button id="pc-cieplo" type="button">${icon("thermal","#ffaf55")}<span class="pc-copy"><span class="pc-label">Moc cieplna</span><strong data-value>—</strong></span></button>
  <button id="pc-cop-reading" type="button">${icon("cop","#77deea")}<span class="pc-copy"><span class="pc-label">COP</span><strong data-value>—</strong></span></button>
</div>

<style>#pc-cooling[data-alarm] #pc-case-front{stroke:#ff736b;stroke-width:5}</style>
<div role="status" aria-live="polite"><div id="pc-pressure-banner" hidden style="margin-top:12px;padding:10px 12px;border:2px solid #ff9186;border-radius:8px;background:#572727;color:#fff4f1;font-weight:700"></div></div>
<style>
#pc-cooling[data-hide-parts] .pc-part-numbers,#pc-cooling[data-hide-parts] .pc-parts-menu{display:none}
#pc-cooling .pc-part-numbers circle{fill:#151a20;stroke:#e0e9ef}
#pc-cooling .pc-part-numbers text{fill:white;text-anchor:middle;dominant-baseline:central;font:700 9px system-ui}
#pc-cooling .pc-part-key{columns:2;column-width:210px}
#pc-cooling .valve-channel{fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
#pc-cooling .valve-cool,#pc-cooling[data-mode="cool"] .valve-heat{display:none}
#pc-cooling[data-mode="cool"] .valve-cool{display:inline}
</style>
<div id="pc-diagram-slot"><figure id="pc-diagram">
<svg viewBox="-42 0 800 360" role="img" aria-labelledby="pc-mode-title pc-cool-desc"><title id="pc-mode-title">Podgląd pompy ciepła</title>
<desc id="pc-cool-desc">Przekrój pompy ciepła. Kierunek przepływu wskazują strzałki, a kolory rurek wynikają z odczytów temperatur.</desc>
<defs>
 <linearGradient id="cool-metal"><stop stop-color="#77909e"/><stop offset="1" stop-color="#344858"/></linearGradient>
 <linearGradient id="cool-coil-heat" x2="0%" y2="100%"><stop stop-color="#ef6343"/><stop offset="1" stop-color="#dda442"/></linearGradient>
 <linearGradient id="cool-plate-heat" x2="0%" y2="100%"><stop stop-color="#35b3d5"/><stop offset="1" stop-color="#4265df"/></linearGradient>
 <linearGradient id="cool-coil-map" x1="0%" y1="0%" x2="0%" y2="100%"><stop/><stop offset="50%"/><stop offset="100%"/></linearGradient>
 <clipPath id="cool-plate-clip"><rect x="478" y="132" width="65" height="112" rx="6"/></clipPath>
 <pattern id="cool-fins" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M1 0v6" stroke="#79909e"/></pattern>
 <marker id="cool-tip" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto" markerUnits="userSpaceOnUse"><path d="m0 0 6 3-6 3" fill="context-stroke"/></marker>
</defs>
<path d="M25 51 84 19h572l-52 32zm579 0 52-32v275l-52 31z" fill="url(#cool-metal)" stroke="#a3b6c1"/>
<rect id="pc-case-front" x="25" y="51" width="579" height="274" rx="8" fill="#192832" stroke="#a3b6c1" stroke-width="2"/>
<text id="pc-york-logo" x="581" y="77" text-anchor="end" fill="#edf4fa" font-family="system-ui" font-size="17" font-weight="800" letter-spacing="1">YORK</text>
<path d="M80 325v16h36v-16m416 0v16h36v-16" fill="#607b8b"/>
<rect id="pc-coil-color" x="55" y="124" width="155" height="128" rx="8" fill="#4666ad" stroke="#a3b6c1"/>
<path id="pc-air-arrows" aria-label="Smugi powietrza w stronę radiatora, kolor według T4" d="M5 164h30c12 0 15-14 5-15-5-1-8 2-8 5M9 185h37m-7-5 7 5-7 5M4 206h26c11 0 15 13 6 16-5 2-10-1-10-5" fill="none" stroke="#83d9f4" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="55" y="124" width="155" height="128" rx="8" fill="url(#cool-fins)" opacity=".8"/>
<circle cx="130" cy="188" r="52" fill="#243745" stroke="#9eb4c2"/>
<g transform="translate(130 188)" fill="#8ca5b5"><g class="rotor"><path id="cool-blade" d="M-5-7C-29-12-31-39-15-43-4-41 4-23 5-10Z"/><use href="#cool-blade" transform="rotate(90)"/><use href="#cool-blade" transform="rotate(180)"/><use href="#cool-blade" transform="rotate(270)"/><circle r="9" fill="#cadae2"/></g></g>
<rect x="478" y="132" width="65" height="112" rx="6" fill="#305873" stroke="#b5c8d3"/>
<g id="cool-plate-map" clip-path="url(#cool-plate-clip)"></g>
<path d="M487 145h47m-47 12h47m-47 12h47m-47 12h47m-47 12h47m-47 12h47m-47 12h47m-47 12h47" stroke="#253a49" stroke-width="3"/>
<g aria-hidden="true">
 <path d="M299 277h-20v9h39v-9m49 0h19v9h-39v-9" fill="#4a5964" stroke="#a3b6c1"/>
 <circle cx="286" cy="281" r="2" fill="#c6d2d9"/><circle cx="379" cy="281" r="2" fill="#c6d2d9"/>
 <path d="M293 221c0-23 15-37 39-37s39 14 39 37v39c0 14-14 20-39 20s-39-6-39-20z" fill="#24313b" stroke="#a3b6c1" stroke-width="1.5"/>
 <path d="M296 215c3-17 16-28 35-28 15 0 25 4 32 14-13-7-28-8-42-3-10 4-17 9-25 17z" fill="#526975"/>
 <path d="M294 231q38 14 76 0m-76 4q38 14 76 0" fill="none" stroke="#758a97"/>
 <g fill="none" stroke="#ffd28a" stroke-width="3">
  <ellipse class="compressor-pulse" cx="332" cy="252" rx="26" ry="15"/>
  <ellipse class="compressor-pulse compressor-pulse-late" cx="332" cy="252" rx="26" ry="15"/>
 </g>
 <circle cx="332" cy="252" r="3" fill="#ffd28a"/>
 <path d="M308 195v-10h14v7m19-7v-12h12v17" fill="#ab7453" stroke="#efb68c"/>
</g>
<g id="pc-cool-pipes" fill="none" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" marker-mid="url(#cool-tip)">
 <path d="M347 173V153 118Q347 100 331 100H284 233Q210 100 210 122V145" stroke="#ffc180"/>
 <path d="M210 230v50q0 20 20 20H300 400" stroke="#d3b5ff"/>
 <path d="M420 300h30q28 0 28-28v-15-24" stroke="#7ad7ff"/>
 <path d="M478 145v-28q0-14-14-14H433 376Q315 103 315 118v36 31" stroke="#7ad7ff"/>
 <path d="M543 162H613 690" stroke="#83e9e3"/>
 <path d="M690 211H655 616 543" stroke="#83e9e3"/>
</g>
<g aria-label="Zawór czterodrogowy">
 <rect x="275" y="94" width="18" height="12" rx="3" fill="#aa714c" stroke="#e1ae80"/>
 <rect x="370" y="97" width="17" height="12" rx="3" fill="#aa714c" stroke="#e1ae80"/>
 <rect x="309" y="110" width="12" height="12" rx="3" fill="#aa714c" stroke="#e1ae80"/>
 <rect x="341" y="110" width="12" height="12" rx="3" fill="#aa714c" stroke="#e1ae80"/>
 <rect x="287" y="83" width="88" height="34" rx="12" fill="url(#cool-metal)" stroke="#d3e2e8" stroke-width="1.5"/>
 <rect x="293" y="88" width="76" height="23" rx="8" fill="#172832"/>
 <path class="valve-channel valve-heat" d="M347 116v-9q0-4 5-4h22" stroke="#ffc180"/>
 <path data-branch="suction" class="valve-channel valve-heat" d="M287 100h20q8 0 8 8v8" stroke="#7ad7ff"/>
 <path data-branch="suction" class="valve-channel valve-cool" d="M374 103h-20q-6 0-13-7h-19q-7 0-7 12v8" stroke="#7ad7ff"/>
 <path class="valve-cool" d="M347 116v-6q0-5-7-5h-20q-7 0-14-5h-19" fill="none" stroke="#172832" stroke-width="7"/>
 <path class="valve-channel valve-cool" d="M347 116v-6q0-5-7-5h-20q-7 0-14-5h-19" stroke="#ffc180"/>
</g>
<g data-heater>
 <rect x="675" y="151" width="33" height="22" rx="4" fill="#3b4955" stroke="#b8cad5"/>
 <path d="m679 162 5-6 5 12 5-12 5 12 5-6" fill="none" stroke="#ffc180" stroke-width="1.5"/>
</g>
<!-- Podzespoły hydrauliczne na powrocie: woda płynie od prawej do lewej. -->
<g stroke="#a9e7e2" stroke-width="1.5">
 <g transform="translate(39 0)">
 <path d="M552 206h8v10h-8zm34 0h8v10h-8z" fill="#557783"/>
 <path d="M558 211c0-10 7-17 17-17 9 0 15 6 15 15v7q0 12-12 12h-8q-12 0-12-17z" fill="url(#cool-metal)"/>
 <circle cx="574" cy="210" r="10" fill="#233e49"/>
 <path class="pump-rotor" d="M574 208q-1-6 3-5l-1 6q6-1 5 3l-6-1q1 6-3 5l1-6q-6 1-5-3z" fill="#9fe7df" stroke="none"/>
 <rect x="565" y="188" width="17" height="6" rx="2" fill="#456370"/>
 </g>
 <g transform="translate(-13 -49)">
 <path d="M601 206h6v10h-6zm34 0h6v10h-6z" fill="#557783"/>
 <rect x="606" y="203" width="30" height="16" rx="4" fill="url(#cool-metal)"/>
 <path d="M614 203v-11h14v11" fill="#456370"/>
 <rect x="612" y="185" width="18" height="8" rx="2" fill="#233e49"/>
 <circle cx="621" cy="211" r="4" fill="#9fe7df" stroke="none"/>
 </g>
</g>
<g transform="translate(410 300) scale(.83) translate(-401 -300)" aria-label="Otwarcie zaworu PMV">
 <rect x="375" y="260" width="52" height="57" rx="8" fill="#242035" stroke="#eadbff" stroke-width="1.5"/>
 <path d="M375 300h16m20 0h16" stroke="#d3b5ff" stroke-width="3"/>
 <rect x="381" y="270" width="40" height="43" rx="5" fill="#151223" stroke="#a99bc7"/>
 <path d="M381 300h40" stroke="#d3b5ff" stroke-width="3"/>
 <path d="m391 312 10-10 10 10z" fill="#c6a9ec" stroke="#eadbff"/>
 <path id="pc-pmv-needle" d="M396 280h10v12h5l-10 10-10-10h5z" fill="#ffda98" stroke="#fff0d6" style="transition:transform 220ms ease"/>
</g>
<g stroke="#c6d9e3" stroke-width="1.3" fill="#253b49">
 <!-- Presostaty i odgałęzienie pomiaru ciśnienia -->
 <path d="M347 139h15m-47 0h-15m126-36v-9" fill="none"/>
 <rect x="357" y="134" width="10" height="10" rx="2"/><rect x="295" y="134" width="10" height="10" rx="2"/><rect x="420" y="84" width="12" height="10" rx="2"/>
 <!-- Kapilara -->
 <path d="M303 300q4-8 8 0t8 0t8 0" fill="none"/>
 <!-- Element akumulatora na odcinku ciekłym -->
 <path d="M478 253h-23v24h23" fill="none"/><rect x="449" y="254" width="12" height="22" rx="5"/>
 <!-- Osprzęt wodny na powrocie -->
</g>
<g class="readout" fill="#edf4fa" font-family="system-ui" font-size="16" text-anchor="middle">
 <text x="12" y="111" data-temp="outdoor" fill="#ffcc9b">29 °C</text>
 <text id="pc-cool-rpm" x="130" y="275">590 obr./min</text>
 <text x="131" y="297" data-temp="coil" fill="#ffd080">42 °C</text>
 <text id="pc-pressure-high" x="379" y="144" text-anchor="start" fill="#ffc180">2710 kPa</text>
 <text id="pc-port-pressure" x="426" y="77" fill="#ecf1f5">2710 kPa</text>
 <text id="pc-suction-temp" x="283" y="170" text-anchor="end" fill="#91dfff">6 °C</text>
 <text id="pc-pressure-low" x="283" y="144" text-anchor="end" fill="#91dfff">890 kPa</text>
 <text x="379" y="170" text-anchor="start" data-temp="discharge" fill="#ffc180">62 °C</text>
 <text x="332" y="218" font-size="14">38 / 42 Hz<title>Sprężarka: częstotliwość rzeczywista / zadana</title></text>
 <text id="pc-pmv-reading" x="410" y="345">23%</text>
 <text x="495" y="120" text-anchor="start" data-temp="gas" fill="#91dfff">8 °C</text>
 <text x="494" y="279" text-anchor="start" data-temp="liquid" fill="#a8bdff">6 °C</text>
 <text x="574" y="145" text-anchor="start" data-temp="waterOut" fill="#83e9e3">12 °C</text>
 <text x="574" y="245" text-anchor="start" data-temp="waterIn" fill="#83e9e3">17 °C</text>
</g>
<g fill="none" stroke="#ffe29a" stroke-width="2" aria-label="Punkty pomiaru temperatury">
 <circle cx="347" cy="165" r="11"><title>Tp · tłoczenie</title></circle>
 <circle cx="12" cy="130" r="11"><title>T4 · otoczenie</title></circle>
 <circle cx="210" cy="246" r="11"><title>T3 · wymiennik zewnętrzny</title></circle>
 <circle cx="478" cy="247" r="11"><title>T2 · przewód ciekły</title></circle>
 <circle cx="477" cy="119" r="11"><title>T2B · przewód gazowy</title></circle>
 <circle cx="315" cy="165" r="11"><title>Th · ssanie (przypisanie encji niepotwierdzone)</title></circle>
 <circle cx="554" cy="162" r="11"><title>Tw_out · wylot wody</title></circle>
 <circle cx="549" cy="211" r="11"><title>Tw_in · wlot wody</title></circle>
</g>
<g class="readout" aria-label="Przepływ wody na wylocie">
 <text id="pc-flow-reading" x="650" y="115" fill="#b9fff4" text-anchor="middle" font-family="system-ui" font-size="17" font-weight="700">1,34 m³/h</text>
 <text id="pc-water-delta" x="676" y="193" fill="#b9fff4" text-anchor="middle" font-family="system-ui" font-size="16" font-weight="700">ΔT +5 K</text>
</g>

<g id="pc-defrost-mark" aria-label="Odszranianie aktywne">
 <rect x="61" y="100" width="139" height="23" rx="6" fill="#153f58" stroke="#a9eaff"/>
 <text x="130.5" y="116" fill="#edfaff" text-anchor="middle" font-family="system-ui" font-size="13" font-weight="700">❄ Odszranianie</text>
</g>
<g fill="none" stroke="#83e9e3" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
 <path id="pc-water-out-arrow" d="M700 162h26m-6-5 6 5-6 5" aria-label="Wylot wody w prawo"/>
 <path id="pc-water-in-arrow" d="M726 211h-26m6-5-6 5 6 5" aria-label="Wlot wody w lewo"/>
</g>
<g class="pc-part-numbers" aria-hidden="true">
 <g transform="translate(331 72)"><circle r="8.5"/><text>4</text></g>
 <g transform="translate(446 89)"><circle r="8.5"/><text>15</text></g>
 <g transform="translate(608 144)"><circle r="8.5"/><text>23</text></g>
 <g transform="translate(390 220)"><circle r="8.5"/><text>1</text></g>
 <g transform="translate(347 165)"><circle r="8.5"/><text>2</text></g>
 <g transform="translate(362 139)"><circle r="8.5"/><text>3</text></g>
 <g transform="translate(12 130)"><circle r="8.5"/><text>5</text></g>
 <g transform="translate(77 139)"><circle r="8.5"/><text>6</text></g>
 <g transform="translate(130 188)"><circle r="8.5"/><text>7</text></g>
 <g transform="translate(210 246)"><circle r="8.5"/><text>8</text></g>
 <g transform="translate(318 300)"><circle r="8.5"/><text>9</text></g>
 <g transform="translate(437 281)"><circle r="8.5"/><text>10</text></g>
 <g transform="translate(478 247)"><circle r="8.5"/><text>11</text></g>
 <g transform="translate(449 266)"><circle r="8.5"/><text>12</text></g>
 <g transform="translate(510 184)"><circle r="8.5"/><text>13</text></g>
 <g transform="translate(477 119)"><circle r="8.5"/><text>14</text></g>
 <g transform="translate(315 165)"><circle r="8.5"/><text>16</text></g>
 <g transform="translate(300 139)"><circle r="8.5"/><text>17</text></g>
 <g transform="translate(554 162)"><circle r="8.5"/><text>18</text></g>
 <g transform="translate(549 211)"><circle r="8.5"/><text>19</text></g>
 <g transform="translate(613 238)"><circle r="8.5"/><text>20</text></g>
 <g transform="translate(652 148)"><circle r="8.5"/><text>21</text></g>
 <g transform="translate(652 226)"><circle r="8.5"/><text>22</text></g>
</g>
</svg>

</figure></div>
<details class="pc-extra pc-basic">
  <summary>Podstawowe informacje</summary>
<div class="pc-mobile-readings" aria-label="Najważniejsze odczyty">
  <button type="button" data-reading="waterOut">${icon("supply","#ff7665")}<span class="pc-copy"><span class="pc-label">Zasilanie</span><strong data-value>—</strong></span></button>
  <button type="button" data-reading="waterIn">${icon("return","#6bd1fa")}<span class="pc-copy"><span class="pc-label">Powrót</span><strong data-value>—</strong></span></button>
  <button type="button" data-reading="flow">${icon("flow","#77deea")}<span class="pc-copy"><span class="pc-label">Przepływ wody</span><strong data-value>—</strong></span></button>
  <button type="button" data-reading="delta">${icon("delta","#c7adef")}<span class="pc-copy"><span class="pc-label">Różnica temperatur</span><strong data-value>—</strong></span></button>
  <button type="button" data-reading="hz">${icon("compressor","#c7adef")}<span class="pc-copy"><span class="pc-label">Sprężarka</span><strong data-value>—</strong></span></button>
  <button type="button" data-reading="rpm">${icon("fan","#8ccfe9")}<span class="pc-copy"><span class="pc-label">Wentylator</span><strong data-value>—</strong></span></button>
  <button type="button" data-reading="high">${icon("high","#ff7665")}<span class="pc-copy"><span class="pc-label">Wysokie ciśnienie</span><strong data-value>—</strong></span></button>
  <button type="button" data-reading="low">${icon("low","#6bd1fa")}<span class="pc-copy"><span class="pc-label">Niskie ciśnienie</span><strong data-value>—</strong></span></button>
</div>
</details>
<details class="pc-extra">
  <summary>Dodatkowe informacje</summary>
  <div class="pc-status-row" data-state="eco" data-status="unknown">${icon("eco","#83df4c")}<span>ECO</span><span class="pc-state"><span data-state-value>Brak danych</span></span></div>
  <div class="pc-status-row" data-state="cichy" data-status="unknown">${icon("quiet","#c3ceda")}<span>Tryb cichy</span><span class="pc-state"><span data-state-value>Brak danych</span></span></div>
  <div class="pc-status-row" data-state="odszranianie" data-status="unknown">${icon("defrost","#77deea")}<span>Odszranianie</span><span class="pc-state"><span data-state-value>Brak danych</span></span></div>
  <div class="pc-status-row" data-state="sprezarka" data-status="unknown">${icon("compressor","#c7adef")}<span>Praca sprężarki</span><span class="pc-state"><span data-state-value>Brak danych</span></span></div>
  <div class="pc-status-row" data-state="pompa" data-status="unknown">${icon("pump","#77deea")}<span>Pompa obiegowa</span><span class="pc-state"><span data-state-value>Brak danych</span></span></div>
  <div class="pc-status-row" data-state="grzalka" data-status="unknown">${icon("heater","#ffca65")}<span>Grzałka elektryczna</span><span class="pc-state"><span data-state-value>Brak danych</span></span></div>
</details>
<div class="pc-footer">
  <label class="pc-number-switch"><input id="pc-part-toggle" type="checkbox" role="switch" aria-controls="pc-parts-menu"><span>Legenda</span></label>
  <div class="pc-footer-actions">
    <button id="pc-zoom-open" type="button" aria-haspopup="dialog">${icon("enlarge","currentColor")}<span>Powiększ schemat</span></button>
  </div>
</div>
<section class="pc-parts-menu" id="pc-parts-menu" aria-label="Lista elementów"><ol class="pc-part-key"><li>Sprężarka</li><li>Temperatura tłoczenia (Tp)</li><li>Presostat wysokiego ciśnienia</li><li>Zawór czterodrogowy</li><li>Temperatura otoczenia (T4)</li><li>Wymiennik powietrzny</li><li>Wentylator</li><li>Temperatura wymiennika (T3)</li><li>Kapilara</li><li>Elektroniczny zawór rozprężny</li><li>Temperatura przewodu ciekłego (T2)</li><li>Siłownik akumulatora (wg instrukcji)</li><li>Wymiennik płytowy</li><li>Temperatura przewodu gazowego (T2B)</li><li>Czujnik ciśnienia</li><li>Temperatura ssania (Th)</li><li>Presostat niskiego ciśnienia</li><li>Temperatura wody na wylocie</li><li>Temperatura wody na wlocie</li><li>Pompa wody</li><li>Wylot wody</li><li>Wlot wody</li><li>Przepływomierz wody — odczyt na wylocie (oznaczenie podglądu)</li></ol></section>
<dialog class="pc-zoom" aria-label="Powiększony schemat pompy">
  <header><h3>Podgląd pompy ciepła</h3><button id="pc-zoom-close" type="button">Zamknij</button></header>
  <div class="pc-zoom-scroll" tabindex="0" role="region" aria-label="Powiększony schemat pompy"><div id="pc-zoom-target"></div></div>
  <div id="pc-zoom-legend"></div>
  <p>Przesuń schemat, aby zobaczyć szczegóły.</p>
</dialog>
</section>
`;

const heatPaths=[
  "M347 173V153 118Q347 103 364 103H426 464Q478 103 478 117V145",
  "M478 233v39Q478 300 450 300H432 420",
  "M400 300H300 230Q210 300 210 280V230",
  "M210 145V122Q210 100 233 100H284Q315 100 315 118v36 31"
 ];
const ns="http://www.w3.org/2000/svg";
const readings={flow:"#pc-flow-reading",rpm:"#pc-cool-rpm",high:"#pc-pressure-high",low:"#pc-pressure-low",suction:"#pc-suction-temp",pmv:"#pc-pmv-reading",delta:"#pc-water-delta",cop:"#pc-cop-reading",pressure16:"#pc-port-pressure"};
const operationModes={
 heat:["Grzanie CO","heating","#ffca65"],
 dhw:["Grzanie CWU","dhw","#c7adef"],
 cool:["Chłodzenie","cooling","#6bd1fa"],
 defrost:["Odszranianie","defrost","#77deea"],
 off:["Postój","standby","#a7b3bf"],
 unknown:["Tryb nieznany","unknown","#a7b3bf"],
};
const statusWords={
 eco:["Aktywny","Nieaktywny"],cichy:["Aktywny","Nieaktywny"],
 odszranianie:["Aktywne","Nieaktywne"],sprezarka:["Aktywna","Nieaktywna"],
 pompa:["Aktywna","Nieaktywna"],grzalka:["Aktywna","Nieaktywna"],
};
class KartaPodgladuPompy extends HTMLElement{
 static getStubConfig(){return {pokaz_numery:false,pokaz_grzalke:false,encje:{}};}
 setConfig(config){
  this.cfg=config; this.t=config.t; if(!this.shadowRoot){
   this.attachShadow({mode:"open"}).innerHTML='<style>#pc-cooling:not([data-compressor]) .compressor-pulse,#pc-cooling:not([data-pump]) .pump-rotor{animation:none}#pc-cooling:not([data-route]) .valve-channel,#pc-cooling:not([data-route]) .valve-cool{display:none}#pc-cooling [role=button]{cursor:pointer}#pc-cooling [role=button]:focus{outline:2px solid #fff}</style>'+translateMarkup(template,this.t);
   this.root=this.shadowRoot.querySelector("#pc-cooling");
   this.q("#pc-part-toggle").addEventListener("change",e=>this.root.toggleAttribute("data-hide-parts",!e.target.checked));
   this.diagram=this.q("#pc-diagram");
   this.legend=this.q("#pc-parts-menu");
   this.legendAnchor=this.q(".pc-footer");
   this.zoomDialog=this.q(".pc-zoom");
   this.q("#pc-zoom-open").onclick=()=>{
    this.q("#pc-zoom-target").append(this.diagram);
    this.q("#pc-zoom-legend").append(this.legend);
    this.zoomDialog.showModal();
   };
   this.q("#pc-zoom-close").onclick=()=>this.zoomDialog.close();
   this.zoomDialog.addEventListener("close",()=>{
    if(this.zoomDialog.open)return;
    this.q("#pc-diagram-slot").append(this.diagram);
    this.legendAnchor.after(this.legend);
   });
   this.pipes=[...this.q("#pc-cool-pipes").children];this.cool=this.pipes.map(p=>p.getAttribute("d"));
   this.motion=this.pipes.map((p,i)=>{const copy=p.cloneNode();copy.classList.add("moving-flow");if(i>=4)copy.classList.add("water-flow");copy.setAttribute("stroke","#fff");p.parentNode.append(copy);return copy;});
   this.freq=this.shadowRoot.querySelector(".readout text:has(title)");
   this.hyd=this.q("#pc-cieplo");this.power=this.q("#pc-pobor");
  }
  this.q("#pc-part-toggle").checked=config.pokaz_numery===true;
  const marki={"york":"YORK","midea":"Midea","kaisai":"KAISAI","gree":"GREE","lg":"LG","panasonic":"Panasonic"};
  const marka=config.marka ?? (config.pokaz_logo===false?"none":"york");
  const napis=Object.hasOwn(marki,marka)?marki[marka]:"";
  this.q("#pc-york-logo").textContent=napis;
  this.root.toggleAttribute("data-hide-logo",!napis);
  this.root.toggleAttribute("data-hide-parts",config.pokaz_numery!==true);
  this.render();
 }
 q(selector){return this.shadowRoot.querySelector(selector);}
 disconnectedCallback(){if(this.zoomDialog?.open)this.zoomDialog.close();}
 set hass(value){this.h=value;this.render();}
 state(key){return this.h.states[this.cfg.encje?.[key]];}
 num(key){const v=this.state(key)?.state; return v==null||v===""||!Number.isFinite(Number(v))?null:Number(v);}
 on(key){return this.state(key)?.state==="on";}
 out(node,key,value){
  if(!node)return;(node.querySelector("[data-value]")??node).textContent=value;
  const id=this.cfg.encje?.[key];
  if(node.localName==="button"){
   node.disabled=!(id&&this.h.states[id]);
   node.onclick=node.disabled?null:()=>this.inspect?.(id);
   return;
  }
  if(id&&this.h.states[id]){node.setAttribute("role","button");node.setAttribute("tabindex","0");node.onclick=()=>this.inspect?.(id);node.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();node.click?.();if(!node.click)node.onclick();}};}
  else{node.removeAttribute("role");node.removeAttribute("tabindex");node.onclick=node.onkeydown=null;}
 }
 fmt(n,u){return n==null?"—":n.toLocaleString(this.cfg.locale,{maximumFractionDigits:2})+(u?" "+u:"");}
 render(){
  if(!this.h||!this.root)return;
  const val=k=>this.num(k), fmt=(k,u)=>this.fmt(val(k),u);
  const mode=(this.state("tryb")?.state||"").trim().toLowerCase();
  const heat=modeKind(mode)==="heat"||modeKind(mode)==="dhw",cool=modeKind(mode)==="cool";
  const def=this.on("odszranianie"),known=this.state("odszranianie")?.state==="off";
  const route=def?"cool":(known||!this.cfg.encje.odszranianie)?(heat?"heat":cool?"cool":""):"";
  const comp=this.on("sprezarka"),flow=val("flow"),rpm=val("rpm");
  const operation=operationModes[def?"defrost":modeKind(mode)];
  if(this.operationIcon!==operation[1]){
   this.q("#pc-operation-icon").innerHTML=icon(operation[1],operation[2]);
   this.operationIcon=operation[1];
  }
  this.out(this.q("#pc-operation"),def?"odszranianie":"tryb",this.t(operation[0]));
  for(const node of this.shadowRoot.querySelectorAll("[data-state]")){
   const key=node.dataset.state,value=this.state(key)?.state;
   node.dataset.status=value==="on"?"active":value==="off"?"inactive":"unknown";
   node.querySelector("[data-state-value]").textContent=this.t(value==="on"?statusWords[key][0]:value==="off"?statusWords[key][1]:"Brak danych");
  }
  this.root.dataset.mode=route||"heat";
  this.root.toggleAttribute("data-route",!!route);this.root.toggleAttribute("data-defrost",def);
  this.root.toggleAttribute("data-compressor",comp);
  this.root.toggleAttribute("data-pump",this.on("pompa"));
  this.root.toggleAttribute("data-no-water",!(flow>0));
  this.root.dataset.fan=rpm>0?"on":"off";
  this.root.dataset.showHeater=this.cfg.pokaz_grzalke?"yes":"no";
  this.root.toggleAttribute("data-heater-running",this.on("grzalka"));
  this.root.toggleAttribute("data-alarm",this.on("alarm"));
  this.q("#pc-pressure-banner").hidden=!this.on("alarm");
  this.q("#pc-pressure-banner").textContent=this.on("alarm")?"⚠ "+this.t("Alarm aktywny"):"";
  this.q("#pc-mode-title").textContent=this.t(def?"Odszranianie":modeLabel(mode));
  const color=n=>n==null?"#71808a":"hsl("+Math.max(0,Math.min(235,235-(n+10)*3.3))+" 75% 55%)";
  for(const node of this.shadowRoot.querySelectorAll("[data-temp]")){const k=node.dataset.temp;const n=val(k);this.out(node,k,n===255?"—":this.fmt(n,"°C"));}
  this.q("#pc-coil-color").setAttribute("fill",color(val("coil")));
  this.q("#pc-air-arrows").setAttribute("stroke",color(val("outdoor")));
  const plate=this.q("#cool-plate-map");plate.replaceChildren();
  const temps=[val("gas"),val("waterOut"),val("liquid"),val("waterIn")];
  const mix=(a,b,t)=>a==null||b==null?null:a+(b-a)*t;
  for(let y=0;y<10;y++)for(let x=0;x<8;x++){
    const r=document.createElementNS(ns,"rect");
    const n=mix(mix(temps[0],temps[1],x/7),mix(temps[2],temps[3],x/7),y/9);
    for(const [a,b] of Object.entries({x:478+x*65/8,y:132+y*112/10,width:65/8+.15,height:112/10+.15,fill:color(n)}))r.setAttribute(a,b);
    plate.append(r);
  }
  this.q("#pc-water-out-arrow").setAttribute("stroke",heat?"#ff716b":cool?"#69bfff":"#71808a");
  this.q("#pc-water-in-arrow").setAttribute("stroke",heat?"#69bfff":cool?"#ff716b":"#71808a");
  const pipeVals=route==="heat"?["discharge","liquid","coil","suction"]:["discharge","coil","liquid","suction"];
  this.pipes.forEach((p,i)=>{
   const path=(route==="heat"?heatPaths[i]:null)||this.cool[i];p.setAttribute("d",path);
   p.setAttribute("stroke",i<4&&!route?color(null):color(val(i===4?"waterOut":i===5?"waterIn":pipeVals[i])));
   this.motion[i].setAttribute("d",path);this.motion[i].style.display=(i<4?comp&&!!route:flow>0)?"":"none";
  });
  this.shadowRoot.querySelectorAll(".valve-channel").forEach(p=>p.setAttribute("stroke",color(val(p.dataset.branch==="suction"?"suction":"discharge"))));
  if(flow>0)this.root.style.setProperty("--water-period",Math.max(.45,Math.min(5,2.08/flow))+"s");
  const u={flow:"m³/h",rpm:this.t("obr./min"),high:"kPa",low:"kPa",suction:"°C",pmv:"%",delta:"K",cop:""};
  const waterOut=val("waterOut"),waterIn=val("waterIn");
  const waterDelta=val("delta")??(waterOut==null||waterIn==null?null:waterOut-waterIn);
  for(const [key,selector] of Object.entries(readings)){
   const k=key==="pressure16"?(route==="heat"?"high":route==="cool"?"low":null):key;
   let label=k?fmt(k,u[k]):"—";
   if(key==="cop")label=heat&&!def?label:"—";
   if(key==="delta"){
    label="ΔT "+this.fmt(waterDelta,"K");
   }
   this.out(this.q(selector),k,label);
  }
  this.q("#pc-pmv-needle").style.transform="translateY("+(-Math.max(0,Math.min(100,val("pmv")??0))*.18)+"px)";
  const actualHz=val("hz"), targetHz=val("hz_zadane");
  this.out(this.freq,"hz",targetHz==null?this.fmt(actualHz,"Hz"):this.fmt(actualHz,"")+" / "+this.fmt(targetHz,"Hz"));
  this.out(this.hyd,"hydraulika",fmt("hydraulika","kW"));
  const p=val("moc"),unit=this.state("moc")?.attributes?.unit_of_measurement;
  this.out(this.power,"moc",this.fmt(unit==="W"&&p!=null?p/1000:unit==="kW"?p:null,"kW"));
  const mobileUnits={outdoor:"°C",waterOut:"°C",waterIn:"°C",flow:"m³/h",hz:"Hz",rpm:this.t("obr./min"),delta:"K",high:"kPa",low:"kPa"};
  for(const node of this.shadowRoot.querySelectorAll("[data-reading]")){
   const key=node.dataset.reading;
   const value=key==="delta"?waterDelta:val(key);
   const missingTemperature=mobileUnits[key]==="°C"&&value===255;
   this.out(node,key,this.fmt(missingTemperature?null:value,mobileUnits[key]));
  }
 }
 getGridOptions(){return {columns:12,rows:"auto"};}
}

return KartaPodgladuPompy;
})();
const DhwView=(()=>{
const odczyty = [
  ["", "Zbiornik", "water", "#38bdf8"],
  ["", "Nastawa", "thermometer-water", "#a78bfa"],
  ["", "Próg załączenia", "thermometer-chevron-down", "#ffb660"],
];
const cwu = {
  on: ["toggle-switch", "Włączone", "#86d99c"],
  off: ["toggle-switch-off-outline", "Wyłączone", "var(--secondary-text-color)"],
};
const tryby = {
  Grzanie: ["radiator", "Grzanie", "#ffb660"],
  Chlodzenie: ["snowflake", "Chłodzenie", "#38bdf8"],
  "DHW Heating": ["water-boiler", "CWU", "#a78bfa"],
  OFF: ["power-standby", "Wyłączone", "var(--secondary-text-color)"],
};
tryby["Chłodzenie"] = tryby.Chlodzenie;
tryby["Grzanie CWU"] = tryby["DHW Heating"];
tryby["Wyłączone"] = tryby.OFF;
const nieznane = ["help-circle-outline", "Nieznane", "var(--secondary-text-color)"];

function agregujTemperature(rows, start, end, numeric) {
  const step = 300000;
  const result = [];
  let index = 0, value = null;
  while (index < rows.length && rows[index][0] <= start) value = numeric(rows[index++][1]);
  for (let from = start; from < end; ) {
    const to = Math.min(end, (Math.floor(from / step) + 1) * step);
    let cursor = from, sum = 0, duration = 0;
    const add = time => {
      if (value !== null) {
        sum += value * (time - cursor);
        duration += time - cursor;
      }
      cursor = time;
    };
    while (index < rows.length && rows[index][0] < to) {
      add(rows[index][0]);
      value = numeric(rows[index++][1]);
    }
    add(to);
    result.push([(from + to) / 2, duration ? sum / duration : null]);
    from = to;
  }
  return result;
}

class KartaOdczytowCwu extends HTMLElement {
  setConfig(config) {
    this.encje=config.encje;
    this.t=config.t;
    this.locale=config.locale;
    if (this.root) {
      if (changed && this.api) {
        this.hass = this.api;
        this.loadHistory();
      }
      return;
    }
    this.root = this.attachShadow({mode: "open"});
    this.root.innerHTML = translateMarkup(`<style>
      .body {padding: 14px 18px 18px}
      .row {display:grid;grid-template-columns:24px minmax(0,1fr) auto;gap:12px;align-items:center;min-height:36px;width:100%;padding:0;border:0;border-radius:6px;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
      .row:hover {background:var(--secondary-background-color)}
      .row:focus-visible {outline:2px solid var(--primary-color);outline-offset:2px}
      ha-icon {--mdc-icon-size:20px}
      strong {font-variant-numeric:tabular-nums;text-align:right}
      .statuses {margin-top:10px;padding-top:8px;border-top:1px solid var(--divider-color)}
      .statuses {display:grid;grid-template-columns:auto minmax(0,1fr);gap:14px}
      .statuses .row {display:flex;gap:8px;align-items:center}
      .statuses .row:first-child strong {display:none}
      .statuses .row:last-child {justify-content:flex-end;flex-wrap:wrap}
      .boiler {display:inline-flex;position:relative;color:var(--secondary-text-color)}
      .boiler[data-state="on"] {color:#ffb660}
      .boiler[data-state="off"]::after {content:"";position:absolute;inset:50% -2px auto;border-top:2px solid currentColor;transform:rotate(-45deg)}
      .history {margin-top:14px;border-top:1px solid var(--divider-color);padding-top:12px}
      .periods,.legend {display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center}
      .periods {display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
      .periods button {padding-inline:4px}
      #range {display:block;margin-top:8px;text-align:center;color:var(--secondary-text-color);font-size:12px}
      .plot {touch-action:pan-y pinch-zoom;cursor:grab;user-select:none}
      .plot[data-dragging] {cursor:grabbing}
      .periods button {font:inherit;color:inherit;background:var(--secondary-background-color);border:1px solid var(--divider-color);border-radius:8px;padding:8px 12px;cursor:pointer}
      .periods button[aria-pressed=true] {background:var(--primary-color);color:var(--text-primary-color,#fff)}
      .plot {width:100%;height:230px;display:block;margin-top:8px}
      .legend,.hint {font-size:12px;color:var(--secondary-text-color);min-height:18px}
      .legend b {display:inline-block;width:14px;border-top:2px solid currentColor;margin-right:4px;vertical-align:middle}
    </style><ha-card><div class="body">
      ${odczyty.map(([,label]) => `<button type="button" class="row"><ha-icon aria-hidden="true"></ha-icon><span>${label}</span><strong>—</strong></button>`).join("")}
      <div class="statuses">
        <button type="button" class="row"><ha-icon aria-hidden="true"></ha-icon><span class="boiler"><ha-icon icon="mdi:water-boiler" aria-hidden="true"></ha-icon></span><span>CWU</span><strong></strong></button>
        <button type="button" class="row"><ha-icon aria-hidden="true"></ha-icon><span>Tryb</span><strong>—</strong></button>
      </div>
      <section class="history" aria-label="Historia temperatur CWU">
        <div class="periods" ${this.collectionKey ? 'hidden style="display:none"' : ""}>${[[6,"6 h"],[24,"24 h"],[168,"7 dni"],[720,"30 dni"]].map(([h,label]) =>
          `<button type="button" data-hours="${h}" aria-pressed="${h===24}">${label}</button>`).join("")}</div>
        <span id="range"></span>
        <svg class="plot" tabindex="0" role="img" aria-label="Historia temperatur. Przeciągnij poziomo lub użyj strzałek klawiatury, aby przesunąć zakres."></svg>
        <div class="hint" role="status"></div>
        <div class="legend">
          <span><b style="color:#38bdf8"></b>Zbiornik · średnia 5 min</span>
          <span><b style="color:#a78bfa"></b>Cel harmonogramu / nastawa aktywna</span>
          <span><b style="color:#a1a1aa;border-top-style:dashed"></b>Nastawa · CWU wył.</span>
          <span><b style="color:#ffb660;border-top-style:dashed"></b>Próg załączenia</span>
          <span><b style="color:#2dd4bf;border-top-width:8px;opacity:.5"></b>Jednorazowe dogrzanie</span>
        </div>
      </section>
    </div></ha-card>`,this.t);
    this.rows = [...this.root.querySelectorAll(".row")];
    this.rows.forEach((row, index) => {
      row.addEventListener("click", () => {
        const {zbiornik,nastawa,prog,cwu,tryb,cel} = this.encje;
        const entities = [zbiornik,this.hasPlan ? cel : nastawa,prog,cwu,this.trybEntity ?? tryb];
        this.inspect?.(entities[index]);
      });
    });
    this.hours = 24;
    this.endTime = null;
    const shift = (milliseconds, base = this.history?.end ?? this.endTime ?? Date.now(), preview = false) => {
      const now = Date.now();
      const end = base + milliseconds;
      this.endTime = end >= now ? null : end;
      this.loadHistory(preview);
    };
    this.plot = this.root.querySelector(".plot");
    let drag;
    this.plot.onpointerdown = event => {
      if (this.rangeManaged || this.collectionKey || !event.isPrimary || event.button !== 0 || !this.history) return;
      drag = {id:event.pointerId, x:event.clientX, y:event.clientY, base:this.history.end, last:0};
      this.plot.setPointerCapture(event.pointerId);
    };
    this.plot.onpointermove = event => {
      if (drag?.id !== event.pointerId) return;
      const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        this.plot.setAttribute("data-dragging", "");
        const now = performance.now();
        if (now - drag.last >= 350 && !this.previewPending) {
          drag.last = now;
          shift(-dx / Math.max(1,this.plot.clientWidth - 46) * this.hours * 3600000, drag.base, true);
        }
      }
    };
    const finish = event => {
      if (drag?.id !== event.pointerId) return;
      const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
      const {base} = drag;
      const moved = this.plot.hasAttribute("data-dragging");
      drag = null;
      this.plot.removeAttribute("data-dragging");
      if (event.type === "pointerup" && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        shift(-dx / Math.max(1,this.plot.clientWidth - 46) * this.hours * 3600000, base);
      } else if (moved) shift(0,base);
    };
    this.plot.onpointerup = this.plot.onpointercancel = this.plot.onlostpointercapture = finish;
    this.plot.onkeydown = event => {
      if (this.rangeManaged || this.collectionKey) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      shift((event.key === "ArrowLeft" ? -1 : 1) * this.hours * 3600000 / 4);
    };
    this.hint = this.root.querySelector(".hint");
    this.root.querySelectorAll("[data-hours]").forEach(button => {
      button.onclick = () => {
        this.hours = Number(button.dataset.hours);
        this.root.querySelectorAll("[data-hours]").forEach(item =>
          item.setAttribute("aria-pressed", String(item === button)));
        this.loadHistory();
      };
    });
  }

  connectedCallback() {
    this.refresh = setInterval(() => { if(this.rangeManaged)return; if (this.collectionKey) this.bindPeriod(); else if (this.endTime === null) this.loadHistory(); }, 60000);
    this.observer = new ResizeObserver(() => this.drawHistory());
    this.observer.observe(this);
    if (this.collectionKey) {
      this.bindPeriod();
      this.periodTimer = setInterval(() => this.bindPeriod(), 1000);
    } else if (!this.rangeManaged && this.api && this.plot) this.loadHistory();
  }

  disconnectedCallback() {
    clearInterval(this.refresh);
    clearInterval(this.periodTimer);
    this.unsubscribePeriod?.();
    this.unsubscribePeriod = null;
    this.periodCollection = null;
    this.request = (this.request ?? 0) + 1;
    this.observer?.disconnect();
  }

  bindPeriod() {
    if (!this.isConnected || !this.plot || !this.api) return;
    const collection = this.api.connection?.["_" + this.collectionKey];
    if (!collection?.subscribe) {
      this.hint.textContent = this.t("Oczekiwanie na selektor okresu HA…");
      return;
    }
    if (collection === this.periodCollection) return;
    this.unsubscribePeriod?.();
    this.periodCollection = collection;
    this.unsubscribePeriod = collection.subscribe(({start, end}) => {
      this.selection = {start: +new Date(start), end: end ? +new Date(end) : Date.now()};
      this.loadHistory();
    });
  }

  async loadHistory(preview = false) {
    if (!this.api || !this.plot || !this.isConnected) return;
    const request = this.request = (this.request ?? 0) + 1;
    if (this.rangeManaged && !this.selection) return;
    const end = this.selection?.end ?? this.endTime ?? Date.now();
    const start = this.selection?.start ?? end - this.hours * 3600000;
    if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return;
    const format = new Intl.DateTimeFormat(this.locale, {timeZone:this.api.config?.time_zone, day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});
    this.root.querySelector("#range").textContent = format.formatRange(start, end);
    if (preview) this.previewPending = true;
    const dataEnd = Math.min(end, Date.now());
    if (dataEnd <= start) {
      this.request = (this.request ?? 0) + 1;
      this.history = null;
      this.plot.replaceChildren();
      this.hint.textContent = this.t("Wybrany okres jest w przyszłości.");
      return;
    }
    const {zbiornik,nastawa,prog,cwu,dogrzanie,cel} = this.encje;
    const ids = [zbiornik,nastawa,prog,cwu,dogrzanie,cel];
    if (!ids.some(Boolean)) {this.hint.textContent=this.t("Wybierz encje w edytorze karty");return;}
    const query = new URLSearchParams({filter_entity_id: [...new Set(ids.filter(Boolean))].join(","), end_time: new Date(dataEnd).toISOString()});
    this.hint.textContent = this.t("Wczytywanie historii…");
    try {
      const data = await this.api.callApi("GET", "history/period/" + encodeURIComponent(new Date(start).toISOString()) + "?" + query);
      if (request !== this.request) return;
      const series = new Map(data.filter(rows => rows.length).map(rows => [rows[0].entity_id,
        rows.map(row => [Date.parse(row.last_changed ?? row.last_updated), row.state])
          .filter(([time]) => Number.isFinite(time)).sort((a,b) => a[0]-b[0])]));
      this.history = {start,end,dataEnd,series: ids.map(id => series.get(id) ?? [])};
      this.drawHistory();
    } catch {
      if (request === this.request) this.hint.textContent = this.t("Nie udało się odczytać historii.");
    } finally {
      if (preview) this.previewPending = false;
    }
  }

  drawHistory() {
    if (!this.history || !this.plot) return;
    const {start,end,dataEnd,series} = this.history;
    const width = Math.floor(this.plot.clientWidth);
    if (width < 80) return;
    const numeric = value => value != null && value !== "" && Number.isFinite(Number(value)) ? Number(value) : null;
    const tank = agregujTemperature(series[0],start,dataEnd,numeric);
    const values = [tank,...series.slice(1,3),series[5]].flatMap(rows => rows.map(([,v]) => numeric(v)).filter(v => v !== null));
    this.plot.replaceChildren();
    this.hint.textContent = values.length ? "" : this.t("Brak danych w wybranym okresie.");
    if (!values.length) return;
    const low = Math.floor(values.reduce((min,v) => Math.min(min,v), 30) / 10) * 10;
    const high = Math.ceil(values.reduce((max,v) => Math.max(max,v), 55) / 10) * 10;
    const x = t => 37 + (t-start)/(end-start)*(width-46);
    const y = v => 196 - (v-low)/(high-low)*177;
    const add = (tag, attrs, label) => {
      const node = document.createElementNS("http://www.w3.org/2000/svg",tag);
      for (const [k,v] of Object.entries(attrs)) node.setAttribute(k,v);
      if (label) node.textContent = label;
      this.plot.append(node);
      return node;
    };
    const tick = Math.max(10, Math.ceil((high-low)/50)*10);
    let boostStart = null;
    for (const [time, value] of [...(series[4] ?? []), [dataEnd, "off"]]) {
      if (time > dataEnd) continue;
      const t = Math.max(start, time);
      if (value === "on") {
        boostStart ??= t;
      } else if (boostStart !== null) {
        if (t > boostStart) {
          const band = add("rect", {x:x(boostStart), y:y(high), width:x(t)-x(boostStart),
            height:y(low)-y(high), fill:"#2dd4bf", opacity:.2});
          const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
          title.textContent = this.t("Jednorazowe dogrzanie");
          band.append(title);
        }
        boostStart = null;
      }
    }
    for (let v=low; v<=high; v+=tick) {
      add("line",{x1:37,x2:width-9,y1:y(v),y2:y(v),stroke:"var(--divider-color)"});
      add("text",{x:30,y:y(v)+4,"text-anchor":"end",fill:"var(--secondary-text-color)","font-size":11},String(v));
    }
    add("text",{x:8,y:12,fill:"var(--secondary-text-color)","font-size":11},"°C");
    const format = new Intl.DateTimeFormat(this.locale, {timeZone:this.api.config?.time_zone,
      ...(end-start>86400000 ? {day:"numeric",month:"short"} : {hour:"2-digit",minute:"2-digit"})});
    for (let i=0;i<=4;i++) {
      const t=start+(end-start)*i/4;
      add("text",{x:x(t),y:217,"text-anchor":i===0?"start":i===4?"end":"middle",
        fill:"var(--secondary-text-color)","font-size":11},format.format(t));
    }
    const paths = {tank:[], on:[], off:[], threshold:[]};
    let lastTank = null;
    for (const [time, raw] of tank) {
      if (time > end) break;
      const value = numeric(raw);
      if (value === null) { lastTank = null; continue; }
      const t = Math.max(start,time);
      paths.tank.push(`${lastTank === null ? "M" : "L"}${x(t)},${y(value)}`);
      lastTank = value;
    }
    const ends = {};
    const events = new Map([[start,[]],[dataEnd,[]]]);
    series.forEach((rows,index) => { if (index === 0 || index === 4) return; rows.forEach(([time,value]) => {
      if (time>dataEnd) return;
      const t=Math.max(start,time);
      if (!events.has(t)) events.set(t,[]);
      events.get(t).push([index,value]);
    }); });
    const state = [null,null,null,null,null,null];
    const targetLine = values => [values[5] ?? values[1], values[5] !== null ? "on" : values[3]];
    let previous = start;
    for (const [t,changes] of [...events].sort((a,b)=>a[0]-b[0])) {
      const [oldTarget, oldStyle] = targetLine(state);
      const oldThreshold = state[2];
      changes.forEach(([i,value]) => {state[i]=i===3?value:numeric(value);});
      const [target, style] = targetLine(state);
      for (const [key, before, after] of [[oldStyle, oldTarget, style === oldStyle ? target : null], ["threshold", oldThreshold, state[2]]]) {
        if (!Object.hasOwn(paths,key) || before===null || t<=previous) continue;
        const contiguous = ends[key]?.time === previous && ends[key]?.value === before;
        paths[key].push(`${contiguous ? "" : `M${x(previous)},${y(before)}`}H${x(t)}${after !== null && after!==before ? "V"+y(after) : ""}`);
        ends[key] = {time:t, value:after ?? before};
      }
      previous=t;
    }
    for (const [key,color,dash] of [["tank","#38bdf8",""],["on","#a78bfa",""],["off","#a1a1aa","5 4"],["threshold","#ffb660","5 4"]]) {
      if (paths[key].length) add("path",{d:paths[key].join(" "),fill:"none",stroke:color,"stroke-width":1.5,"stroke-dasharray":dash});
    }
  }

  set hass(hass) {
    this.api = hass;
    if (!this.rows) return;
    if (this.collectionKey) this.bindPeriod();
    else if (!this.rangeManaged && !this.request) this.loadHistory();
    const state = id => id ? hass.states[id]?.state : undefined;
    const plan = state(this.encje.cel);
    this.hasPlan = plan != null && plan.trim() !== "" && Number.isFinite(Number(plan));
    this.rows[1].querySelector("span").textContent = this.hasPlan ? this.t("Cel harmonogramu") : this.t("Nastawa");
    const permission = state(this.encje.cwu);
    this.trybEntity = this.encje.tryb;
    const mode = state(this.trybEntity);
    const update = (index, icon, value, color) => {
      const row = this.rows[index];
      const symbol = row.querySelector("ha-icon");
      symbol.setAttribute("icon", "mdi:" + icon);
      symbol.style.color = color;
      row.querySelector("strong").textContent = this.t(value);
      if (index === 3) {
        const boiler = row.querySelector(".boiler");
        const heating = modeKind(mode) === "dhw";
        const known = modeKind(mode) !== "unknown";
        boiler.dataset.state = heating ? "on" : known ? "off" : "unknown";
        boiler.querySelector("ha-icon").setAttribute("icon", known ? "mdi:water-boiler" : "mdi:help-circle-outline");
        const status = heating ? this.t("tryb grzania CWU") : known ? this.t("poza trybem CWU") : this.t("tryb nieznany");
        row.title = `${this.t("CWU")}: ${value} · ${status}`;
        row.setAttribute("aria-label", row.title);
      }
    };
    odczyty.forEach(([,,icon,color], index) => {
      const id = this.encje[["zbiornik","nastawa","prog"][index]];
      const value = state(id);
      const numeric = value != null && value.trim() !== "" && Number.isFinite(Number(value));
      const text = index === 1 && this.hasPlan ? new Intl.NumberFormat(this.locale, {maximumFractionDigits:1}).format(Number(plan)) + " °C"
        : index === 1 && permission === "off" ? "Nie dotyczy"
        : index === 1 && permission !== "on" ? "Brak danych"
        : numeric ? new Intl.NumberFormat(this.locale, {maximumFractionDigits:1}).format(Number(value)) + " °C"
        : index === 2 ? "Nie dotyczy" : "Brak danych";
      update(index, icon, text, color);
    });
    update(3, ...(cwu[permission] ?? nieznane));
    update(4, ...(({heat:tryby.Grzanie,cool:tryby.Chlodzenie,dhw:tryby["DHW Heating"],off:tryby.OFF})[modeKind(mode)] ?? nieznane));
  }
}

return KartaOdczytowCwu;
})();
