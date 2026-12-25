// SPDX-License-Identifier: GPL-3.0-only
// Shared icons for the pump overview and parameter card.
const hppPumpIcons={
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
const hppPumpIcon=(name,color)=>`<svg class="pc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="color:${color}" aria-hidden="true" focusable="false">${hppPumpIcons[name]}</svg>`;
