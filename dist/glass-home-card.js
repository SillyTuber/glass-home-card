/* Glass Home build:f320bb4031 – Wandtablet-Dashboard für Home Assistant. Erzeugt aus src/, nicht direkt bearbeiten. */
(() => {
'use strict';
const BUILD = 'f320bb4031';
/*
 * Glass Home – Tablet-Dashboard für Home Assistant
 * Eine einzelne Karte (custom:glass-home-card) mit sieben Seiten im Glas-Look.
 * Alles wird über die Karten-Konfiguration gesteuert – siehe README.md.
 */

// ---------------------------------------------------------------- Symbole
// Eigene Linien-Symbole (24×24, Strichstärke per CSS). In der Konfiguration
// kann statt dieser Namen auch jedes "mdi:…"-Symbol verwendet werden.
const ICONS = {
  dots: 'M5 12h.01M12 12h.01M19 12h.01',
  home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  calendar: 'M8 2.5v3.5M16 2.5v3.5M5 4.5h14a2 2 0 0 1 2 2V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2zM3 10h18',
  bulb: 'M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9 18h6M10 21.5h4',
  thermometer: 'M14 4v10.5a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0zM12 9v7.5',
  blinds: 'M5 3h14a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM4 8h16M4 12.5h16',
  camera: 'M14.5 4.5h-5L7.5 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3.5zM12 10a3.2 3.2 0 1 0 0 6.4A3.2 3.2 0 0 0 12 10z',
  vacuum: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  mesh: 'M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM5 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM19 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM5 17a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM19 17a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM6.5 6.4l3.6 3.8M17.5 6.4l-3.6 3.8M6.5 17.6l3.6-3.8M17.5 17.6l-3.6-3.8',
  refresh: 'M20 11a8 8 0 0 0-14.3-4L3.5 9.5M3.5 4.5v5h5M4 13a8 8 0 0 0 14.3 4l2.2-2.5M20.5 19.5v-5h-5',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  siren: 'M4 20.5h16M6.5 20.5v-7a5.5 5.5 0 0 1 11 0v7zM12 2.5v2.5M4.3 5.3l1.7 1.7M19.7 5.3 18 7M1.5 12.5h2M20.5 12.5h2',
  bolt: 'M13 2 4.5 13.5H12L11 22l8.5-11.5H12z',
  car: 'M19 17h2a1 1 0 0 0 1-1v-3c0-.9-.7-1.7-1.5-1.9L16 10l-2.7-3.4A2 2 0 0 0 11.7 6H6.4a2 2 0 0 0-1.8 1.1L3 10.5A4 4 0 0 0 2 13v3a1 1 0 0 0 1 1h2M9 17h6M7 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM17 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  solar: 'M6 4h12l3.5 13h-19zM12 4v13M4.3 10.5h15.4M12 17v4M8.5 21h7',
  pylon: 'M12 2 7 22M12 2l5 20M4 7.5h16M5.5 12.5h13M9.2 13.5l6 8M14.8 13.5l-6 8',
  power: 'M12 2.5v9.5M18.4 6.6a9 9 0 1 1-12.8 0',
  moon: 'M12 3a6.5 6.5 0 0 0 9 9 9 9 0 1 1-9-9z',
  sofa: 'M20 9V6.5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2V9M2 11.5V16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4.5a2 2 0 0 0-4 0V14H6v-2.5a2 2 0 0 0-4 0zM5 18v2M19 18v2',
  sparkles: 'M10 3.5 8.6 8.1 4 9.5l4.6 1.4L10 15.5l1.4-4.6L16 9.5l-4.6-1.4zM18 14.5v5M15.5 17h5M19 3v3M17.5 4.5h3',
  lock: 'M6 11h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zM8 11V7a4 4 0 0 1 8 0v4',
  unlock: 'M6 11h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zM8 11V7a4 4 0 0 1 7.6-1.7',
  drop: 'M12 3s6 6.2 6 10.7A6 6 0 0 1 6 13.7C6 9.2 12 3 12 3z',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.6 2.4 4 5.6 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.6-4-9s1.4-6.6 4-9z',
  flame: 'M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4.1 2-6 .5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z',
  play: 'M8 5.5v13l11-6.5z',
  right: 'm9 6 6 6-6 6',
  left: 'm15 6-6 6 6 6',
  down: 'm6 9 6 6 6-6',
  up: 'm6 15 6-6 6 6',
  x: 'M6 6l12 12M18 6 6 18',
  check: 'm5 12.5 4.5 4.5L19 7.5',
  plus: 'M12 5v14M5 12h14',
  gear: 'M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  minus: 'M5 12h14',
  cart: 'M2.5 3h2l2.6 12a2 2 0 0 0 2 1.6h8.4a2 2 0 0 0 2-1.6L21 7.5H5.6M9 20.5a.6.6 0 1 0 0-1.2.6.6 0 0 0 0 1.2zM18 20.5a.6.6 0 1 0 0-1.2.6.6 0 0 0 0 1.2z',
  wind: 'M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2M9.6 4.6A2 2 0 1 1 11 8H2M12.6 19.4A2 2 0 1 0 14 16H2',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7.5V12l3 2',
  sunrise: 'M12 2.5v5.5M8.5 5.5 12 2l3.5 3.5M4.9 10.9l1.4 1.4M2 18h2M20 18h2M19.1 10.9l-1.4 1.4M22 21.5H2M16 18a4 4 0 0 0-8 0',
  sunset: 'M12 8V2.5M8.5 4.5 12 8l3.5-3.5M4.9 10.9l1.4 1.4M2 18h2M20 18h2M19.1 10.9l-1.4 1.4M22 21.5H2M16 18a4 4 0 0 0-8 0',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  cloud: 'M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9z',
  'cloud-rain': 'M4 14.9A7 7 0 1 1 15.7 8h1.8a4.5 4.5 0 0 1 2.5 8.2M8 14v2M8 20v1.5M12 16v2M12 21.5V23M16 14v2M16 20v1.5',
  'cloud-snow': 'M4 14.9A7 7 0 1 1 15.7 8h1.8a4.5 4.5 0 0 1 2.5 8.2M8 15h.01M8 19h.01M12 17h.01M12 21h.01M16 15h.01M16 19h.01',
  'cloud-fog': 'M4 14.9A7 7 0 1 1 15.7 8h1.8a4.5 4.5 0 0 1 2.5 8.2M16 17H7M17 21H9',
  'cloud-bolt': 'M6 16.3A7 7 0 1 1 15.7 8h1.8a4.5 4.5 0 0 1 .5 9M13 12l-3 5h4l-3 5',
  'cloud-sun': 'M12 2v2M4.9 4.9l1.4 1.4M20 12h2M19.1 4.9l-1.4 1.4M15.9 12.6A4 4 0 1 0 9.2 9.1M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6z',
  tv: 'M4 5h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM8 21h8',
  lamp: 'M12 2.5v3.5M5 13.5a7 7 0 0 1 14 0zM9.5 17a2.5 2.5 0 0 0 5 0',
  strip: 'M3 10h18v4H3zM7 7V5M12 7V5M17 7V5M7 17v2M12 17v2M17 17v2',
  spot: 'M7 3h10l-1.5 7h-7zM12 10v3M8.5 17.5l-1.5 2M12 18v2.5M15.5 17.5l1.5 2',
  window: 'M5 3h14a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM12 3v18M4 12h16',
  door: 'M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17M3 21h18M14.5 12h.01',
  walk: 'M13.5 5a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4zM9 22l2-5.5-2.5-2.5 1-5.5 3-1 2 3.5 3.5 1.5M9.5 8.5 6.5 10.5v3M13 16.5l2 2v3.5',
  'eye-off': 'M9.9 4.2A10 10 0 0 1 12 4c7 0 10 8 10 8a13 13 0 0 1-1.7 2.7M6.6 6.6A13 13 0 0 0 2 12s3 8 10 8a9.7 9.7 0 0 0 5.4-1.6M2 2l20 20M9.9 9.9a3 3 0 1 0 4.2 4.2',
  battery: 'M4 7h13a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM22 11v2M6 10.5v3',
  tablet: 'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM12 18h.01',
  euro: 'M18 7a6 6 0 1 0 0 10M4 10h9M4 14h9',
  washer: 'M5 2h14a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM12 9a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM7 5.5h.01M10 5.5h.01',
  trash: 'M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6',
  coffee: 'M17 8h1a4 4 0 1 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4zM6 2v2.5M10 2v2.5M14 2v2.5',
  plug: 'M12 22v-5M9 8V2M15 8V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z',
  user: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  stop: 'M7 7h10v10H7z',
  pause: 'M9 5v14M15 5v14',
  dock: 'M4 20h16M6 20V9a6 6 0 0 1 12 0v11M9.5 14h5',
  zone: 'M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M10.5 4h3M10.5 20h3M4 10.5v3M20 10.5v3',
  printer: 'M6 9V2.5h12V9M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7.5H6z',
  alert: 'M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
  list: 'M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01',
  bed: 'M2 5v15M2 9h18a2 2 0 0 1 2 2v9M2 17h20M6.5 9v-1.5',
  tree: 'M12 22v-6M7 16h10l-3-4.5h2L12 5l-4 6.5h2z',
  filter: 'M3 5h18l-7 8.5V20l-4-2v-4.5z',
  brush: 'M3 12h18M6 12v5M10 12v6M14 12v6M18 12v5M5 8h14v4H5z',
  star: 'M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  radiator: 'M5 5v14M9 5v14M13 5v14M17 5v14M3 8h2M3 16h2M19 8h2M19 16h2M5 5h14M5 19h14',
  water: 'M3 8c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 14c2-2 4-2 6 0s4 2 6 0 4-2 6 0',
  bell: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0',
  info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v5M12 8h.01',
};
const FILLED = { play: 1, stop: 1 };

function ic(name, cls) {
  const c = cls ? ' ' + cls : '';
  if (!name) return '';
  if (String(name).includes(':')) return `<ha-icon class="ic${c}" icon="${name}"></ha-icon>`;
  const d = ICONS[name] || ICONS.info;
  return `<svg class="ic${FILLED[name] ? ' f' : ''}${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
}

// Wetterzustände → [Text, Symbol]
const WEATHER = {
  'clear-night': ['Klar', 'moon'], cloudy: ['Bewölkt', 'cloud'], exceptional: ['Unwetter', 'alert'],
  fog: ['Nebel', 'cloud-fog'], hail: ['Hagel', 'cloud-snow'], lightning: ['Gewitter', 'cloud-bolt'],
  'lightning-rainy': ['Gewitter', 'cloud-bolt'], partlycloudy: ['Teils bewölkt', 'cloud-sun'],
  pouring: ['Starkregen', 'cloud-rain'], rainy: ['Regen', 'cloud-rain'], snowy: ['Schnee', 'cloud-snow'],
  'snowy-rainy': ['Schneeregen', 'cloud-snow'], sunny: ['Sonnig', 'sun'], windy: ['Windig', 'wind'],
  'windy-variant': ['Windig', 'wind'],
};

// ---------------------------------------------------------------- Gestaltung
// Entwurfsbreite 1280 px – die ganze Bühne wird passend zum Bildschirm skaliert.
const CSS = `
:host{display:block;position:relative;overflow:hidden;background:#6f9fe0;touch-action:manipulation}
*{box-sizing:border-box;margin:0;padding:0}
button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
#stage{position:absolute;left:0;top:0;width:1280px;height:800px;transform-origin:0 0;overflow:hidden;color:#fff;opacity:.999;
  font-family:'Outfit',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;font-weight:400;-webkit-font-smoothing:antialiased;
  user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;text-rendering:optimizeLegibility;
  background:linear-gradient(177deg,#5789d6 0%,#6798de 24%,#7ba8e5 52%,#9bbfec 82%,#aecbf0 100%)}
.amb{position:absolute;inset:-18%;pointer-events:none;
  background:radial-gradient(520px 380px at 20% 24%,rgba(255,255,255,.10),transparent 70%),
    radial-gradient(760px 520px at 80% 82%,rgba(255,255,255,.10),transparent 70%),
    radial-gradient(640px 440px at 72% 6%,rgba(58,104,200,.38),transparent 70%);
}
.amb.move{animation:drift 70s ease-in-out infinite alternate}
@keyframes drift{from{transform:translate3d(-2%,-1%,0) scale(1)}to{transform:translate3d(3%,2%,0) scale(1.08)}}
.ic{width:1em;height:1em;font-size:20px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;flex:none;display:block}
.ic.f{fill:currentColor;stroke:none}
ha-icon.ic{--mdc-icon-size:1em;display:inline-flex;stroke:none;fill:currentColor}
[data-act]{cursor:pointer}
.tap{transition:transform .2s cubic-bezier(.2,.8,.2,1)}
.tap:active{transform:scale(.96)}
.scroll{overflow-y:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.scroll::-webkit-scrollbar{display:none}

/* ---------- Kopfzeile */
header{position:absolute;left:0;right:0;top:0;height:92px;padding:20px 28px 0 30px;display:flex;align-items:flex-start;gap:18px;z-index:3}
.clock{font-size:60px;font-weight:300;line-height:1;letter-spacing:-.5px;font-variant-numeric:tabular-nums;margin-top:-2px}
.dw{display:flex;flex-direction:column;gap:3px;margin-top:5px}
.date{display:flex;flex-direction:column;line-height:1.2;white-space:nowrap}
.date b{font-size:22px;font-weight:600}
.date span{font-size:17px;color:color-mix(in srgb,currentColor 86%,transparent)}
.wx{font-size:16px;display:flex;align-items:center;gap:7px;white-space:nowrap}
.wx .chev{font-size:14px;color:color-mix(in srgb,currentColor 55%,transparent)}
.wx .wi{font-size:19px}
.chips{margin-left:auto;display:flex;gap:10px;margin-top:6px}
.chip{height:40px;border-radius:20px;padding:0 17px 0 13px;display:flex;align-items:center;gap:9px;font-size:15.5px;font-weight:500;white-space:nowrap;
  background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.2);box-shadow:inset 0 1px 0 rgba(255,255,255,.18);animation:pop .45s cubic-bezier(.3,1.4,.5,1) backwards}
@keyframes pop{from{opacity:0;transform:scale(.9) translateY(-6px)}to{opacity:1;transform:none}}
.chip .ic{font-size:19px}
.chip.warn .ic{color:#ffa860}
.chip.ppl{padding-left:8px}
.avs{display:flex}
.av{width:27px;height:27px;border-radius:50%;display:grid;place-items:center;font-size:12.5px;font-weight:600;background:#dcebfc;color:#3b5c96;
  border:2px solid rgba(255,255,255,.9);margin-left:-9px;background-size:cover;background-position:center;transition:opacity .4s,filter .4s}
.av:first-child{margin-left:0}
.av.away{background-color:rgba(196,210,232,.8);color:rgba(60,85,130,.55);border-color:rgba(255,255,255,.45);filter:grayscale(.6);opacity:.75}

.hall{position:absolute;left:50%;top:20px;transform:translateX(-50%);height:52px;min-width:236px;padding:0 24px;border:0;border-radius:26px;display:flex;align-items:center;justify-content:center;gap:12px;
  background:#f8c754;color:#4d3407;font-size:18px;font-weight:600;white-space:nowrap;box-shadow:0 8px 26px rgba(248,190,80,.28);transition:background-color .35s,color .35s,box-shadow .35s,transform .18s}
.hall .ic{font-size:21px;stroke-width:2.2}
.hall em{font-style:normal;min-width:26px;height:26px;padding:0 7px;border-radius:13px;background:rgba(77,52,7,.16);display:grid;place-items:center;font-size:15px}
.hall:active{transform:translateX(-50%) scale(.95)}
.hall.armed{background:#e4604a;color:#fff;box-shadow:0 8px 26px rgba(228,96,74,.4)}
.hall:disabled{background:rgba(255,255,255,.12);color:rgba(255,255,255,.75);box-shadow:none;cursor:default}

/* ---------- Seiten */
main{position:absolute;left:0;right:0;top:92px;bottom:80px;padding:4px 26px 0;z-index:1;transition:opacity .15s ease,transform .15s ease}
main.leave{opacity:0;transform:scale(.985)}
main.enter [data-in]{animation:in .55s cubic-bezier(.2,.8,.2,1) backwards;animation-delay:calc(var(--i,0)*26ms)}
@keyframes in{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:none}}
.col{display:flex;flex-direction:column;min-height:0;min-width:0}
.lbl{font-size:16px;font-weight:500;height:30px;display:flex;align-items:center;gap:10px;padding:0 4px;flex:none}
.lbl small{margin-left:auto;font-size:14px;font-weight:400;color:color-mix(in srgb,currentColor 85%,transparent)}
.lbl .lr2{margin-left:auto;display:flex;align-items:center;gap:10px;font-size:15px}
.tile{position:relative;border-radius:22px;background:linear-gradient(158deg,rgba(255,255,255,.12) 0%,rgba(255,255,255,.19) 52%,rgba(255,255,255,.27) 100%);border:1px solid rgba(255,255,255,.2);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 10px 30px rgba(45,85,160,.10);overflow:hidden;
  transition:transform .2s cubic-bezier(.2,.8,.2,1),background-color .4s,opacity .4s}
.tile::before{content:"";position:absolute;inset:0;border-radius:inherit;opacity:0;transition:opacity .7s ease;pointer-events:none;
  background:radial-gradient(125% 95% at 100% 0%,rgba(255,198,130,.88),transparent 58%),radial-gradient(115% 95% at 0% 100%,rgba(255,188,120,.8),transparent 60%)}
.tile.warm::before{opacity:1}
.tile>*{position:relative}
.ib{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.2);
  transition:background-color .45s,color .45s,box-shadow .45s,border-color .45s;flex:none}
.ib .ic{font-size:21px}
.ib.amber{background:#f8c754;border-color:transparent;color:#6b4a10;box-shadow:0 4px 14px rgba(255,190,80,.45)}
.ib.orange{background:#f7a65c;border-color:transparent;color:#6b3a10;box-shadow:0 4px 14px rgba(255,160,80,.4)}
.ib.sky{background:#8fdcf8;border-color:transparent;color:#1f5f9a}
.ib.green{background:#7fe0a8;border-color:transparent;color:#17603a}
.ni{width:42px;height:42px;border-radius:12px;background:rgba(70,100,150,.42);display:grid;place-items:center;flex:none;transition:background-color .4s,color .4s}
.ni .ic{font-size:22px}
.ni.dark{background:#17181c}
.ni.hl{color:#ffbb6e}
.ni.violet{background:rgba(124,112,236,.75)}.ni.tan{background:rgba(196,170,138,.85)}.ni.blue{background:rgba(92,128,236,.8)}.ni.sand{background:rgba(214,204,186,.8)}
.ni.red{background:rgba(232,110,90,.8)}.ni.greenb{background:rgba(74,184,134,.8)}
.nt{flex:1;min-width:0}
.nt b{display:block;font-size:16.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nt span{display:block;font-size:13.5px;color:color-mix(in srgb,currentColor 88%,transparent);line-height:1.3;overflow:hidden;text-overflow:ellipsis}
.nt span em{font-style:normal;color:#ffd08f}
.pw{width:34px;height:34px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;display:grid;place-items:center;flex:none;transition:background-color .35s,color .35s,transform .2s}
.pw .ic{font-size:17px;color:color-mix(in srgb,currentColor 90%,transparent)}
.pw.on{background:#f8c754;color:#6b4a10}
.pw:active{transform:scale(.88)}
.oo{height:36px;border-radius:18px;background:rgba(58,98,180,.46);padding:3px;display:flex;position:relative;flex:none}
.oo button{width:46px;border:0;background:none;color:#fff;font-size:13.5px;font-weight:600;border-radius:15px;position:relative;z-index:1;padding:0;transition:color .3s,transform .18s}
.oo button:active{transform:scale(.9)}
.oo .si{position:absolute;top:3px;bottom:3px;left:3px;width:46px;border-radius:15px;background:rgba(255,255,255,.3);opacity:0;transition:left .38s cubic-bezier(.3,1.3,.5,1),opacity .3s,background-color .3s}
.oo.on .si{opacity:1;background:#f8c754}
.oo.on button:first-of-type{color:#6b4a10}
.oo.off .si{opacity:1;left:49px}
.pill{height:24px;padding:0 10px;border-radius:12px;font-size:12.5px;font-weight:600;display:inline-flex;align-items:center;gap:5px;background:rgba(58,88,150,.6);white-space:nowrap;flex:none;transition:background-color .4s}
.pill .ic{font-size:14px}
.pill .dot{width:7px;height:7px;margin-right:1px;background:#fff;box-shadow:0 0 7px rgba(255,255,255,.9)}
.pill.heat{background:#de7b58}.pill.ok{background:#49b783}.pill.warnp{background:#e89a4a}
.sw{width:54px;height:32px;border-radius:16px;background:rgba(255,255,255,.26);position:relative;flex:none;transition:background-color .3s}
.sw::after{content:"";position:absolute;left:3px;top:3px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 2px 5px rgba(0,0,0,.2);transition:transform .34s cubic-bezier(.3,1.4,.5,1)}
.sw.on{background:#56cf74}
.sw.on::after{transform:translateX(22px)}
.gbtn{border-radius:23px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.14);color:#fff;font-size:15.5px;font-weight:500;display:flex;align-items:center;justify-content:center;gap:8px;height:46px;transition:transform .2s,background-color .3s}
.gbtn .ic{font-size:16px}
.gbtn:active{transform:scale(.96);background:rgba(255,255,255,.26)}
.empty{font-size:14px;color:color-mix(in srgb,currentColor 84%,transparent);padding:8px 4px}

/* ---------- Navigation + Hinweis */
nav{position:absolute;left:0;right:0;margin:0 auto;width:max-content;bottom:16px;height:50px;padding:5px;border-radius:25px;display:flex;gap:2px;z-index:4;
  background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.2);box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 10px 30px rgba(45,85,160,.12)}
nav .ind{position:absolute;top:5px;left:5px;width:0;height:38px;border-radius:19px;background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.26);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.3);transition:left .45s cubic-bezier(.3,1.3,.5,1),width .45s cubic-bezier(.3,1.3,.5,1);pointer-events:none}
nav button{position:relative;height:38px;padding:0 17px;border:0;background:none;font-size:15.5px;display:flex;align-items:center;gap:9px;border-radius:19px;color:rgba(255,255,255,.92);transition:color .25s,transform .2s;white-space:nowrap}
nav button.on{color:#fff}
nav button.dflt{font-weight:600;background:rgba(255,255,255,.14);margin-right:11px;color:#fff}
nav button.dflt::after{content:'';position:absolute;right:-7px;top:9px;bottom:9px;width:1px;background:rgba(255,255,255,.3)}
nav button.dflt .ic{stroke-width:2.2}
nav button:active{transform:scale(.94)}
nav button .ic{font-size:18px}
#toast{position:absolute;left:50%;bottom:86px;transform:translate(-50%,14px) scale(.94);opacity:0;pointer-events:none;z-index:9;height:42px;padding:0 20px;border-radius:21px;
  background:#1d2b4d;color:#fff;font-size:15.5px;font-weight:600;display:flex;align-items:center;gap:9px;box-shadow:0 12px 30px rgba(20,35,80,.35);
  transition:opacity .22s,transform .32s cubic-bezier(.3,1.4,.5,1);white-space:nowrap}
#toast.show{opacity:1;transform:translate(-50%,0)}

/* ---------- Zuhause */
.page-home{display:grid;grid-template-columns:1fr 1.95fr;gap:32px}
.page-home .ov{gap:14px}
.page-home .ov .now{flex:none;height:72px;min-height:0;border-radius:22px;padding:7px 20px;gap:17px}
.page-home .ov .nt b{font-size:18px}
.page-home .ov .nt{min-width:0}
.page-home .ov .nt span{font-size:15px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.page-home .ov .ni{width:46px;height:46px;border-radius:14px}
.page-home .ov .nv{font-size:27px}
.page-other{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:220px;gap:20px;align-content:start}
.page-other .now{display:grid;grid-template-columns:1fr auto;grid-template-rows:auto 1fr;border-radius:26px;padding:22px 24px;gap:0;min-height:0}
.page-other .now .ni{width:60px;height:60px;border-radius:18px;grid-area:1/1}
.page-other .now .ni .ic{font-size:31px}
.page-other .now .nt{grid-area:2/1/3/3;align-self:end}
.page-other .now .nt b{font-size:22px}
.page-other .now .nt span{font-size:17px}
.page-other .now .pw{grid-area:1/2;width:52px;height:52px}
.page-other .now .pw .ic{font-size:24px}
.net .ni{background:#3f7fd6;color:#fff}
.net .nv{margin-top:-3px;height:60px;text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.net .nv strong{display:block;font-size:30px;font-weight:400;line-height:1.15}.net .nv span{font-size:18px;opacity:.85}
.net .nv em{font-style:normal;font-size:.8em;opacity:.7;margin-right:5px}.net .nv small{font-size:14px;opacity:.8;margin-left:5px}
.net .nb{display:grid;gap:5px;margin-top:12px}.net .nb i{display:block;height:7px;border-radius:4px;background:rgba(255,255,255,.14);overflow:hidden}
.net .nb s{display:block;height:100%;min-width:7px;border-radius:4px;background:#8fc3ff;transition:width .8s}.net .nb .dn s{background:#2560c4}.dark .net .nb .dn s{background:#8fc3ff}.net .nb .up s{background:#fff}
.ov{flex:1;display:flex;flex-direction:column;gap:10px;min-height:0}
.nv{font-size:24px;font-weight:300;flex:none;white-space:nowrap}
.ni.lit{background:#f8c754;color:#6b4a10}
.dark .ni.lit{background:#f8c754}
.cald{flex:1;min-height:0;padding:14px 18px 8px;border-radius:20px;display:flex;flex-direction:column;gap:6px}
.cald .t1{font-size:16.5px;font-weight:600;flex:none}
.cald .t2{font-size:14px}
.cdl{flex:1;min-height:0;overflow:hidden;display:flex;flex-direction:column}
.cdr{display:grid;grid-template-columns:82px 4px 1fr;gap:12px;align-items:center;min-height:33px;flex:0 0 auto;font-size:15px}
.cdr b{font-weight:500;display:inline-block;min-width:27px;margin-right:5px}
.cdr span{font-size:12.5px;color:color-mix(in srgb,currentColor 80%,transparent)}
.cdr i{height:20px;border-radius:2px;background:#ff5d5d}
.cdr p{line-height:1.25;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cdr.soon b{color:#ffd08f}

/* ---------- Raum-Fenster */
#sheet{position:absolute;inset:0;z-index:6;display:grid;place-items:center;pointer-events:none}
#sheet.open{pointer-events:auto}
#sheet.out{opacity:0;transition:opacity .16s ease;pointer-events:none}
#sheet .dim{position:absolute;inset:0;background:rgba(18,34,76,.5);animation:fade .25s ease;cursor:default}
.dark #sheet .dim{background:rgba(4,8,20,.66)}
.sheet{position:relative;width:940px;max-width:94%;max-height:90%;border-radius:30px;padding:20px 24px 24px;display:flex;flex-direction:column;min-height:0;
  background:linear-gradient(158deg,#5786d3,#86ade6);border:1px solid rgba(255,255,255,.32);box-shadow:0 30px 80px rgba(15,30,75,.45);animation:sheet .32s cubic-bezier(.2,.9,.3,1.1)}
.dark .sheet{background:linear-gradient(158deg,#1c2849,#273458);border-color:rgba(255,255,255,.14);box-shadow:0 30px 80px rgba(0,0,0,.6)}
.sheet.one{width:520px}
@keyframes sheet{from{opacity:0;transform:translateY(18px) scale(.96)}to{opacity:1;transform:none}}
.shh{display:flex;align-items:center;gap:18px;margin-bottom:16px;flex:none}
.shh>b{font-size:26px;font-weight:600}
.shh>span{font-size:18px;display:flex;align-items:center;gap:6px}
.shh .wo{color:#ffb27a}
.shh .rb{margin-left:auto;width:46px;height:46px}
.shb{display:grid;grid-template-columns:1.1fr 1fr;gap:18px;min-height:0}
.sheet.one .shb{grid-template-columns:1fr}
.shc{display:flex;flex-direction:column;gap:10px;min-height:0;min-width:0}
.shc>*{flex:none}
.sheet .lt:only-child{grid-column:1/-1}
#stage:not(.dark) #sheet .lt.on{background:linear-gradient(160deg,#cb8a52,#b06f50);border-color:rgba(255,226,190,.5)}
#sheet .tile{box-shadow:inset 0 1px 0 rgba(255,255,255,.14)}
.hs{height:68px;border-radius:20px;padding:0 13px 0 16px;display:flex;align-items:center;gap:8px}
.hs>b{flex:1;min-width:0;font-size:16px;font-weight:600;display:flex;align-items:center;gap:8px;white-space:nowrap}
.hs em{font-style:normal;font-weight:400;color:color-mix(in srgb,currentColor 84%,transparent)}
.hs .fl{font-size:15px;color:#ff9450}
.hs .hx{font-size:15px;margin-right:6px}
.rcams{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}
.rcam{height:128px;border-radius:20px;background:rgba(20,32,66,.6)}
.rcam img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.rcam b{position:absolute;left:0;right:0;bottom:0;padding:22px 14px 9px;font-size:15px;font-weight:600;background:linear-gradient(transparent,rgba(8,14,32,.75))}
.big{padding:16px 18px;display:flex;flex-direction:column;justify-content:space-between;min-height:0}
.big .top{display:flex;justify-content:space-between;align-items:flex-start}
.big .num{font-size:35px;font-weight:300;line-height:1;display:flex;align-items:baseline;gap:5px;margin-top:3px;letter-spacing:-.5px}
.big .num small{font-size:14px;font-weight:400;color:color-mix(in srgb,currentColor 90%,transparent);letter-spacing:0}
.big .t1{font-size:17.5px;font-weight:600}
.big .t2{font-size:14px;color:color-mix(in srgb,currentColor 88%,transparent);line-height:1.38;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.big .ev{display:flex;align-items:center;gap:8px;font-size:14px;line-height:1.45;white-space:nowrap;overflow:hidden}
.ev i{width:7px;height:7px;border-radius:50%;background:#ff5d5d;flex:none}
.ev span{overflow:hidden;text-overflow:ellipsis}
.scn{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:6px;padding:7px;border-radius:22px;height:86px;flex:none}
.sc{border-radius:16px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.12);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;
  font-size:14px;color:rgba(255,255,255,.88);transition:transform .18s,background-color .35s,color .3s;min-width:0}
.sc span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;padding:0 4px}
.sc .ic{font-size:19px}
.sc:active{transform:scale(.94)}
.sc.armed{background:rgba(255,206,164,.66);color:#fff;animation:pulse 1.1s ease-in-out infinite}
.sc.active{background:rgba(255,174,98,.78);color:#fff}
@keyframes pulse{50%{background:rgba(255,190,140,.85)}}
.rooms{flex:1;display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:minmax(112px,129.3px);align-content:start;gap:14px;min-height:0}
.room{border-radius:22px;padding:13px 18px 12px;display:flex;flex-direction:column;justify-content:space-between}
.room .rn{font-size:17.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.room .rt{display:flex;align-items:center;gap:7px;min-height:26px}
.room .tv{font-size:31px;font-weight:300;line-height:1}
.room .tv small{font-size:13px;color:color-mix(in srgb,currentColor 84%,transparent);margin-left:6px;font-weight:400}
.room .fl{font-size:15px;color:#ff9450}
.room .hum{margin-left:auto;font-size:15.5px;font-weight:500;display:flex;align-items:center;gap:4px}
.hum .ic{font-size:13px;color:color-mix(in srgb,currentColor 70%,transparent)}
.room .rl{display:flex;align-items:center;gap:7px;font-size:15px;color:color-mix(in srgb,currentColor 92%,transparent);height:18px;white-space:nowrap}
.rl .ic{font-size:17px}
.rl .wn{color:#ff9a52;margin-left:6px}
.room.warm .rl .ic:first-child{color:#ffd88a}
.nowl{flex:1;display:flex;flex-direction:column;gap:10px;min-height:0}
.now{border-radius:20px;padding:13px 16px;display:flex;align-items:center;gap:14px;min-height:68px;flex:none}

/* ---------- Planer */
.page-planer{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:18px}
.pcard{border-radius:24px;padding:14px 16px;display:flex;flex-direction:column;min-height:0;flex:1}
.week{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-bottom:6px;flex:none}
.wd{border-radius:14px;height:62px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;background:rgba(255,255,255,.1);font-size:12.5px}
.wd b{font-size:19px;font-weight:400;line-height:1.1}
.wd.today{background:#fff;color:#2c3550;box-shadow:0 6px 16px rgba(20,40,100,.18)}
.wd i{width:5px;height:5px;border-radius:50%;background:#ff7b6b;opacity:0}
.wd.has i{opacity:1}
.ag{flex:1;min-height:0}
.agd{font-size:12.5px;letter-spacing:1.2px;text-transform:uppercase;color:color-mix(in srgb,currentColor 84%,transparent);margin:10px 4px 5px;font-weight:500}
.age{display:flex;align-items:center;gap:12px;padding:8px 12px;border-radius:14px;background:rgba(255,255,255,.1);margin-bottom:6px}
.age i{width:4px;height:30px;border-radius:2px;background:#ff7b6b;flex:none}
.age b{font-size:15.5px;font-weight:500;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.age span{font-size:13px;color:color-mix(in srgb,currentColor 84%,transparent)}
.age div{min-width:0}
.wnow{display:flex;align-items:center;gap:14px;margin:2px 2px 10px}
.wnow .ic{font-size:50px;stroke-width:1.3}
.wnow b{font-size:44px;font-weight:300;line-height:1;letter-spacing:-1px}
.wnow span{font-size:14px;color:color-mix(in srgb,currentColor 90%,transparent);line-height:1.4}
.fc{display:flex;align-items:center;gap:10px;padding:7px 10px;border-radius:13px;background:rgba(255,255,255,.1);margin-bottom:6px;font-size:15px}
.fc b{font-weight:500;width:34px}
.fc .ic{font-size:21px}
.fc span{color:color-mix(in srgb,currentColor 85%,transparent);font-size:13.5px;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fc em{font-style:normal;font-weight:500;white-space:nowrap}
.fc em small{color:color-mix(in srgb,currentColor 84%,transparent);font-weight:400;font-size:13.5px;margin-left:6px}
.td{display:flex;align-items:center;gap:12px;padding:9px 12px;border-radius:14px;background:rgba(255,255,255,.1);margin-bottom:6px;font-size:15.5px}
.td i{width:22px;height:22px;border-radius:50%;border:2px solid rgba(255,255,255,.8);flex:none;display:grid;place-items:center;transition:background-color .3s}
.td span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.td small{margin-left:auto;font-size:13px;color:rgba(255,255,255,.84);white-space:nowrap;padding-left:8px}
.td i .ic{font-size:13px;color:#3b5c96;stroke-width:2.6}
.td.done{opacity:.62}
.td.done i{background:#fff}
.tadd{display:flex;gap:8px;margin-top:8px;flex:none;align-items:center}
.tin{flex:1;min-width:0;height:46px;border-radius:23px;border:1px solid rgba(255,255,255,.4);background:rgba(255,255,255,.2);color:#fff;font:inherit;font-size:16px;padding:0 18px;outline:none;user-select:text;-webkit-user-select:text}
.tin::placeholder{color:rgba(255,255,255,.72)}
.tin:focus{border-color:#fff;background:rgba(255,255,255,.26)}

/* ---------- Licht */
.page-lights{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;align-items:start;padding-bottom:10px}
.lcol{display:flex;flex-direction:column;gap:16px;min-width:0}
.grp{padding:12px 14px 14px;border-radius:24px}
.gh{display:flex;align-items:center;gap:10px;height:42px;padding:0 2px 0 6px;margin-bottom:8px}
.gh b{font-size:18px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gh span{font-size:14px;color:color-mix(in srgb,currentColor 88%,transparent);white-space:nowrap}
.gp{margin-left:auto;width:40px;height:40px;border-radius:50%;border:0;background:#f8c754;color:#6b4a10;display:grid;place-items:center;box-shadow:0 4px 14px rgba(255,190,80,.4);
  flex:none;animation:pop .4s cubic-bezier(.3,1.4,.5,1) backwards;transition:transform .2s}
.gp:active{transform:scale(.88)}
.lg{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.lt{position:relative;height:118px;border-radius:17px;padding:12px 14px;background:rgba(255,255,255,.13);border:1px solid rgba(255,255,255,.14);display:flex;flex-direction:column;justify-content:flex-end;
  transition:transform .18s cubic-bezier(.2,.8,.2,1),background-color .5s,border-color .5s,color .4s;min-width:0}
.lt:active{transform:scale(.95)}
.lt .ib{position:absolute;left:12px;top:9px;width:34px;height:34px}
.lt .ib .ic{font-size:18px}
.lt b{font-size:16px;font-weight:600;line-height:1.12;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.lt span{font-size:13.5px;color:color-mix(in srgb,currentColor 88%,transparent)}
.lt.on{background:rgba(255,222,184,.74);border-color:rgba(255,240,220,.5)}
.lt.na{background:rgba(255,255,255,.07);color:rgba(255,255,255,.62)}
.lt.na .ib{background:none;border:1px dashed rgba(255,255,255,.42)}
.ring{position:absolute;right:11px;top:12px;width:26px;height:26px;border-radius:50%;
  background:conic-gradient(#ff5e5e,#ffb84d,#f6f05a,#5de08a,#4dc4ff,#7b6dff,#e267ff,#ff5e5e);
  -webkit-mask:radial-gradient(circle,transparent 7.5px,#000 8.5px);mask:radial-gradient(circle,transparent 7.5px,#000 8.5px);transition:transform .2s}
.ring:active{transform:scale(1.2) rotate(40deg)}
.sum{height:76px;border-radius:24px;padding:0 15px 0 16px;display:flex;align-items:center;gap:13px}
.sum .ib{flex:none}
.sum .num{flex:1;min-width:0;font-size:30px;font-weight:300;line-height:1;display:flex;align-items:baseline;gap:6px;letter-spacing:-.5px;white-space:nowrap}
.sum .abtn{height:46px;border-radius:23px;padding:0 20px;flex:none;font-size:15.5px}
.sum .num small{font-size:14px;letter-spacing:0;color:color-mix(in srgb,currentColor 90%,transparent)}
.abtn{height:50px;border-radius:25px;border:0;background:rgba(255,255,255,.3);color:#fff;font-size:16px;font-weight:500;display:flex;align-items:center;justify-content:center;gap:9px;
  transition:transform .2s,background-color .35s}
.abtn:active{transform:scale(.96)}
.abtn.armed{background:rgba(255,206,164,.8);animation:pulse 1.1s ease-in-out infinite}
.abtn[disabled]{opacity:.55}

/* ---------- Klima */
.page-climate{display:grid;gap:14px;grid-auto-rows:minmax(0,1fr);padding-bottom:4px}
.cl{border-radius:24px;padding:14px 16px 12px;display:flex;flex-direction:column;min-height:0}
.ch{display:flex;align-items:center;justify-content:space-between;gap:8px;height:28px;flex:none}
.ch b{font-size:17.5px;font-weight:600;white-space:nowrap;min-width:0;display:flex;align-items:center;gap:8px}
.ch b span{overflow:hidden;text-overflow:ellipsis}
.ch b .ic{font-size:14px;color:color-mix(in srgb,currentColor 60%,transparent)}
.cr{display:flex;align-items:flex-end;gap:12px;margin-top:2px;flex:none}
.ct{font-size:42px;font-weight:300;line-height:1.05;letter-spacing:-.5px;white-space:nowrap}
.cs,.ce{display:flex;flex-direction:column;font-size:14px;line-height:1.5;padding-bottom:5px;white-space:nowrap}
.cs b{font-weight:500;display:flex;align-items:center}
.ce{margin-left:auto;align-items:flex-end;font-weight:500;font-size:17.5px;padding-bottom:4px}
.ce span{display:flex;align-items:center;gap:5px}
.ce .ic{font-size:17px}
.dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#ff8a5c;margin-right:6px;box-shadow:0 0 8px #ff8a5c;animation:glow 1.8s ease-in-out infinite}
@keyframes glow{50%{opacity:.45}}
.chart{flex:1;min-height:54px;margin-top:6px;border-radius:14px;background:rgba(30,50,108,.74);position:relative;overflow:hidden;display:grid;place-items:center;font-size:14px;font-weight:500}
.chart svg{position:absolute;inset:0;width:100%;height:100%}
.chart .ln{fill:none;stroke:#cfe3ff;stroke-width:2;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke;stroke-dasharray:1;stroke-dashoffset:1;animation:draw 1.4s .15s ease-out forwards}
@keyframes draw{to{stroke-dashoffset:0}}
.chart .ar2{fill:url(#gh-area);animation:fade 1.2s .5s backwards}
@keyframes fade{from{opacity:0}to{opacity:1}}
.chart .tg{stroke:#ffb27a;stroke-width:1.2;stroke-dasharray:4 5;vector-effect:non-scaling-stroke;opacity:.8}
.chart .lab{position:absolute;font-size:11px;font-weight:400;color:color-mix(in srgb,currentColor 84%,transparent);left:9px}
.chart .lab.hi{top:6px}.chart .lab.lo{bottom:6px}.chart .lab.r{left:auto;right:9px;bottom:6px}
.cc{display:flex;align-items:center;gap:6px;margin-top:5px;height:40px;flex:none}
.rb{width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;display:grid;place-items:center;flex:none;transition:transform .15s,background-color .2s}
.rb .ic{font-size:17px}
.rb:active{transform:scale(.86);background:rgba(255,255,255,.3)}
.set{font-size:19px;min-width:60px;text-align:center;font-variant-numeric:tabular-nums}
.set.pend{color:#ffe1b8}
.preset{font-size:13px;color:color-mix(in srgb,currentColor 84%,transparent);margin-left:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0}
.rb.pwr{margin:0 auto}
.cc .boost{margin-left:0}
.cc.nar{gap:4px}
.cc.nar .rb{width:36px;height:36px}
.cc.nar .set{min-width:50px;font-size:18px}
.cc.nar .boost{height:36px;padding:0 11px;gap:5px;font-size:15px}
.cl{transition:background .5s,border-color .5s,color .5s}
.cl.off{background:linear-gradient(158deg,rgba(112,122,142,.34) 0%,rgba(104,114,134,.42) 100%);border-color:rgba(255,255,255,.12);color:rgba(255,255,255,.62)}
.cl.off .pill{background:rgba(255,255,255,.14)}
.con{flex:1;min-height:0;display:grid;place-items:center;padding-bottom:18px}
.con .rb{width:50px;height:50px;background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.26);color:#fff;animation:pop .45s cubic-bezier(.3,1.4,.5,1) backwards}
.con .rb .ic{font-size:21px}
.boost{margin-left:auto;height:38px;padding:0 16px;border-radius:19px;border:0;background:rgba(255,255,255,.16);color:#fff;font-size:15.5px;font-weight:500;display:flex;align-items:center;gap:7px;flex:none;
  transition:transform .2s,background-color .35s,color .35s}
.boost .ic{font-size:16px}
.boost:active{transform:scale(.94)}
.boost.on{background:#f7a65c;color:#5a2e08}
.hz .hrs{margin-top:5px}
#stage.short .hz .hrs{margin-top:2px}
#stage.short .hz .hr{padding:2px 0}
#stage.short .hz .hr .ni{width:34px;height:34px}
.hrs{flex:1;min-height:0}
.hr{display:flex;align-items:center;gap:12px;padding:6px 0}
.hr .ni{width:36px;height:36px;border-radius:11px}
.hr .ni .ic{font-size:19px}
.hr .nt b{font-size:15.5px}
.hr .nt span{font-size:12.5px;white-space:nowrap}
.hr em{font-style:normal;font-size:14px;font-weight:500;margin-left:auto;white-space:nowrap}

/* ---------- Rollos */
.page-covers{display:grid;grid-template-columns:1fr 1.06fr;gap:20px}
.cvg{flex:1;display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:minmax(150px,1fr);gap:12px;min-height:0}
.cv{border-radius:22px;padding:10px;display:flex;flex-direction:column;min-height:0}
.cv.na{opacity:.6}
.win{position:relative;flex:1;min-height:40px;border-radius:13px;overflow:hidden;background:linear-gradient(180deg,rgba(78,120,222,.5),rgba(104,146,230,.36));border:1px solid rgba(255,255,255,.12);touch-action:none}
.win .mu{position:absolute;left:50%;top:0;bottom:0;width:1px;background:rgba(255,255,255,.22)}
.shw{position:absolute;left:7px;right:7px;top:7px;bottom:7px;pointer-events:none}
.shade{position:absolute;left:0;right:0;top:0;height:0;min-height:3px;transition:height .8s cubic-bezier(.4,0,.2,1);
  background:repeating-linear-gradient(180deg,rgba(236,243,255,.66) 0 5px,rgba(120,152,218,.5) 5px 6px);border-bottom:3px solid #fff;border-radius:2px;box-shadow:0 2px 8px rgba(20,40,100,.2)}
.win.drag .shade{transition:none}
.win .pct{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);height:32px;padding:0 13px;border-radius:16px;background:rgba(29,43,77,.9);font-size:15px;font-weight:600;display:none;align-items:center}
.win.drag .pct{display:flex}
.badges{position:absolute;right:7px;top:10px;display:flex;flex-direction:column;align-items:flex-end;gap:5px}
.badge{height:26px;padding:0 10px;border-radius:13px;background:rgba(29,43,77,.88);font-size:12.5px;font-weight:500;display:flex;align-items:center;gap:5px;white-space:nowrap;animation:pop .4s backwards}
.badge .ic{font-size:14px}
.badge.warn{color:#ffc27a}
.cn{display:flex;align-items:center;gap:7px;font-size:16px;font-weight:500;margin:8px 4px 0;white-space:nowrap;overflow:hidden}
.cn .ic{font-size:13px;color:color-mix(in srgb,currentColor 60%,transparent)}
.cst{font-size:13.5px;color:color-mix(in srgb,currentColor 92%,transparent);margin:1px 4px 2px;display:flex;align-items:center;gap:5px;height:19px;white-space:nowrap}
.cst .ic{font-size:14px}
.cst i{font-style:normal;display:inline-block}
.cst.mv i{animation:bob .9s ease-in-out infinite}
@keyframes bob{50%{transform:translateY(2px)}}
.cva{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:12px;flex:none}
.auto{border-radius:24px;padding:14px 18px;flex:none}
.ah{display:flex;align-items:baseline;justify-content:space-between;gap:12px}
.ah b{font-size:18px;font-weight:600}
.ah span{font-size:14px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tlw{position:relative;height:98px;margin:0 8px 2px}
.tl-in{position:absolute;left:40px;right:16px;top:0;bottom:0}
.tl-base{position:absolute;left:-12px;right:-16px;top:54px;height:4px;border-radius:2px;background:rgba(255,255,255,.22)}
.tl-seg{position:absolute;top:53px;height:6px;border-radius:3px;background:linear-gradient(90deg,#f6b25c,#f8c873);box-shadow:0 0 12px rgba(255,190,100,.6);transition:left .6s,width .6s}
.tl-h{position:absolute;left:0;top:47px;font-size:12.5px;color:color-mix(in srgb,currentColor 84%,transparent)}
.tl-p{position:absolute;top:47px;width:18px;height:18px;margin-left:-9px;border-radius:50%;background:#aebdea;border:3px solid #24356b;box-shadow:0 0 0 1px rgba(255,255,255,.35)}
.tl-p.hot{background:#f4e6c8}
.tl-t{position:absolute;transform:translateX(-50%);font-size:12.5px;line-height:1.25;text-align:center;white-space:nowrap}
.tl-t b{display:block;font-size:14px;font-weight:500}
.tl-t.up{bottom:50px}.tl-t.dn{top:70px}
.tl-t.past{color:color-mix(in srgb,currentColor 84%,transparent)}.tl-t.next b{font-weight:600}
.tl-t.mid{top:6px;opacity:1}.tl-t.mid b{font-weight:600}
.tl-now{position:absolute;top:44px;width:2px;height:24px;margin-left:-1px;background:#fff;border-radius:1px;box-shadow:0 0 6px rgba(255,255,255,.7)}
.tl-nowl{position:absolute;top:72px;transform:translateX(-50%);height:19px;padding:0 8px;border-radius:10px;background:rgba(255,255,255,.3);font-size:12px;font-weight:600;display:flex;align-items:center}
.ar{display:flex;align-items:center;gap:14px;padding:6px 0}
.ar .ni{width:38px;height:38px;border-radius:11px}
.ar .ni .ic{font-size:20px}
.chips2{display:flex;align-items:center;gap:7px;margin-top:6px;overflow:hidden}
.chips2 small{font-size:12px;line-height:1.15;color:color-mix(in srgb,currentColor 92%,transparent);width:84px;flex:none}
.ck{height:34px;padding:0 12px;border-radius:17px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.14);font-size:14px;display:block;line-height:32px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:44px;flex:0 1 auto;transition:background-color .3s,color .3s,transform .2s}
.ck:active{transform:scale(.94)}
.ck.on{background:#f7a65c;color:#4a2606;font-weight:500;border-color:transparent}
.log{border-radius:24px;padding:14px 18px;margin-top:14px;flex:1;min-height:0;overflow:hidden}
.log .h{font-size:17px;font-weight:600;display:block;margin-bottom:6px}
.lr{display:flex;align-items:center;gap:14px;font-size:14.5px;padding:5px 0;white-space:nowrap}
.lr time{width:44px;color:color-mix(in srgb,currentColor 84%,transparent);font-variant-numeric:tabular-nums;flex:none}
.lr .ic{font-size:16px;color:color-mix(in srgb,currentColor 90%,transparent)}
.lr span{overflow:hidden;text-overflow:ellipsis}
.lr span b{font-weight:500}

/* ---------- Kameras */
.page-cameras{display:flex;flex-direction:column;gap:14px;padding-bottom:4px}
.crow{display:grid;gap:14px}
.crow .cam{min-width:0}
.cam{position:relative;border-radius:22px;overflow:hidden;background:linear-gradient(135deg,#3a5286,#1c2948);box-shadow:0 10px 30px rgba(30,60,130,.2)}
.cam .imgs{position:absolute;inset:0}
.cam img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .7s}
.cam img.show{opacity:1}
.cam::after{content:"";position:absolute;inset:auto 0 0 0;height:55%;background:linear-gradient(180deg,transparent,rgba(8,14,30,.72));pointer-events:none}
.ci{position:absolute;left:18px;bottom:14px;right:74px;z-index:1}
.ci b{display:block;font-size:19px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ci span{display:flex;align-items:center;gap:6px;font-size:14px;color:color-mix(in srgb,currentColor 95%,transparent);margin-top:1px;white-space:nowrap}
.ci .ic{font-size:15px}
.play{position:absolute;right:16px;bottom:14px;z-index:1;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.95);color:#1d2b4d;display:grid;place-items:center;box-shadow:0 6px 16px rgba(0,0,0,.25);transition:transform .2s}
.cam:active .play{transform:scale(.88)}
.play .ic{font-size:18px;margin-left:2px}
.cb{position:absolute;right:14px;top:12px;z-index:1;width:32px;height:32px;border-radius:50%;background:rgba(15,22,40,.6);display:grid;place-items:center}
.cb .ic{font-size:16px}
.cb.warn{color:#ffb14d}
.live{position:absolute;left:16px;top:14px;z-index:1;height:24px;padding:0 10px;border-radius:12px;background:rgba(15,22,40,.55);font-size:12px;font-weight:600;letter-spacing:.8px;display:flex;align-items:center;gap:6px}
.live i{width:7px;height:7px;border-radius:50%;background:#ff5d5d;box-shadow:0 0 7px #ff5d5d;animation:glow 1.6s ease-in-out infinite}
.live{animation:fade .5s backwards;transition:background-color .4s}
.live.mv{background:rgba(214,60,60,.85)}
.live.mv i{background:#fff;box-shadow:0 0 7px #fff}
.ph{position:absolute;inset:0;display:grid;place-items:center;color:color-mix(in srgb,currentColor 30%,transparent)}
.ph .ic{font-size:64px;stroke-width:1.2}

/* ---------- Saugroboter */
.page-vacuum{display:grid;grid-template-columns:1.42fr 1fr;gap:18px;padding-bottom:4px}
.map{border-radius:26px;padding:14px 18px 16px;display:flex;flex-direction:column;min-height:0;flex:1}
.mh{display:flex;align-items:center;gap:14px;height:38px;flex:none;position:relative;z-index:2}
.mh b{font-size:18px;font-weight:600}
.mh span{font-size:13.5px;color:color-mix(in srgb,currentColor 84%,transparent);display:flex;align-items:center;gap:7px;white-space:nowrap;overflow:hidden}
.dk{margin-left:auto;height:36px;padding:0 16px;border-radius:18px;border:0;background:rgba(29,43,77,.82);color:#fff;font-size:15px;font-weight:600;display:flex;align-items:center;gap:8px;flex:none;animation:pop .35s backwards;transition:transform .2s}
.dk .ic{font-size:15px}
.dk:active{transform:scale(.94)}
.mapw{position:relative;flex:1;min-height:0;margin-top:8px}
.zb{margin-left:auto;height:36px;padding:0 15px;border-radius:18px;border:1px solid rgba(255,255,255,.34);background:rgba(255,255,255,.16);color:#fff;font-size:15px;font-weight:500;display:flex;align-items:center;gap:8px;flex:none;transition:transform .2s,background-color .3s}
.zb .ic{font-size:16px}
.zb.on{background:rgba(29,43,77,.82);border-color:transparent;font-weight:600}
.zb:active{transform:scale(.94)}
.zb~.dk{margin-left:8px}
.mapw.zoning{cursor:crosshair;touch-action:none}
.mapw.zoning .rp{pointer-events:none;opacity:.32}
.rp{transition:opacity .3s}
.zr{position:absolute;border:2px dashed #fff;border-radius:7px;background:rgba(255,255,255,.28);box-shadow:0 0 0 1px rgba(29,43,77,.4),0 6px 18px rgba(20,40,100,.25);pointer-events:none}
.zr span{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:rgba(29,43,77,.9);color:#fff;font-size:13px;font-weight:600;padding:4px 10px;border-radius:12px;white-space:nowrap}
.est.zl{display:flex;align-items:center;gap:10px;overflow:visible}
.est.zl span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}
.zx{height:28px;padding:0 12px;border-radius:14px;border:1px solid rgba(255,255,255,.34);background:rgba(255,255,255,.16);color:#fff;font-size:13.5px;font-weight:600;flex:none}
.zx:active{transform:scale(.93)}
.start.off{opacity:.6}
.mapi{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}
.mapi .rp{pointer-events:auto}
.mapi img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:none;-webkit-user-drag:none;filter:drop-shadow(0 10px 20px rgba(20,50,120,.25))}
.rp{position:absolute;transform:translate(-50%,-50%);height:34px;padding:0 14px 0 6px;border-radius:17px;display:flex;align-items:center;gap:8px;font-size:14.5px;font-weight:600;
  background:rgba(255,255,255,.95);color:#3a4a6b;box-shadow:0 4px 12px rgba(20,40,100,.25);transition:background-color .3s,color .3s,transform .2s cubic-bezier(.3,1.4,.5,1);white-space:nowrap;border:0}
.rp:active{transform:translate(-50%,-50%) scale(.92)}
.rp i{width:22px;height:22px;border-radius:50%;border:3px solid #f08a4b;box-shadow:inset 0 0 0 3px #fff,inset 0 0 0 6px #f08a4b;flex:none;transition:border-color .3s,box-shadow .3s}
.rp.sel{background:rgba(29,43,77,.93);color:#fff}
.rp.sel i{border-color:#a9bce0;box-shadow:inset 0 0 0 3px #1d2b4d,inset 0 0 0 6px #7188b4}
.rpl{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;flex:none}
.rpl .rp{position:static;transform:none}
.rpl .rp:active{transform:scale(.92)}
.vst{border-radius:24px;padding:12px 18px;display:flex;align-items:center;gap:16px;flex:none}
.bot{width:54px;height:54px;flex:none;filter:drop-shadow(0 6px 8px rgba(20,40,100,.3))}
.bot.run{animation:spin 6s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.vb{font-size:11.5px;letter-spacing:2.5px;color:color-mix(in srgb,currentColor 84%,transparent);text-transform:uppercase;white-space:nowrap}
.vb small{letter-spacing:1px;font-size:10.5px;color:color-mix(in srgb,currentColor 90%,transparent);margin-left:5px}
.vs{font-size:23px;font-weight:600;line-height:1.2;white-space:nowrap}
.vd{font-size:14.5px;color:color-mix(in srgb,currentColor 92%,transparent);white-space:nowrap}
.bat{margin-left:auto;text-align:right;flex:none}
.bat b{font-size:20px;font-weight:600;display:block;white-space:nowrap}
.bat span{font-size:12.5px;color:color-mix(in srgb,currentColor 84%,transparent)}
.cln{border-radius:24px;padding:13px 16px;margin-top:10px;flex:none}
.cap{font-size:13px;letter-spacing:1.4px;text-transform:uppercase;color:color-mix(in srgb,currentColor 85%,transparent);font-weight:500;display:flex;justify-content:space-between;align-items:center;margin:0 4px 6px;min-height:24px}
.cap small{letter-spacing:0;text-transform:none;font-size:13px;font-weight:500}
.fan{display:flex;align-items:center;gap:8px;letter-spacing:0;text-transform:none;color:#fff;margin:-3px -4px 5px auto}
.fan>.ic{font-size:16px}
.fs{height:32px;border-radius:16px;background:rgba(58,98,180,.46);padding:3px;display:flex;position:relative}
.fs button{flex:none;width:56px;border:0;background:none;color:#fff;font-size:13px;font-weight:500;padding:0;border-radius:13px;position:relative;z-index:1;white-space:nowrap;transition:transform .18s}
.fs button:active{transform:scale(.9)}
.fs .si{position:absolute;top:3px;bottom:3px;left:3px;width:56px;border-radius:13px;background:rgba(255,255,255,.3);transition:left .38s cubic-bezier(.3,1.3,.5,1),opacity .3s}
.prs{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.prs.one{grid-template-columns:1fr}
.prs.one .pr{min-height:48px;flex-direction:row;align-items:center;justify-content:space-between;gap:12px}
.prs.one .pr span{flex:none}
.pr{border-radius:14px;padding:9px 14px;background:rgba(58,98,180,.44);min-height:50px;display:flex;flex-direction:column;justify-content:center;transition:background-color .3s,color .3s,transform .18s,box-shadow .3s;min-width:0}
.pr:active{transform:scale(.96)}
.pr b{font-size:15px;font-weight:600;line-height:1.25;overflow:hidden;text-overflow:ellipsis}
.pr span{font-size:12.5px;color:color-mix(in srgb,currentColor 88%,transparent);display:flex;align-items:center;gap:5px;white-space:nowrap;overflow:hidden}
.pr span .ic{font-size:13px}
.pr span em{font-style:normal;color:#c4e2ff;display:inline-flex;align-items:center;gap:4px}
.pr.sel{background:#fff;color:#2c3550;box-shadow:0 6px 16px rgba(20,40,100,.2)}
.pr.sel b{font-weight:500}
.pr.sel span em{color:#5b78b8}
.est{font-size:14.5px;font-weight:500;margin:8px 4px;height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.go{display:flex;gap:10px;align-items:center}
.seg{flex:1.45;height:48px;border-radius:24px;background:rgba(58,98,180,.46);padding:4px;display:flex;position:relative;min-width:0}
.seg button{flex:1;border:0;background:none;font-size:14.5px;font-weight:500;border-radius:20px;position:relative;z-index:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 6px}
.seg .si{position:absolute;top:4px;bottom:4px;left:4px;width:0;border-radius:20px;background:rgba(255,255,255,.28);transition:left .38s cubic-bezier(.3,1.3,.5,1),width .38s}
.start{flex:1;height:48px;border-radius:24px;border:0;background:#fff;color:#2c3550;font-size:16.5px;font-weight:500;display:flex;align-items:center;justify-content:center;gap:9px;
  box-shadow:0 6px 16px rgba(20,40,100,.2);transition:transform .2s,opacity .3s;white-space:nowrap;min-width:0}
.start .ic{font-size:17px}
.start:active{transform:scale(.95)}
.start.sec{background:rgba(255,255,255,.2);color:#fff;box-shadow:none}
.care{border-radius:24px;padding:10px 16px;margin-top:10px;flex:1;min-height:0;overflow:hidden}
.bars{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:14px;margin:0 4px}
.bar b{font-size:16px;font-weight:600;display:flex;align-items:center;gap:8px;white-space:nowrap}
.bar b .ic{font-size:16px}
.bar i{display:block;height:6px;border-radius:3px;background:rgba(255,255,255,.22);margin:5px 0 4px;overflow:hidden}
.bar i u{display:block;height:100%;background:#fff;border-radius:3px;transition:width .9s cubic-bezier(.2,.8,.2,1)}
.bar span{font-size:12.5px;color:color-mix(in srgb,currentColor 84%,transparent);white-space:nowrap;display:block;overflow:hidden;text-overflow:ellipsis}
.bar.low i u{background:#ffb14d}
.bar.low b{color:#ffcf96}
.dacts{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px;margin-top:9px}
.dact{height:34px;border-radius:17px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.15);color:#fff;font-size:13.5px;font-weight:500;display:flex;align-items:center;justify-content:center;gap:7px;white-space:nowrap;min-width:0;padding:0 8px;transition:transform .18s,background-color .3s,color .3s}
.dact .ic{font-size:15px;flex:none}
.dact span{overflow:hidden;text-overflow:ellipsis}
.dact:active{transform:scale(.95)}
.dact.on{background:#fff;color:#2c3550;border-color:transparent;font-weight:600}
.dact.na{opacity:.55}
.vst.alert{background:linear-gradient(158deg,rgba(255,196,128,.5),rgba(255,160,96,.36));border-color:rgba(255,222,180,.7)}
.vst.alert .vd{color:#fff;font-weight:500;display:flex;align-items:center;gap:6px;min-width:0}
.vst.alert .vd .ic{font-size:15px;flex:none}
.vst.alert .vd span{overflow:hidden;text-overflow:ellipsis}
#stage.short .vst{padding:9px 18px}
#stage.short .bot{width:48px;height:48px}
#stage.short .vs{font-size:21.5px}
#stage.short .cln{padding:10px 16px;margin-top:8px}
#stage.short .prs.one .pr{min-height:44px;padding-top:6px;padding-bottom:6px}
#stage.short .est{margin:6px 4px}
#stage.short .seg,#stage.short .start{height:46px}
#stage.short .care{padding:8px 16px;margin-top:8px}
#stage.short .care .cap{margin-bottom:4px}
#stage.short .bar i{margin:4px 0 3px}
#stage.short .dact{height:32px}
#stage.short .dacts{margin-top:7px}
.cnote{font-size:12.5px;color:color-mix(in srgb,currentColor 84%,transparent);margin:10px 4px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
/* ---------- Kameras: Live-Bild */
.cam .vid{position:absolute;inset:0;overflow:hidden;opacity:0;transition:opacity .7s;pointer-events:none}
.cam .vid[data-on]{opacity:1}
.cam .vid>*{position:absolute;inset:0;width:100%;height:100%;display:block}
.cam .vid>img{opacity:1;object-fit:cover}

/* ---------- Schalter Hell / Dunkel */
.thm{position:relative;width:74px;height:40px;border-radius:20px;padding:0 9px;display:flex;align-items:center;justify-content:space-between;flex:none;
  background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.2);box-shadow:inset 0 1px 0 rgba(255,255,255,.18);transition:transform .2s,background-color .5s;animation:pop .45s cubic-bezier(.3,1.4,.5,1) backwards}
.thm:active{transform:scale(.93)}
.thm i{position:absolute;left:3px;top:3px;width:32px;height:32px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(20,40,100,.25);
  transition:transform .55s cubic-bezier(.3,1.4,.5,1),background-color .5s,box-shadow .5s}
.thm .ic{position:relative;font-size:18px;transition:color .45s,transform .7s cubic-bezier(.3,1.4,.5,1),opacity .45s}
.thm .ic:first-of-type{color:#e69a1c;stroke-width:2}
.thm .ic:last-of-type{color:#fff;opacity:.8;transform:rotate(-70deg) scale(.86)}
.thm.dk i{transform:translateX(34px);background:#27365f;box-shadow:0 0 0 1px rgba(255,255,255,.16),0 0 14px rgba(120,150,255,.45)}
.thm.dk .ic:first-of-type{color:#fff;opacity:.6;transform:rotate(90deg) scale(.86)}
.thm.dk .ic:last-of-type{color:#dfe7ff;opacity:1;transform:none}
.wipe{position:absolute;inset:0;z-index:20;pointer-events:none;background:linear-gradient(177deg,#5789d6 0%,#6798de 24%,#7ba8e5 52%,#9bbfec 82%,#aecbf0 100%)}
.wipe.dark{background:linear-gradient(177deg,#080d1b 0%,#0b1326 30%,#0f1a34 62%,#152447 100%)}

/* ---------- Dunkles Design */
#stage.dark{background:linear-gradient(177deg,#080d1b 0%,#0b1326 30%,#0f1a34 62%,#152447 100%)}
.dark .amb{background:radial-gradient(520px 380px at 20% 24%,rgba(92,128,236,.17),transparent 70%),
    radial-gradient(760px 520px at 80% 82%,rgba(124,112,236,.15),transparent 70%),
    radial-gradient(640px 440px at 72% 6%,rgba(40,96,210,.24),transparent 70%)}
.dark .chip,.dark .thm{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.12);box-shadow:inset 0 1px 0 rgba(255,255,255,.08)}
.dark .tile{background:linear-gradient(158deg,rgba(255,255,255,.045) 0%,rgba(255,255,255,.075) 52%,rgba(255,255,255,.115) 100%);border-color:rgba(255,255,255,.1);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 10px 30px rgba(0,0,0,.3)}
.dark .tile::before{background:radial-gradient(125% 95% at 100% 0%,rgba(255,176,96,.5),transparent 58%),radial-gradient(115% 95% at 0% 100%,rgba(255,150,80,.4),transparent 60%)}
.dark .ib{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.12)}
.dark .ib.amber,.dark .ib.orange,.dark .ib.sky,.dark .ib.green{border-color:transparent}
.dark .ib.amber{background:#f8c754}.dark .ib.orange{background:#f7a65c}.dark .ib.sky{background:#8fdcf8}.dark .ib.green{background:#7fe0a8}
.dark .ni{background:rgba(130,150,200,.2)}
.dark .ni.dark{background:#05070c}
.dark .ni.violet{background:rgba(124,112,236,.6)}.dark .ni.tan{background:rgba(196,170,138,.6)}.dark .ni.blue{background:rgba(92,128,236,.62)}.dark .ni.sand{background:rgba(214,204,186,.55)}
.dark .ni.red{background:rgba(232,110,90,.66)}.dark .ni.greenb{background:rgba(74,184,134,.62)}
.dark .pw{background:rgba(255,255,255,.1)}
.dark .pw.on{background:#f8c754}
.dark .oo,.dark .fs,.dark .seg{background:rgba(255,255,255,.07)}
.dark .oo .si,.dark .fs .si,.dark .seg .si{background:rgba(255,255,255,.2)}
.dark .oo.on .si{background:#f8c754}
.dark .pill{background:rgba(255,255,255,.13)}
.dark .pill.heat{background:#c9694a}.dark .pill.ok{background:#3c9c70}.dark .pill.warnp{background:#cf8539}
.dark .sw{background:rgba(255,255,255,.16)}
.dark .sw.on{background:#4bbf68}
.dark .gbtn{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.1)}
.dark nav{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.12);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 10px 30px rgba(0,0,0,.35)}
.dark nav .ind{background:rgba(255,255,255,.13);border-color:rgba(255,255,255,.16);box-shadow:inset 0 1px 0 rgba(255,255,255,.14)}
.dark nav button.dflt{background:rgba(255,255,255,.08)}
.dark #toast{background:#eef2fb;color:#17213d;box-shadow:0 12px 30px rgba(0,0,0,.5)}
.dark .sc{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.08)}
.dark .sc.armed{background:rgba(255,170,110,.5)}
.dark .sc.active{background:rgba(255,160,84,.6)}
.dark .wd,.dark .age,.dark .fc,.dark .td{background:rgba(255,255,255,.06)}
.dark .wd.today{background:#eef2fb;color:#17213d;box-shadow:0 6px 16px rgba(0,0,0,.35)}
.dark .tin{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.2)}
.dark .tin:focus{background:rgba(255,255,255,.13);border-color:rgba(255,255,255,.7)}
.dark .lt{background:rgba(255,255,255,.065);border-color:rgba(255,255,255,.085)}
.dark .lt.on{background:linear-gradient(160deg,rgba(255,200,132,.46),rgba(255,158,92,.26));border-color:rgba(255,208,150,.42)}
.dark .lt.na{background:rgba(255,255,255,.03)}
.dark .abtn{background:rgba(255,255,255,.14)}
.dark .abtn.armed{background:rgba(255,170,110,.6)}
.dark .chart{background:rgba(0,0,0,.3)}
.dark .rb{background:rgba(255,255,255,.09)}
.dark .boost{background:rgba(255,255,255,.1)}
.dark .boost.on{background:#f7a65c}
.dark .cl.off{background:linear-gradient(158deg,rgba(255,255,255,.02) 0%,rgba(255,255,255,.035) 100%);border-color:rgba(255,255,255,.07);color:rgba(255,255,255,.55)}
.dark .con .rb{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.16)}
.dark .win{background:linear-gradient(180deg,rgba(64,96,190,.36),rgba(40,62,130,.2));border-color:rgba(255,255,255,.09)}
.dark .shade{background:repeating-linear-gradient(180deg,rgba(196,208,238,.34) 0 5px,rgba(70,90,150,.42) 5px 6px);border-bottom-color:#c9d4f0;box-shadow:0 2px 8px rgba(0,0,0,.35)}
.dark .win .pct,.dark .badge{background:rgba(6,10,22,.86)}
.dark .tl-base{background:rgba(255,255,255,.14)}
.dark .tl-p{border-color:#0e1730}
.dark .tl-nowl{background:rgba(255,255,255,.18)}
.dark .ck{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.1)}
.dark .ck.on{background:#f7a65c;border-color:transparent}
.dark .cam{box-shadow:0 10px 30px rgba(0,0,0,.4)}
.dark .dk{background:rgba(255,255,255,.17)}
.dark .zb{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.2)}
.dark .zb.on{background:rgba(255,255,255,.24);border-color:transparent}
.dark .zx{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.2)}
.dark .rp{box-shadow:0 4px 12px rgba(0,0,0,.45)}
.dark .rp.sel{box-shadow:0 0 0 1.5px rgba(255,255,255,.6),0 4px 12px rgba(0,0,0,.45)}
.dark .pr{background:rgba(255,255,255,.07)}
.dark .pr.sel,.dark .start,.dark .dact.on{background:#eef2fb;color:#17213d;box-shadow:0 6px 16px rgba(0,0,0,.35)}
.dark .start.sec{background:rgba(255,255,255,.12);color:#fff;box-shadow:none}
.dark .bar i{background:rgba(255,255,255,.14)}
.dark .dact{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.16)}
.dark .vst.alert{background:linear-gradient(158deg,rgba(255,176,104,.36),rgba(255,140,80,.2));border-color:rgba(255,200,150,.45)}
/* ---------- Einstellungen */
nav button.ico{padding:0 12px;margin-left:11px}
nav button.ico::before{content:'';position:absolute;left:-7px;top:10px;bottom:10px;width:1px;background:rgba(255,255,255,.24)}
nav button.ico .ic{font-size:19px;transition:transform .6s cubic-bezier(.3,1.4,.5,1)}
nav button.ico.on .ic{transform:rotate(90deg)}
.page-settings{display:grid;grid-template-columns:1.25fr 1fr;gap:18px;align-items:start;max-width:980px;margin:0 auto}
.stt{border-radius:24px;padding:14px 18px 10px}
.stt .seg{height:48px;margin:2px 0 8px;flex:none}
.stt .seg button{font-size:15.5px}
.stt .ar{padding:8px 0;transition:opacity .4s}
.stt .ar.dim{opacity:.45;pointer-events:none}
.stp{display:flex;align-items:center;gap:6px;flex:none}
.stp .set{min-width:74px}
/* ---------- Groupalarm */
nav .alarm .ic{animation:blau 1s steps(1) infinite}
@keyframes blau{0%,24%,50%{fill:#0a5cff;filter:drop-shadow(0 0 5px #4d9bff)}12%,37%{fill:#d5e6ff;filter:drop-shadow(0 0 9px #7ab4ff)}62%,100%{fill:rgba(20,60,150,.6);filter:none}}
.page-groupalarm{display:grid;grid-template-columns:1fr 1.25fr;grid-template-rows:minmax(0,1fr) 96px;gap:14px 16px;padding-bottom:12px}
.gal{display:flex;flex-direction:column;gap:14px;min-height:0;min-width:0}
.gah{flex:1;min-height:0;border-radius:24px;padding:18px 20px;display:flex;flex-direction:column;gap:14px}
.gah.act{background:linear-gradient(158deg,rgba(214,48,58,.78),rgba(232,84,72,.55));border-color:rgba(255,190,180,.4)}
.gah.act::before{opacity:1;background:radial-gradient(75% 90% at 0% 0%,rgba(60,130,255,.95),transparent 65%);animation:blitz 1.6s ease-in-out infinite}
@keyframes blitz{0%,20%,40%{opacity:.95}10%,30%{opacity:.35}65%,90%{opacity:.12}}
.gat{display:flex;align-items:center;gap:15px;flex:none}
.gab{width:58px;height:58px;border-radius:18px;background:rgba(255,255,255,.18);display:grid;place-items:center;flex:none}
.gab .ic{font-size:33px;fill:#2f7dff}
.gat .nt b{font-size:25px;line-height:1.15;white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.gat .nt span{font-size:15.5px;margin-top:2px}
.gat .pill{height:30px;border-radius:15px;padding:0 13px;font-size:14px;text-shadow:0 1px 2px rgba(0,0,0,.35)}
.gam{flex:1;min-height:0;font-size:19px;line-height:1.36;white-space:pre-line;overflow-wrap:anywhere}
.gau{display:flex;flex-wrap:wrap;gap:7px;flex:none}
.gau span{height:28px;padding:0 12px;border-radius:14px;background:rgba(255,255,255,.18);font-size:13.5px;font-weight:500;display:flex;align-items:center;white-space:nowrap}
.gah.none{align-items:center;justify-content:center}
.gah.none .gab{width:84px;height:84px;border-radius:50%}
.gah.none .gab .ic{font-size:44px}
.gah.none b{font-size:22px;font-weight:500}
.gac{flex:none;height:78px;border-radius:22px;display:grid;grid-template-columns:repeat(3,1fr);align-items:center}
.gac>div{display:flex;align-items:center;justify-content:center;gap:8px}
.gac b{font-size:30px;font-weight:400;line-height:1}
.gac span{font-size:14px}
.gac .ic{font-size:20px;stroke-width:2.6}
.gac .y .ic{color:#7ff0ab}.gac .n .ic{color:#ffa79c}.gac .o .ic{color:#ffd88a}
.gai{flex:none;height:78px;border-radius:22px;padding:0 18px;display:flex;align-items:center;gap:14px}
.tile.gmap{border-radius:24px;min-height:0;background:#a9c6ea}
.tile.gmap>.gmt{position:absolute;inset:0;overflow:hidden;touch-action:none;cursor:grab}
.gml,.gmp{position:absolute;inset:0}
.gml{isolation:isolate;background:#dde5ee;filter:saturate(.85)}
.gml::after{content:"";position:absolute;inset:0;background:#8fb8f0;mix-blend-mode:multiply;opacity:.3;z-index:1}
.gml.dk2{filter:none;background:#141c33}
.gml.dk2 img{filter:invert(1) hue-rotate(180deg) brightness(.8) contrast(.72)}
.gml.dk2::after{background:#5b7fd0;mix-blend-mode:color;opacity:.6}
.gml img{position:absolute;opacity:0;transition:opacity .35s;max-width:none}
.gml img.ok{opacity:1}
.gmp{pointer-events:none}
.gmp small{position:absolute;right:10px;top:7px;font-size:9.5px;color:#23375f;opacity:.75}
.dark .gmp small{color:#dfe8ff;opacity:.6}
.gph,.gpa{position:absolute;width:0;height:0}
.gph .ic{position:absolute;left:-15px;top:-15px;width:30px;height:30px;padding:6px;border-radius:50%;background:#fff;color:#3b5c96;box-shadow:0 4px 12px rgba(20,40,90,.35)}
.gpa b{position:absolute;left:-23px;top:-23px;width:46px;height:46px;border-radius:50%;background:#e2383f;border:3px solid #fff;display:grid;place-items:center;box-shadow:0 6px 18px rgba(20,40,90,.45)}
.gpa .ic{font-size:23px;fill:#2f7dff;color:#fff}
.gpa i{position:absolute;left:-60px;top:-60px;width:120px;height:120px;border-radius:50%;background:rgba(47,125,255,.45);transform:scale(.3);opacity:0}
.gpa.act i{animation:welle 2.2s ease-out infinite}
.gpa.act i+i{animation-delay:1.1s}
@keyframes welle{from{transform:scale(.3);opacity:.9}to{transform:scale(1.25);opacity:0}}
.tile.gmap>.gmz{position:absolute;right:14px;top:26px;display:flex;flex-direction:column;gap:8px}
.gmz button{width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:rgba(50,84,150,.82);color:#fff;display:grid;place-items:center;transition:transform .18s}
.gmz button:active{transform:scale(.9)}
.tile.gmap>.gma{position:absolute;left:14px;right:14px;bottom:14px;min-height:54px;padding:9px 18px;border-radius:19px;display:flex;align-items:center;gap:14px;background:rgba(44,76,140,.88);border:1px solid rgba(255,255,255,.25);pointer-events:none}
.gma b{flex:1;font-size:18.5px;font-weight:600;line-height:1.2}
.gma span{font-size:18px;white-space:nowrap}
.dark .gmap{background:#101a34}
.dark .gmz button,.dark .tile.gmap>.gma,.dark.tile.gmap>.gma{background:rgba(16,26,54,.9);border-color:rgba(255,255,255,.16)}
.gar{grid-column:1/-1;display:grid;grid-auto-flow:column;grid-template-columns:1.35fr 1.35fr;grid-auto-columns:1fr;gap:16px}
.gbig{border-radius:26px;border:1px solid rgba(255,255,255,.3);color:#fff;font-size:26px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:14px;box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 10px 26px rgba(30,60,120,.2);transition:transform .18s,opacity .35s,filter .35s,box-shadow .35s}
.gbig .ic{font-size:33px;stroke-width:2.4}
.gbig:active{transform:scale(.97)}
.gbig.accepted{background:linear-gradient(160deg,#35c46d,#1b9a4f)}
.gbig.declined{background:linear-gradient(160deg,#f0584f,#cf2f34)}
.gbig.light{background:rgba(255,255,255,.17);font-size:20px}
.gbig.light .ic{font-size:26px}
.gbig.light.run{background:#f8c754;color:#6b4a10}
.gbig:disabled{opacity:.32;filter:saturate(.45);box-shadow:none;cursor:default}
.gbig.other{opacity:.5}
.gbig.me{box-shadow:0 0 0 4px rgba(255,255,255,.9),0 10px 26px rgba(30,60,120,.3)}
.gbig.busy{animation:sende .8s ease-in-out infinite alternate}
@keyframes sende{to{opacity:.55}}
.dark .gbig.light{background:rgba(255,255,255,.09);border-color:rgba(255,255,255,.12)}
.dark .gbig.light.run{background:#f8c754}

/* ---------- Einstellungen: Reiter, darunter eine Kachel */
.page-settings{grid-template-columns:minmax(0,1fr);justify-items:center;max-width:none;align-items:stretch;align-content:start;padding-bottom:12px}
.page-settings .stt{width:100%;max-width:820px;display:flex;flex-direction:column;padding:16px 22px 14px}
.page-settings .stt>.ar{flex:1;max-height:76px}
.sg2{display:grid;grid-template-columns:1fr 1fr;gap:0 36px;flex:none}
.cap.sub{margin-top:12px;padding-top:14px;border-top:1px solid rgba(255,255,255,.16)}
.alr{display:flex;align-items:center;gap:12px;height:46px;min-width:0}
.alr b{flex:1;min-width:0;font-size:16.5px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

/* ---------- Energie */
nav button{padding-left:13px;padding-right:13px}
.env{position:absolute;left:0;top:-92px;pointer-events:none;overflow:hidden}
.env>*{position:absolute;inset:0;width:100%;height:100%}
.env .eli{opacity:var(--lit,0)}
.snw{fill:#fff;opacity:max(calc(var(--snow,0)*.94),var(--rime,0))}.snw.nur{opacity:calc(var(--snow,0)*.94)}.reif{fill:#fff;opacity:var(--rime,0)}.eis{fill:#e6f4ff;opacity:calc(var(--ice,0)*.9)}.lawn{fill:var(--lawn,#7cb98c)}
.pt,.pg,.pc,.pd{fill:none;stroke-linecap:round}
.pt{stroke:#fff;stroke-opacity:.2;stroke-width:3}
.pg{stroke:var(--c);stroke-opacity:.2}.pc{stroke:var(--c);stroke-opacity:.72}
.pd{stroke:#fff;stroke-width:4;stroke-dasharray:0 18;animation:enpd var(--d) linear infinite}
.rev .pd{animation-direction:reverse}
@keyframes enpd{from{stroke-dashoffset:36}to{stroke-dashoffset:0}}
.cell{animation:encell 1.8s ease-in-out infinite}@keyframes encell{50%{opacity:.6}}
.bnp{animation:bnp 2.8s ease-in-out infinite}.bns{opacity:.6}.bnd{filter:brightness(.6)}.bnh .bnp{animation:bnh .8s ease-in-out infinite}.still .bnp{animation:none}
@keyframes bnh{0%,100%{opacity:0}50%{opacity:1}}@keyframes bnp{0%,100%{transform:none}50%{transform:scale(1.1)}}
.enly{position:absolute;width:1280px;height:720px;transform-origin:0 0;pointer-events:none}
.enly>[data-act]{pointer-events:auto}
main.enter .enly,main.enter .env{animation:fade .5s backwards}
.enly small,.enpop small{font-size:.55em;font-weight:500;margin-left:3px;opacity:.9}
.enly strong,.enpop strong{font-weight:400;font-variant-numeric:tabular-nums;white-space:nowrap}
.enly .good,.enpop .good{color:#a9f5c8}
.enly .hit{position:absolute;border-radius:20px}
.efl{position:absolute;display:flex;align-items:center;gap:8px;height:36px;padding:0 14px 0 5px;border-radius:18px;transform:translate(-50%,-50%);white-space:nowrap;font-size:15px;background:rgb(30,50,100);border:1.5px solid var(--c)}
.efl::after{content:"";position:absolute;inset:-5px 0}
.efl em,.erme em{font-style:normal;flex:none;display:grid;place-items:center;border-radius:50%;background:var(--c);color:#1c2a4d;width:26px;height:26px}
.efl .ic{font-size:16px}.efl strong{font-size:18px;font-weight:500}.efl b{font-weight:500}
.efl.aus{border-color:rgba(255,255,255,.25)}.efl.aus em,.efl.aus strong{opacity:.55}.efl.aus span{opacity:.7}
.efl.gross{border-color:rgba(255,255,255,.5)}.efl.gross strong{font-size:21px}
.esoc{position:absolute;transform:translateX(-50%);font-size:17px;font-weight:600;text-shadow:0 1px 5px rgba(12,24,60,.7)}
.ekp{position:absolute;inset:0;width:1280px;height:720px}
.enly .node{position:absolute;border-radius:50%;background:linear-gradient(158deg,rgba(38,62,120,.94),rgba(52,79,141,.94));box-shadow:0 10px 30px rgba(12,24,60,.2);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}
.node>svg:first-child{position:absolute;inset:0;width:100%;height:100%}
.node .ic{font-size:27px}.node strong{font-size:27px;line-height:1.15}.node span{font-size:14.5px;max-width:86%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.node i{font-style:normal;font-size:14.5px}
.node.eng4{gap:0}.node.eng4 .ic{font-size:22px}.node.eng4 strong{font-size:25px;line-height:1.1}.node.eng4 span,.node.eng4 i{font-size:14px;line-height:1.2}
.node.big .ic{font-size:40px}.node.big strong{font-size:46px;font-weight:300}.node.big span{font-size:17px}
.enly .ecor{position:absolute;width:226px;height:112px;padding:14px 18px;background:rgba(36,59,116,.92);border-color:rgba(255,255,255,.2)}
.ecor h4{font-size:15.5px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ecor strong{display:block;font-size:31px;line-height:1.2}.ecor p{font-size:14.5px;white-space:nowrap}.ecor b,.eside b{font-weight:600}
.eside{position:absolute;font-size:15px;line-height:1.35;white-space:nowrap;text-shadow:0 1px 5px rgba(12,24,60,.6)}
.enhw{order:9;text-align:right;font-size:15px;line-height:1.35;margin-top:7px;white-space:nowrap}
.enhw b{display:block;font-size:17px;font-weight:500}.enhw span{opacity:.9}
.eni{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;flex:none;background:var(--ec);color:#22304f;transition:background-color .5s,color .5s}
.eni .ic{font-size:22px}
.enp .rb{width:44px;border-radius:19px;font-size:14px;font-weight:500}
.enp{gap:5px}
.enp .set{min-width:88px;white-space:nowrap}
/* Fenster der Energie-Seite */
.sheet.enpop{width:960px;background:linear-gradient(160deg,rgba(38,60,118,.98),rgba(24,40,86,.99));border-color:rgba(255,255,255,.2)}
.enph{display:flex;align-items:center;gap:14px;margin-bottom:14px;flex:none}
.ebi{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:var(--c);color:#1c2a4d;flex:none}.ebi .ic{font-size:24px}
.eti{flex:1;min-width:0}.eti b{display:block;font-size:23px;font-weight:600;line-height:1.15}.eti span{font-size:14.5px;opacity:.88}
.enph .rb{width:46px;height:46px}
.spn{display:flex;gap:4px;background:rgba(255,255,255,.1);border-radius:21px;padding:4px}
.spn button{border:0;background:none;color:#fff;height:36px;padding:0 15px;border-radius:18px;font:inherit;font-size:14.5px;font-weight:500}.spn button.on{background:#fff;color:#1c2a4d}
.emit{display:grid;grid-template-columns:220px 1fr;gap:28px;align-items:center;flex:none}
.ebld{text-align:center}.ebld svg{width:210px;display:block;margin:0 auto 4px;overflow:visible}.ebld strong{font-size:28px;display:block;line-height:1.1}.ebld span{font-size:14px;opacity:.9}
.ecv{width:100%;display:block;overflow:visible}.ecv text{fill:#fff;font-size:13px;font-weight:500}
.vl{min-width:0;flex:none}.vlp{touch-action:none;cursor:crosshair}.vlp svg{pointer-events:none}
.vlk{display:flex;align-items:baseline;gap:12px;height:40px;white-space:nowrap;font-variant-numeric:tabular-nums}.enpop .vlk strong{font-size:27px;font-weight:500;line-height:38px}
.vlk span{font-size:15.5px;font-weight:500}.vlk em{font-style:normal;font-size:14.5px;opacity:.85}.enpop .vlk em small{font-size:.8em}.vlk em u{display:inline-block;width:22px;border-top:2px dashed #fff;margin:0 7px 4px 0}
.vlb{margin-left:auto;display:flex;gap:6px;align-self:flex-start}.vlb button{height:36px;min-width:36px;border:0;border-radius:18px;background:rgba(255,255,255,.14);color:#fff;display:flex;align-items:center;justify-content:center;gap:7px;font:inherit;font-size:14px;font-weight:500;padding:0 9px}.vlb .mt{padding:0 14px 0 11px}.vlb .ic{font-size:17px}
.ecv .li{fill:none;stroke-width:3;stroke-linejoin:round}.ecv .da{fill:none;stroke:#fff;stroke-width:2;stroke-dasharray:3 5;opacity:.55}.ecv .gi{stroke:#fff;stroke-opacity:.12}.ecv .ach{font-size:12px;fill:#d5def2;paint-order:stroke;stroke:#22376f;stroke-width:4px;stroke-linejoin:round}
.ecv .cu{stroke:#fff;stroke-width:1.5;opacity:.9}.ecv .ma{fill:#fff;opacity:.14}.ecv .mr{stroke:#fff;stroke-width:2}
.vls{position:relative;height:38px;margin-top:10px;border-radius:10px;background:rgba(255,255,255,.07);touch-action:none;cursor:pointer}.vls svg{position:absolute;inset:0;width:100%;height:100%;opacity:.55;pointer-events:none;border-radius:10px}
.vls i{position:absolute;top:0;bottom:0;background:rgba(14,24,54,.6);pointer-events:none}.vls b{position:absolute;top:0;bottom:0;border:2px solid #fff;border-radius:10px;pointer-events:none}
.vls b::before,.vls b::after{content:'';position:absolute;top:50%;width:10px;height:22px;margin-top:-11px;border-radius:5px;background:#fff}.vls b::before{left:-6px}.vls b::after{right:-6px}
.seg.gr3{width:330px}
.efkt{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:16px;flex:none}
.efkt>div{background:rgba(255,255,255,.09);border-radius:16px;padding:10px 15px;min-height:76px;min-width:0}
.efkt span{font-size:13.5px;opacity:.9;white-space:nowrap}.efkt>div>span{display:block}
.efkt b{display:block;font-size:23px;font-weight:500;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.efkt b span,.efkt i span{font-size:inherit;opacity:1}
.efkt i{font-style:normal;font-size:13px;opacity:.88}
.erme{display:grid;grid-template-columns:repeat(4,1fr);gap:4px 18px;margin-top:12px;font-size:14.5px;min-height:0}
.erme>div{display:flex;align-items:center;gap:8px;height:38px;min-width:0}.erme .ic{font-size:16px}
.erme span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.erme b{margin-left:auto;font-weight:500;white-space:nowrap}
.etn{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:14px}
.etn>div{background:rgba(255,255,255,.09);border:1.5px solid transparent;border-radius:20px;padding:20px 12px 16px;text-align:center;min-width:0}.etn>.an{border-color:var(--t)}
.etn svg{display:block;height:112px;margin:0 auto 12px}.etn .snw{display:none}
.etn>.an svg{transform-origin:50% 92%;animation:etn 2.8s ease-in-out infinite}.etn.still>.an svg{animation:none}
@keyframes etn{0%,100%{transform:none;filter:drop-shadow(0 0 3px transparent)}50%{transform:scale(1.06);filter:drop-shadow(0 0 12px var(--t))}}
.etn span{display:block;font-size:15.5px;opacity:.9}.etn b{display:block;font-size:25px;font-weight:600;line-height:1.3}
.etn strong{display:block;font-size:16.5px;line-height:1.35;margin-top:6px}.etn i{display:block;font-style:normal;font-size:14px;opacity:.8;margin-top:10px}
.ehop{display:flex;justify-content:center;gap:10px;margin-top:14px;flex:none}
.ehop button{width:46px;height:46px;border-radius:50%;border:0;display:grid;place-items:center;background:rgba(255,255,255,.1);color:var(--c)}.ehop .ic{font-size:22px}.ehop button.on{background:var(--c);color:#1c2a4d}
/* Zuordnen */
.sheet.encf{width:680px}
.enfs,.enpk{min-height:0;display:flex;flex-direction:column;gap:8px}.enpk{height:430px;margin-top:12px}
.enfr,.enpk>div{display:flex;align-items:center;gap:12px;min-height:62px;padding:8px 16px;border-radius:18px;background:rgba(255,255,255,.09);flex:none}
.enfr .chev,.enq .chev{font-size:17px;opacity:.7}
.enfr strong,.enpk strong{font-size:17px;font-weight:500}.enfr.leer .nt span{opacity:.65}
.enfr.nam{margin-bottom:8px}.enfr .tin{flex:0 0 300px}.enfr .enx{padding:0;justify-content:flex-end}.enfr.ri{flex-direction:column;align-items:stretch;gap:9px;padding:12px 16px}.enfr.ri .nt{flex:none}.enfr.ri .enx{justify-content:flex-start}.enfr .stp .set{min-width:74px;font-size:17px}
.enpop input.tin{user-select:text;-webkit-user-select:text}.enpk+.tin,.sheet>.tin{flex:none}
.enpk i{width:26px;height:26px;border-radius:50%;border:2px solid rgba(255,255,255,.4);display:grid;place-items:center;flex:none}.enpk .on i{background:#fff;border-color:#fff;color:#1c2a4d}.enpk i .ic{font-size:16px;stroke-width:2.6}
.enpk .on{background:rgba(255,255,255,.18)}
.enl2{display:flex;align-items:center;gap:13px;padding:7px 0;min-width:0}.enl2.leer .eni{background:rgba(255,255,255,.14);color:#fff}.enl2.leer .nt{opacity:.65}
.page-settings{grid-auto-rows:max-content}
.page-settings .enset{max-width:none}
.stabs{flex:none;width:100%}.stabs button{padding:0 2px}
.ged{font-size:16px;user-select:text;-webkit-user-select:text;--primary-text-color:#fff;--secondary-text-color:rgba(255,255,255,.78);--divider-color:rgba(255,255,255,.2);--card-background-color:rgba(255,255,255,.12);--secondary-background-color:rgba(255,255,255,.16);--primary-color:#f8c754;--ged-text:#fff;--ged-on:#4a3508;--ged-sw:#56cf74;--error-color:#ffd3cb}
.enhd{display:flex;align-items:center;justify-content:space-between}
.stt .enhd .seg{flex:0 0 260px;height:44px;margin:0}
.ehs{display:grid;grid-template-columns:repeat(5,1fr);gap:12px}.ehs>svg{position:absolute}.ehs button{padding:14px 10px 10px;border-radius:18px;background:rgba(255,255,255,.1);border:2px solid transparent;color:inherit;font:inherit;font-size:15px;cursor:pointer}.ehs button.on{border-color:#ffcb57;background:rgba(255,255,255,.2)}.ehs button svg{display:block;width:100%;margin-bottom:8px}
.enset .cap.sub{margin-top:10px}
.enset .enpr{margin-right:0;letter-spacing:1.4px}
.enset .enpr .seg{flex:0 0 260px;height:44px;margin:0;text-transform:none;letter-spacing:0;color:#fff}
.enx{display:flex;flex-wrap:wrap;gap:7px;padding:10px 0 3px}
.enc{height:38px;padding:0 14px;border-radius:19px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.12);font-size:14.5px;font-weight:500;transition:background-color .3s,color .3s}
.enc.on{background:#fff;color:#2c3550}
.enn{font-size:15px;opacity:.75;padding:6px 0 8px}
/* ---------- Leiste: Symbole, Kurz, Kompakt */
.nv-icons,.nv-short{height:56px;border-radius:28px;bottom:13px;gap:3px}
.nv-icons .ind,.nv-short .ind{height:44px;border-radius:22px}
.nv-icons>button,.nv-short>button{height:44px;min-width:54px;padding:0 16px;border-radius:22px;font-size:16px;justify-content:center}
.nv-icons>button .ic,.nv-short>button .ic{font-size:21px}
.nv-icons>button.on,.nv-short>button{padding:0 19px}
.nv-icons>button.dflt,.nv-short>button.dflt,.nv-labels>button.dflt{margin-right:13px}
.nv-icons>button.ico,.nv-short>button.ico,.nv-labels>button.ico{margin-left:13px}
.nv-short>button.ico{padding:0 14px}
.nv-icons>button.dflt::after,.nv-short>button.dflt::after,.nv-labels>button.dflt::after{right:-9px;top:11px;bottom:11px}
.nv-icons>button.ico::before,.nv-short>button.ico::before,.nv-labels>button.ico::before{left:-9px;top:11px;bottom:11px;background:rgba(255,255,255,.3)}
.nv-short .more .ic{stroke-width:2.6}.nv-short .more.on .ic{stroke-width:inherit}
.nv-labels{height:64px;border-radius:24px;bottom:9px;gap:0}
.nv-labels .ind{height:52px;border-radius:19px}
.nv-labels>button{height:52px;min-width:80px;padding:0 8px;flex-direction:column;justify-content:center;gap:4px;font-size:13px;border-radius:19px}
.nv-labels>button .ic{font-size:21px}
.nvd{position:absolute;inset:-2000px;z-index:-1}
.nvm{position:absolute;left:50%;bottom:calc(100% + 12px);transform:translateX(-50%);display:grid;grid-template-columns:repeat(3,150px);gap:10px;padding:14px;border-radius:26px;background:rgba(88,132,206,.98);border:1px solid rgba(255,255,255,.28);box-shadow:0 18px 50px rgba(20,45,100,.35);animation:fade .18s ease}
.dark .nvm{background:rgba(32,42,62,.98)}
.nvm button{height:84px;padding:0;border-radius:18px;background:rgba(255,255,255,.15);flex-direction:column;justify-content:center;gap:9px}
.nvm button.cur{background:rgba(255,255,255,.3)}
.nvm button .ic{font-size:25px}
.dark .nvm button{background:rgba(255,255,255,.09)}.dark .nvm button.cur{background:rgba(255,255,255,.22)}
.nvc{padding:8px 0 4px;contain:inline-size}
/* ---------- Netzwerk */
.page-network{display:grid;grid-template-columns:1fr 340px;gap:16px;padding-bottom:4px}
.nwm{border-radius:26px;padding:12px 16px 14px;display:flex;flex-direction:column;min-height:0;min-width:0}
.nwc{display:flex;flex-direction:column;gap:12px;min-height:0;min-width:0}
.seg.nwv{position:absolute;left:50%;top:20px;width:440px;transform:translateX(-50%)}
.nwa{margin-left:auto;display:flex;gap:8px}.nwa .zb{margin:0}.nwa .ri{width:36px;padding:0;justify-content:center}.nwa .na{opacity:.4;pointer-events:none}
.nwg i{width:10px;height:10px;border-radius:50%;margin-left:8px}.nwg i:first-child{margin-left:2px}.nwg u{width:22px;border-top:2px dashed #c3cfe6;margin-left:8px}
.nwp{position:relative;flex:1;min-height:0;margin-top:6px}
.nwp{touch-action:none}.nwp.zo{overflow:hidden;border-radius:16px;cursor:grab}.nwp.zo:active{cursor:grabbing}
.nwi{position:absolute;left:0;top:0;width:100%;height:100%}
.nwi img{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;-webkit-user-drag:none}
.nwi img.pl{filter:grayscale(1) brightness(1.35) contrast(.7);opacity:.42}.dark .nwi img.pl{opacity:.26}
.nwx{flex:1;height:100%;display:grid;place-items:center;font-size:16px;text-align:center}
.nwl{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.nwl .gu{stroke-width:2;stroke-dasharray:2 7}.nwl .nl{stroke-width:1.5;opacity:.3}.nwl .nl.an{opacity:.75}.nwl .aus{opacity:.1}
.nwn{position:absolute;width:0;height:0;border:0;background:none;padding:0;color:#fff;transition:opacity .25s;z-index:1}
.nwn i{position:absolute;left:-20px;top:-20px;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:#20345f;border:3px solid var(--q);box-shadow:0 4px 12px rgba(10,20,50,.4)}
.nwn i .ic{font-size:19px}.nwn.router i{width:46px;height:46px;left:-23px;top:-23px}.nwn.router i .ic{font-size:22px}
.nwn.br i{width:58px;height:58px;left:-29px;top:-29px;background:#3f7fd6;border-color:#fff}.nwn.br i .ic{font-size:28px}
.nwn span{position:absolute;top:24px;left:0;transform:translateX(-50%);width:max-content;max-width:132px;text-align:center;font-size:13px;font-weight:500;line-height:17px;padding:2px 8px 3px;border-radius:10px;background:rgba(18,30,62,.82)}
.nwn.router span{top:27px}.nwn.br span{top:33px}
.nwn em{font-style:normal;font-weight:600;color:var(--q);white-space:nowrap}.nwn em::before{content:' '}
.nwn.off i{background:#4a5468;border-style:dashed}.nwn.aus{opacity:.22}.nwn.sel{z-index:3}.nwn.sel i{box-shadow:0 0 0 5px rgba(255,255,255,.35)}
.zb.dreh .ic{animation:spin 1.2s linear infinite}
#stage:not(.dark) .nwm,#stage:not(.dark) .nwt{background:linear-gradient(158deg,rgba(33,58,118,.8),rgba(44,74,142,.72))}
#stage:not(.dark) .nwi img.pl{opacity:.34}
:is(.vacuum,.rooms,.image) .nwn span{max-width:138px;text-wrap:balance}
:is(.vacuum,.rooms,.image) .nwn i{width:36px;height:36px;left:-18px;top:-18px}:is(.vacuum,.rooms,.image) .nwn.router i{width:40px;height:40px;left:-20px;top:-20px}:is(.vacuum,.rooms,.image) .nwn.br i{width:50px;height:50px;left:-25px;top:-25px}
:is(.vacuum,.rooms,.image) .nwn i .ic{font-size:18px}:is(.vacuum,.rooms,.image) .nwn.br i .ic{font-size:25px}
.nwn span{z-index:2}
.nwp.ed{touch-action:none;border-radius:16px;background-image:radial-gradient(rgba(255,255,255,.2) 1px,transparent 1.5px);background-size:22px 22px}
.nwp.ed .nwn{cursor:grab}.nwp.ed .nwl{opacity:.35}.nwn.frei i{animation:nwf 1.4s ease-in-out infinite alternate}
@keyframes nwf{to{box-shadow:0 0 0 7px rgba(255,255,255,.3)}}
.nwr{position:absolute;border:2px solid rgba(255,255,255,.42);background:rgba(255,255,255,.07);border-radius:6px}
.nwr b{position:absolute;left:10px;top:6px;font-size:13px;font-weight:500;opacity:.85;white-space:nowrap}
.nwr.ed{cursor:move;border-color:#fff;background:rgba(255,255,255,.13)}
.nwr u{position:absolute;right:-13px;bottom:-13px;width:34px;height:34px;cursor:nwse-resize;z-index:2}.nwr u::after{content:'';position:absolute;inset:9px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.4)}
.nwt{flex:1;min-height:0;border-radius:22px;padding:14px 14px 10px;display:flex;flex-direction:column}
.nws{min-height:0;flex:1}.nws .cap{margin-top:8px}
.nwf{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin:0 0 12px;text-align:center}
.nwf b{display:block;font-size:27px;font-weight:400;line-height:1.2}.nwf span{font-size:12.5px;opacity:.9}.nwf .poor b{color:#ffb09e}
.nwz{width:100%;border:0;background:none;display:flex;align-items:center;gap:11px;text-align:left;padding:6px 4px;min-height:54px;border-radius:14px;color:#fff}
.nwz:active{background:rgba(255,255,255,.1)}.nwz .ni{width:36px;height:36px;border-radius:11px}.nwz .ni .ic{font-size:19px}
.nwz .nt b{font-size:15px;font-weight:500}.nwz .nt span{font-size:12.5px;white-space:nowrap}.nwz strong{font-size:15px;font-weight:500;font-variant-numeric:tabular-nums}.nwz.off{opacity:.6}
.nwb{display:flex;align-items:flex-end;gap:3px;height:16px;flex:none}.nwb s{width:4px;height:6px;border-radius:2px;background:rgba(255,255,255,.22)}.nwb s:nth-child(2){height:11px}.nwb s:nth-child(3){height:16px}.nwb s.on{background:var(--q)}
.nwsb{display:flex;gap:2px;letter-spacing:0;text-transform:none}.nwsb button{border:0;background:none;color:#fff;font:inherit;font-size:13px;height:32px;padding:0 10px;border-radius:16px;opacity:.8}.nwsb button.on{background:rgba(255,255,255,.18);font-weight:600;opacity:1}.nwsb i{font-style:normal;margin-left:4px}
.zb.nwlb{margin:8px 0 2px;justify-content:center;height:40px;border-radius:20px}
.sheet.enpop.nwpp{width:520px}.nwpl{height:410px;margin-top:6px}.nwpl .cap{margin-top:10px}.nwpl .nwz:active{background:none}.nwz.weg strong{color:#ffb09e}
.nwh{display:flex;align-items:center;gap:12px}
.nwk{margin:12px 0 2px;padding:10px 14px;border-radius:16px;background:rgba(255,255,255,.1);border-left:5px solid var(--q)}
.nwk b{display:block;font-size:26px;font-weight:400;line-height:1.2}.nwk small{font-size:14px;margin-left:5px}.nwk span{font-size:14px}
.nwl path{fill:none;stroke-width:3;vector-effect:non-scaling-stroke;stroke-linecap:round;transition:opacity .25s}
.nwo{position:absolute;left:calc(50% - var(--r)*1%);top:calc((var(--m) - var(--h))*1%);width:calc(var(--r)*2%);height:calc(var(--h)*2%);border-radius:50%;border:1.5px solid color-mix(in srgb,var(--q) 55%,transparent);background:color-mix(in srgb,var(--q) 7%,transparent)}
.baum .nwn span{top:-10px;left:28px;transform:none;max-width:none;white-space:nowrap;background:none;font-size:14.5px;line-height:20px;padding:0 6px}.baum .nwn.voll span{background:#22335c}.baum .nwn.br span{top:33px;left:0;transform:translateX(-50%)}
.baum .nwn i{width:36px;height:36px;left:-18px;top:-18px}.baum .nwn.br i{width:58px;height:58px;left:-29px;top:-29px}.baum .nwn i .ic{font-size:18px}.baum .nwn.br i .ic{font-size:28px}
.radar .nwn i{width:34px;height:34px;left:-17px;top:-17px}.radar .nwn i .ic{font-size:17px}.radar .nwn.br i{width:48px;height:48px;left:-24px;top:-24px}.radar .nwn.br i .ic{font-size:24px}
.radar .nwn span{top:19px;max-width:116px;font-size:12.5px;line-height:15px;padding:2px 7px 3px}.radar .nwn.br span{top:26px}
.nwrc{flex:1;min-height:0;margin-top:8px;columns:3;column-gap:12px}
.nwq .nt b,.nwq .nt span{white-space:normal}.nwq .nt b{line-height:1.2}
.nwq{break-inside:avoid;background:rgba(255,255,255,.08);border-radius:18px;padding:10px 10px 6px;margin-bottom:12px}
`;

// ---------------------------------------------------------------- Helfer
const DE = 'de-DE';
const PAGES = {};   // Seiten: id → { render(c), after?(c), scroll?, style?(c) }
const ACTIONS = {}; // Aktionen für data-act="name:argument"

const PAGE_META = {
  home: { name: 'Zuhause', icon: 'home' },
  planer: { name: 'Planer', icon: 'calendar' },
  lights: { name: 'Licht', icon: 'bulb' },
  energy: { name: 'Energie', icon: 'bolt' },
  climate: { name: 'Klima', icon: 'thermometer' },
  covers: { name: 'Rollos', icon: 'blinds' },
  cameras: { name: 'Kameras', icon: 'camera' },
  vacuum: { name: 'Saugroboter', icon: 'vacuum' },
  groupalarm: { name: 'Groupalarm', icon: 'siren' },
  network: { name: 'Netzwerk', icon: 'mesh' },
  other: { name: 'Sonstiges', icon: 'grid' },
  settings: { name: 'Einstellungen', icon: 'gear', iconOnly: true },
};

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const arr = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);
const ent = (v) => (typeof v === 'string' ? { entity: v } : { ...(v || {}) });
const isNum = (v) => v !== null && v !== undefined && v !== '' && !isNaN(Number(v));
const nf = (v, d = 1) => Number(v).toLocaleString(DE, { minimumFractionDigits: d, maximumFractionDigits: d });
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const hm = (d) => new Date(d).toLocaleTimeString(DE, { hour: '2-digit', minute: '2-digit' });
const dayStart = (d = new Date()) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
const dayDiff = (d) => Math.round((dayStart(d) - dayStart()) / 864e5);
const dm = (d) => new Date(d).toLocaleDateString(DE, { day: '2-digit', month: '2-digit' });
const wdShort = (d) => new Date(d).toLocaleDateString(DE, { weekday: 'short' }).replace('.', '');
// "09:05" (heute) · "gestern 17:13" · "12.11."
const when = (d) => {
  if (!d) return '';
  const n = dayDiff(d);
  if (n === 0) return hm(d);
  if (n === -1) return 'gestern ' + hm(d);
  if (n === 1) return 'morgen ' + hm(d);
  return dm(d);
};
const ago = (d) => {
  const m = Math.round((Date.now() - new Date(d)) / 6e4);
  if (m < 1) return 'gerade eben';
  if (m < 60) return `vor ${m} Min.`;
  if (m < 60 * 24 && dayDiff(d) === 0) return `heute ${hm(d)}`;
  return when(d);
};
const hash = (s) => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
const plural = (n, one, many) => (n === 1 ? one : many);

// Gleicht einen vorhandenen DOM-Baum an einen neu erzeugten an, ohne Elemente
// auszutauschen – so laufen CSS-Übergänge (Licht an/aus, Rollo fährt) weich.
function morph(a, b) {
  if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName) { a.replaceWith(b); return; }
  if (a.nodeType === 3) { if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue; return; }
  if (a.nodeType !== 1) return;
  // Elemente, die per Skript gepflegt werden (data-js / data-opaque), nur bei gleicher Art wiederverwenden
  const js = a.hasAttribute('data-js'), op = a.hasAttribute('data-opaque');
  if (js !== b.hasAttribute('data-js') || op !== b.hasAttribute('data-opaque') || ((js || op) && a.getAttribute('class') !== b.getAttribute('class'))) { a.replaceWith(b); return; }
  if (!js) {
    const an = a.attributes;
    for (let i = an.length - 1; i >= 0; i--) if (!b.hasAttribute(an[i].name)) a.removeAttribute(an[i].name);
    const bn = b.attributes;
    for (let i = 0; i < bn.length; i++) if (a.getAttribute(bn[i].name) !== bn[i].value) a.setAttribute(bn[i].name, bn[i].value);
  }
  if (op) return;
  let x = a.firstChild, y = b.firstChild;
  while (y) {
    const yn = y.nextSibling;
    if (!x) a.appendChild(y);
    else { const xn = x.nextSibling; morph(x, y); x = xn; }
    y = yn;
  }
  while (x) { const xn = x.nextSibling; x.remove(); x = xn; }
}

// Alle Entitäten, die in der Konfiguration vorkommen – nur deren Änderungen lösen ein Neuzeichnen aus.
function collectEntities(o, out = new Set()) {
  if (typeof o === 'string') { if (/^[a-z_]+\.[a-z0-9_]+$/.test(o)) out.add(o); }
  else if (Array.isArray(o)) o.forEach((x) => collectEntities(x, out));
  else if (o && typeof o === 'object') Object.values(o).forEach((x) => collectEntities(x, out));
  return out;
}

// ---------------------------------------------------------------- Konfiguration
// Seiten in ihrer Reihenfolge, auch ausgeblendete (hidden: true). Ohne eigene Liste ist Energie die Startseite und heißt „Zuhause“;
// die Seite mit Übersicht und Räumen gibt es nur, wenn „home“ in pages steht
function pageList(raw) {
  const own = arr(raw.pages).map((p) => (typeof p === 'string' ? { id: p } : p)).filter((p) => p && PAGE_META[p.id] && p.id !== 'settings');
  return own.length ? own : [{ id: 'energy', name: PAGE_META.home.name, icon: PAGE_META.home.icon }, ...Object.keys(PAGE_META).filter((p) => !['home', 'energy', 'network', 'settings'].includes(p)).map((id) => ({ id }))];
}
// Bereiche der Einstellungen verschwinden mit ihrer Seite; „Allgemein“ und „Räume“ gehören zu keiner einzelnen
const pageShown = (raw, id) => (id === 'bins' ? pageShown(raw, 'energy') : !PAGE_META[id]) || pageList(raw).some((p) => p.id === id && !p.hidden);
function normalize(raw) {
  const c = { ...raw };
  c.rooms = arr(raw.rooms).map((r) => ({ ...r, lights: arr(r.lights).map(ent), windows: arr(r.windows).map(ent), devices: arr(r.devices).map(ent), hide: arr(r.hide) }));
  c.people = arr(raw.people).map(ent);
  c.calendars = arr(raw.calendars).map(ent);
  c.alerts = arr(raw.alerts).map(ent);
  c.scenes = arr(raw.scenes).map(ent);
  // place: home = Liste auf „Zuhause“, other = Seite „Sonstiges“, room = nur im Raum-Fenster
  c.now = arr(raw.now).map((o) => ({ place: 'home', ...ent(o) }));
  const sec = raw.security || {};
  c.security = { ...sec, locks: arr(sec.locks).map(ent), doors: arr(sec.doors).map(ent), windows: arr(sec.windows).map(ent), sensors: arr(sec.sensors).map(ent) };
  const cl = raw.climate || {};
  c.climate = { step: 0.5, boost_temperature: 25, ...cl, info: arr(cl.info).map(ent) };
  c.energy = { group: 'rooms', slots: {}, ...(raw.energy || {}), devices: arr(raw.energy?.devices).map(ent) };
  const cv = Array.isArray(raw.covers) ? { items: raw.covers } : raw.covers || {};
  c.covers = { ...cv, items: arr(cv.items).map(ent), automations: arr(cv.automations).map(ent), timeline: arr(cv.timeline),
    skip: cv.skip ? { label: 'Heute Abend auslassen', ...cv.skip, items: arr(cv.skip.items).map(ent) } : null };
  const cam = Array.isArray(raw.cameras) ? { items: raw.cameras } : raw.cameras || {};
  c.cameras = { refresh: 10, ...cam, items: arr(cam.items).map(ent) };
  const v = raw.vacuum || {};
  c.vacuum = { ...v, rooms: arr(v.rooms), presets: arr(v.presets), modes: arr(v.modes), maintenance: arr(v.maintenance).map(ent) };
  c.network = { view: 'plan', plan: 'vacuum', good: -75, weak: -85, ...(raw.network || {}) };
  c.planer = { days: 14, ...(raw.planer || {}) };
  c.groupalarm = raw.groupalarm ? { jump: true, show_minutes: 5, ...raw.groupalarm, light: raw.groupalarm.light === false ? null : ent(raw.groupalarm.light) } : null;
  // Das Zahnrad (Einstellungen) steht immer ganz rechts in der Leiste – ausblenden mit settings: false
  const ids = pageList(raw).filter((p) => !p.hidden && (p.id !== 'groupalarm' || c.groupalarm) && (p.id !== 'other' || c.now.some((o) => o.place === 'other')));
  if (raw.settings !== false) ids.push('settings');
  c.pages = ids.map((p) => (typeof p === 'string' ? { id: p } : p)).filter((p) => PAGE_META[p.id])
    .map((p) => ({ id: p.id, name: p.name || PAGE_META[p.id].name, icon: p.icon || PAGE_META[p.id].icon, iconOnly: !!PAGE_META[p.id].iconOnly }));
  if (!c.pages.length) c.pages = [{ id: 'home', ...PAGE_META.home }];
  // Leiste: style = standard | icons (nur Symbole) | short (wenige Seiten + „Mehr“) | labels (Name unter dem Symbol)
  c.nav = navCfg(raw.nav);
  return c;
}
const NAV_STYLES = { standard: 'Standard', icons: 'Symbole', short: 'Kurz', labels: 'Kompakt' };
const navCfg = (n) => {
  const o = typeof n === 'string' ? { style: n } : n || {};
  return { style: NAV_STYLES[o.style] ? o.style : 'standard', main: Array.isArray(o.main) ? o.main : ['lights', 'climate', 'covers', 'vacuum'] };
};

// Vorschau-Zustand für Geräte, die es (noch) nicht gibt – nur wenn demo: true.
function demoState(id, cfg) {
  const dom = id.split('.')[0];
  const h = hash(id);
  let state = 'off';
  let a = {};
  switch (dom) {
    case 'light': state = h % 3 === 0 ? 'on' : 'off'; a = { brightness: 255, supported_color_modes: [h % 2 ? 'hs' : 'brightness'] }; break;
    case 'switch': case 'input_boolean': state = h % 3 === 0 ? 'on' : 'off'; break;
    case 'automation': state = 'on'; break;
    case 'sensor':
      if (/co2|carbon/.test(id)) { state = String(600 + (h % 1100)); a.unit_of_measurement = 'ppm'; }
      else if (/hum|feucht/.test(id)) { state = String(45 + (h % 18)); a.unit_of_measurement = '%'; }
      else if (/temp/.test(id)) { state = (18.5 + (h % 30) / 10).toFixed(1); a.unit_of_measurement = '°C'; }
      else state = String(40 + (h % 60));
      break;
    case 'binary_sensor': state = h % 6 === 0 ? 'on' : 'off'; break;
    case 'climate': {
      const cur = 18.5 + (h % 30) / 10;
      state = 'heat';
      a = { current_temperature: cur, temperature: Math.round(cur * 2) / 2 + (h % 2 ? 0.5 : -1), hvac_action: h % 3 === 0 ? 'heating' : 'idle', hvac_modes: ['off', 'heat', 'auto'], min_temp: 5, max_temp: 30, target_temp_step: 0.5 };
      break;
    }
    case 'cover': { const p = h % 4 === 0 ? 0 : 100; state = p ? 'open' : 'closed'; a = { current_position: p }; break; }
    case 'lock': state = 'unlocked'; break;
    case 'alarm_control_panel': state = 'disarmed'; break;
    case 'vacuum': state = 'docked'; a = { battery_level: 82 }; break;
    case 'person': state = 'home'; break;
    case 'weather': state = 'cloudy'; a = { temperature: 2 }; break;
    case 'todo': state = '0'; break;
    case 'camera': case 'image': state = 'idle'; break;
    default: state = 'off';
  }
  const s = {
    entity_id: id, state, demo: true,
    attributes: { friendly_name: id.split('.')[1].replace(/_/g, ' '), ...a },
    last_changed: new Date(Date.now() - (30 + (h % 500)) * 6e4).toISOString(),
  };
  const o = cfg.demo_states && cfg.demo_states[id];
  if (o) {
    if (o.state !== undefined) s.state = String(o.state);
    Object.assign(s.attributes, o.attributes || {});
    if (o.last_changed) s.last_changed = o.last_changed;
    if (o.minutes_ago !== undefined) s.last_changed = new Date(Date.now() - o.minutes_ago * 6e4).toISOString();
  }
  s.last_updated = s.last_changed;
  return s;
}

// ---------------------------------------------------------------- Karte
const STAGE_W = 1280;
const TOGGLE_DOMAINS = ['light', 'switch', 'fan', 'input_boolean', 'automation', 'humidifier', 'siren'];
const PLACEHOLDER = 'Platzhalter – hier ist noch kein Gerät hinterlegt';

// Home Assistant baut die Karte manchmal neu auf (nach dem Speichern auf irgendeinem Gerät, nach einem Verbindungsabbruch,
// beim Neuladen). Dann soll wieder dieselbe Seite an derselben Stelle stehen. Gemerkt wird je Gerät und Browser-Tab.
const KEEP = 'glass-home-page';
const keepLoad = () => { try { const o = JSON.parse(sessionStorage.getItem(KEEP)); return o?.path === location.pathname ? o : null; } catch (e) { return null; } };

class GlassHomeCard extends HTMLElement {
  constructor() {
    super();
    this._opt = {};   // vorab angezeigte Zustände, bis Home Assistant bestätigt
    this._demo = {};  // Vorschau-Zustände (demo: true)
    this.ui = {};     // flüchtiger Oberflächen-Zustand
    this.data = {};   // nachgeladene Daten (Kalender, Verlauf …)
    this._lr = 0;
    this._phase = 'enter';
  }

  setConfig(config) {
    if (!config || typeof config !== 'object') throw new Error('Konfiguration fehlt');
    this._raw = config;
    this.cfg = normalize(config);
    this._base = { idle_home: this.cfg.idle_home, theme: this.cfg.theme || {}, alarm_jump: this.cfg.groupalarm?.jump !== false, alarm_show: this.cfg.groupalarm?.show_minutes, alarm_light: this.cfg.groupalarm?.light, energy: this.cfg.energy, nav: this.cfg.nav, ...Object.fromEntries(ED_KEYS.map((k) => [k, config[k]])) };
    this._applySettings();
    if (this._todoSub) { this._todoSub.then((u) => u && u()).catch(() => {}); this._todoSub = null; }
    this._todoFail = false;
    delete this.data.todo;
    this._demo = {};
    const k = this._page ? null : keepLoad();
    // nur solange die Rückkehr zur Standardseite noch nicht fällig wäre
    if (k && Date.now() - k.t < (this.cfg.idle_home || 720) * 60000 && this.cfg.pages.some((p) => p.id === k.page)) {
      this._page = k.page;
      this._phase = '';
      this._keepT = k.t;
      this._keepTop = k.top;
      Object.assign(this.ui, k.ui);
    }
    if (!this.cfg.pages.some((p) => p.id === this._page)) this._page = this.cfg.pages[0].id;
    this._lux = null;
    if (this._root) { if (this._hass) this._syncTheme(false); this._applyTheme(); this.update(true); }
  }

  getCardSize() { return 12; }
  getGridOptions() { return { columns: 'full', rows: 'auto' }; }

  set hass(hass) {
    const prev = this._hass;
    this._hass = hass;
    if (!this._root) this._build();
    let changed = !prev;
    const now = Date.now();
    for (const id of Object.keys(this._opt)) {
      const o = this._opt[id];
      if (now - o.t > 5000 || hass.states[id]?.state === o.state) { delete this._opt[id]; changed = true; }
    }
    // nur neu zeichnen, wenn sich eine verwendete Entität geändert hat
    if (!changed) for (const id of this._watch) if (hass.states[id] !== prev.states[id]) { changed = true; break; }
    if (!changed) for (const id of PAGES[this._page]?.watch?.(this) || []) if (hass.states[id] !== prev.states[id]) { changed = true; break; }
    if (hass.connection && !this._fcSub) this._subscribeForecast();
    if (hass.connection?.subscribeEvents && !this._cfSub) this._subscribeConfig();
    if (hass.connection && !this._todoSub && !this._todoFail) this._subscribeTodo();
    if (changed) this.update();
    this._alarmCheck();
  }
  get hass() { return this._hass; }

  connectedCallback() {
    this._lastAct = this._keepT || Date.now(); // die Zeit bis zur Rückkehr läuft weiter
    this._keepT = 0;
    this._onResize = () => this._fit();
    window.addEventListener('resize', this._onResize);
    if (window.ResizeObserver) { this._ro = new ResizeObserver(() => this._fit()); this._ro.observe(this); }
    this._onFs = () => {
      if (!document.fullscreenElement && !this._wantKiosk()) this._unkiosk();
      [50, 300].forEach((t) => setTimeout(() => this._fit(), t));
    };
    document.addEventListener('fullscreenchange', this._onFs);
    this._clock = setInterval(() => {
      this._fit();
      this._navInd();
      const m = new Date().getMinutes();
      if (m !== this._min) { this._min = m; this.update(); }
      this._alarmCheck();
      this._idleCheck();
      PAGES[this._page]?.tick?.(this);
      nwAuto(this);
    }, 5000);
    gaLightResume(this);
    if (this._wantKiosk()) this._kiosk();
    [0, 300, 1000, 2500].forEach((t) => setTimeout(() => { this._fit(); this._navInd(); }, t));
    // neue Version der Karte erkennen (kurz nach dem Start, alle 2 Minuten und beim Zurückkehren zur Seite)
    this._verT = setTimeout(() => this._checkVersion(), 12000);
    this._verI = setInterval(() => this._checkVersion(), 120000);
    this._onVis = () => { if (!document.hidden) this._checkVersion(); };
    document.addEventListener('visibilitychange', this._onVis);
    if (this._hass?.connection && !this._fcSub) this._subscribeForecast();
    if (this._page === 'settings' && this._root) this.update(true); // der Editor startet erst, wenn die Karte zu sehen ist
  }

  _keep() {
    const { room, vacSel, vacPreset, setTab } = this.ui;
    try { sessionStorage.setItem(KEEP, JSON.stringify({ path: location.pathname, page: this._page, t: this._lastAct || Date.now(), top: this._top || 0, ui: { room, vacSel, vacPreset, setTab } })); } catch (e) { /* ohne Speicher: Startseite */ }
  }

  disconnectedCallback() {
    window.removeEventListener('resize', this._onResize);
    document.removeEventListener('fullscreenchange', this._onFs);
    this._ro?.disconnect();
    clearInterval(this._clock);
    clearInterval(this._gaI);
    this._gaL = null;
    clearTimeout(this._verT);
    clearInterval(this._verI);
    document.removeEventListener('visibilitychange', this._onVis);
    if (this._cfSub) { this._cfSub.then((u) => u && u()).catch(() => {}); this._cfSub = null; }
    if (this._fcSub) { this._fcSub.then((u) => u && u()).catch(() => {}); this._fcSub = null; }
    if (this._todoSub) { this._todoSub.then((u) => u && u()).catch(() => {}); this._todoSub = null; }
  }

  // Liegt in Home Assistant ein anderer Stand der Karte als der gerade laufende, lädt die Seite einmal neu.
  // Abschalten mit auto_reload: false.
  async _checkVersion() {
    if (this.cfg?.auto_reload === false || !this._hass?.callWS || this._reloading || this.ui.todoAdd) return;
    try {
      const builds = [];
      let datei = null; // als Datei eingebunden (Marktplatz): dort ändert sich mit jeder Version die Adresse
      for (const r of await this._hass.callWS({ type: 'lovelace/resources' })) {
        const i = String(r.url).indexOf('base64,');
        if (i < 0) { if (/\/glass-home-card(-[\w.]+)?\.js/.test(r.url)) datei = r.url; continue; }
        const m = /Glass Home build:([0-9a-f]+)/.exec(atob(r.url.slice(i + 7, i + 7 + 160)));
        if (m) builds.push(m[1]);
      }
      if (!builds.length && datei) { if (!GlassHomeCard.datei) GlassHomeCard.datei = datei; else if (GlassHomeCard.datei !== datei) builds.push(datei); }
      if (!builds.length || builds.includes(BUILD)) return;
      // höchstens ein Versuch je Stand, damit nie eine Neulade-Schleife entsteht
      if (sessionStorage.getItem('glass-home-reload') === builds[0]) return;
      sessionStorage.setItem('glass-home-reload', builds[0]);
      this._reloading = true;
      this.toast('Neue Version – wird geladen');
      setTimeout(() => location.reload(), 1600);
    } catch (e) { /* ohne Leserecht oder in der Vorschau: einfach nichts tun */ }
  }

  // ---------- Aufbau
  _build() {
    if (!document.querySelector('link[data-glass-home-font]')) {
      const l = document.createElement('link');
      l.rel = 'stylesheet';
      l.dataset.glassHomeFont = '';
      l.href = 'https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600&display=swap';
      document.head.appendChild(l);
    }
    this._root = this.attachShadow({ mode: 'open' });
    this._root.innerHTML = `<style>${CSS}</style><div id="stage"><div class="amb"></div><header></header><main></main><nav></nav><div id="sheet"></div><div id="toast"></div>
      <svg width="0" height="0" style="position:absolute"><defs><linearGradient id="gh-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd8ff" stop-opacity=".55"/><stop offset="1" stop-color="#bcd8ff" stop-opacity="0"/></linearGradient></defs></svg></div>`;
    this._stage = this._root.getElementById('stage');
    this._header = this._stage.querySelector('header');
    this._main = this._stage.querySelector('main');
    this._nav = this._stage.querySelector('nav');
    this._sheet = this._root.getElementById('sheet');
    this._toastEl = this._root.getElementById('toast');
    this._tpl = document.createElement('template');
    const st = this._stage;
    st.addEventListener('click', (e) => this._click(e));
    st.addEventListener('pointerdown', (e) => this._down(e));
    st.addEventListener('pointermove', (e) => this._move(e));
    ['pointerup', 'pointercancel'].forEach((t) => st.addEventListener(t, (e) => this._up(e, t === 'pointercancel')));
    st.addEventListener('scroll', (e) => {
      if (e.target !== this._main) return;
      this._top = this._main.scrollTop;
      clearTimeout(this._keepS);
      this._keepS = setTimeout(() => this._keep(), 200);
    }, { capture: true, passive: true });
    st.addEventListener('wheel', (e) => { vlWheel(this, e); nwzWheel(this, e); }, { passive: false });
    st.addEventListener('contextmenu', (e) => e.preventDefault());
    st.addEventListener('keydown', (e) => {
      this._lastAct = Date.now();
      if (e.key === 'Escape') { if (this.ui.enPop || this.ui.enCfg) ACTIONS.enzu(this); else if (this.ui.netPop != null) ACTIONS.netzu(this); else if (this.ui.nwLog) ACTIONS.nwlog(this); else ACTIONS.roomclose(this); }
      if (!e.target.matches?.('.tin')) return;
      e.stopPropagation();
      if (e.target.matches('.enin')) { if (e.key === 'Enter') e.target.blur(); return; }
      if (e.key === 'Enter') ACTIONS.todoadd(this);
      else if (e.key === 'Escape') ACTIONS.todoclose(this);
    });
    // Eingabefelder: data-inp bei jedem Zeichen, data-chg nach dem Verlassen
    for (const [ev, k] of [['input', 'inp'], ['change', 'chg']]) st.addEventListener(ev, (e) => { const n = e.target.dataset?.[k]; if (n) { this._lastAct = Date.now(); ACTIONS[n]?.(this, '', e.target); } });
    this._syncTheme(false);
    this._applyTheme();
    this._fit();
    if (window.ResizeObserver) new ResizeObserver(() => this._navInd()).observe(this._nav);
    document.fonts?.addEventListener?.('loadingdone', () => this._navInd());
    clearTimeout(this._pt);
    this._pt = setTimeout(() => { this._phase = ''; this.update(true); }, 1400);
  }

  _applyTheme() {
    const t = this.cfg?.theme || {};
    const bg = this._dark ? t.background_dark : t.background;
    if (bg) this._stage.style.background = bg; else this._stage.style.removeProperty('background');
    const amb = this._stage.querySelector('.amb');
    amb.style.display = this.cfg?.ambient === false ? 'none' : '';
    amb.classList.toggle('move', this.cfg?.ambient === 'motion');
  }

  // ---------- Einstellungen (Seite mit dem Zahnrad)
  // Es gibt nur einen gemeinsamen Stand in Home Assistant. _st: geänderte Werte, die gerade erst gespeichert werden.
  _settings() {
    if (!this._st) { this._st = {}; try { localStorage.removeItem('glass-home-settings'); } catch (e) { /* Rest früherer Versionen */ } }
    return this._st;
  }
  _applySettings() {
    const s = this._settings(), b = this._base;
    this.cfg.idle_home = s.idle_home ?? b.idle_home;
    const t = { ...b.theme };
    for (const k of THEME_KEYS) if (s[k] !== undefined) { if (s[k] === null) delete t[k]; else t[k] = s[k]; }
    this.cfg.theme = t;
    this.cfg.energy = s.energy ?? b.energy;
    this.cfg.nav = s.nav ?? b.nav;
    // alles, was der Editor pflegt
    const e = this.editable(), raw = { ...this._raw };
    for (const k of ED_KEYS) if (k in e) raw[k] = e[k]; else delete raw[k];
    const n = normalize(raw);
    for (const k of ED_KEYS) this.cfg[k] = n[k];
    this._watch = [...collectEntities({ ...raw, energy: null }), 'sun.sun'];
    if (this.cfg.groupalarm) Object.assign(this.cfg.groupalarm, { jump: s.alarm_jump ?? b.alarm_jump, show_minutes: s.alarm_show ?? b.alarm_show ?? 5, light: s.alarm_light ?? b.alarm_light ?? this.cfg.groupalarm.light });
  }
  // Was der Editor in den Einstellungen pflegt, so wie es in der Konfiguration steht
  editable() {
    const s = this._settings(), o = {};
    for (const k of ED_KEYS) { const v = k in s ? s[k] : this._base[k]; if (v !== undefined && v !== null) o[k] = v; }
    // Springen, Dauer und Lichter des Groupalarms haben eigene Schalter
    if (o.groupalarm) { const { jump, show_minutes, light, ...rest } = o.groupalarm; o.groupalarm = rest; }
    const t = {};
    for (const k of ED_THEME) if (this.cfg.theme?.[k] !== undefined) t[k] = this.cfg.theme[k];
    if (Object.keys(t).length) o.theme = t;
    return edNorm(o);
  }
  // Änderungen aus dem Editor übernehmen und Abos und Zwischenspeicher erneuern, die daran hängen
  edited(n) {
    const o = this.editable(), ks = ED_KEYS.filter((k) => JSON.stringify(n[k]) !== JSON.stringify(o[k]));
    for (const k of ks) this.setSetting(k, n[k] ?? null);
    const th = ED_THEME.filter((k) => JSON.stringify(n.theme?.[k]) !== JSON.stringify(o.theme?.[k]));
    for (const k of th) this.setSetting(k, n.theme?.[k] ?? null);
    if (th.length) this._lux = null;
    const off = (k) => { this[k]?.then((u) => u && u()).catch(() => {}); this[k] = null; };
    if (ks.includes('weather')) { off('_fcSub'); delete this.data.forecast; }
    if (ks.includes('planer')) { off('_todoSub'); this._todoFail = false; delete this.data.todo; }
    for (const k of Object.keys(this.data)) if (/^(hist|histc|events|tonnen|coverlog|todo:.*)$/.test(k)) delete this.data[k];
    if (ks.includes('ambient') || th.length) this._applyTheme();
    if (ks.includes('demo')) this._demo = {};
  }
  setSetting(key, value) {
    if (this._hass.user && !this._hass.user.is_admin) { this.toast('Ändern geht nur mit einem Verwalter-Konto', 3600); return; }
    this._settings()[key] = value;
    this._applySettings();
    clearTimeout(this._saveT);
    this._saveT = setTimeout(() => this._saveSettings(), 1500);
  }
  // Schreibt die geänderten Werte in die Dashboard-Konfiguration – so gelten sie auf allen Geräten
  async _saveSettings() {
    const s = { ...this._settings() };
    if (!Object.keys(s).length) return;
    try {
      const seg = location.pathname.split('/')[1];
      const url_path = !seg || seg === 'lovelace' ? null : seg;
      const conf = await this._hass.callWS({ type: 'lovelace/config', url_path, force: false });
      const cards = findOwnCards(conf);
      if (!cards.length) throw new Error('Karte nicht gefunden');
      for (const card of cards) {
        if (s.idle_home !== undefined) card.idle_home = s.idle_home;
        const t = { ...(card.theme || {}) };
        for (const k of THEME_KEYS) if (s[k] !== undefined) { if (s[k] === null) delete t[k]; else t[k] = s[k]; }
        if (Object.keys(t).length) card.theme = t; else delete card.theme;
        if (s.energy !== undefined) card.energy = s.energy;
        if (s.nav !== undefined) card.nav = s.nav;
        for (const k of ED_KEYS) if (k in s) {
          if (s[k] === null) delete card[k];
          else if (k === 'groupalarm') { const own = {}; for (const x of ['jump', 'show_minutes', 'light']) if (card.groupalarm?.[x] !== undefined) own[x] = card.groupalarm[x]; card.groupalarm = { ...s.groupalarm, ...own }; }
          else card[k] = s[k];
        }
        if (s.alarm_jump !== undefined && card.groupalarm) card.groupalarm = { ...card.groupalarm, jump: s.alarm_jump };
        if (s.alarm_show !== undefined && card.groupalarm) card.groupalarm = { ...card.groupalarm, show_minutes: s.alarm_show };
        if (s.alarm_light !== undefined && card.groupalarm) card.groupalarm = { ...card.groupalarm, light: s.alarm_light };
      }
      this._keep();
      await this._hass.callWS({ type: 'lovelace/config/save', url_path, config: conf });
      // gespeichert: was sich inzwischen nicht wieder geändert hat, steht jetzt in der Konfiguration
      const cur = this._settings();
      for (const k of Object.keys(s)) if (cur[k] === s[k]) { delete cur[k]; if (k === 'idle_home' || k === 'energy' || k === 'nav' || ED_KEYS.includes(k) || k.startsWith('alarm_')) this._base[k] = s[k]; else { this._base.theme = { ...this._base.theme, [k]: s[k] }; if (s[k] === null) delete this._base.theme[k]; } }
    } catch (e) {
      console.warn('[glass-home] speichern', e);
      this._st = {}; // zurück auf den gemeinsamen Stand
      this._applySettings();
      this.toast('Nicht gespeichert – bitte nochmal versuchen', 3600);
      this.update(true);
    }
  }

  // Ändert ein anderes Gerät die Einstellungen, gelten sie hier sofort – ohne Neuladen
  _subscribeConfig() {
    this._cfSub = this._hass.connection.subscribeEvents(async (ev) => {
      const seg = location.pathname.split('/')[1];
      const url_path = !seg || seg === 'lovelace' ? null : seg;
      if ((ev.data?.url_path ?? null) !== url_path) return;
      try {
        const cards = findOwnCards(await this._hass.callWS({ type: 'lovelace/config', url_path, force: false }));
        if (this.isConnected && cards.length === 1 && JSON.stringify(cards[0]) !== JSON.stringify(this._raw)) this.setConfig(cards[0]);
      } catch (e) { /* beim nächsten Laden */ }
    }, 'lovelace_updated');
    this._cfSub.catch(() => {});
  }

  // ---------- Hell / Dunkel
  // Automatik: nach Helligkeitssensor (theme.sensor), sonst nach Uhrzeit. null = keine Automatik (mode: light / dark).
  _themeAuto() {
    const t = this.cfg.theme || {};
    if ((t.mode ?? 'auto') !== 'auto') return null;
    const lux = t.sensor && this._hass.states[t.sensor] ? this.num(t.sensor) : null;
    if (lux !== null) {
      const below = Number(t.dark_below ?? 10), above = Number(t.light_above ?? below * 2);
      if (lux < below) this._lux = 'dark'; else if (lux > above) this._lux = 'light';
      if (this._lux) return this._lux; // dazwischen bleibt es, wie es ist – sonst flackert es in der Dämmerung
    }
    const a = clockOf(this, t.light_from ?? '08:00'), b = clockOf(this, t.light_until ?? '18:00');
    if (a === null || b === null) return 'light';
    const d = new Date(), n = d.getHours() * 60 + d.getMinutes();
    return (a <= b ? n >= a && n < b : n >= a || n < b) ? 'light' : 'dark';
  }
  // Was gerade gelten soll: die Wahl am Schalter (bis zum nächsten Wechsel der Automatik), sonst die Automatik
  _themeWant() {
    const t = this.cfg.theme || {};
    const auto = this._themeAuto();
    if (this._thO === undefined) { try { this._thO = JSON.parse(localStorage.getItem('glass-home-theme') || 'null'); } catch (e) { this._thO = null; } }
    if (this._thO && auto && this._thO.a !== auto) this._themeStore(null);
    const o = this._thO;
    if (o && (o.m === 'dark' || o.m === 'light') && t.toggle !== false) return o.m;
    return auto || (t.mode === 'dark' ? 'dark' : 'light');
  }
  _themeStore(o) {
    this._thO = o;
    try { if (o) localStorage.setItem('glass-home-theme', JSON.stringify(o)); else localStorage.removeItem('glass-home-theme'); } catch (e) { /* egal */ }
  }
  _syncTheme(animate) {
    const dark = this._themeWant() === 'dark';
    if (dark === this._dark) return;
    const first = this._dark === undefined;
    this._dark = dark;
    const apply = () => { this._stage.classList.toggle('dark', this._dark); this.style.background = this._dark ? '#0a1020' : ''; this._applyTheme(); };
    if (this._wipe) return; // läuft gerade ein Wechsel, übernimmt er am Ende den neuesten Stand
    if (first || !animate || !this._stage.animate) { apply(); return; }
    // Wechsel: die neue Farbe breitet sich kreisförmig vom Schalter aus, danach bauen sich die Kacheln neu auf
    const btn = this._header.querySelector('.thm');
    let x = this._sw - 60, y = 46;
    if (btn) { x = btn.offsetWidth / 2; y = btn.offsetHeight / 2; for (let n = btn; n && n !== this._stage; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; } }
    const r = Math.ceil(Math.hypot(Math.max(x, this._sw - x), Math.max(y, this._sh - y))) + 8;
    const w = (this._wipe = document.createElement('div'));
    w.className = 'wipe' + (dark ? ' dark' : '');
    const bg = dark ? this.cfg.theme?.background_dark : this.cfg.theme?.background;
    if (bg) w.style.background = bg;
    this._stage.appendChild(w);
    const done = () => { w.remove(); if (this._wipe === w) this._wipe = null; };
    w.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${r}px at ${x}px ${y}px)` }], { duration: 640, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'forwards' }).finished.then(() => {
      apply();
      if (!this._going) {
        this._phase = 'enter';
        this._render();
        clearTimeout(this._pt);
        this._pt = setTimeout(() => { this._phase = ''; this.update(true); }, 1300);
      }
      return w.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: 'ease', fill: 'forwards' }).finished;
    }).then(done, done);
  }

  // Füllt die verfügbare Fläche: 1280 Entwurfspixel in der Breite, die Höhe ergibt sich aus dem Bildschirm.
  _fit() {
    if (!this._stage) return;
    const rect = this.getBoundingClientRect();
    const h = Math.max(300, window.innerHeight - Math.max(0, rect.top));
    if (this.style.height !== h + 'px') this.style.height = h + 'px';
    const w = Math.max(300, Math.min(rect.width || window.innerWidth, window.innerWidth - Math.max(0, rect.left)));
    let s = w / STAGE_W;
    if (h / s < 640) s = h / 640; // sehr breite Bildschirme: an der Höhe ausrichten
    const sw = w / s, sh = h / s;
    if (this._sw === sw && this._sh === sh && this._scale === s) return;
    this._sw = sw; this._sh = sh; this._scale = s;
    this._stage.style.width = sw + 'px';
    this._stage.style.height = sh + 'px';
    this._stage.classList.toggle('short', sh < 760); // 16:9-Bildschirme: etwas engere Abstände
    // „zoom“ zeichnet Schrift und Linien in der Zielgröße (scharf); nur wo es fehlt, wird skaliert
    if (this._zoomOk === undefined) this._zoomOk = !!window.CSS?.supports?.('zoom', '1.5') && this.cfg?.scaling !== 'transform';
    if (this._zoomOk) { this._stage.style.zoom = s; this._stage.style.transform = 'none'; }
    else { this._stage.style.zoom = ''; this._stage.style.transform = `scale(${s})`; }
    this._navInd();
    if (this._page === 'energy') this.update();
  }

  // ---------- Zustände
  S(id) {
    if (!id || !this._hass) return undefined;
    const real = this._hass.states[id];
    if (real) {
      const o = this._opt[id];
      return o ? { ...real, state: o.state, attributes: { ...real.attributes, ...(o.attributes || {}) } } : real;
    }
    if (this.cfg.demo) return this._demo[id] || (this._demo[id] = demoState(id, this.cfg));
    return undefined;
  }
  isDemo(id) { return !!this.cfg.demo && !this._hass.states[id]; }
  on(id) { return this.S(id)?.state === 'on'; }
  num(id) { const s = this.S(id); return s && isNum(s.state) ? Number(s.state) : null; }
  label(o) { return o.name || this.S(o.entity)?.attributes.friendly_name || o.entity || ''; }
  url(path) { return path && path.startsWith('/') && this._hass.hassUrl ? this._hass.hassUrl(path) : path; }
  allLights() {
    const seen = new Set(); const out = [];
    for (const r of this.cfg.rooms) for (const l of r.lights) if (l.entity && !seen.has(l.entity)) { seen.add(l.entity); out.push(l); }
    return out;
  }
  in(extra) { return `data-in style="--i:${this._in++}${extra ? ';' + extra : ''}"`; }

  // ---------- Dienste
  call(domain, service, data = {}, target) {
    const ids = arr(data.entity_id ?? target?.entity_id);
    if (ids.length) {
      const demo = ids.filter((i) => this.isDemo(i));
      const real = ids.filter((i) => this._hass.states[i]);
      if (demo.length) this._demoCall(service, data, demo);
      if (!real.length) return Promise.resolve();
      if (data.entity_id !== undefined) data = { ...data, entity_id: real.length === 1 ? real[0] : real };
      else target = { ...target, entity_id: real };
    }
    return Promise.resolve(this._hass.callService(domain, service, data, target)).catch((e) => {
      this.toast('Fehler: ' + (e?.message || e));
    });
  }

  _demoCall(service, data, ids) {
    for (const id of ids) {
      const d = this.S(id);
      if (!d) continue;
      const dom = id.split('.')[0];
      if (dom === 'cover') { this._demoCover(d, service, data); continue; }
      if (service === 'turn_on' && TOGGLE_DOMAINS.includes(dom)) d.state = 'on';
      else if (service === 'turn_off') d.state = 'off';
      else if (service === 'toggle') d.state = d.state === 'on' ? 'off' : 'on';
      else if (service === 'set_temperature') d.attributes.temperature = data.temperature;
      else if (service === 'set_hvac_mode') d.state = data.hvac_mode;
      else if (service === 'lock') d.state = 'locked';
      else if (service === 'unlock') d.state = 'unlocked';
      else if (dom === 'vacuum') {
        if (service === 'start' || service === 'send_command') d.state = 'cleaning';
        else if (service === 'pause') d.state = 'paused';
        else if (service === 'return_to_base') { d.state = 'returning'; setTimeout(() => { d.state = 'docked'; this.update(); }, 4000); }
      }
      d.last_changed = new Date().toISOString();
    }
    this.update(true);
  }

  _demoCover(d, service, data) {
    clearInterval(d._t);
    const cur = Number(d.attributes.current_position ?? 100);
    if (service === 'stop_cover') { d.state = cur > 0 ? 'open' : 'closed'; d.last_changed = new Date().toISOString(); return; }
    const to = service === 'open_cover' ? 100 : service === 'close_cover' ? 0 : clamp(Number(data.position ?? cur), 0, 100);
    if (to === cur) return;
    d.state = to > cur ? 'opening' : 'closing';
    d.attributes.target_position = to;
    d._t = setInterval(() => {
      const p = Number(d.attributes.current_position);
      const n = to > p ? Math.min(to, p + 6) : Math.max(to, p - 6);
      d.attributes.current_position = n;
      if (n === to) { clearInterval(d._t); d.state = n > 0 ? 'open' : 'closed'; d.last_changed = new Date().toISOString(); }
      this.update();
    }, 320);
  }

  toggle(id) {
    const s = this.S(id);
    if (!s) { this.toast(PLACEHOLDER); return; }
    if (s.state === 'unavailable') { this.toast('Gerät ist gerade nicht erreichbar'); return; }
    const dom = id.split('.')[0];
    const on = s.state === 'on';
    if (!this.isDemo(id)) this._opt[id] = { state: on ? 'off' : 'on', t: Date.now() };
    this.call(TOGGLE_DOMAINS.includes(dom) ? dom : 'homeassistant', on ? 'turn_off' : 'turn_on', { entity_id: id });
    this.update(true);
  }

  // Schaltet eine Liste von Lichtern/Schaltern aus (nach Domäne gebündelt).
  turnOff(entities) {
    const by = {};
    for (const id of entities) {
      if (this.S(id)?.state !== 'on') continue;
      (by[id.split('.')[0]] ||= []).push(id);
      if (!this.isDemo(id)) this._opt[id] = { state: 'off', t: Date.now() };
    }
    let n = 0;
    for (const [dom, ids] of Object.entries(by)) {
      n += ids.length;
      this.call(TOGGLE_DOMAINS.includes(dom) ? dom : 'homeassistant', 'turn_off', { entity_id: ids });
    }
    this.update(true);
    return n;
  }

  // Führt einen frei konfigurierten Eintrag aus: entity (Szene, Skript, Knopf …) oder action {service, data, target}.
  run(o) {
    const a = o.action && typeof o.action === 'object' ? o.action : null;
    if (a?.service) { const [d, s] = a.service.split('.'); return this.call(d, s, a.data || {}, a.target); }
    const id = o.entity;
    if (!id) return Promise.resolve();
    if (!this.S(id)) { this.toast(PLACEHOLDER); return Promise.resolve(false); }
    const dom = id.split('.')[0];
    if (dom === 'scene') return this.call('scene', 'turn_on', { entity_id: id });
    if (dom === 'script') return this.call('script', 'turn_on', { entity_id: id });
    if (dom === 'button' || dom === 'input_button') return this.call(dom, 'press', { entity_id: id });
    if (dom === 'automation') return this.call('automation', 'trigger', { entity_id: id });
    this.toggle(id);
    return Promise.resolve();
  }

  moreInfo(id) {
    if (!id) return;
    if (!this._hass.states[id]) { this.toast(PLACEHOLDER); return; }
    this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true }));
  }

  haptic(kind = 'light') {
    this.dispatchEvent(new CustomEvent('haptic', { detail: kind, bubbles: true, composed: true }));
  }

  toast(msg, ms = 2600) {
    this._toastEl.textContent = msg;
    this._toastEl.classList.add('show');
    clearTimeout(this._tt);
    this._tt = setTimeout(() => this._toastEl.classList.remove('show'), ms);
  }

  // Doppeltipp-Schutz: erster Tipp „scharf“, zweiter Tipp innerhalb von 4,5 s führt aus.
  arm(key, msg) {
    if (this.ui.armed === key && Date.now() - this.ui.armedAt < 4500) {
      this.ui.armed = null;
      clearTimeout(this._at);
      return true;
    }
    this.ui.armed = key;
    this.ui.armedAt = Date.now();
    this.toast(msg, 4300);
    clearTimeout(this._at);
    this._at = setTimeout(() => { if (this.ui.armed === key) { this.ui.armed = null; this.update(true); } }, 4500);
    this.update(true);
    return false;
  }

  // ---------- nachgeladene Daten
  load(key, ttl, fn) {
    const d = this.data[key];
    const now = Date.now();
    if (d && (d.loading || now - d.t < ttl)) return d.v;
    this.data[key] = { v: d?.v, t: now, loading: true };
    Promise.resolve().then(fn).then(
      (v) => { this.data[key] = { v, t: Date.now() }; this.update(); },
      (e) => { console.warn('[glass-home]', key, e); this.data[key] = { v: d?.v, t: Date.now(), err: true }; this.update(); },
    );
    return d?.v;
  }

  async fetchEvents(days) {
    const start = dayStart();
    const end = new Date(+start + days * 864e5);
    const out = [];
    await Promise.all(this.cfg.calendars.map(async (cal) => {
      if (!cal.entity) return;
      if (!this._hass.states[cal.entity]) {
        if (this.cfg.demo) for (const e of arr(cal.demo_events)) {
          const s = new Date(+start + (e.in_days || 0) * 864e5);
          if (e.time) { const [h, m] = e.time.split(':'); s.setHours(+h, +m); }
          out.push({ s, e: new Date(+s + (e.time ? 36e5 : 864e5)), allDay: !e.time, title: e.title, cal: cal.name, color: cal.color });
        }
        return;
      }
      const list = await this._hass.callApi('GET', `calendars/${cal.entity}?start=${encodeURIComponent(start.toISOString())}&end=${encodeURIComponent(end.toISOString())}`);
      for (const e of list || []) {
        const allDay = !!e.start.date;
        const s = new Date(allDay ? e.start.date + 'T00:00:00' : e.start.dateTime);
        const en = new Date(allDay ? e.end.date + 'T00:00:00' : e.end.dateTime);
        out.push({ s, e: en, allDay, title: e.summary, cal: cal.name || this.S(cal.entity)?.attributes.friendly_name, color: cal.color });
      }
    }));
    out.sort((a, b) => a.s - b.s);
    return out;
  }
  events() { return this.load('events', 600e3, () => this.fetchEvents(this.cfg.planer.days)) || []; }

  // Letzter echter Zustand einer Entität, die zwischendurch „unknown“ meldet (z. B. Kaffeemaschine,
  // die nur ein paar Minuten lang sendet): { s: Zustand, t: Zeitpunkt } oder null. Nur Lesezugriff auf den Verlauf.
  lastKnown(id) {
    const lk = (this._lk ||= {});
    const s = this._hass?.states[id];
    if (s && !['unknown', 'unavailable'].includes(s.state)) { lk[id] = { s: s.state, t: Date.parse(s.last_changed) || Date.now() }; return lk[id]; }
    if (lk[id] === undefined && s && this._hass.callWS) {
      lk[id] = null;
      this._hass.callWS({
        type: 'history/history_during_period', start_time: new Date(Date.now() - 7 * 864e5).toISOString(),
        entity_ids: [id], minimal_response: true, no_attributes: true, significant_changes_only: false,
      }).then((r) => {
        const p = (r[id] || []).filter((x) => !['unknown', 'unavailable', ''].includes(x.s)).pop();
        if (p && !lk[id]) { lk[id] = { s: p.s, t: (p.lc ?? p.lu) * 1000 }; this.update(true); }
      }).catch(() => {});
    }
    return lk[id] || null;
  }

  // Verlauf der letzten Stunden: { entity: [{t, v}] }. attr: Attributname statt Zustand (z. B. current_temperature).
  async fetchHistory(ids, hours, attr) {
    const real = ids.filter((i) => this._hass.states[i]);
    const out = {};
    if (real.length) {
      const r = await this._hass.callWS({
        type: 'history/history_during_period', start_time: new Date(Date.now() - hours * 36e5).toISOString(),
        entity_ids: real, minimal_response: !attr, no_attributes: !attr, significant_changes_only: false,
      });
      for (const id of real) {
        out[id] = (r[id] || []).map((p) => ({ t: (p.lu ?? p.lc) * 1000, v: Number(attr ? p.a?.[attr] : p.s) })).filter((p) => isFinite(p.v) && p.t);
      }
    }
    if (this.cfg.demo) for (const id of ids) if (!out[id]) {
      const h = hash(id); const base = Number(this.S(id)?.state) || this.S(id)?.attributes.current_temperature || 20;
      const wave = (i) => Math.sin((i + (h % 20)) / 7) * 0.6 + Math.sin(i / 2.3 + h) * 0.1;
      out[id] = Array.from({ length: 49 }, (_, i) => ({ t: Date.now() - (48 - i) * hours * 75e3, v: Number(base) + (wave(i) - wave(48)) * Math.min(1, (48 - i) / 6) }));
    }
    return out;
  }

  // Einkaufsliste live mitlesen (To-do-Liste, z. B. Bring!)
  _subscribeTodo() {
    const id = this.cfg?.planer?.todo;
    if (!id || !this._hass.states[id] || !this._hass.connection?.subscribeMessage) return;
    const sub = this._hass.connection.subscribeMessage(
      (m) => { this.data.todo = { v: m.items || [], t: Date.now() }; this.update(); },
      { type: 'todo/item/subscribe', entity_id: id },
    );
    this._todoSub = sub;
    sub.catch(() => { if (this._todoSub === sub) { this._todoSub = null; this._todoFail = true; this.update(); } });
  }

  _subscribeForecast() {
    const id = this.cfg?.weather;
    if (id && this.cfg.demo && !this._hass.states[id] && !this.data.forecast) {
      const cond = ['cloudy', 'rainy', 'partlycloudy', 'sunny', 'snowy', 'cloudy'];
      this.data.forecast = { t: Date.now(), v: cond.map((c, i) => ({ datetime: new Date(+dayStart() + i * 864e5).toISOString(), condition: c, temperature: 3 + ((i * 7) % 5), templow: -2 + ((i * 3) % 4), precipitation: c === 'rainy' ? 2.4 : 0 })) };
    }
    if (!id || !this._hass.states[id] || !this._hass.connection?.subscribeMessage) return;
    this._fcSub = this._hass.connection.subscribeMessage(
      (m) => { this.data.forecast = { v: m.forecast || [], t: Date.now() }; this.update(); },
      { type: 'weather/subscribe_forecast', forecast_type: 'daily', entity_id: id },
    );
    this._fcSub.catch(() => {});
  }

  // ---------- Zeichnen
  update(now) {
    if (!this._root || !this._hass || !this.cfg) return;
    if (now) { clearTimeout(this._ut); this._ut = 0; this._render(); return; }
    if (this._ut) return;
    const wait = Math.max(16, 250 - (performance.now() - this._lr));
    this._ut = setTimeout(() => { this._ut = 0; this._render(); }, wait);
  }

  _set(el, html) {
    this._tpl.innerHTML = html.replace(/>\s+</g, '><').trim();
    morph(el, this._tpl.content.firstChild);
  }

  _render() {
    this._lr = performance.now();
    this._min = new Date().getMinutes();
    this._syncTheme(true);
    this._set(this._header, this._headerHtml());
    if (this.cfg.nav.style !== 'standard') this._set(this._nav, navHtml(this));
    else this._set(this._nav, `<nav><div class="ind" data-js></div>${this.cfg.pages.map((p) =>
      `<button class="n-${p.id}${p.id === 'groupalarm' && gaActive(this) ? ' alarm' : ''}${p.id === this._page ? ' on' : ''}${p.id === this._homeId() && this.cfg.pages.length > 1 ? ' dflt' : ''}${p.iconOnly ? ' ico' : ''}" data-act="nav:${p.id}">${ic(p.icon)}${p.iconOnly ? '' : `<span>${esc(p.name)}</span>`}</button>`).join('')}</nav>`);
    this._nav.style.display = this.cfg.pages.length > 1 ? '' : 'none';
    const p = PAGES[this._page];
    this._in = 0;
    let html;
    try { html = p.render(this); } catch (e) { console.error('[glass-home]', e); html = `<div class="empty">Fehler auf dieser Seite: ${esc(e.message)}</div>`; }
    const cls = `page page-${this._page}${p.scroll ? ' scroll' : ''}${this._phase ? ' ' + this._phase : ''}`;
    const style = p.style ? ` style="${p.style(this)}"` : '';
    const mainHtml = `<main class="${cls}"${style}>${html}</main>`;
    if (this._shown !== this._page) { // Seitenwechsel: komplett neu aufbauen
      this._tpl.innerHTML = mainHtml.replace(/>\s+</g, '><').trim();
      const fresh = this._tpl.content.firstChild;
      this._main.replaceWith(fresh);
      this._main = fresh;
      this._shown = this._page;
    } else this._set(this._main, mainHtml);
    this._set(this._sheet, enSheet(this) || netSheet(this) || nwSheet(this) || roomSheet(this));
    this._counts();
    this._navInd();
    try { p.after?.(this); } catch (e) { console.error('[glass-home]', e); }
    if (this._keepTop && this._main.scrollHeight > this._main.clientHeight) { this._main.scrollTop = this._keepTop; this._keepTop = 0; }
  }

  _headerHtml() {
    const now = new Date();
    const w = this.S(this.cfg.weather);
    // das Wetter steht als Kachel auf der Startseite; oben nur, wenn die Kachel abgeschaltet ist
    const wx = w && this.cfg.weather_tile === false && this._page !== 'energy' ? WEATHER[w.state] || [w.state, 'cloud'] : null;
    const t = w?.attributes.temperature;
    const chips = [];
    for (const a of this.cfg.alerts) {
      const s = this.S(a.entity);
      if (!s) continue;
      const states = arr(a.state ?? 'on').map(String);
      if (!states.includes(s.state)) continue;
      chips.push(`<div class="chip warn tap" data-act="info:${a.entity}">${ic(a.icon || 'alert')}<span>${esc(a.text || this.label(a))}</span></div>`);
    }
    if (this.cfg.people.length) {
      const ppl = this.cfg.people.map((p) => {
        const s = this.S(p.entity);
        const name = (p.name || s?.attributes.friendly_name || p.entity || '?').trim();
        return { name: name.split(' ')[0], home: s?.state === 'home', known: !!s && !['unknown', 'unavailable'].includes(s.state), pic: p.picture ?? s?.attributes.entity_picture };
      });
      const home = ppl.filter((p) => p.home);
      const txt = !ppl.some((p) => p.known) ? 'Standort unbekannt'
        : home.length === 0 ? 'Niemand zu Hause'
        : home.length === ppl.length && ppl.length > 1 ? 'Alle zu Hause'
        : home.map((p) => p.name).join(' & ') + ' zu Hause';
      chips.push(`<div class="chip ppl"><div class="avs">${ppl.map((p) =>
        `<div class="av${p.home ? '' : ' away'}"${p.pic ? ` style="background-image:url('${esc(this.url(p.pic))}')"` : ''}>${p.pic ? '' : esc(p.name[0] || '?')}</div>`).join('')}</div><span>${esc(txt)}</span></div>`);
    }
    return `<header>
      <div class="clock" data-hold="kiosk">${hm(now)}</div>
      <div class="dw">
        <div class="date" data-act="nav:planer"><b>${now.toLocaleDateString(DE, { weekday: 'long' })}</b><span>${now.toLocaleDateString(DE, { day: 'numeric', month: 'long' })}</span></div>
        ${wx ? `<div class="wx" data-act="info:${this.cfg.weather}">${ic(wx[1], 'wi')}<span>${isNum(t) ? nf(t, 0) + '° · ' : ''}${esc(wx[0])}</span>${ic('right', 'chev')}</div>` : ''}
      </div>
      ${PAGES[this._page]?.head?.(this) || ''}
      <div class="chips">${chips.join('')}${this.cfg.theme?.toggle === false ? '' : `<button class="thm${this._dark ? ' dk' : ''}" data-act="theme" data-hold="themeauto"><i></i>${ic('sun')}${ic('moon')}</button>`}</div>
    </header>`;
  }

  _navInd() {
    const ind = this._nav?.querySelector('.ind');
    const btn = this._nav?.querySelector('button.on');
    if (!ind || !btn) return;
    ind.style.left = btn.offsetLeft + 'px';
    ind.style.width = btn.offsetWidth + 'px';
  }

  // Zahlen weich hoch-/runterzählen (data-count="…")
  _counts() {
    this._root.querySelectorAll('[data-count]').forEach((el) => {
      const to = Number(el.dataset.count);
      if (el._cv === undefined) { el._cv = to; el.textContent = to; return; }
      if (el._cv === to || el._tw) return;
      const from = el._cv; const t0 = performance.now();
      const step = (t) => {
        const goal = Number(el.dataset.count);
        const k = Math.min(1, (t - t0) / 480);
        el._cv = Math.round(from + (goal - from) * k);
        el.textContent = el._cv;
        if (k < 1) el._tw = requestAnimationFrame(step); else el._tw = 0;
      };
      el._tw = requestAnimationFrame(step);
    });
  }

  // Standardseite: dorthin springt die Karte nach einer Weile ohne Berührung zurück
  _homeId() {
    const d = this.cfg.default_page;
    return this.cfg.pages.some((p) => p.id === d) ? d : this.cfg.pages[0].id;
  }
  // Neuer Einsatz: einmal je Alarm auf die Groupalarm-Seite springen (abschaltbar über das Zahnrad)
  _alarmCheck() {
    if (!this._root || !this.cfg || !this._hass || !gaActive(this)) return;
    const key = gaKey(this);
    if (key === this._gaKey || this._going) return;
    this._gaKey = key;
    if (this.cfg.groupalarm.jump === false) return;
    this._gaShow = Date.now(); // ab hier zählt die Anzeigedauer
    if (this._page === 'groupalarm') return;
    Object.assign(this.ui, { todoAdd: false, drag: null });
    this.go('groupalarm');
  }
  _idleCheck() {
    // nach dem Sprung durch einen Alarm gilt die eigene Anzeigedauer (0 = bis der Einsatz beendet ist)
    if (this._gaShow && !this._going) {
      const show = Number(this.cfg.groupalarm?.show_minutes ?? 5) || 0;
      if (this._page !== 'groupalarm' || (!show && !gaActive(this))) this._gaShow = 0;
      else {
        if (show && Date.now() - Math.max(this._gaShow, this._lastAct || 0) >= show * 60000) { this._gaShow = 0; this.go(this._homeId()); }
        return;
      }
    }
    const min = this.cfg.idle_home ?? 5;
    if (min && this.ui.room != null && Date.now() - (this._lastAct || 0) >= min * 60000) ACTIONS.roomclose(this);
    if (min && this.ui.netPop != null && Date.now() - (this._lastAct || 0) >= min * 60000) ACTIONS.netzu(this);
    if (min && (this.ui.enPop || this.ui.enCfg) && Date.now() - (this._lastAct || 0) >= min * 60000) ACTIONS.enzu(this);
    if (!min || this._page === this._homeId() || this._going) return;
    if (Date.now() - (this._lastAct || 0) < min * 60000) return;
    Object.assign(this.ui, { zone: null, vacSel: [], vacPreset: null, vacWant: null, todoAdd: false, drag: null });
    this.go(this._homeId());
  }

  go(id) {
    if (id === this._page || this._going || !PAGES[id] || !this.cfg.pages.some((p) => p.id === id)) return;
    this._going = true;
    this.ui.room = null;
    Object.assign(this.ui, { enPop: null, enCfg: null, enField: null, netPop: null, nwEdit: null, nwSel: null, nwZm: null, nwLog: false });
    if (!this._lastAct) this._lastAct = Date.now();
    this._phase = 'leave';
    this.ui.navMore = false;
    this.ui.armed = null;
    this._render();
    setTimeout(() => {
      this._page = id;
      this._phase = 'enter';
      this._going = false;
      this._render();
      this._main.scrollTop = this._top = 0;
      this._keep();
      clearTimeout(this._pt);
      this._pt = setTimeout(() => { this._phase = ''; this.update(true); }, 1300);
    }, 150);
  }

  // ---------- Eingaben
  _click(e) {
    if (this._held) { this._held = false; return; }
    const el = e.target.closest?.('[data-act]');
    if (!el || !this._stage.contains(el)) return;
    const i = el.dataset.act.indexOf(':');
    const name = i < 0 ? el.dataset.act : el.dataset.act.slice(0, i);
    const arg = i < 0 ? '' : el.dataset.act.slice(i + 1);
    const fn = ACTIONS[name];
    if (!fn) return;
    this.haptic();
    fn(this, arg, el, e);
    if (!this._going) this._keep();
  }

  _down(e) {
    this._lastAct = Date.now();
    this._held = false;
    clearTimeout(this._holdT);
    if (vlDown(this, e) || nwzDown(this, e)) return;
    const win = e.target.closest?.('.win[data-cover]');
    if (win) this._drag = { id: win.dataset.cover, y: e.clientY, el: win, on: false };
    const zw = e.target.closest?.('.mapw.zoning');
    const zi = zw?.querySelector('.mapi');
    if (zi) this._drag = { zone: true, x: e.clientX, y: e.clientY, el: zw, a: this._frac(zi, e), on: false };
    if (e.target.closest?.('.gmt')) this._drag = { map: true, x: e.clientX, y: e.clientY, el: e.target.closest('.gmt'), on: false };
    const nw = nwGrab(this, e);
    if (nw) this._drag = nw;
    const hold = e.target.closest?.('[data-hold]');
    if (hold) {
      this._holdT = setTimeout(() => {
        if (this._drag?.on) return;
        this._held = true;
        this.haptic('medium');
        const i = hold.dataset.hold.indexOf(':');
        const name = i < 0 ? hold.dataset.hold : hold.dataset.hold.slice(0, i);
        ACTIONS[name]?.(this, i < 0 ? '' : hold.dataset.hold.slice(i + 1), hold, e);
      }, 520);
    }
  }

  _move(e) {
    if (vlMove(this, e) || nwzMove(this, e)) return;
    const d = this._drag;
    if (!d) return;
    if (d.map) {
      if (!d.on && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 5) return;
      if (!d.on) { d.on = true; try { d.el.setPointerCapture(e.pointerId); } catch (_) { /* egal */ } }
      gaPan(this, (e.clientX - d.x) / this._scale, (e.clientY - d.y) / this._scale);
      d.x = e.clientX; d.y = e.clientY;
      return;
    }
    if (d.nw) {
      if (!d.on && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 4) return;
      if (!d.on) { d.on = true; try { d.el.setPointerCapture(e.pointerId); } catch (_) { /* egal */ } }
      nwDrag(this, d, e);
      return;
    }
    if (d.zone) {
      if (!d.on && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 7) return;
      if (!d.on) { d.on = true; clearTimeout(this._holdT); try { d.el.setPointerCapture(e.pointerId); } catch (_) { /* egal */ } }
      const zi = d.el.querySelector('.mapi');
      if (zi) { d.b = this._frac(zi, e); zoneDrag(this, d.a, d.b, false); }
      return;
    }
    if (!d.on && Math.abs(e.clientY - d.y) < 9) return;
    if (!d.on) { d.on = true; clearTimeout(this._holdT); try { d.el.setPointerCapture(e.pointerId); } catch (_) { /* egal */ } }
    // Lage des Fensters im Bildschirm – unabhängig davon, wie der Browser Zoom verrechnet
    let top = 0;
    for (let n = d.el; n && n !== this._stage; n = n.offsetParent) top += n.offsetTop;
    const y0 = this.getBoundingClientRect().top + top * this._scale;
    const closed = Math.round(clamp((e.clientY - y0) / (d.el.offsetHeight * this._scale), 0, 1) * 20) * 5;
    if (this.ui.drag?.closed !== closed) { this.ui.drag = { id: d.id, closed }; this.update(true); }
  }

  // Lage eines Zeigers innerhalb eines Elements als Anteil 0–1 (unabhängig davon, wie der Browser Zoom verrechnet)
  _frac(el, e) {
    let left = 0, top = 0;
    for (let n = el; n && n !== this._stage; n = n.offsetParent) { left += n.offsetLeft; top += n.offsetTop; }
    const host = this.getBoundingClientRect();
    return {
      x: clamp((e.clientX - host.left - left * this._scale) / (el.offsetWidth * this._scale), 0, 1),
      y: clamp((e.clientY - host.top - top * this._scale) / (el.offsetHeight * this._scale), 0, 1),
    };
  }

  _up(e, cancel) {
    if (vlUp(this, e) || nwzUp(this, e)) return;
    clearTimeout(this._holdT);
    const d = this._drag;
    this._drag = null;
    if (d?.map) return;
    if (d?.nw) { if (d.on) nwDrop(this, d, cancel); return; }
    if (d?.on && d.zone) {
      this._held = true;
      setTimeout(() => { this._held = false; }, 60);
      if (cancel) { if (this.ui.zone) this.ui.zone.rect = null; this.update(true); }
      else if (d.b) zoneDrag(this, d.a, d.b, true);
      return;
    }
    if (d?.on) {
      this._held = true; // den folgenden Klick verschlucken
      setTimeout(() => { this._held = false; }, 60);
      const drag = this.ui.drag;
      this.ui.drag = null;
      if (!cancel && drag) ACTIONS.coverpos?.(this, drag.id + ':' + (100 - drag.closed));
      this.update(true);
    }
  }

  // ---------- Vollbild (Kopf- und Seitenleiste von Home Assistant ausblenden)
  _wantKiosk() {
    const k = this.cfg?.kiosk;
    if (k === true) return true;
    if (k === false) return false;
    return new URLSearchParams(location.search).has('kiosk');
  }
  _haRoots() {
    const mainRoot = document.querySelector('home-assistant')?.shadowRoot?.querySelector('home-assistant-main')?.shadowRoot;
    const huiRoot = mainRoot?.querySelector('partial-panel-resolver')?.querySelector('ha-panel-lovelace')?.shadowRoot?.querySelector('hui-root')?.shadowRoot;
    return { mainRoot, huiRoot };
  }
  _kiosk(tries = 0) {
    const { mainRoot, huiRoot } = this._haRoots();
    if (!mainRoot || !huiRoot) { if (tries < 40) setTimeout(() => this._kiosk(tries + 1), 250); return; }
    if (!mainRoot.querySelector('style[data-glass-home]')) {
      const s = document.createElement('style');
      s.dataset.glassHome = '';
      s.textContent = ':host{--ha-sidebar-width:0px!important;--ha-top-app-bar-width:100%!important;--mdc-drawer-width:0px!important;--mdc-top-app-bar-width:100%!important}ha-sidebar{display:none!important}';
      mainRoot.appendChild(s);
      const drawer = mainRoot.querySelector('ha-drawer');
      drawer?.style.setProperty('--mdc-drawer-width', '0px');
      drawer?.style.setProperty('--ha-sidebar-width', '0px');
      const dr = drawer?.shadowRoot;
      if (dr && !dr.querySelector('style[data-glass-home]')) {
        const d = document.createElement('style');
        d.dataset.glassHome = '';
        d.textContent = '.sidebar-shell,.mdc-drawer{display:none!important}.app-content,.mdc-drawer-app-content{padding-inline-start:0!important;padding-left:0!important;margin-left:0!important;width:100%!important}';
        dr.appendChild(d);
      }
    }
    if (!huiRoot.querySelector('style[data-glass-home]')) {
      const s = document.createElement('style');
      s.dataset.glassHome = '';
      s.textContent = '.header,app-header,.toolbar{display:none!important}#view,hui-view{padding-top:0!important;min-height:100vh!important}:host{--header-height:0px!important}';
      huiRoot.appendChild(s);
    }
    this._kioskOn = true;
    [50, 300, 1000].forEach((t) => setTimeout(() => this._fit(), t));
  }
  _unkiosk() {
    const { mainRoot, huiRoot } = this._haRoots();
    mainRoot?.querySelector('style[data-glass-home]')?.remove();
    const drawer = mainRoot?.querySelector('ha-drawer');
    drawer?.style.removeProperty('--mdc-drawer-width');
    drawer?.style.removeProperty('--ha-sidebar-width');
    drawer?.shadowRoot?.querySelector('style[data-glass-home]')?.remove();
    huiRoot?.querySelector('style[data-glass-home]')?.remove();
    this._kioskOn = false;
    [50, 300].forEach((t) => setTimeout(() => this._fit(), t));
  }
}

// ---------- allgemeine Aktionen
ACTIONS.nav = (c, id) => { if (id === c._page && c.ui.navMore) ACTIONS.navmore(c); c.go(id); };
ACTIONS.navmore = (c) => { c.ui.navMore = !c.ui.navMore; c.update(true); };

// Die drei ruhigeren Leisten: Startseite abgesetzt links, Einstellungen abgesetzt rechts
function navHtml(c) {
  const { style, main } = c.cfg.nav, all = c.cfg.pages, home = c._homeId();
  const alarm = (p) => p.id === 'groupalarm' && gaActive(c);
  const btn = (p, name) => `<button class="n-${p.id}${alarm(p) ? ' alarm' : ''}${p.id === c._page ? ' on' : ''}${p.id === home ? ' dflt' : ''}${p.iconOnly ? ' ico' : ''}" aria-label="${esc(p.name)}" data-act="nav:${p.id}">${ic(p.icon)}${name ? `<span>${esc(p.name)}</span>` : ''}</button>`;
  const first = all.filter((p) => p.id === home), set = all.filter((p) => p.iconOnly && p.id !== home), mid = all.filter((p) => p.id !== home && !p.iconOnly);
  const wrap = (html) => `<nav class="nv-${style}"><div class="ind" data-js></div>${html}</nav>`;
  if (style === 'labels') return wrap([...first, ...mid, ...set].map((p) => btn(p, true)).join(''));
  if (style === 'icons') return wrap([...first, ...mid, ...set].map((p) => btn(p, p.id === c._page)).join(''));
  // Kurz: der Rest steht unter „Mehr“; bei einem Einsatz rückt der Groupalarm von selbst in die Leiste
  const fix = mid.filter((p) => main.includes(p.id) || alarm(p)), rest = mid.filter((p) => !fix.includes(p));
  const cur = rest.find((p) => p.id === c._page), open = c.ui.navMore && rest.length;
  const more = rest.length ? `<button class="more${cur ? ' on' : ''}" data-act="navmore">${ic(cur ? cur.icon : 'dots')}<span>${esc(cur ? cur.name : 'Mehr')}</span></button>` : '';
  const menu = open ? `<div class="nvd" data-act="navmore"></div><div class="nvm">${rest.map((p) => `<button class="${p.id === c._page ? 'cur' : ''}" data-act="nav:${p.id}">${ic(p.icon)}<span>${esc(p.name)}</span></button>`).join('')}</div>` : '';
  return wrap([...first, ...fix].map((p) => btn(p, true)).join('') + more + set.map((p) => btn(p, false)).join('') + menu);
}
ACTIONS.info = (c, id) => c.moreInfo(id);
ACTIONS.toggle = (c, id) => c.toggle(id);
// Schalter oben rechts: tippen = hell/dunkel, lange drücken = zurück zur Automatik
ACTIONS.theme = (c) => {
  const want = c._dark ? 'light' : 'dark';
  const auto = c._themeAuto();
  c._themeStore(auto === want ? null : { m: want, a: auto });
  c.update(true);
};
ACTIONS.themeauto = (c) => {
  const auto = c._themeAuto();
  if (!auto) { c.toast('Keine Automatik eingerichtet'); return; }
  c._themeStore(null);
  c.toast('Automatik');
  c.update(true);
};
ACTIONS.kiosk = (c) => {
  if (c._kioskOn) { c._unkiosk(); if (document.fullscreenElement) document.exitFullscreen?.(); c.toast('Vollbild beendet'); }
  else { c._kiosk(); c.toast('Vollbild – Uhr lange drücken zum Beenden'); }
};

// ---------------------------------------------------------------- Seite: Zuhause
function roomTemp(c, room) {
  if (room.temperature) { const v = c.num(room.temperature); if (v !== null) return v; }
  const v = c.S(room.climate)?.attributes.current_temperature;
  return isNum(v) ? Number(v) : null;
}
function isHeating(c, room) {
  const cl = c.S(room.climate);
  if (!cl || cl.state === 'off' || cl.state === 'unavailable') return false;
  const a = cl.attributes;
  if (a.hvac_action) return a.hvac_action === 'heating';
  if (room.valve) { const v = c.num(room.valve); if (v !== null) return v > 0; }
  return isNum(a.temperature) && isNum(a.current_temperature) && Number(a.temperature) - Number(a.current_temperature) >= 0.3;
}
// Meldet die Heizungsanlage selbst (climate.main), dass sie gerade heizt? Thermostate ohne eigene Meldung
// lassen sich nur schätzen (Soll über Ist) – die Anlage weiß es genau.
const mainHeating = (c) => c.S(c.cfg.climate.main)?.attributes.hvac_action === 'heating';
const openWindows = (c, room) => room.windows.filter((w) => c.on(w.entity));

const STATE_TEXT = {
  on: 'An', off: 'Aus', unavailable: 'Nicht erreichbar', unknown: 'Unbekannt', playing: 'Läuft', paused: 'Pausiert', idle: 'Bereit', standby: 'Standby',
  buffering: 'Lädt …', home: 'Zu Hause', not_home: 'Unterwegs', open: 'Offen', closed: 'Zu', locked: 'Abgeschlossen', unlocked: 'Aufgeschlossen',
  cleaning: 'Reinigt …', docked: 'In der Station', returning: 'Fährt zur Station', error: 'Fehler', heat: 'Heizen', auto: 'Automatik', cool: 'Kühlen',
};
const DOMAIN_ICON = { media_player: 'tv', vacuum: 'vacuum', switch: 'plug', light: 'bulb', climate: 'thermometer', lock: 'lock', sensor: 'info', binary_sensor: 'info', todo: 'cart', calendar: 'calendar', cover: 'blinds', camera: 'camera' };

function securityInfo(c) {
  const s = c.cfg.security;
  const lines = [];
  let warn = false;
  for (const l of s.locks) {
    const st = c.S(l.entity);
    const name = l.name || st?.attributes.friendly_name || 'Schloss';
    if (!st) { lines.push(`${name}: Platzhalter`); continue; }
    if (st.state === 'locked') lines.push(`${name} abgeschlossen`);
    else { warn = true; lines.push(`${name} ${st.state === 'unlocked' ? 'aufgeschlossen' : st.state === 'open' ? 'offen' : STATE_TEXT[st.state] || st.state}`); }
  }
  for (const d of s.doors) if (c.on(d.entity)) { warn = true; lines.push(`${c.label(d)} offen`); }
  if (s.alarm) {
    const st = c.S(s.alarm);
    const txt = { disarmed: 'aus', armed_home: 'an (zu Hause)', armed_away: 'an (abwesend)', armed_night: 'an (Nacht)', triggered: 'ausgelöst', pending: 'wird scharf', arming: 'wird scharf' };
    if (st) { lines.push('Alarm ' + (txt[st.state] || st.state)); if (st.state === 'triggered') warn = true; } else lines.push('Alarm: Platzhalter');
  }
  const wins = [
    ...c.cfg.rooms.flatMap((r) => openWindows(c, r).map((w) => w.name || r.name)),
    ...s.windows.filter((w) => c.on(w.entity)).map((w) => c.label(w)),
  ];
  const anyWin = s.windows.length || c.cfg.rooms.some((r) => r.windows.length);
  if (wins.length) { warn = true; lines.push('Fenster: ' + [...new Set(wins)].slice(0, 3).join(', ')); }
  else if (anyWin) lines.push('Alle Fenster zu');
  for (const x of s.sensors) {
    const st = c.S(x.entity);
    if (!st) continue;
    if (arr(x.state ?? 'on').map(String).includes(st.state)) { warn = true; lines.unshift(x.text || c.label(x)); }
    else if (x.ok) lines.push(x.ok);
  }
  if (!lines.length) lines.push('Alles in Ordnung');
  return { lines: lines.slice(0, 3), warn };
}

function ventilation(c, o) {
  const hMax = o.humidity_max ?? 60, cMax = o.co2_max ?? 1200;
  const parts = [];
  for (const r of c.cfg.rooms) {
    if (r.outdoor) continue;
    const co2 = c.num(r.co2), hum = c.num(r.humidity);
    if (co2 !== null && co2 > cMax) parts.push(`${r.name} CO₂ ${nf(co2, 0)}`);
    else if (hum !== null && hum > hMax) parts.push(`${r.name} feucht`);
  }
  return parts;
}

// Ist ein Gerät mit An/Aus-Tasten gerade an? Die neueste Nachricht zählt: die letzte echte Meldung des Geräts
// (auch wenn es inzwischen „unknown“ meldet) oder der eigene Tipp. „An“ ohne frische Meldung verfällt nach
// on_timeout Minuten (Geräte mit Abschaltautomatik).
function onoffState(c, o, i) {
  const s = c.S(o.entity);
  const sent = c.ui.onoff?.[i];
  const known = !!s && !['unknown', 'unavailable'].includes(s.state);
  const lk = c.lastKnown(o.entity);
  const real = lk ? { v: arr(o.off_states ?? ['off', 'standby', 'going_to_sleep']).map(String).includes(lk.s) ? 'off' : 'on', t: lk.t } : null;
  let cur = sent && (Date.now() - sent.t < 10000 || (!known && (!real || real.t < sent.t))) ? sent : real;
  if (cur && cur.v === 'on' && !known && Date.now() - cur.t > (o.on_timeout ?? 60) * 60000) cur = null;
  return { mark: cur ? cur.v : '', cur, sent, lk, known };
}

// Ganztägige Termine desselben Kalenders am selben Tag zusammenfassen (z. B. Bio- und Restabfall)
function groupDays(events) {
  const out = [];
  for (const e of events) {
    const same = e.allDay && out.find((x) => x.allDay && x.cal === e.cal && +x.s === +e.s);
    if (!same) out.push({ ...e, titles: [e.title] });
    else if (!same.titles.includes(e.title)) same.titles.push(e.title);
  }
  return out;
}

function nowItem(c, o, i) {
  const type = o.type || 'entity';
  if (type === 'internet') return netTile(c, o, i);
  if (type === 'ventilation') {
    const parts = ventilation(c, o);
    if (!parts.length) return '';
    return `<div class="tile now" ${c.in()} data-act="nav:climate"><div class="ni hl">${ic(o.icon || 'wind')}</div><div class="nt"><b>${esc(o.name || 'Lüften empfohlen')}</b><span style="white-space:normal">${esc(parts.slice(0, 3).join(' · '))}</span></div></div>`;
  }
  const s = c.S(o.entity);
  const dom = (o.entity || '').split('.')[0];
  const name = esc(c.label(o));
  if (type === 'todo') {
    const items = c.cfg.planer.todo === o.entity ? todoItems(c) : null;
    const open = items ? items.filter((t) => t.status !== 'completed') : null;
    const n = open ? open.length : s && isNum(s.state) ? Number(s.state) : null;
    const sub = !s ? 'Platzhalter' : n ? `${n} offen${open ? ' · ' + open.slice(0, 3).map((t) => t.summary).join(', ') + (n > 3 ? ' …' : '') : ''}` : 'leer · Tippen zum Hinzufügen';
    const act = c.cfg.pages.some((p) => p.id === 'planer') ? 'nav:planer' : 'info:' + o.entity;
    return `<div class="tile now tap" ${c.in()} data-act="${act}"><div class="ni">${ic(o.icon || 'cart')}</div><div class="nt"><b>${name}</b><span>${esc(sub)}</span></div></div>`;
  }
  if (type === 'calendar') {
    const ev = groupDays(c.events().filter((e) => !o.calendar || e.cal === o.calendar))[0];
    const wait = !ev && c.data.events?.loading && !c.data.events.v; // erstes Laden: Platz freihalten, damit nichts verrutscht
    if (!ev && !wait && o.hide_empty !== false) return '';
    const n = ev ? dayDiff(ev.s) : null;
    const sub = wait ? '…' : !ev ? 'Keine Termine' : `${ev.titles.join(', ')} · ${n === 0 ? 'heute' : n === 1 ? 'morgen' : `in ${n} Tagen`}`;
    return `<div class="tile now tap" ${c.in()} data-act="nav:planer"><div class="ni${ev && n <= 1 ? ' hl' : ''}">${ic(o.icon || 'calendar')}</div><div class="nt"><b>${name}</b><span>${esc(sub)}</span></div></div>`;
  }
  if (!s) {
    if (o.hide_missing) return '';
    return `<div class="tile now" ${c.in('opacity:.6')} data-act="info:${o.entity}"><div class="ni">${ic(o.icon || DOMAIN_ICON[dom] || 'info')}</div><div class="nt"><b>${name}</b><span>Platzhalter</span></div></div>`;
  }
  if (arr(o.hide_when).map(String).includes(s.state)) return '';
  let sub = o.states?.[s.state] ?? STATE_TEXT[s.state];
  if (sub === undefined) sub = isNum(s.state) ? `${nf(s.state, Number(s.state) % 1 ? 1 : 0)} ${s.attributes.unit_of_measurement || ''}` : s.state;
  if (dom === 'media_player' && s.state === 'playing' && s.attributes.media_title) sub = s.attributes.media_title;
  if (o.secondary) {
    const x = c.S(o.secondary);
    if (x && !['unavailable', 'unknown'].includes(x.state)) {
      if (x.attributes.device_class === 'timestamp') { // Zeitpunkt in der Zukunft (z. B. Programmende) als Restzeit
        const m = Math.round((Date.parse(x.state) - Date.now()) / 60000);
        if (m > 0) sub += ` · noch ${m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} Min` : `${m} Min`}`;
      } else sub += ` · ${x.state}${x.attributes.unit_of_measurement ? ' ' + x.attributes.unit_of_measurement : ''}`;
    }
  }
  const active = !['off', 'unavailable', 'unknown', 'idle', 'standby', 'docked', ...arr(o.off_states).map(String)].includes(s.state);
  const canPower = o.power ?? ['media_player', 'switch', 'light', 'fan'].includes(dom);
  let boxCls = o.color ? ' ' + o.color : '';
  if (o.entity === c.cfg.vacuum.entity) { // Störung am Saugroboter gleich auf der Startseite zeigen
    const probs = vacProblems(c);
    if (probs.length) { sub = probs[0] + (probs.length > 1 ? ` · +${probs.length - 1}` : ''); boxCls = ' red'; }
  }
  // eigene Meldungen eines Geräts (z. B. Wassertank leer)
  const own = arr(o.problems).map(ent).filter((p) => arr(p.state ?? 'on').map(String).includes(c.S(p.entity)?.state) || (p.below !== undefined && c.num(p.entity) !== null && c.num(p.entity) < p.below)).map((p) => p.text || c.label(p));
  if (own.length) { sub = own[0] + (own.length > 1 ? ` · +${own.length - 1}` : ''); boxCls = ' red'; }
  // Geräte mit getrennten Tasten für An und Aus (z. B. Kaffeemaschine): ein Schalter, der je nach Zustand die passende Taste drückt
  if (o.on || o.off || o.onoff) { // onoff: true = die Entität selbst ein- und ausschalten
    const { mark, cur, sent, lk, known } = onoffState(c, o, i);
    if (!known && !own.length) sub = !cur ? 'Kein Status gemeldet' : cur !== sent ? o.states?.[lk.s] ?? STATE_TEXT[lk.s] ?? lk.s : mark === 'on' ? 'An' : 'Aus';
    if (cur === sent && Date.now() - sent.t < 60000 && !own.length) sub = mark === 'on' ? 'Wird eingeschaltet …' : 'Wird ausgeschaltet …';
    const sw = o.split // split: true = zwei Tasten „An | Aus“ nebeneinander
      ? `<div class="oo${mark ? ' ' + mark : ''}"><div class="si"></div><button data-act="onoff:${i}:on">An</button><button data-act="onoff:${i}:off">Aus</button></div>`
      : `<button class="pw${mark === 'on' ? ' on' : ''}" data-act="onoff:${i}:toggle">${ic('power')}</button>`;
    return `<div class="tile now tap" ${c.in()} data-act="info:${o.entity}">
      <div class="ni${boxCls}${mark === 'on' && !own.length ? ' hl' : ''}">${ic(o.icon || DOMAIN_ICON[dom] || 'info')}</div>
      <div class="nt"><b>${name}</b>${o.status === false && !own.length ? '' : `<span>${esc(sub)}</span>`}</div>${sw}</div>`;
  }
  const act = o.entity === c.cfg.vacuum.entity && c.cfg.pages.some((p) => p.id === 'vacuum') ? 'nav:vacuum' : 'info:' + o.entity;
  return `<div class="tile now tap" ${c.in()} data-act="${act}">
    <div class="ni${boxCls}${active && !o.color ? ' hl' : ''}">${ic(o.icon || DOMAIN_ICON[dom] || 'info')}</div>
    <div class="nt"><b>${name}</b>${o.status === false && boxCls !== ' red' ? '' : `<span>${esc(sub)}</span>`}</div>
    ${canPower ? `<button class="pw${active ? ' on' : ''}" data-act="power:${o.entity}">${ic('power')}</button>` : ''}
  </div>`;
}

PAGES.home = {
  render(c) {
    const cfg = c.cfg;
    // Licht
    const lights = c.allLights();
    const nOn = lights.filter((l) => c.on(l.entity)).length;
    const roomsOn = cfg.rooms.filter((r) => r.lights.some((l) => c.on(l.entity))).length;
    if (!nOn) c.ui.scene = null;
    // Klima
    const temps = cfg.rooms.filter((r) => !r.outdoor).map((r) => roomTemp(c, r)).filter((v) => v !== null);
    const lo = Math.round(Math.min(...temps)), hi = Math.round(Math.max(...temps));
    const range = !temps.length ? '–' : lo === hi ? `${lo}°` : `${lo}–${hi}°`;
    const heating = cfg.rooms.filter((r) => isHeating(c, r)).map((r) => r.name);
    const climSub = heating.length ? 'Heizt: ' + heating.slice(0, 2).join(', ') + (heating.length > 2 ? ` +${heating.length - 2}` : '') : mainHeating(c) ? 'Heizung läuft' : 'Heizung ruht';
    // Sicherheit + Kalender
    const sec = securityInfo(c);
    // Wetter
    const w = c.S(cfg.weather), wTile = cfg.weather_tile !== false;
    const wx = w ? WEATHER[w.state] || [w.state, 'cloud'] : null;
    const fc = c.data.forecast?.v || [];
    const tom = fc.find((f) => dayDiff(f.datetime) === 1);
    const days = groupDays(c.events()).slice(0, w && wTile ? 3 : 6);
    const row = (act, box, icon, name, sub, val) => `<div class="tile now tap" ${c.in()} data-act="${act}"><div class="${box}">${ic(icon)}</div><div class="nt"><b>${name}</b><span>${esc(sub)}</span></div>${val ? `<div class="nv">${val}</div>` : ''}</div>`;
    const weather = w && wTile ? row(cfg.pages.some((p) => p.id === 'planer') ? 'nav:planer' : 'info:' + cfg.weather, 'ni', wx[1], 'Wetter',
      wx[0] + (tom && isNum(tom.temperature) ? ` · morgen ${nf(tom.temperature, 0)}°` : ''), isNum(w.attributes.temperature) ? nf(w.attributes.temperature, 0) + '°' : '') : '';
    const has = (id) => cfg.pages.some((p) => p.id === id);

    const scenes = cfg.scenes.map((s, i) => {
      const active = s.state_entity ? c.on(s.state_entity) : c.ui.scene === i;
      return `<div class="sc${c.ui.armed === 'scene:' + i ? ' armed' : ''}${active ? ' active' : ''}" data-act="scene:${i}">${ic(s.icon || 'sparkles')}<span>${esc(s.name || c.label(s))}</span></div>`;
    }).join('');

    const rooms = cfg.rooms.map((r, i) => {
      if (r.home === false) return '';
      const on = r.lights.filter((l) => c.on(l.entity)).length;
      const t = roomTemp(c, r), hum = c.num(r.humidity), wins = openWindows(c, r);
      return `<div class="tile room tap${on ? ' warm' : ''}" ${c.in()} data-act="room:${i}" data-hold="info:${r.climate || r.temperature || ''}">
        <div class="rn">${esc(r.name)}</div>
        <div class="rt">${t !== null ? `<span class="tv">${nf(t, 1)}°</span>` : ''}${isHeating(c, r) ? ic('flame', 'fl') : ''}${hum !== null ? `<span class="hum">${ic('drop')}${nf(hum, 0)} %</span>` : ''}</div>
        <div class="rl">${r.lights.length ? `${ic('bulb')}<span>${on ? on + ' an' : 'aus'}</span>` : ''}${wins.length ? `${ic('window', 'wn')}<span>offen</span>` : ''}</div>
      </div>`;
    }).join('');

    const now = cfg.now.map((o, i) => (o.place === 'home' ? nowItem(c, o, i) : '')).join('');
    const calendar = cfg.calendar_tile ? `<div class="tile cald tap" ${c.in()} data-act="nav:planer">
          <div class="t1">Kalender</div>
          <div class="cdl">${days.length ? days.map((e) => {
            const n = dayDiff(e.s);
            return `<div class="cdr${n <= 1 ? ' soon' : ''}"><div><b>${n === 0 ? 'Heute' : n === 1 ? 'Morgen' : wdShort(e.s)}</b>${n > 1 ? `<span>${dm(e.s)}</span>` : ''}</div><i${e.color ? ` style="background:${esc(e.color)}"` : ''}></i><p>${e.allDay ? '' : hm(e.s) + ' · '}${esc(e.titles.join(', '))}</p></div>`;
          }).join('') : `<div class="t2">${cfg.calendars.length ? 'Keine Termine' : 'Kein Kalender hinterlegt'}</div>`}</div>
        </div>` : '';

    // Einblenden wie auf den anderen Seiten von oben nach unten, beide Spalten gleichzeitig
    // (die Bausteine entstehen oben in anderer Reihenfolge, als sie hier stehen)
    const order = (html) => { let i = 0; return html.replace(/--i:\d+/g, () => `--i:${i++}`); };
    return order(`
    <div class="col">
      <div class="lbl" ${c.in()}>Übersicht</div>
      <div class="ov">
        ${row(`nav:lights`, `ni${nOn ? ' lit' : ''}`, 'bulb', 'Licht', nOn ? `An in ${roomsOn} ${plural(roomsOn, 'Raum', 'Räumen')}` : 'Alles aus', nOn ? `<b data-count="${nOn}" data-opaque></b>` : '')}
        ${row('nav:climate', 'ni blue', 'thermometer', 'Klima', climSub, range)}
        ${row(has('cameras') ? 'nav:cameras' : 'info:' + (cfg.security.locks[0]?.entity || ''), `ni${sec.warn ? ' red' : ' greenb'}`, sec.warn ? 'alert' : 'shield', 'Sicherheit', sec.lines.slice(0, 2).join(' · '))}
        ${now}
        ${calendar}
        ${weather}
      </div>
      ${cfg.scenes.length ? `<div class="lbl" ${c.in('margin-top:6px')}>Szenen</div><div class="tile scn" ${c.in()}>${scenes}</div>` : ''}
    </div>`) + order(`
    <div class="col">
      <div class="lbl" ${c.in()}>Räume</div>
      <div class="rooms scroll">${rooms}</div>
    </div>`);
  },
};

// Tasten „An“ / „Aus“ eines Eintrags unter „Jetzt“
ACTIONS.onoff = (c, arg) => {
  const [i, w] = arg.split(':');
  const o = c.cfg.now[+i];
  if (!o) return;
  const what = w === 'toggle' ? (onoffState(c, o, +i).mark === 'on' ? 'off' : 'on') : w;
  const id = o[what] || (o.onoff ? o.entity : null);
  if (!id) return;
  if (!c.S(id)) { c.toast(PLACEHOLDER); return; }
  if (c.S(id).state === 'unavailable' && !o.onoff) { c.toast('Gerät ist gerade nicht erreichbar'); return; }
  if (o[what]) c.run({ entity: id });
  else c.call(id.split('.')[0], what === 'on' ? 'turn_on' : 'turn_off', { entity_id: id });
  (c.ui.onoff ||= {})[+i] = { v: what, t: Date.now() };
  [10500, 61000].forEach((t) => setTimeout(() => c.update(), t));
  c.toast(`${o.name || 'Gerät'} ${what === 'on' ? 'wird eingeschaltet' : 'wird ausgeschaltet'}`);
  c.update(true);
};
ACTIONS.power = (c, id) => {
  const s = c.S(id);
  if (!s) { c.toast(PLACEHOLDER); return; }
  const dom = id.split('.')[0];
  if (dom === 'media_player') {
    const off = ['off', 'standby', 'unavailable'].includes(s.state);
    if (!c.isDemo(id)) c._opt[id] = { state: off ? 'on' : 'off', t: Date.now() };
    c.call('media_player', off ? 'turn_on' : 'turn_off', { entity_id: id });
    c.update(true);
  } else c.toggle(id);
};

ACTIONS.scene = (c, i) => {
  const s = c.cfg.scenes[+i];
  if (!s) return;
  if (s.confirm && !c.arm('scene:' + i, typeof s.confirm === 'string' ? s.confirm : `Nochmal tippen = ${s.name}`)) return;
  if (s.action === 'lights_off') {
    c.turnOff(c.allLights().map((l) => l.entity));
    c.ui.scene = null;
    c.toast(s.toast || 'Alle Lichter aus');
    return;
  }
  Promise.resolve(c.run(s)).then((ok) => {
    if (ok === false) return;
    c.ui.scene = +i;
    if (s.toast !== false) c.toast(s.toast || `${s.name} aktiviert`);
    c.update(true);
  });
};

// ---------------------------------------------------------------- Seite: Planer
// Einträge der Einkaufsliste: null = Liste fehlt, undefined = lädt noch
function todoItems(c) {
  const id = c.cfg.planer.todo;
  if (!id) return null;
  const s = c.S(id);
  if (!s) return null;
  if (s.demo) return (c.ui.todoDemo ||= arr(c.cfg.planer.demo_items).map((t, i) => ({ uid: 'd' + i, summary: t, status: 'needs_action' })));
  if (c.data.todo) return c.data.todo.v;
  if (!c._todoFail) return undefined; // Abo läuft, Daten kommen gleich
  const r = c.load('todo:' + s.state + ':' + s.last_updated + ':' + (c.ui.todoRev || 0), 300e3, () => c.hass.callWS({ type: 'todo/item/list', entity_id: id }));
  if (r?.items) c.ui.todoLast = r.items;
  return c.ui.todoLast;
}

PAGES.planer = {
  style(c) { return `grid-template-columns:${c.cfg.planer.todo ? '1.3fr 1fr 1fr' : '1.45fr 1fr'}`; },
  render(c) {
    const cfg = c.cfg;
    const evs = c.events();
    const today = dayStart();
    const week = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(+today + i * 864e5);
      const has = evs.some((e) => e.s < +d + 864e5 && e.e > d);
      return `<div class="wd${i === 0 ? ' today' : ''}${has ? ' has' : ''}"><span>${wdShort(d)}</span><b>${d.getDate()}</b><i></i></div>`;
    }).join('');
    let agenda = '';
    let last = null;
    for (const e of evs.slice(0, 40)) {
      const n = Math.max(0, dayDiff(e.s));
      if (n !== last) {
        last = n;
        const d = new Date(+today + n * 864e5);
        agenda += `<div class="agd">${n === 0 ? 'Heute' : n === 1 ? 'Morgen' : d.toLocaleDateString(DE, { weekday: 'long', day: 'numeric', month: 'long' })}${n > 1 ? ` · in ${n} Tagen` : ''}</div>`;
      }
      agenda += `<div class="age"><i${e.color ? ` style="background:${esc(e.color)}"` : ''}></i><div><b>${esc(e.title)}</b><span>${e.allDay ? 'ganztägig' : `${hm(e.s)} – ${hm(e.e)}`}${e.cal ? ' · ' + esc(e.cal) : ''}</span></div></div>`;
    }
    if (!agenda) agenda = `<div class="empty">${cfg.calendars.length ? `Keine Termine in den nächsten ${cfg.planer.days} Tagen.` : 'Noch kein Kalender. Hinzufügen: Einstellungen → Planer.'}</div>`;

    // Wetter
    const w = c.S(cfg.weather);
    const wx = w ? WEATHER[w.state] || [w.state, 'cloud'] : null;
    const a = w?.attributes || {};
    const fc = (c.data.forecast?.v || []).slice(0, 6).map((f) => {
      const x = WEATHER[f.condition] || [f.condition, 'cloud'];
      const n = dayDiff(f.datetime);
      const rain = isNum(f.precipitation) && f.precipitation > 0 ? ` · ${nf(f.precipitation, 1)} mm` : '';
      return `<div class="fc"><b>${n === 0 ? 'Heute' : wdShort(f.datetime)}</b>${ic(x[1])}<span>${esc(x[0])}${rain}</span><em>${isNum(f.temperature) ? nf(f.temperature, 0) + '°' : ''}${isNum(f.templow) ? `<small>${nf(f.templow, 0)}°</small>` : ''}</em></div>`;
    }).join('');
    const weather = w ? `<div class="wnow" data-act="info:${cfg.weather}">${ic(wx[1])}<b>${isNum(a.temperature) ? nf(a.temperature, 0) + '°' : '–'}</b>
        <span>${esc(wx[0])}<br>${[isNum(a.humidity) ? `${nf(a.humidity, 0)} % Feuchte` : '', isNum(a.wind_speed) ? `Wind ${nf(a.wind_speed, 0)} ${a.wind_speed_unit || 'km/h'}` : ''].filter(Boolean).join(' · ')}</span></div>
      <div class="ag scroll">${fc || '<div class="empty">Vorhersage lädt …</div>'}</div>` : '<div class="empty">Kein Wetter. Auswählen: Einstellungen → Allgemein.</div>';

    // Einkaufsliste
    let todo = '';
    if (cfg.planer.todo) {
      const items = todoItems(c);
      const open = (items || []).filter((t) => t.status !== 'completed');
      const done = (items || []).filter((t) => t.status === 'completed').slice(0, cfg.planer.todo_done ?? 8);
      const row = (t) => `<div class="td tap${t.status === 'completed' ? ' done' : ''}" data-act="todo:${esc(t.uid ?? t.summary)}"><i>${t.status === 'completed' ? ic('check') : ''}</i><span>${esc(t.summary)}</span>${t.description ? `<small>${esc(t.description)}</small>` : ''}</div>`;
      const body = items === null ? '<div class="empty">Noch keine Liste. Auswählen: Einstellungen → Planer.</div>'
        : !items ? '<div class="empty">Liste lädt …</div>'
        : (open.length ? open.map(row).join('') : '<div class="empty">Alles besorgt – die Liste ist leer.</div>')
          + (done.length ? `<div class="agd">${esc(cfg.planer.todo_done_name || 'Zuletzt gekauft')}</div>${done.map(row).join('')}` : '');
      const foot = c.ui.todoAdd
        ? `<div class="tadd"><input class="tin" data-js type="text" placeholder="Was fehlt?" enterkeyhint="done" autocomplete="off"><button class="rb" data-act="todoadd">${ic('check')}</button><button class="rb" data-act="todoclose">${ic('x')}</button></div>`
        : `<button class="gbtn" style="margin-top:8px;flex:none" data-act="todoopen">${ic('plus')}Hinzufügen</button>`;
      todo = `<div class="col"><div class="lbl" ${c.in()}>${esc(cfg.planer.todo_name || 'Einkaufsliste')}<small>${items ? `${open.length} offen` : ''}</small></div>
        <div class="tile pcard" ${c.in()}><div class="ag scroll">${body}</div>${foot}</div></div>`;
    }

    return `
    <div class="col"><div class="lbl" ${c.in()}>Kalender<small>${evs.length ? `${evs.length} ${plural(evs.length, 'Termin', 'Termine')}` : ''}</small></div>
      <div class="tile pcard" ${c.in()}><div class="week">${week}</div><div class="ag scroll">${agenda}</div></div></div>
    <div class="col"><div class="lbl" ${c.in()}>Wetter</div><div class="tile pcard" ${c.in()}>${weather}</div></div>
    ${todo}`;
  },
};

ACTIONS.todo = (c, uid) => {
  const id = c.cfg.planer.todo;
  const it = (todoItems(c) || []).find((t) => String(t.uid ?? t.summary) === uid);
  if (!it) return;
  const status = it.status === 'completed' ? 'needs_action' : 'completed';
  it.status = status; // sofort anzeigen, Home Assistant bestätigt gleich
  if (!c.isDemo(id)) c.call('todo', 'update_item', { entity_id: id, item: it.uid ?? it.summary, status }).then(() => { c.ui.todoRev = (c.ui.todoRev || 0) + 1; c.update(); });
  c.update(true);
};
ACTIONS.todoopen = (c) => { c.ui.todoAdd = true; c.update(true); c._root.querySelector('.tin')?.focus(); };
ACTIONS.todoclose = (c) => { c.ui.todoAdd = false; c.update(true); };
ACTIONS.todoadd = (c) => {
  const id = c.cfg.planer.todo;
  const el = c._root.querySelector('.tin');
  const text = (el?.value || '').trim();
  if (!text) { ACTIONS.todoclose(c); return; }
  if (!c.S(id)) { c.toast(PLACEHOLDER); return; }
  if (c.isDemo(id)) (c.ui.todoDemo ||= []).push({ uid: 'd' + Date.now(), summary: text, status: 'needs_action' });
  else c.call('todo', 'add_item', { entity_id: id, item: text }).then(() => { c.ui.todoRev = (c.ui.todoRev || 0) + 1; c.update(); });
  el.value = '';
  el.focus();
  c.toast(`${text} steht auf der Liste`);
  c.update(true);
};

// ---------------------------------------------------------------- Seite: Licht
const COLOR_MODES = ['hs', 'rgb', 'rgbw', 'rgbww', 'xy'];

function lightTile(c, l) {
  const s = c.S(l.entity);
  const na = !s || s.state === 'unavailable';
  const on = s?.state === 'on';
  let sub = 'Aus';
  if (!s) sub = 'Platzhalter';
  else if (s.state === 'unavailable') sub = l.offline_text || 'Nicht erreichbar';
  else if (on) sub = isNum(s.attributes.brightness) ? Math.round(s.attributes.brightness / 2.55) + ' %' : 'An';
  const color = l.color ?? (s?.attributes.supported_color_modes || []).some((m) => COLOR_MODES.includes(m));
  return `<div class="lt${on ? ' on' : ''}${na ? ' na' : ''}" data-act="toggle:${l.entity}" data-hold="info:${l.entity}">
    <div class="ib${on ? ' orange' : ''}">${ic(l.icon || 'lamp')}</div>
    ${color && !na ? `<i class="ring" data-act="info:${l.entity}"></i>` : ''}
    <b>${esc(c.label(l))}</b><span>${esc(sub)}</span>
  </div>`;
}

// Gruppen der Licht-Seite: ein Raum = eine Gruppe; Räume mit gleichem light_group werden zusammengelegt.
function lightGroups(c) {
  const out = [];
  for (const r of c.cfg.rooms) {
    if (!r.lights.length) continue;
    const name = r.light_group || r.name;
    let g = out.find((x) => x.name === name);
    if (!g) out.push((g = { name, lights: [] }));
    for (const l of r.lights) if (!g.lights.some((x) => x.entity === l.entity)) g.lights.push(l);
  }
  return out;
}

PAGES.lights = {
  scroll: true,
  // Sonderaktion mittig in der Kopfzeile, damit sie nicht wie ein Licht aussieht
  head(c) {
    const n = c.allLights().filter((l) => c.on(l.entity)).length;
    const armed = c.ui.armed === 'alloff';
    return `<button class="hall${armed ? ' armed' : ''}" data-act="alloff"${n ? '' : ' disabled'}>${ic(n ? 'power' : 'check')}<span>${!n ? 'Alles aus' : armed ? 'Nochmal tippen' : 'Alle Lichter aus'}</span>${n && !armed ? `<em>${n}</em>` : ''}</button>`;
  },
  render(c) {
    const groups = lightGroups(c);
    const cols = [[], [], []];
    const heights = [0, 0, 0];
    for (const r of groups) {
      const on = r.lights.filter((l) => c.on(l.entity)).length;
      const k = heights.indexOf(Math.min(...heights));
      heights[k] += 82 + Math.ceil(r.lights.length / 2) * 128;
      cols[k].push(`<section class="tile grp" ${c.in()}>
        <div class="gh"><b>${esc(r.name)}</b>${on ? `<span>${on} an</span>` : ''}</div>
        <div class="lg">${r.lights.map((l) => lightTile(c, l)).join('')}</div>
      </section>`);
    }
    if (!groups.length) cols[0].push('<div class="empty">Noch keine Lichter. Hinzufügen: Einstellungen → Räume.</div>');
    return cols.map((col) => `<div class="lcol">${col.join('')}</div>`).join('');
  },
};

ACTIONS.alloff = (c) => {
  if (!c.arm('alloff', 'Nochmal tippen = alle Lichter aus')) return;
  c.turnOff(c.allLights().map((l) => l.entity));
  c.toast('Alle Lichter aus');
};

// ---------------------------------------------------------------- Seite: Einstellungen (Zahnrad in der Leiste)
// Die Werte werden in die Dashboard-Konfiguration in Home Assistant geschrieben und gelten damit auf allen Geräten.
const IDLE_STEPS = [0, 1, 2, 3, 5, 10, 15, 30, 60];
const SETTING_KEYS = ['idle_home', 'mode', 'light_from', 'light_until', 'toggle', 'alarm_jump', 'alarm_show', 'alarm_light', 'energy', 'nav'];
const THEME_KEYS = ['mode', 'light_from', 'light_until', 'toggle', 'sensor', 'dark_below', 'light_above', 'background', 'background_dark'];
const ED_THEME = THEME_KEYS.slice(4); // pflegt der Editor, die ersten vier haben eigene Schalter
const LIGHT_STEPS = [10, 15, 20, 30, 45, 60, 90, 120, 180, 300, 0]; // 0 = bleibt an

PAGES.settings = {
  scroll: true,
  render(c) {
    const t = c.cfg.theme || {};
    const mode = ['light', 'dark'].includes(t.mode) ? t.mode : 'auto';
    const mi = ['auto', 'light', 'dark'].indexOf(mode);
    const idle = Number(c.cfg.idle_home ?? 5) || 0;
    const tm = (k, d) => { const m = clockOf(c, t[k] ?? d); return m === null ? '–' : mmText(m); };
    const step = (act, val) => `<div class="stp"><button class="rb" data-act="${act}:-1">${ic('minus')}</button><div class="set">${esc(val)}</div><button class="rb" data-act="${act}:1">${ic('plus')}</button></div>`;
    const row = (icon, color, name, ctl, dim) => `<div class="ar${dim ? ' dim' : ''}"><div class="ni ${color}">${ic(icon)}</div><div class="nt"><b>${name}</b></div>${ctl}</div>`;
    const tabs = setTabs(c), tab = tabs.some(([k]) => k === c.ui.setTab) ? c.ui.setTab : tabs[0][0], ti = tabs.findIndex(([k]) => k === tab), tn = tabs.length;
    const bar = `<div class="seg stabs"><div class="si" style="left:calc(4px + ${ti} * (100% - 8px) / ${tn});width:calc((100% - 8px) / ${tn})"></div>${tabs.map(([k, n]) => `<button data-act="settab:${k}">${n}</button>`).join('')}</div>`;
    const edit = `<div class="tile stt" ${c.in()}><glass-home-card-editor class="ged" data-js data-opaque></glass-home-card-editor></div>`;
    if (tab === 'energy') return bar + enSettings(c);
    if (tab !== 'general' && tab !== 'groupalarm') return bar + edit;
    const main = `<div class="tile stt" ${c.in()}>
      <div class="seg"><div class="si" style="left:calc(4px + ${mi} * (100% - 8px) / 3);width:calc((100% - 8px) / 3)"></div>
        <button data-act="setmode:auto">Automatik</button><button data-act="setmode:light">Hell</button><button data-act="setmode:dark">Dunkel</button></div>
      ${row('sunrise', 'tan', 'Hell ab', step('settime:light_from', tm('light_from', '08:00')), mode !== 'auto')}
      ${row('sunset', 'blue', 'Dunkel ab', step('settime:light_until', tm('light_until', '18:00')), mode !== 'auto')}
      ${row('eye', 'violet', 'Schalter oben rechts', `<div class="sw${t.toggle === false ? '' : ' on'}" data-act="settoggle"></div>`)}
      ${row('home', 'greenb', 'Zur Startseite nach', step('setidle', idle ? `${idle} min` : 'Nie'))}
      ${navSettings(c)}
    </div>`;
    const g = c.cfg.groupalarm;
    if (tab === 'general') return bar + main + edit;
    const L = g.light, sec = Number(L?.seconds ?? 30), on = arr(L?.entity), keep = arr(L?.keep);
    const lights = L ? `<div class="cap sub">Knopf „Lichter aus“</div><div class="sg2">${c.allLights().map((l) => {
      const st = on.includes(l.entity) ? 'on' : keep.includes(l.entity) ? '' : 'off';
      return `<div class="alr"><b>${esc(lightName(c, l))}</b><div class="oo ${st}"><div class="si"></div><button data-act="setal:on:${l.entity}">An</button><button data-act="setal:off:${l.entity}">Aus</button></div></div>`;
    }).join('')}</div>
      ${row('bulb', 'sand', 'Bleibt an für', step('setalsec', sec > 0 ? (sec < 120 ? `${sec} s` : `${sec / 60} min`) : 'Immer'), !on.length)}` : '';
    const alarm = `<div class="tile stt" ${c.in()}>
      <div class="sg2">${row('siren', 'blue', 'Bei Alarm öffnen', `<div class="sw${g.jump === false ? '' : ' on'}" data-act="setjump"></div>`)}
      ${row('clock', 'tan', 'Anzeigen für', step('setshow', Number(g.show_minutes) ? `${g.show_minutes} min` : 'Bis Ende'), g.jump === false)}</div>
      ${lights}
    </div>`;
    return bar + alarm + edit;
  },
  after(c) {
    const ed = c._main.querySelector('glass-home-card-editor');
    if (!ed || !c.isConnected) return; // eine schon ersetzte Karte darf den gemeinsamen Stand nicht anfassen
    // „Rückgängig“ überlebt den Seitenwechsel, aber keine Änderung von einem anderen Gerät
    const cur = c.editable(), j = JSON.stringify(cur);
    if (edKeep?.j !== j) edKeep = { j, undo: [] };
    ed._undo = edKeep.undo;
    const tab = c.ui.setTab || 'general', K = edKeep;
    // Nach dem Speichern baut Home Assistant die Karte neu auf: geöffneten Eintrag und Schreibmarke wiederherstellen
    const wieder = !ed._bound && K.v?.tab === tab && Date.now() - K.t < 15e3;
    if (wieder) { ed._v = K.v; ed._only = tab; } else ed.only(tab);
    K.v = ed._v;
    ed.hass = c._hass;
    ed.setConfig(cur);
    if (ed._bound) return;
    ed._bound = true;
    if (wieder && K.in && Date.now() - K.in.t < 8e3) {
      const el = [...ed._e.querySelectorAll('[data-t]')].find((x) => x.dataset.t === K.in.k);
      if (el) { el.focus({ preventScroll: true }); try { el.setSelectionRange(K.in.pos, K.in.pos); } catch (e) { /* Uhrzeitfelder haben keine */ } }
    }
    ed._e.addEventListener('input', (e) => { edKeep.in = { k: e.target.dataset.t, pos: e.target.selectionStart, t: Date.now() }; });
    ed._e.addEventListener('pointerdown', () => { edKeep.in = null; });
    ed.addEventListener('ed-top', () => { const t = ed.closest('.tile'); c._main.scrollTop = t.previousElementSibling?.classList.contains('tile') ? t.offsetTop - c._main.offsetTop - 12 : 0; });
    ed.addEventListener('config-changed', (e) => {
      e.stopPropagation(); // gehört der Karte, nicht dem Bearbeiten-Fenster von Home Assistant
      c.edited(e.detail.config);
      edKeep.j = JSON.stringify(c.editable());
      edKeep.t = Date.now();
      c._lastAct = Date.now();
      c.update();
    });
  },
};
let edKeep = null; // { j: Stand, undo, v: Ansicht, t: letzte Änderung, in: letztes Eingabefeld }
// Die Energie-Seite heißt hier „Startseite“, solange sie es ist
function setTabs(c) {
  const e = c.editable(), has = (id) => c.cfg.pages.some((p) => p.id === id), en = has('energy') ? [['energy', c._homeId() === 'energy' ? 'Startseite' : 'Energie']] : [];
  return [['general', 'Allgemein'], ...en, ...(has('energy') ? [['bins', ED_SECTIONS.bins.n]] : []), ...(has('home') ? [['home', 'Übersicht']] : []), ...['rooms', 'climate', 'covers', 'cameras', 'vacuum', 'planer', 'network', 'other'].filter((k) => pageShown(e, k)).map((k) => [k, ED_SECTIONS[k].n]), ...(c.cfg.groupalarm && pageShown(e, 'groupalarm') ? [['groupalarm', 'Groupalarm']] : [])];
}
ACTIONS.settab = (c, t) => { c.ui.setTab = t; c.update(true); c._main.scrollTop = 0; };

// Aussehen der Leiste; bei „Kurz“ zusätzlich, welche Seiten fest darin stehen
function navSettings(c) {
  const { style, main } = c.cfg.nav, ks = Object.keys(NAV_STYLES), n = ks.length, i = ks.indexOf(style);
  const chips = style === 'short' ? `<div class="enx nvc">${c.cfg.pages.filter((p) => p.id !== c._homeId() && !p.iconOnly).map((p) => `<button class="enc${main.includes(p.id) ? ' on' : ''}" data-act="setnavpage:${p.id}">${esc(p.name)}</button>`).join('')}</div>` : '';
  return `<div class="cap sub">Leiste</div><div class="seg"><div class="si" style="left:calc(4px + ${i} * (100% - 8px) / ${n});width:calc((100% - 8px) / ${n})"></div>${ks.map((k) => `<button data-act="setnav:${k}">${NAV_STYLES[k]}</button>`).join('')}</div>${chips}`;
}
const NAV_MAX = 5;
ACTIONS.setnav = (c, style) => { c.setSetting('nav', { ...c.cfg.nav, style }); c.update(true); };
ACTIONS.setnavpage = (c, id) => {
  const main = c.cfg.nav.main.filter((x) => c.cfg.pages.some((p) => p.id === x)), on = main.includes(id);
  if (!on && main.length >= NAV_MAX) { c.toast(`Höchstens ${NAV_MAX} Seiten`); return; }
  c.setSetting('nav', { ...c.cfg.nav, main: on ? main.filter((x) => x !== id) : [...main, id] });
  c.update(true);
};

ACTIONS.setmode = (c, mode) => {
  c.setSetting('mode', mode);
  c._themeStore(null); // eine frühere Wahl am Schalter gilt nicht mehr
  c._lux = null;
  c.update(true);
};
ACTIONS.settime = (c, arg) => {
  const [key, dir] = arg.split(':');
  const cur = clockOf(c, (c.cfg.theme || {})[key] ?? (key === 'light_from' ? '08:00' : '18:00')) ?? 480;
  const next = (Math.round(cur / 15) * 15 + Number(dir) * 15 + 1440) % 1440;
  c.setSetting(key, mmText(next));
  c.update(true);
};
ACTIONS.setidle = (c, dir) => stepMinutes(c, 'idle_home', c.cfg.idle_home, dir);
ACTIONS.setshow = (c, dir) => stepMinutes(c, 'alarm_show', c.cfg.groupalarm.show_minutes, dir);
function stepMinutes(c, key, value, dir) {
  const cur = Number(value ?? 5) || 0;
  let i = IDLE_STEPS.findIndex((v) => v >= cur);
  if (i < 0) i = IDLE_STEPS.length - 1;
  if (IDLE_STEPS[i] !== cur && Number(dir) > 0) i--; // Zwischenwert aus der Konfiguration: zum nächsten Schritt
  c.setSetting(key, IDLE_STEPS[clamp(i + Number(dir), 0, IDLE_STEPS.length - 1)]);
  c.update(true);
}
ACTIONS.settoggle = (c) => {
  c.setSetting('toggle', (c.cfg.theme || {}).toggle === false);
  c.update(true);
};

// Gleiche Namen („Decke“) werden durch den Raumnamen unterschieden
function lightName(c, l) {
  const n = c.label(l);
  if (c.allLights().filter((x) => c.label(x) === n).length < 2) return n;
  return `${c.cfg.rooms.find((r) => r.lights.some((x) => x.entity === l.entity))?.name || ''} ${n}`.trim();
}
const setLight = (c, patch) => { c.setSetting('alarm_light', { ...c.cfg.groupalarm.light, ...patch }); c.update(true); };
// An = geht beim Knopf „Lichter aus“ an, Aus = geht aus. Nochmal auf dieselbe Seite tippen = bleibt, wie es ist (keep).
// Gespeichert werden nur An (entity) und die Ausnahmen – ein neues Licht geht dadurch von selbst mit aus.
ACTIONS.setal = (c, arg) => {
  const i = arg.indexOf(':'), to = arg.slice(0, i), id = arg.slice(i + 1);
  const L = c.cfg.groupalarm.light;
  let on = arr(L.entity), keep = arr(L.keep);
  const now = on.includes(id) ? 'on' : keep.includes(id) ? '' : 'off';
  on = on.filter((x) => x !== id);
  keep = keep.filter((x) => x !== id);
  if (now === to) keep.push(id); else if (to === 'on') on.push(id);
  setLight(c, { entity: on.length > 1 ? on : on[0] ?? null, keep, name: undefined });
};
ACTIONS.setalsec = (c, dir) => {
  const cur = Number(c.cfg.groupalarm.light.seconds ?? 30);
  const rank = (v) => v || Infinity;
  const next = Number(dir) > 0 ? LIGHT_STEPS.find((v) => rank(v) > rank(cur)) : LIGHT_STEPS.filter((v) => rank(v) < rank(cur)).pop();
  if (next !== undefined) setLight(c, { seconds: next });
};
ACTIONS.setjump = (c) => {
  c.setSetting('alarm_jump', c.cfg.groupalarm.jump === false);
  c.update(true);
};

// Alle Karten dieser Art in einer Dashboard-Konfiguration (auch verschachtelt in Ansichten, Abschnitten, Stapeln)
function findOwnCards(o, out = []) {
  if (Array.isArray(o)) o.forEach((x) => findOwnCards(x, out));
  else if (o && typeof o === 'object') {
    if (o.type === 'custom:glass-home-card') out.push(o);
    else for (const k of ['views', 'sections', 'cards', 'card']) if (o[k]) findOwnCards(o[k], out);
  }
  return out;
}

// ---------------------------------------------------------------- Seite: Klima
const MODE_TEXT = { heat: 'Heizen', auto: 'Automatik', heat_cool: 'Automatik', cool: 'Kühlen', off: 'Aus', dry: 'Trocknen', fan_only: 'Lüften' };
const PRESET_TEXT = { comfort: 'Komfort', eco: 'Eco', home: 'Zuhause', sleep: 'Schlafen', away: 'Abwesend', boost: 'Boost', none: '' };

function climateCards(c) {
  const list = arr(c.cfg.climate.cards);
  const src = list.length ? list : c.cfg.rooms.filter((r) => r.climate);
  return src.map((r) => ({ ...r, climate: r.climate || r.entity, windows: arr(r.windows).map(ent), lights: [] }));
}

function chartSvg(pts, target) {
  if (!pts || pts.length < 2) return null;
  const t0 = pts[0].t, t1 = Math.max(pts[pts.length - 1].t, Date.now());
  let lo = Math.min(...pts.map((p) => p.v)), hi = Math.max(...pts.map((p) => p.v));
  const pad = Math.max(0.25, (1.2 - (hi - lo)) / 2);
  lo -= pad; hi += pad;
  const X = (t) => ((t - t0) / (t1 - t0 || 1)) * 300;
  const Y = (v) => 92 - ((v - lo) / (hi - lo)) * 78;
  // ausdünnen, damit der Pfad klein bleibt
  const step = Math.max(1, Math.floor(pts.length / 120));
  const p = pts.filter((_, i) => i % step === 0 || i === pts.length - 1);
  let d = `M${X(p[0].t).toFixed(1)} ${Y(p[0].v).toFixed(1)}`;
  for (let i = 1; i < p.length; i++) d += `L${X(p[i].t).toFixed(1)} ${Y(p[i].v).toFixed(1)}`;
  d += `L300 ${Y(p[p.length - 1].v).toFixed(1)}`;
  const tg = isNum(target) && target > lo && target < hi ? `<line class="tg" x1="0" x2="300" y1="${Y(target).toFixed(1)}" y2="${Y(target).toFixed(1)}"/>` : '';
  return {
    svg: `<svg viewBox="0 0 300 100" preserveAspectRatio="none">${tg}<path class="ar2" d="${d}L300 100L0 100Z"/><path class="ln" d="${d}"/></svg>`,
    lo: Math.min(...pts.map((q) => q.v)), hi: Math.max(...pts.map((q) => q.v)),
  };
}

PAGES.climate = {
  scroll: true,
  style(c) {
    const n = climateCards(c).length + 1;
    const cols = n <= 6 ? 3 : 4;
    return `grid-template-columns:repeat(${cols},1fr);grid-auto-rows:${Math.ceil(n / cols) <= 2 ? 'minmax(0,1fr)' : '286px'}`;
  },
  render(c) {
    const cards = climateCards(c);
    const cfg = c.cfg.climate;
    const narrow = cards.length + 1 > 6;
    const sensors = cards.map((r) => r.temperature).filter(Boolean);
    const bare = cards.filter((r) => !r.temperature && r.climate).map((r) => r.climate);
    const h1 = sensors.length ? c.load('hist', 600e3, () => c.fetchHistory(sensors, 24)) : {};
    const h2 = bare.length ? c.load('histc', 600e3, () => c.fetchHistory(bare, 24, 'current_temperature')) : {};
    const hist = { ...(h1 || {}), ...(h2 || {}) };
    const loaded = (!sensors.length || h1) && (!bare.length || h2);
    let nHeat = 0;
    const openW = [];

    const html = cards.map((r, i) => {
      const st = c.S(r.climate);
      const a = st?.attributes || {};
      const cur = roomTemp(c, r);
      const heat = isHeating(c, r);
      const wins = openWindows(c, r);
      if (heat) nHeat++;
      if (wins.length) openW.push(r.name);
      const pending = c.ui.target?.[r.climate];
      const target = pending ?? (isNum(a.temperature) ? Number(a.temperature) : null);
      const hum = c.num(r.humidity), co2 = c.num(r.co2), valve = c.num(r.valve);
      const mode = !st ? 'Platzhalter' : st.state === 'unavailable' ? 'Offline' : cfg.mode_labels?.[st.state] || MODE_TEXT[st.state] || st.state;
      const pill = wins.length ? ['Fenster offen', ' heat'] : [mode, heat ? ' heat' : ''];
      const pts = hist[r.temperature || r.climate];
      const ch = chartSvg(pts, target);
      const boost = c.ui.boost?.[r.climate];
      const preset = PRESET_TEXT[a.preset_mode] ?? a.preset_mode ?? '';
      const isOff = st?.state === 'off';
      return `<section class="tile cl${isOff ? ' off' : ''}" ${c.in(st ? '' : 'opacity:.65')}>
        <div class="ch"><b data-act="info:${r.climate}"><span>${esc(r.name || c.label({ entity: r.climate }))}</span></b><span class="pill${pill[1]}">${heat && !wins.length ? '<i class="dot"></i>' : ''}${esc(pill[0])}</span></div>
        <div class="cr">
          <div class="ct">${cur !== null ? nf(cur, 1) + '°' : '–'}</div>
          ${valve !== null ? `<div class="cs"><span>Ventil ${valve > 0 ? nf(valve, 0) + ' %' : 'zu'}</span></div>` : ''}
          <div class="ce">${hum !== null ? `<span>${ic('drop')}${nf(hum, 0)} %</span>` : ''}${co2 !== null ? `<span>CO₂ ${nf(co2, 0)}</span>` : ''}</div>
        </div>
        ${isOff ? `<div class="con"><button class="rb" data-act="climpower:${i}:on">${ic('power')}</button></div>` : `<div class="chart" data-act="info:${r.temperature || r.climate}">${ch ? `${ch.svg}<span class="lab hi">${nf(ch.hi, 1)}°</span><span class="lab lo">${nf(ch.lo, 1)}°</span><span class="lab r">24 h</span>` : loaded ? 'Kein Verlauf vorhanden' : 'Verlauf lädt …'}</div>
        <div class="cc${narrow ? ' nar' : ''}">
          <button class="rb" data-act="temp:${i}:-1">${ic('minus')}</button>
          <span class="set${pending !== undefined ? ' pend' : ''}">${target !== null ? nf(target, 1) + '°' : '–'}</span>
          <button class="rb" data-act="temp:${i}:1">${ic('plus')}</button>
          ${narrow ? '' : `<span class="preset">${esc(preset)}</span>`}
          <button class="rb pwr" data-act="climpower:${i}:off">${ic('power')}</button>
          <button class="boost${boost ? ' on' : ''}" data-act="boost:${i}">${ic('flame')}Boost</button>
        </div>`}
      </section>`;
    }).join('');

    // Zusammenfassung
    const main = c.S(cfg.main);
    const head = nHeat ? `${nHeat} ${plural(nHeat, 'Raum heizt', 'Räume heizen')}` : mainHeating(c) ? 'Heizung läuft' : 'Heizung ruht';
    const rows = [`<div class="hr" data-act="info:${cfg.main || ''}"><div class="ni greenb">${ic('home')}</div><div class="nt"><b>Status</b><span>${head}</span></div></div>`];
    if (openW.length) rows.push(`<div class="hr"><div class="ni red">${ic('window')}</div><div class="nt"><b>Fenster offen</b><span>${esc(openW.join(', '))}</span></div></div>`);
    for (const o of cfg.info) {
      const s = c.S(o.entity);
      if (o.entity && !s && !o.text) { rows.push(`<div class="hr" style="opacity:.6"><div class="ni">${ic(o.icon || 'info')}</div><div class="nt"><b>${esc(c.label(o))}</b><span>Platzhalter</span></div></div>`); continue; }
      let val = '', sub = o.text || '';
      if (s) {
        if (isNum(s.state)) { const u = s.attributes.unit_of_measurement || ''; val = `${u === '€' ? '~' : ''}${nf(s.state, u === '€' ? 2 : Number(s.state) % 1 ? 1 : 0)} ${u}`; }
        else { const t = o.states?.[s.state] ?? STATE_TEXT[s.state] ?? s.state; if (sub) val = t; else sub = t; }
      }
      const hot = s && arr(o.highlight ?? []).map(String).includes(s.state);
      rows.push(`<div class="hr" data-act="info:${o.entity || ''}"><div class="ni${o.color ? ' ' + o.color : ''}${hot ? ' hl' : ''}">${ic(o.icon || 'info')}</div><div class="nt"><b>${esc(c.label(o))}</b><span>${esc(sub)}</span></div>${val ? `<em>${esc(val)}</em>` : ''}</div>`);
    }
    const summary = `<section class="tile cl hz" ${c.in()}>
      <div class="ch"><b data-act="info:${cfg.main || ''}"><span>${esc(cfg.title || 'Heizung')}</span>${cfg.main ? ic('right') : ''}</b>${main ? `<span class="pill${main.attributes.hvac_action === 'heating' ? ' heat' : ''}">${esc(cfg.mode_labels?.[main.state] || MODE_TEXT[main.state] || main.state)}</span>` : ''}</div>
      <div class="hrs scroll">${rows.join('')}</div>
    </section>`;
    return html + summary;
  },
};

ACTIONS.temp = (c, arg) => {
  const [i, dir] = arg.split(':').map(Number);
  const r = climateCards(c)[i];
  const st = c.S(r?.climate);
  if (!st) { c.toast(PLACEHOLDER); return; }
  if (st.state === 'unavailable') { c.toast('Thermostat ist gerade nicht erreichbar'); return; }
  const a = st.attributes;
  const step = c.cfg.climate.step || a.target_temp_step || 0.5;
  const cur = c.ui.target?.[r.climate] ?? (isNum(a.temperature) ? Number(a.temperature) : 20);
  const next = clamp(Math.round((cur + dir * step) / step) * step, a.min_temp ?? 5, a.max_temp ?? 30);
  (c.ui.target ||= {})[r.climate] = next;
  clearTimeout((c._tt2 ||= {})[r.climate]);
  c._tt2[r.climate] = setTimeout(() => {
    if (!c.isDemo(r.climate)) c._opt[r.climate] = { state: st.state, attributes: { temperature: next }, t: Date.now() };
    c.call('climate', 'set_temperature', { entity_id: r.climate, temperature: next });
    delete c.ui.target[r.climate];
    if (c.ui.boost) delete c.ui.boost[r.climate];
    c.update(true);
  }, 900);
  c.update(true);
};

// Heizkörper eines Raums aus- und wieder einschalten
ACTIONS.climpower = (c, arg) => {
  const [i, what] = arg.split(':');
  const r = climateCards(c)[+i];
  const st = c.S(r?.climate);
  if (!st) { c.toast(PLACEHOLDER); return; }
  if (st.state === 'unavailable') { c.toast('Thermostat ist gerade nicht erreichbar'); return; }
  const prev = (c.ui.climPrev ||= {});
  let mode = 'off';
  if (what === 'on') { // zurück in die Betriebsart von vorher, sonst Heizen bzw. die erste, die das Gerät kennt
    const modes = arr(st.attributes.hvac_modes).filter((m) => m !== 'off');
    mode = [prev[r.climate], r.on_mode, 'heat', 'auto', 'heat_cool'].find((m) => modes.includes(m)) || modes[0];
    if (!mode) { c.toast('Dieses Gerät lässt sich hier nicht einschalten'); return; }
  } else if (st.state !== 'off') prev[r.climate] = st.state;
  if (!c.isDemo(r.climate)) c._opt[r.climate] = { state: mode, t: Date.now() };
  c.call('climate', 'set_hvac_mode', { entity_id: r.climate, hvac_mode: mode });
  if (c.ui.boost) delete c.ui.boost[r.climate];
  c.toast(`${r.name || 'Heizung'} ${mode === 'off' ? 'ausgeschaltet' : 'eingeschaltet'}`);
  c.update(true);
};

ACTIONS.boost = (c, i) => {
  const r = climateCards(c)[+i];
  const st = c.S(r?.climate);
  if (!st) { c.toast(PLACEHOLDER); return; }
  if (r.boost) { c.run(typeof r.boost === 'string' ? { entity: r.boost } : r.boost); c.toast(`Boost: ${r.name}`); return; }
  const b = (c.ui.boost ||= {});
  const set = (t) => {
    if (!c.isDemo(r.climate)) c._opt[r.climate] = { state: st.state, attributes: { temperature: t }, t: Date.now() };
    c.call('climate', 'set_temperature', { entity_id: r.climate, temperature: t });
  };
  if (b[r.climate] !== undefined) {
    set(b[r.climate]);
    c.toast(`Boost beendet · ${r.name} wieder ${nf(b[r.climate], 1)}°`);
    delete b[r.climate];
  } else {
    const t = clamp(c.cfg.climate.boost_temperature, st.attributes.min_temp ?? 5, st.attributes.max_temp ?? 30);
    b[r.climate] = isNum(st.attributes.temperature) ? Number(st.attributes.temperature) : 20;
    set(t);
    c.toast(`Boost · ${r.name} auf ${nf(t, 1)}° – nochmal tippen beendet`);
  }
  c.update(true);
};

// ---------------------------------------------------------------- Seite: Rollos
function coverPos(s) {
  if (!s) return null;
  const p = s.attributes.current_position;
  if (isNum(p)) return Number(p);
  return s.state === 'closed' ? 0 : s.state === 'open' ? 100 : 50;
}
const mmText = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(Math.round(m % 60)).padStart(2, '0')}`;
// Uhrzeit in Minuten seit Mitternacht: "06:45" · sunrise · sunset · Entität (input_datetime / Zeit-Sensor)
function clockOf(c, t) {
  if (t == null || t === '') return null;
  if (typeof t === 'number') return t;
  const parse = (v) => {
    if (/^\d{1,2}:\d{2}/.test(v)) { const [h, m] = v.split(':'); return +h * 60 + +m; }
    const d = new Date(v);
    return isNaN(d) ? null : d.getHours() * 60 + d.getMinutes();
  };
  if (/^\d{1,2}:\d{2}/.test(t)) return parse(t);
  if (t === 'sunrise' || t === 'sunset') {
    const v = c.S('sun.sun')?.attributes[t === 'sunrise' ? 'next_rising' : 'next_setting'];
    return v ? parse(v) : null;
  }
  const s = c.S(t);
  return s ? parse(s.state) : null;
}

function coverTimeline(c) {
  const cv = c.cfg.covers;
  const t0 = (cv.timeline_start ?? 5) * 60, t1 = (cv.timeline_end ?? 22) * 60;
  const X = (m) => (clamp((m - t0) / (t1 - t0), 0, 1) * 100).toFixed(2);
  const now = new Date().getHours() * 60 + new Date().getMinutes();
  let html = `<div class="tl-h">${String(Math.floor(t0 / 60)).padStart(2, '0')}</div><div class="tl-in"><div class="tl-base"></div>`;
  const pts = [];
  for (const e of cv.timeline) {
    if (e.from !== undefined || e.to !== undefined) {
      const a = clockOf(c, e.from), b = clockOf(c, e.to);
      if (a === null || b === null) continue;
      html += `<div class="tl-seg" style="left:${X(a)}%;width:${(X(b) - X(a)).toFixed(2)}%"></div>
        <div class="tl-t mid" style="left:${((+X(a) + +X(b)) / 2).toFixed(2)}%"><b>${mmText(a)} – ${mmText(b)}</b>${esc(e.label || '')}</div>`;
    } else {
      const m = clockOf(c, e.time);
      if (m !== null) pts.push({ m, label: e.label || '', hot: e.highlight });
    }
  }
  pts.sort((a, b) => a.m - b.m);
  const next = pts.find((p) => p.m > now);
  const segStart = Math.min(...cv.timeline.filter((e) => e.from !== undefined).map((e) => clockOf(c, e.from)).filter((v) => v !== null));
  pts.forEach((p, i) => {
    // Beschriftung über der Linie, solange dort Platz ist (kein Abschnitts-Titel darüber), sonst darunter
    p.up = isFinite(segStart) ? +X(p.m) < +X(segStart) - 4 : i % 2 === 0;
    html += `<div class="tl-p${p.hot || p === next ? ' hot' : ''}" style="left:${X(p.m)}%"></div><div class="tl-t ${p.up ? 'up' : 'dn'}${p.m <= now ? ' past' : ''}${p === next ? ' next' : ''}" style="left:${X(p.m)}%"><b>${mmText(p.m)}</b>${esc(p.label)}</div>`;
  });
  if (now >= t0 && now <= t1) {
    const free = !pts.some((p) => !p.up && Math.abs(+X(p.m) - +X(now)) < 9);
    html += `<div class="tl-now" style="left:${X(now)}%"></div>${free ? `<div class="tl-nowl" style="left:${X(now)}%">jetzt</div>` : ''}`;
  }
  html += '</div>';
  const nextText = next ? `Als Nächstes: heute ${mmText(next.m)} · ${next.label}` : pts[0] ? `Als Nächstes: morgen ${mmText(pts[0].m)} · ${pts[0].label}` : '';
  return { html, nextText, any: cv.timeline.length > 0 };
}

const COVER_LOG_TEXT = { open: 'geöffnet', closed: 'geschlossen' };
function coverLog(c) {
  const items = c.cfg.covers.items;
  const real = items.filter((o) => c.hass.states[o.entity]);
  let rows = [];
  if (real.length) {
    const r = c.load('coverlog', 120e3, async () => {
      const ev = await c.hass.callWS({ type: 'logbook/get_events', start_time: dayStart().toISOString(), entity_ids: real.map((o) => o.entity) });
      return (ev || []).map((e) => ({ t: e.when * 1000, id: e.entity_id, state: e.state }));
    });
    rows = (r || []).filter((e) => COVER_LOG_TEXT[e.state]).map((e) => ({ t: e.t, up: e.state === 'open', name: c.label(items.find((o) => o.entity === e.id) || { entity: e.id }), text: COVER_LOG_TEXT[e.state] }));
  }
  if (c.cfg.demo) {
    for (const e of arr(c.cfg.covers.demo_log)) {
      const [h, m] = String(e.time).split(':');
      const d = dayStart(); d.setHours(+h, +m);
      rows.push({ t: +d, up: e.icon !== 'down', icon: e.icon, name: e.name || '', text: e.text || '' });
    }
    for (const o of items) {
      const s = c.S(o.entity);
      if (s?.demo && dayDiff(s.last_changed) === 0 && !arr(c.cfg.covers.demo_log).length) rows.push({ t: +new Date(s.last_changed), up: s.state !== 'closed', name: c.label(o), text: s.state === 'closed' ? 'geschlossen' : 'geöffnet' });
    }
  }
  return rows.sort((a, b) => b.t - a.t).slice(0, 8);
}

PAGES.covers = {
  render(c) {
    const cv = c.cfg.covers;
    let closed = 0, moving = 0;
    const tiles = cv.items.map((o) => {
      const s = c.S(o.entity);
      const pos = coverPos(s) ?? 100;
      const dragging = c.ui.drag?.id === o.entity;
      const mv = !!s && (s.state === 'opening' || s.state === 'closing');
      if (s && !mv && pos <= 1) closed++;
      if (mv) moving++;
      else if (c.ui.coverTarget) delete c.ui.coverTarget[o.entity];
      const shade = dragging ? c.ui.drag.closed : 100 - pos;
      let st;
      if (!s) st = 'Platzhalter';
      else if (s.state === 'unavailable') st = 'Nicht erreichbar';
      else if (mv) {
        const tgt = c.ui.coverTarget?.[o.entity] ?? s.attributes.target_position;
        const up = s.state === 'opening';
        st = `<i>${up ? '↑' : '↓'}</i>${isNum(tgt) && tgt > 0 && tgt < 100 ? `fährt auf ${Math.round(tgt)} %` : up ? 'öffnet' : 'schließt'}`;
      } else {
        const t = when(s.last_changed);
        st = (pos >= 99 ? 'offen' : pos <= 1 ? 'zu' : `${Math.round(pos)} % offen`) + (t ? ' · ' + t : '');
      }
      const badges = [];
      if (o.manual) badges.push(`<div class="badge">${esc(typeof o.manual === 'string' ? o.manual : 'nur von Hand')}</div>`);
      if (o.door && c.on(o.door)) badges.push(`<div class="badge warn">${ic('door')}Tür offen</div>`);
      if (o.window && c.on(o.window)) badges.push(`<div class="badge warn">${ic('window')}Fenster offen</div>`);
      return `<div class="tile cv${!s || s.state === 'unavailable' ? ' na' : ''}" ${c.in()}>
        <div class="win${dragging ? ' drag' : ''}" data-cover="${o.entity}" data-act="covertap:${o.entity}">
          <div class="mu"></div><div class="shw"><div class="shade" style="height:${shade}%"></div></div>
          <div class="badges">${badges.join('')}</div>
          <div class="pct">${dragging ? (c.ui.drag.closed >= 100 ? 'zu' : c.ui.drag.closed <= 0 ? 'offen' : `${100 - c.ui.drag.closed} % offen`) : ''}</div>
        </div>
        <div class="cn" data-act="info:${o.entity}"><span>${esc(c.label(o))}</span>${ic('right')}</div>
        <div class="cst${mv ? ' mv' : ''}">${st}</div>
      </div>`;
    }).join('');
    const n = cv.items.length;
    const counter = !n ? '' : moving ? `${moving} ${plural(moving, 'fährt', 'fahren')}` : closed === 0 ? 'alle offen' : closed === n ? 'alle zu' : `${closed} von ${n} zu`;

    // Automatik
    const tl = coverTimeline(c);
    const masterOn = cv.master ? c.on(cv.master) : true;
    const rows = cv.automations.map((o) => {
      const s = c.S(o.entity);
      const t = clockOf(c, o.time);
      const text = (o.text || '').replace('{time}', t !== null ? mmText(t) : '–');
      return `<div class="ar"${!s || !masterOn ? ' style="opacity:.55"' : ''}><div class="ni ${o.color || 'blue'}">${ic(o.icon || 'clock')}</div>
        <div class="nt" data-act="info:${o.entity || ''}"><b>${esc(c.label(o))}</b><span style="white-space:nowrap">${esc(s ? text : text || 'Platzhalter')}${o.note ? ` · <em>${esc(o.note)}</em>` : ''}</span></div>
        <div class="sw${s?.state === 'on' ? ' on' : ''}" data-act="toggle:${o.entity || ''}"></div></div>`;
    }).join('');
    const chips = cv.skip?.items.length ? `<div class="chips2"><small>${esc(cv.skip.label)}</small>${cv.skip.items.map((o) =>
      `<div class="ck${c.on(o.entity) ? ' on' : ''}" data-act="toggle:${o.entity}">${esc(c.label(o))}</div>`).join('')}</div>` : '';
    const hasAuto = tl.any || rows || chips;
    const log = coverLog(c);

    return `
    <div class="col">
      <div class="lbl" ${c.in()}>Rollos<small>${counter}</small></div>
      ${n ? `<div class="cvg">${tiles}</div>
      <div class="cva" ${c.in()}>
        <button class="gbtn" data-act="coverall:open">${ic('up')}Alle auf</button>
        <button class="gbtn" data-act="coverall:stop">${ic('stop')}Stopp</button>
        <button class="gbtn" data-act="coverall:close">${ic('down')}Alle zu</button>
      </div>` : '<div class="empty">Noch keine Rollos. Hinzufügen: Einstellungen → Rollos.</div>'}
    </div>
    <div class="col">
      <div class="lbl" ${c.in()}>Automatik${cv.master ? `<div class="lr2">${esc(cv.master_name || 'Zeitautomatik')}<div class="sw${masterOn ? ' on' : ''}" data-act="toggle:${cv.master}"></div></div>` : ''}</div>
      ${hasAuto ? `<div class="tile auto" ${c.in()}>
        ${tl.any ? `<div class="ah"><b>Heute</b><span>${esc(tl.nextText)}</span></div><div class="tlw">${tl.html}</div>` : ''}
        ${rows}${chips}
      </div>` : ''}
      <div class="tile log" ${c.in(hasAuto ? '' : 'margin-top:0')}><b class="h">Verlauf heute</b>${log.length ? log.map((e) =>
        `<div class="lr"><time>${hm(e.t)}</time>${e.icon && ICONS[e.icon] ? ic(e.icon) : `<i style="font-style:normal;width:16px;text-align:center;opacity:.9">${e.up ? '↑' : '↓'}</i>`}<span>${e.name ? `<b>${esc(e.name)}</b> ` : ''}${esc(e.text)}</span></div>`).join('')
        : '<div class="empty" style="padding-left:0">Heute ist noch nichts gefahren.</div>'}</div>
    </div>`;
  },
};

function coverMove(c, o, pos) {
  const s = c.S(o.entity);
  if (!s || s.state === 'unavailable') return;
  if (pos >= 100) c.call('cover', 'open_cover', { entity_id: o.entity });
  else if (pos <= 0) c.call('cover', 'close_cover', { entity_id: o.entity });
  else if (isNum(s.attributes.current_position)) { (c.ui.coverTarget ||= {})[o.entity] = pos; c.call('cover', 'set_cover_position', { entity_id: o.entity, position: pos }); }
  else c.call('cover', pos >= 50 ? 'open_cover' : 'close_cover', { entity_id: o.entity });
}

ACTIONS.covertap = (c, id) => {
  const o = c.cfg.covers.items.find((x) => x.entity === id);
  const s = c.S(id);
  if (!o || !s) { c.toast(PLACEHOLDER); return; }
  if (s.state === 'unavailable') { c.toast('Rollo ist gerade nicht erreichbar'); return; }
  if (s.state === 'opening' || s.state === 'closing') { c.call('cover', 'stop_cover', { entity_id: id }); return; }
  const closing = coverPos(s) > 50;
  if (closing && o.door && c.on(o.door) && !c.arm('cover:' + id, 'Tür ist offen – nochmal tippen zum Schließen')) return;
  coverMove(c, o, closing ? 0 : 100);
  c.update(true);
};

ACTIONS.coverpos = (c, arg) => {
  const i = arg.lastIndexOf(':');
  const o = c.cfg.covers.items.find((x) => x.entity === arg.slice(0, i));
  if (!o) return;
  if (!c.S(o.entity)) { c.toast(PLACEHOLDER); return; }
  coverMove(c, o, Number(arg.slice(i + 1)));
};

ACTIONS.coverall = (c, what) => {
  const items = c.cfg.covers.items.filter((o) => { const s = c.S(o.entity); return s && s.state !== 'unavailable'; });
  if (!items.length) { c.toast(PLACEHOLDER); return; }
  if (what === 'stop') { c.call('cover', 'stop_cover', { entity_id: items.map((o) => o.entity) }); c.toast('Alle Rollos gestoppt'); return; }
  const skipped = [];
  for (const o of items) {
    if (what === 'close' && o.door && c.on(o.door)) { skipped.push(c.label(o)); continue; }
    coverMove(c, o, what === 'open' ? 100 : 0);
  }
  c.toast((what === 'open' ? 'Alle Rollos fahren hoch' : 'Alle Rollos fahren runter') + (skipped.length ? ` · ${skipped.join(', ')} ausgelassen (Tür offen)` : ''));
  c.update(true);
};

// ---------------------------------------------------------------- Seite: Groupalarm (Einsatz)
const GA_LIGHT_KEY = 'glass-home-alarmlight';
const gaVal = (c, id) => { const s = c.S(id); return s && !['unknown', 'unavailable', ''].includes(s.state) ? s.state : null; };
const gaActive = (c) => !!c.cfg.groupalarm && c._hass?.states[c.cfg.groupalarm.active]?.state === 'on';
// Kennung des angezeigten Alarms – daran wird ein neuer Einsatz erkannt
const gaKey = (c) => {
  const g = c.cfg.groupalarm;
  return String(c._hass.states[g.time]?.attributes.alarm_id ?? c._hass.states[g.active]?.last_changed ?? '');
};
const gaPos = (c) => {
  const a = c.S(c.cfg.groupalarm.location)?.attributes || {};
  return isNum(a.latitude) && isNum(a.longitude) ? { lat: Number(a.latitude), lon: Number(a.longitude) } : null;
};
const gaHome = (c) => {
  const a = c._hass.config || {}, z = c._hass.states['zone.home']?.attributes || {};
  const lat = a.latitude ?? z.latitude, lon = a.longitude ?? z.longitude;
  return isNum(lat) && isNum(lon) ? { lat: Number(lat), lon: Number(lon) } : null;
};
// Eigene Rückmeldung: was gerade gesendet wird bzw. angenommen wurde, sonst die Meldung von Groupalarm
function gaAnswer(c) {
  const real = gaVal(c, c.cfg.groupalarm.feedback);
  const s = c.ui.gaSent;
  if (s && s.key === gaKey(c) && s.v !== real && Date.now() - s.t < 120000) return { v: s.v, busy: s.busy };
  return { v: real, busy: false };
}

PAGES.groupalarm = {
  render(c) {
    const g = c.cfg.groupalarm;
    if (!g) return '<div class="empty">Noch kein Groupalarm. Einschalten: Einstellungen → Allgemein.</div>';
    const act = gaActive(c);
    const word = gaVal(c, g.keyword), addr = gaVal(c, g.address), time = gaVal(c, g.time), prio = gaVal(c, g.priority);
    const text = String(c.S(g.message)?.attributes.text || gaVal(c, g.message) || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean).join('\n');
    // Manche Leitstellen liefern als Stichwort nur die Einsatznummer – dann steht das eigentliche Stichwort in der Meldung
    const nr = /^\d{5,}$/.test(word || '') ? word : '';
    const title = nr ? (text.split('\n').map((l) => l.trim()).find((l) => l && !/^sondersignal/i.test(l)) || 'Einsatz').replace(/\s+/g, ' ') : word;
    // was schon als Überschrift dasteht, nicht noch einmal in der Meldung wiederholen
    // „EO-Info:“ und der Wert darunter kommen in eine Zeile, Beschriftungen ohne Wert entfallen
    const body = text.split('\n').filter((l) => !nr || l.replace(/\s+/g, ' ') !== title)
      .reduce((o, l) => { const p = o[o.length - 1]; if (p?.endsWith(':')) { if (l.endsWith(':')) o[o.length - 1] = l; else o[o.length - 1] = p + ' ' + l; } else o.push(l); return o; }, [])
      .filter((l) => !l.endsWith(':')).join('\n');
    const old = time && Date.now() - new Date(time) > 36e5;
    const has = act || !!(word || text || time);
    const ua = c.S(g.units)?.attributes || {};
    const units = [...arr(ua.units), ...arr(ua.labels), ...arr(ua.scenarios)];
    const col = String(c.S(g.priority)?.attributes.color || '').replace(/^#?([0-9a-f]{6})$/i, '#$1');
    const head = has ? `<div class="tile gah${act ? ' act' : ''}" ${c.in()}>
      <div class="gat"><div class="gab">${ic('siren')}</div>
        <div class="nt"><b>${esc(title || 'Einsatz')}</b><span>${act ? '' : 'Letzter Einsatz · '}${time ? (act && !old ? `${hm(time)} · ${ago(time)}` : when(time)) : ''}${nr ? ` · Nr. ${nr}` : ''}</span></div>
        ${prio ? `<div class="pill"${/^#[0-9a-f]{6}$/i.test(col) ? ` style="background:${col}"` : ''}>${esc(prio)}</div>` : ''}</div>
      <div class="gam scroll">${esc(body.replace(/(\d)-(?=\d)/g, '$1-\u2060'))}</div>
      ${units.length ? `<div class="gau">${units.slice(0, 6).map((u) => `<span>${esc(u)}</span>`).join('')}</div>` : ''}
    </div>` : `<div class="tile gah none" ${c.in()}><div class="gab">${ic('siren')}</div><b>Kein Einsatz</b></div>`;

    const count = (id, icon, cls, name) => `<div class="${cls}">${ic(icon)}<b>${esc(gaVal(c, id) ?? '–')}</b><span>${name}</span></div>`;
    let info = '';
    if (act) info = `<div class="tile gac" ${c.in()}>${count(g.accepted, 'check', 'y', 'Zusagen')}${count(g.declined, 'x', 'n', 'Absagen')}${count(g.open, 'clock', 'o', 'Offen')}</div>`;
    else if (g.available || g.calendar) {
      const a = c.S(g.calendar)?.attributes;
      const st = a?.start_time ? new Date(String(a.start_time).replace(' ', 'T')) : null;
      const n = st ? dayDiff(st) : 0;
      const next = st ? `${a.message} · ${n > 6 ? dm(st) : n > 1 ? wdShort(st) : n === 1 ? 'morgen' : 'heute'}${a.all_day ? '' : ' ' + hm(st)}` : '';
      info = `<div class="tile gai" ${c.in()}><div class="ni ${c.on(g.available) ? 'greenb' : ''}">${ic('user')}</div>
        <div class="nt"><b>Ich bin verfügbar</b>${next ? `<span>${esc(next)}</span>` : ''}</div>
        ${g.available ? `<div class="sw${c.on(g.available) ? ' on' : ''}" data-act="toggle:${g.available}"></div>` : ''}</div>`;
    }

    const km = gaVal(c, g.distance);
    const map = `<div class="tile gmap" ${c.in()}><div class="gmt" data-opaque></div>
      <div class="gmz"><button data-act="gazoom:1">${ic('plus')}</button><button data-act="gazoom:-1">${ic('minus')}</button><button data-act="gazoom:0">${ic('zone')}</button></div>
      ${has && addr ? `<div class="gma"><b>${esc(addr)}</b>${isNum(km) ? `<span>${nf(km, 1)} km</span>` : ''}</div>` : ''}</div>`;

    const ans = gaAnswer(c);
    const btn = (id, v, icon, name, done) => {
      const ok = act && c.S(id) && c.S(id).state !== 'unavailable';
      const me = ok && ans.v === v;
      const other = ok && !me && ['accepted', 'declined'].includes(ans.v);
      return `<button class="gbig ${v}${me ? (ans.busy ? ' busy' : ' me') : ''}${other ? ' other' : ''}" data-act="gaanswer:${v}"${ok ? '' : ' disabled'} ${c.in()}>${ic(icon)}<span>${me && !ans.busy ? done : name}</span></button>`;
    };
    const L = g.light;
    const left = c._gaL ? Math.max(0, Math.ceil((c._gaL.until - Date.now()) / 1000)) : 0;
    const light = L ? `<button class="gbig light${left ? ' run' : ''}" data-act="galight" ${c.in()}>${ic(left ? 'bulb' : 'power')}<span>${left ? `${esc(gaLightLabel(c, c._gaL.ids))} · ${left} s` : 'Lichter aus'}</span></button>` : '';
    return `<div class="gal">${head}${info}</div>${map}
      <div class="gar">${btn(g.accept, 'accepted', 'check', 'Zusagen', 'Zugesagt')}${btn(g.decline, 'declined', 'x', 'Absagen', 'Abgesagt')}${light}</div>`;
  },
  after(c) { gaFit(c); gaMap(c); },
};

// Meldung so groß wie möglich: die größte Schrift, bei der noch alles ohne Wischen hineinpasst
function gaFit(c) {
  const el = c._main.querySelector('.gam');
  if (!el || !el.clientHeight) return;
  for (let px = 23; px >= 16; px--) {
    el.style.fontSize = px + 'px';
    if (el.scrollHeight <= el.clientHeight) break;
  }
}

ACTIONS.gaanswer = async (c, v) => {
  const g = c.cfg.groupalarm;
  const id = v === 'accepted' ? g.accept : g.decline;
  const cur = gaAnswer(c);
  if (!gaActive(c) || cur.busy || cur.v === v) return;
  const sent = (c.ui.gaSent = { key: gaKey(c), v, t: Date.now(), busy: true });
  c.update(true);
  try {
    await c._hass.callService('button', 'press', { entity_id: id });
    sent.busy = false; // erst jetzt hat Groupalarm die Rückmeldung angenommen
    sent.t = Date.now();
  } catch (e) {
    if (c.ui.gaSent === sent) c.ui.gaSent = null;
    c.toast('Nicht gesendet: ' + (e?.message || e), 6000);
  }
  c.update(true);
};

const gaLightLabel = (c, ids) => (ids.length > 1 ? `${ids.length} Lichter` : lightName(c, c.allLights().find((l) => l.entity === ids[0]) || { entity: ids[0] }));

// ---------- Lichter aus, nur das Licht am Ausgang bleibt eine Weile an
ACTIONS.galight = (c) => {
  const L = c.cfg.groupalarm.light;
  const on = arr(L.entity).filter((id) => c.S(id)), keep = arr(L.keep);
  const sec = Number(L.seconds ?? 30);
  const by = {};
  for (const id of on) {
    const dom = id.split('.')[0];
    (by[TOGGLE_DOMAINS.includes(dom) ? dom : 'homeassistant'] ||= []).push(id);
    if (!c.isDemo(id)) c._opt[id] = { state: 'on', t: Date.now() };
  }
  // zuerst an, damit es nie ganz dunkel ist
  for (const [d, ids] of Object.entries(by)) c.call(d, 'turn_on', { entity_id: ids });
  c.turnOff(c.allLights().map((l) => l.entity).filter((x) => !on.includes(x) && !keep.includes(x)));
  if (!on.length) { c.toast('Lichter aus'); return; }
  if (c._gaL || !(sec > 0)) return; // läuft schon bzw. soll an bleiben
  gaLightRun(c, { ids: on, until: Date.now() + sec * 1000 });
  // Zusätzlich zählt Home Assistant selbst mit (nur für Verwalter möglich) – dann geht das Licht auch aus,
  // wenn das Tablet inzwischen schläft oder die Seite geschlossen wurde.
  const real = on.filter((id) => !c.isDemo(id));
  if (real.length) c._hass.callWS?.({ type: 'execute_script', sequence: [{ delay: { seconds: sec } }, { action: 'homeassistant.turn_off', target: { entity_id: real } }] })?.catch(() => {});
};
function gaLightRun(c, run) {
  c._gaL = run;
  try { localStorage.setItem(GA_LIGHT_KEY, JSON.stringify(run)); } catch (e) { /* egal */ }
  clearInterval(c._gaI);
  c._gaI = setInterval(() => {
    if (Date.now() >= run.until) {
      clearInterval(c._gaI);
      c._gaL = null;
      try { localStorage.removeItem(GA_LIGHT_KEY); } catch (e) { /* egal */ }
      if (Date.now() - run.until < 60000) c.turnOff(run.ids);
    }
    if (c._page === 'groupalarm') c.update(true);
  }, 1000);
  c.update(true);
}
// nach einem Neuladen der Seite weiterzählen
function gaLightResume(c) {
  if (c._gaL) return;
  try {
    const r = JSON.parse(localStorage.getItem(GA_LIGHT_KEY) || 'null');
    if (r?.ids && r.until) gaLightRun(c, r);
  } catch (e) { /* egal */ }
}

// ---------- Karte: Kacheln von basemap.de (amtliche Karte, mit Hausnummern); das dunkle Design färbt sie per CSS um
const GA_TILE = 200; // Entwurfspixel je Kachel (256 Bildpunkte) – kleiner als 256, damit es auf dem Tablet scharf bleibt
const GA_ZOOM = [6, 18];
const GA_TILES = 'https://sgx.geodatenzentrum.de/wmts_basemapde/tile/1.0.0/de_basemapde_web_raster_farbe/default/GLOBAL_WEBMERCATOR/{z}/{y}/{x}.png';
const gaProject = (p, z) => {
  const n = GA_TILE * 2 ** z, r = (clamp(p.lat, -85, 85) * Math.PI) / 180;
  return { x: ((p.lon + 180) / 360) * n, y: ((1 - Math.asinh(Math.tan(r)) / Math.PI) / 2) * n };
};
function gaMap(c) {
  const el = c._main.querySelector('.gmt');
  if (!el || !el.offsetWidth) return;
  const pos = gaPos(c), home = gaHome(c), g = c.cfg.groupalarm;
  const goal = pos || home;
  if (!goal) return;
  const key = `${goal.lat},${goal.lon}`;
  let v = c.ui.gaView;
  if (!v || v.key !== key) { const z = clamp(Math.round(Number(g.map_zoom ?? 16)), ...GA_ZOOM); v = c.ui.gaView = { key, z, ...gaProject(goal, z) }; }
  if (!el._pins) {
    el._pins = document.createElement('div');
    el._pins.className = 'gmp';
    el._pins.innerHTML = `<div class="gph">${ic('home')}</div><div class="gpa"><i></i><i></i><b>${ic('siren')}</b></div><small>${esc(g.map_credit || '© basemap.de / BKG')}</small>`;
    el.appendChild(el._pins);
  }
  const url = g.map_tiles || GA_TILES;
  const layerKey = v.z + url + !!c._dark;
  if (el._lk !== layerKey) { // andere Zoomstufe oder anderes Design: neue Ebene, die alte verschwindet danach
    const old = el._layer;
    el._layer = document.createElement('div');
    el._layer.className = 'gml' + (c._dark ? ' dk2' : '');
    el._tiles = new Map();
    el._lk = layerKey;
    el.insertBefore(el._layer, el._pins);
    if (old) setTimeout(() => old.remove(), 500);
  }
  const w = el.offsetWidth, h = el.offsetHeight, n = 2 ** v.z;
  const left = Math.round(v.x - w / 2), top = Math.round(v.y - h / 2);
  const need = new Set();
  for (let ty = Math.max(0, Math.floor(top / GA_TILE)); ty <= Math.min(n - 1, Math.floor((top + h) / GA_TILE)); ty++) {
    for (let tx = Math.floor(left / GA_TILE); tx <= Math.floor((left + w) / GA_TILE); tx++) {
      const k = tx + '/' + ty;
      need.add(k);
      let img = el._tiles.get(k);
      if (!img) {
        img = new Image(GA_TILE, GA_TILE);
        img.draggable = false;
        img.referrerPolicy = 'origin';
        img.onload = () => img.classList.add('ok');
        img.src = url.replace('{z}', v.z).replace('{x}', ((tx % n) + n) % n).replace('{y}', ty);
        el._tiles.set(k, img);
        el._layer.appendChild(img);
      }
      img.style.left = tx * GA_TILE - left + 'px';
      img.style.top = ty * GA_TILE - top + 'px';
    }
  }
  for (const [k, img] of el._tiles) if (!need.has(k)) { img.remove(); el._tiles.delete(k); }
  const pin = (sel, p, extra = '') => {
    const e = el._pins.querySelector(sel);
    e.style.display = p ? '' : 'none';
    if (!p) return;
    const q = gaProject(p, v.z);
    e.style.left = q.x - left + 'px';
    e.style.top = q.y - top + 'px';
    e.className = sel.slice(1) + extra;
  };
  pin('.gph', home);
  pin('.gpa', pos, gaActive(c) ? ' act' : '');
}
function gaPan(c, dx, dy) {
  const v = c.ui.gaView;
  if (!v) return;
  v.x -= dx; v.y -= dy;
  gaMap(c);
}
ACTIONS.gazoom = (c, d) => {
  const v = c.ui.gaView;
  if (!v) return;
  const z = clamp(v.z + Number(d), ...GA_ZOOM);
  if (!Number(d)) c.ui.gaView = null; // zurück zum Einsatzort
  else if (z !== v.z) { const f = 2 ** (z - v.z); v.x *= f; v.y *= f; v.z = z; }
  gaMap(c);
};

// ---------------------------------------------------------------- Seite: Kameras
function camUrl(c, o) {
  if (o.image) return c.url(o.image);
  const s = c.S(o.entity);
  if (!s || s.demo || s.state === 'unavailable') return o.demo_image || null;
  const dom = o.entity.split('.')[0];
  const u = dom === 'camera' && s.attributes.access_token ? `/api/camera_proxy/${o.entity}?token=${s.attributes.access_token}` : s.attributes.entity_picture;
  if (!u) return null;
  const bucket = Math.floor(Date.now() / (Math.max(2, c.cfg.cameras.refresh) * 1000));
  return c.url(u) + (u.includes('?') ? '&' : '?') + '_t=' + bucket;
}

// Live-Bild: true/auto = echter Stream von Home Assistant (WebRTC/HLS), sonst MJPEG; 'mjpeg' erzwingt MJPEG; false = nur Standbilder
function camLive(c, o) {
  const m = o.live ?? c.cfg.cameras.live ?? true;
  const s = c._hass.states[o.entity];
  if (!m || o.image || !s || s.state === 'unavailable' || !(o.entity || '').startsWith('camera.')) return null;
  return m === 'mjpeg' ? 'mjpeg' : 'stream';
}
// Baustein „ha-camera-stream“ von Home Assistant nachladen (steckt in der Bild-Karte)
let camStreamReady = null;
function camStreamEl(c, entity) {
  if (customElements.get('ha-camera-stream')) return Promise.resolve(true);
  if (!camStreamReady) {
    camStreamReady = (async () => {
      try {
        const h = await window.loadCardHelpers?.();
        if (!h) return false;
        h.createCardElement({ type: 'picture-entity', entity, camera_view: 'live', show_name: false, show_state: false });
        await Promise.race([customElements.whenDefined('ha-camera-stream'), new Promise((r) => setTimeout(r, 8000))]);
      } catch (e) { /* dann eben MJPEG */ }
      return !!customElements.get('ha-camera-stream');
    })();
    camStreamReady.then((ok) => { if (!ok) setTimeout(() => { camStreamReady = null; }, 60000); });
  }
  return camStreamReady;
}
// Sucht ein Element auch in verschachtelten Schatten-Bäumen (das Video sitzt tief im HA-Baustein)
function deepFind(root, sel, depth = 0) {
  if (!root || depth > 5) return null;
  const hit = root.querySelector(sel);
  if (hit) return hit;
  for (const n of root.querySelectorAll('*')) if (n.shadowRoot) { const r = deepFind(n.shadowRoot, sel, depth + 1); if (r) return r; }
  return null;
}
// Video bzw. Bild des HA-Bausteins auf die ganze Kachel ziehen (wie object-fit: cover)
function camFill(media, host) {
  if (media._ghFill) return;
  media._ghFill = true;
  media.style.cssText += ';width:100%;height:100%;max-height:none;object-fit:cover;display:block;background:none';
  for (let n = media; n && n !== host;) {
    n = n.parentNode instanceof ShadowRoot ? n.parentNode.host : n.parentNode;
    if (n && n !== host && n.style) n.style.cssText += ';display:block;width:100%;height:100%;max-height:none';
  }
}
function camVisible(c, el) {
  const tile = el.parentElement, m = c._main;
  const top = tile.offsetTop - m.scrollTop;
  return top < m.clientHeight + 60 && top + tile.offsetHeight > -60;
}
// Pflegt das Live-Bild einer Kachel; liefert true, solange wirklich Bilder laufen
function camStream(c, el, i, o) {
  const mode = camLive(c, o);
  const clear = () => { if (el.firstChild) el.textContent = ''; el._kind = null; delete el.dataset.on; };
  if (!mode || !camVisible(c, el)) { clear(); return false; }
  const s = c._hass.states[o.entity];
  let kind = mode;
  if (kind === 'stream' && !el._noStream && !customElements.get('ha-camera-stream')) {
    if (camStreamReady === null || !el._asked) { el._asked = true; camStreamEl(c, o.entity).then((ok) => { if (!ok) el._noStream = true; c.update(); }); }
    return false;
  }
  if (el._noStream) kind = 'mjpeg';
  if (kind === 'stream') {
    if (el._kind !== 'stream') {
      clear();
      const v = document.createElement('ha-camera-stream');
      v.muted = true; v.controls = false; v.fitMode = 'cover';
      el.appendChild(v);
      el._kind = 'stream'; el._t0 = Date.now();
    }
    const v = el.firstChild;
    if (v.hass !== c._hass) v.hass = c._hass;
    if (v.stateObj !== s) v.stateObj = s;
    const media = deepFind(v.shadowRoot, 'video') || deepFind(v.shadowRoot, 'img');
    let ok = false;
    if (media) {
      camFill(media, v);
      ok = media.tagName === 'VIDEO' ? media.readyState >= 2 && !media.paused : media.naturalWidth > 0;
      if (media.tagName === 'VIDEO' && media.paused && media.readyState >= 2) { media.muted = true; media.play?.().catch(() => {}); }
    }
    if (ok) { el.dataset.on = '1'; el._t0 = Date.now(); }
    else if (Date.now() - el._t0 > 25000) { el._noStream = true; clear(); c.update(); } // kommt kein Stream zustande: MJPEG
    return ok;
  }
  // MJPEG: läuft in jedem Browser, auch in der Vorschau
  if (el._kind === 'fail') { if (Date.now() - el._t0 < 60000) return false; el._kind = null; }
  if (el._kind !== 'mjpeg') {
    clear();
    if (!s.attributes.access_token) return false;
    const img = new Image();
    img.alt = '';
    img.onload = () => { img._ok = true; el.dataset.on = '1'; c.update(); };
    img.onerror = () => { el.textContent = ''; delete el.dataset.on; el._kind = 'fail'; el._t0 = Date.now(); c.update(); };
    img.src = c.url(`/api/camera_proxy_stream/${o.entity}?token=${s.attributes.access_token}`);
    el.appendChild(img);
    el._kind = 'mjpeg';
  }
  return !!el.firstChild?._ok;
}

function camTile(c, o, i) {
  const s = c.S(o.entity);
  const dom = (o.entity || '').split('.')[0];
  const off = !s || s.state === 'unavailable';
  // Unter dem Namen steht nur etwas, wenn in der Konfiguration ein eigener Text (sub) hinterlegt ist
  const sub = o.sub || '', icon = o.sub_icon || 'camera';
  const person = c.S(o.person);
  const motionNow = arr(o.motion).some((id) => c.S(id)?.state === 'on');
  const bat = c.num(o.battery);
  const moving = person?.state === 'on' || motionNow;
  // „LIVE“ nur, solange wirklich frische Bilder ankommen: das letzte Bild wurde vor Kurzem erfolgreich geladen
  const okAt = c.ui.camOk?.[i] || 0;
  const live = dom === 'camera' && !off && !o.image && Date.now() - okAt < Math.max(2, c.cfg.cameras.refresh) * 2500 + 5000;
  const badge = off && s ? `<div class="cb warn">${ic('eye-off')}</div>` : bat !== null ? `<div class="cb${bat < 20 ? ' warn' : ''}">${ic('battery')}</div>` : o.private && c.on(o.private) ? `<div class="cb">${ic('eye-off')}</div>` : '';
  return `<div class="cam tap" ${c.in()} data-act="info:${o.entity}">
    <div class="ph">${ic('camera')}</div>
    <div class="imgs" data-cam="${i}" data-js data-opaque></div><div class="vid" data-vid="${i}" data-js data-opaque></div>
    ${live ? `<div class="live${moving ? ' mv' : ''}"><i></i>LIVE</div>` : ''}${badge}
    <div class="ci"><b>${esc(c.label(o))}</b>${sub ? `<span>${ic(icon)}${esc(sub)}</span>` : ''}</div>
    <div class="play">${ic('play')}</div>
  </div>`;
}

PAGES.cameras = {
  scroll: true, // passen nicht alle Zeilen auf den Bildschirm, lässt sich die Seite nach unten wischen
  render(c) {
    const items = c.cfg.cameras.items;
    if (!items.length) return '<div class="empty">Noch keine Kameras. Hinzufügen: Einstellungen → Kameras.</div>';
    // Aufteilung: rows = Kameras pro Zeile (von oben), heights = Höhe der Zeilen im Verhältnis,
    // width je Kamera = Breite im Verhältnis zu den Nachbarn in ihrer Zeile. Ohne rows gilt top (große Kacheln oben).
    const cc = c.cfg.cameras;
    // Einfachste Variante: columns = immer so viele gleich große Kacheln nebeneinander. Zwei Zeilen füllen den
    // Bildschirm (visible_rows), weitere Zeilen erreicht man durch Wischen; eine unvollständige Zeile bleibt links.
    const colN = Math.floor(Number(cc.columns));
    if (colN > 0) {
      const vis = clamp(Math.floor(Number(cc.visible_rows)) || 2, 1, 4);
      const grid = [];
      for (let k0 = 0; k0 < items.length; k0 += colN) {
        grid.push(`<div class="crow" style="flex:0 0 calc((100% - ${(vis - 1) * 14}px) / ${vis});grid-template-columns:repeat(${colN},minmax(0,1fr))">${items.slice(k0, k0 + colN).map((o, x) => camTile(c, o, k0 + x)).join('')}</div>`);
      }
      return grid.join('');
    }
    let rows = arr(cc.rows).map((x) => Math.floor(Number(x))).filter((x) => x > 0);
    let heights = arr(cc.heights).map(Number);
    if (!rows.length) {
      const top = clamp(cc.top ?? (items.length <= 3 ? items.length : 2), 1, items.length);
      rows = [top];
      if (!heights.length) heights = [1.55, 1];
    }
    // Was in rows nicht vorkommt, wird gleichmäßig auf weitere Zeilen mit höchstens per_row Kameras verteilt
    const used = rows.reduce((a, b) => a + b, 0);
    const rest = items.length - used;
    if (rest > 0) {
      const per = clamp(Math.floor(Number(cc.per_row)) || 4, 1, 8);
      const n = Math.ceil(rest / per);
      for (let r = 0; r < n; r++) rows.push(Math.floor(rest / n) + (r < rest % n ? 1 : 0));
    }
    const hOf = (ri) => (heights[ri] > 0 ? heights[ri] : heights.length && ri >= heights.length && heights[heights.length - 1] > 0 ? heights[heights.length - 1] : 1);
    const hMin = Math.min(...rows.map((_, ri) => hOf(ri)));
    const minPx = clamp(Number(cc.min_height) || 140, 80, 600); // niedriger wird keine Zeile – dann scrollt die Seite
    const out = [];
    let k = 0;
    rows.forEach((cnt, ri) => {
      const part = items.slice(k, k + cnt);
      if (!part.length) return;
      const cols = part.map((o) => `${Number(o.width) > 0 ? Number(o.width) : 1}fr`).join(' ');
      out.push(`<div class="crow" style="flex:${hOf(ri)} 0 0px;min-height:${Math.round(minPx * hOf(ri) / hMin)}px;grid-template-columns:${cols}">${part.map((o, x) => camTile(c, o, k + x)).join('')}</div>`);
      k += part.length;
    });
    return out.join('');
  },
  // Bilder nachladen und weich überblenden
  after(c) {
    const items = c.cfg.cameras.items;
    const win = Math.max(2, c.cfg.cameras.refresh) * 2500 + 5000;
    const playing = {};
    // Live-Bilder: nur für sichtbare Kacheln, beim Wischen nachziehen
    if (!c._main._camScroll) {
      c._main._camScroll = true;
      c._main.addEventListener('scroll', () => { clearTimeout(c._camST); c._camST = setTimeout(() => c.update(), 180); }, { passive: true });
    }
    c._root.querySelectorAll('.vid[data-vid]').forEach((el) => {
      const i = +el.dataset.vid;
      if (!items[i] || !camStream(c, el, i, items[i])) return;
      playing[i] = true;
      const ok = (c.ui.camOk ||= {});
      const was = Date.now() - (ok[i] || 0) < win;
      ok[i] = Date.now();
      if (!was) c.update();
    });
    c._root.querySelectorAll('.imgs[data-cam]').forEach((el) => {
      const o = items[+el.dataset.cam];
      if (playing[+el.dataset.cam] && el.firstChild) return; // läuft das Live-Bild, braucht es keine neuen Standbilder
      const url = o && camUrl(c, o);
      if (!url || el._want === url) return;
      el._want = url;
      const img = new Image();
      img.alt = '';
      const i = +el.dataset.cam;
      img.onerror = () => { if (c.ui.camOk?.[i]) { c.ui.camOk[i] = 0; c.update(); } };
      img.onload = () => {
        if (el._want !== url) return;
        (c.ui.camOk ||= {})[i] = Date.now();
        c.update();
        el.appendChild(img);
        requestAnimationFrame(() => requestAnimationFrame(() => img.classList.add('show')));
        setTimeout(() => { while (el.firstChild && el.firstChild !== img) el.firstChild.remove(); }, 900);
      };
      img.src = url;
    });
  },
  tick(c) { c.update(); },
};

// ---------------------------------------------------------------- Seite: Saugroboter
const BOT_SVG = (run) => `<svg class="bot${run ? ' run' : ''}" viewBox="0 0 64 64"><circle cx="32" cy="32" r="29" fill="#f4f6fa" stroke="#c9d2e2" stroke-width="1.5"/>
  <path d="M9 22a26 26 0 0 1 46 0" fill="none" stroke="#aab6cc" stroke-width="2.2" stroke-linecap="round"/><circle cx="32" cy="31" r="11" fill="#e4e9f2" stroke="#bcc7d9" stroke-width="1.5"/>
  <circle cx="32" cy="31" r="4.5" fill="#2c3550"/><rect x="26" y="49" width="12" height="3.2" rx="1.6" fill="#6fd39a"/></svg>`;
ICONS['play-o'] = ICONS.play; // Umriss-Variante für den Start-Knopf
const CARE_ICONS = ['filter', 'brush', 'star', 'eye'];
const VAC_STATE = { docked: 'In der Station', cleaning: 'Reinigt gerade', returning: 'Fährt zur Station', paused: 'Pausiert', idle: 'Bereit', error: 'Fehler', unavailable: 'Nicht erreichbar', unknown: 'Unbekannt' };
const VAC_DETAIL = {
  charging: 'lädt', charging_complete: 'voll geladen', fully_charged: 'voll geladen', cleaning: 'saugt', segment_cleaning: 'reinigt Räume', zoned_cleaning: 'reinigt Zone', spot_cleaning: 'Punktreinigung',
  returning_home: 'fährt zurück', docking: 'dockt an', paused: 'pausiert', idle: 'bereit', washing_the_mop: 'wäscht den Mopp', emptying_the_bin: 'leert den Staubbehälter',
  going_to_wash_the_mop: 'fährt zum Moppwaschen', air_drying_stopping: 'trocknet', mopping: 'wischt', error: 'Fehler', charger_disconnected: 'Station ohne Strom', starting: 'startet',
};

// Saugleistung: bekannte Stufen mit deutschem Namen; Sonderwerte (off, custom, smart_mode …) bleiben außen vor
const FAN_TEXT = { quiet: 'Leise', silent: 'Leise', low: 'Leise', gentle: 'Sanft', balanced: 'Normal', standard: 'Normal', medium: 'Mittel', high: 'Stark', strong: 'Stark', turbo: 'Turbo', max: 'Max', max_plus: 'Max+' };
function fanSpeeds(c) {
  const v = c.cfg.vacuum;
  if (v.fan_speeds === false) return [];
  if (arr(v.fan_speeds).length) return arr(v.fan_speeds).map((f) => (typeof f === 'string' ? { option: f, name: FAN_TEXT[f] || f } : f));
  const s = c.S(v.entity);
  const list = s?.demo ? ['quiet', 'balanced', 'turbo', 'max'] : arr(s?.attributes.fan_speed_list);
  return list.filter((f) => FAN_TEXT[f]).map((f) => ({ option: f, name: FAN_TEXT[f] }));
}

// Fehlermeldungen von Roboter und Station (Roborock) auf Deutsch; Unbekanntes wird lesbar gemacht
const VAC_ERROR = {
  water_empty: 'Frischwasser leer', waste_water_tank_full: 'Schmutzwasser voll', no_dustbin_or_filter: 'Staubbehälter oder Filter fehlt', no_dustbin: 'Staubbehälter fehlt',
  duct_blockage: 'Absaugkanal verstopft', auto_empty_dock_fan_error: 'Absaugung der Station gestört', auto_empty_dock_voltage_error: 'Spannungsfehler der Station',
  maintenance_brush_jammed: 'Reinigungsbürste der Station blockiert', dirty_tank_latch_open: 'Schmutzwassertank nicht verriegelt', cleaning_tank_full_or_blocked: 'Reinigungstank voll oder blockiert',
  lidar_blocked: 'Laser-Sensor blockiert', bumper_stuck: 'Stoßfänger klemmt', wheels_suspended: 'Räder hängen in der Luft', cliff_sensor_error: 'Absturzsensor verschmutzt',
  main_brush_jammed: 'Hauptbürste blockiert', side_brush_jammed: 'Seitenbürste blockiert', side_brush_error: 'Seitenbürste gestört', wheels_jammed: 'Räder blockiert', robot_trapped: 'Roboter steckt fest',
  strainer_error: 'Filter prüfen', filter_blocked: 'Filter verstopft', low_battery: 'Akku zu schwach', charging_error: 'Ladefehler', battery_error: 'Akkufehler', wall_sensor_dirty: 'Wandsensor verschmutzt',
  robot_tilted: 'Roboter steht schief', fan_error: 'Gebläse gestört', dock: 'Station gestört', dock_locator_error: 'Station nicht gefunden', return_to_dock_fail: 'Findet nicht zur Station zurück',
  nogo_zone_detected: 'Sperrzone erkannt', invisible_wall_detected: 'Virtuelle Wand erkannt', cannot_cross_carpet: 'Kommt nicht über den Teppich', robot_on_carpet: 'Steht auf Teppich',
  optical_flow_sensor_dirt: 'Bodensensor verschmutzt', vertical_bumper_pressed: 'Oberer Stoßfänger gedrückt', vibrarise_jammed: 'Wischmodul blockiert', internal_error: 'Interner Fehler',
};
// Aktuelle Probleme als Texte. Einträge in vacuum.problems: { entity, text } meldet bei „on“ (oder state: …),
// { entity, ok: [none] } meldet jeden anderen Zustand und übersetzt ihn.
function vacProblems(c) {
  const v = c.cfg.vacuum, out = [];
  for (const p of arr(v.problems).map(ent)) {
    const st = c.S(p.entity)?.state;
    if (st === undefined || st === 'unavailable' || st === 'unknown') continue;
    if (p.ok) { if (!arr(p.ok).map(String).includes(st)) out.push(p.text || VAC_ERROR[st] || st.replace(/_/g, ' ')); }
    else if (arr(p.state ?? 'on').map(String).includes(st)) out.push(p.text || c.label(p));
  }
  if (!out.length && c.S(v.entity)?.state === 'error') out.push('Fehler am Roboter');
  return [...new Set(out)];
}

function vacSelRooms(c) {
  const sel = c.ui.vacSel || [];
  return c.cfg.vacuum.rooms.filter((r) => sel.includes(String(r.id)));
}
function presetIds(c, p) {
  if (p.rooms === 'all') return c.cfg.vacuum.rooms.map((r) => String(r.id));
  return arr(p.rooms).map(String);
}

PAGES.vacuum = {
  render(c) {
    const v = c.cfg.vacuum;
    if (!v.entity) return '<div class="empty">Noch kein Saugroboter. Auswählen: Einstellungen → Saugroboter.</div>';
    const s = c.S(v.entity);
    const st = s?.state || 'unknown';
    const sel = (c.ui.vacSel ||= []);
    const active = ['cleaning', 'returning', 'paused'].includes(st);

    // Karte
    const mapS = c.S(v.map);
    let mapUrl = v.map_image ? c.url(v.map_image) : mapS && !mapS.demo && mapS.attributes.entity_picture ? c.url(mapS.attributes.entity_picture) : null;
    if (mapUrl && mapS && !/[?&]state=/.test(mapUrl)) mapUrl += (mapUrl.includes('?') ? '&' : '?') + '_v=' + encodeURIComponent(mapS.state);
    const pill = (r, placed) => `<button class="rp${sel.includes(String(r.id)) ? ' sel' : ''}" data-act="vacroom:${esc(r.id)}"${placed ? ` style="left:${r.x}%;top:${r.y}%"` : ''}><i></i>${esc(r.name)}</button>`;
    const placed = v.rooms.filter((r) => mapUrl && isNum(r.x) && isNum(r.y));
    // Zonenreinigung: Rechteck auf der Karte aufziehen
    const zc = zoneCfg(c);
    if (active || !zc || !mapUrl) c.ui.zone = null;
    const zone = c.ui.zone;
    const zr = zone?.rect;
    const zsize = zr ? zoneSize(c, zr) : null;
    const legend = !zone ? v.legend || 'Räume antippen, um sie auszuwählen'
      : zone.cal === 'busy' ? 'Karte wird eingemessen …'
      : zone.cal === 'fail' ? zone.msg
      : zr ? 'Neu aufziehen ersetzt den Bereich' : 'Bereich mit dem Finger aufziehen';
    const loose = v.rooms.filter((r) => !placed.includes(r));
    const map = `<div class="tile map" ${c.in()}>
      <div class="mh"><b>Karte</b><span>${esc(legend)}</span>${zc && mapUrl && !active ? `<button class="zb${zone ? ' on' : ''}" data-act="vaczone">${ic(zone ? 'x' : 'zone')}${zone ? 'Zone beenden' : 'Zone'}</button>` : ''}${sel.length ? `<button class="dk" data-act="vacclear">${ic('x')}Auswahl aufheben</button>` : ''}</div>
      <div class="mapw${zone ? ' zoning' : ''}">${mapUrl ? `<div class="mapi" data-js><img src="${esc(mapUrl)}" alt="">${placed.map((r) => pill(r, true)).join('')}${zr ? `<div class="zr" style="left:${(zr.x0 * 100).toFixed(2)}%;top:${(zr.y0 * 100).toFixed(2)}%;width:${((zr.x1 - zr.x0) * 100).toFixed(2)}%;height:${((zr.y1 - zr.y0) * 100).toFixed(2)}%">${zsize ? `<span>${nf(zsize.w, 1)} × ${nf(zsize.h, 1)} m</span>` : ''}</div>` : ''}</div>` : `<div class="ph" style="opacity:.25">${ic('vacuum')}</div>`}</div>
      ${loose.length ? `<div class="rpl">${loose.map((r) => pill(r, false)).join('')}</div>` : ''}
    </div>`;

    // Status
    const bat = c.num(v.battery) ?? (isNum(s?.attributes.battery_level) ? Number(s.attributes.battery_level) : null);
    const detailS = c.S(v.status);
    const parts = [];
    let det = detailS && VAC_DETAIL[detailS.state];
    if (det === 'lädt' && bat !== null && bat >= 100) det = 'voll geladen';
    if (det && det !== (VAC_STATE[st] || '').toLowerCase()) parts.push(det);
    else if (st === 'docked' && bat !== null) parts.push(bat >= 100 ? 'voll geladen' : 'lädt');
    const last = c.S(v.last_clean);
    if (last && !isNaN(new Date(last.state))) parts.push('zuletzt ' + when(last.state));
    const probs = vacProblems(c);
    const status = `<div class="tile vst${probs.length ? ' alert' : ''}" ${c.in()} data-act="info:${v.entity}">
      ${v.image ? `<img class="bot" src="${esc(c.url(v.image))}" alt="">` : BOT_SVG(st === 'cleaning')}
      <div style="min-width:0"><div class="vb">${esc(v.brand || s?.attributes.friendly_name || 'Saugroboter')}${v.model ? `<small>${esc(v.model)}</small>` : ''}</div>
        <div class="vs">${esc(!s ? 'Platzhalter' : VAC_STATE[st] || st)}</div><div class="vd">${probs.length ? `${ic('alert')}<span>${esc(probs.join(' · '))}</span>` : esc(parts.join(' · '))}</div></div>
      ${bat !== null ? `<div class="bat"><b>${nf(bat, 0)} %</b><span>Akku</span></div>` : ''}
    </div>`;

    // Putzen
    const presets = v.presets.map((p, i) => {
      const ids = presetIds(c, p);
      const rs = v.rooms.filter((r) => ids.includes(String(r.id)));
      const min = p.minutes ?? rs.reduce((a, r) => a + (r.minutes || 0), 0);
      const sub = [p.due ? `<em>${ic('sparkles')}fällig</em>` : '', p.sub ? esc(p.sub) : min ? `~${min} min` : p.entity ? 'Programm' : ''].filter(Boolean).join(' · ');
      return `<div class="pr${c.ui.vacPreset === i ? ' sel' : ''}" data-act="vacpreset:${i}"><b>${esc(p.name || rs.map((r) => r.name).join(' · '))}</b><span>${sub}</span></div>`;
    }).join('');
    const rs = vacSelRooms(c);
    const preset = v.presets[c.ui.vacPreset];
    let est;
    if (preset && (preset.entity || preset.action)) est = `Programm: ${preset.name}${preset.minutes ? ` · ~${preset.minutes} min` : ''}`;
    else if (rs.length) {
      const area = rs.reduce((a, r) => a + (r.area || 0), 0), min = rs.reduce((a, r) => a + (r.minutes || 0), 0);
      est = [area ? `≈ ${nf(area, 0)} m²` : `${rs.length} ${plural(rs.length, 'Raum', 'Räume')}`, min ? `~${min} min` : '', min ? `fertig gegen ${hm(Date.now() + min * 6e4)}` : '',
        min && bat !== null ? `−${Math.min(99, Math.round(min * (v.battery_per_minute ?? 1.15)))} % Akku` : ''].filter(Boolean).join(' · ');
    } else est = active ? (det || VAC_STATE[st]) : 'Nichts ausgewählt · „Starten“ reinigt alles';
    let estHtml = `<div class="est">${esc(est)}</div>`;
    if (zone) {
      const mpm = zc.minutes_per_m2 ?? 1.5;
      const zt = zsize ? [`Zone ${nf(zsize.w, 1)} × ${nf(zsize.h, 1)} m`, `≈ ${nf(zsize.w * zsize.h, 1)} m²`, `~${Math.max(1, Math.round(zsize.w * zsize.h * mpm * (zone.reps || 1)))} min`].join(' · ') : 'Zone: Bereich auf der Karte aufziehen';
      estHtml = `<div class="est zl"><span>${esc(zt)}</span><button class="zx" data-act="vaczonereps">${zone.reps || 1} × reinigen</button></div>`;
    }
    const modes = v.modes;
    const modeS = c.S(v.mode_entity);
    let mi = c.ui.vacMode ?? modes.findIndex((m) => m.option === modeS?.state);
    if (mi < 0) mi = 0;
    const seg = modes.length ? `<div class="seg"><div class="si" style="left:calc(4px + ${mi} * (100% - 8px) / ${modes.length});width:calc((100% - 8px) / ${modes.length})"></div>${modes.map((m, i) =>
      `<button data-act="vacmode:${i}">${esc(m.name)}</button>`).join('')}</div>` : '';
    const go = active
      ? `<button class="start" data-act="vac:${st === 'paused' ? 'resume' : 'pause'}">${ic(st === 'paused' ? 'play' : 'pause')}${st === 'paused' ? 'Weiter' : 'Pause'}</button><button class="start sec" data-act="vac:dock">${ic('dock')}Zur Station</button>`
      : `${seg}<button class="start${zone && !zr ? ' off' : ''}" data-act="vac:start">${ic('play-o')}${zone ? 'Zone reinigen' : 'Starten'}</button>`;
    const fans = fanSpeeds(c);
    const fi = fans.findIndex((f) => f.option === (c.ui.vacFan ?? (active ? null : c.ui.vacWant) ?? s?.attributes.fan_speed));
    const fan = fans.length ? `<div class="fan">${ic('wind')}<div class="fs"><div class="si" style="left:${3 + Math.max(0, fi) * 56}px;opacity:${fi < 0 ? 0 : 1}"></div>${fans.map((f) =>
      `<button data-act="vacfan:${esc(f.option)}">${esc(f.name)}</button>`).join('')}</div></div>` : '';
    const clean = `<div class="tile cln" ${c.in()}>
      <div class="cap">Putzen${v.presets_hint ? `<small>${esc(v.presets_hint)}</small>` : ''}${fan}</div>
      ${presets ? `<div class="prs${v.presets.length <= 3 ? ' one' : ''}">${presets}</div>` : ''}
      ${estHtml}
      <div class="go">${go}</div>
    </div>`;

    // Station und Pflege
    let low = 0;
    const bars = v.maintenance.map((m, mi) => {
      const val = c.num(m.entity);
      const pct = val === null ? null : clamp(m.max ? (val / m.max) * 100 : val, 0, 100);
      const isLow = pct !== null && pct < (m.warn ?? 10);
      if (isLow) low++;
      const unit = c.S(m.entity)?.attributes.unit_of_measurement;
      const sub = val === null ? ' · Platzhalter' : m.max ? ` · ${nf(val, 0)} ${m.unit || unit || 'h'}` : '';
      return `<div class="bar${isLow ? ' low' : ''}" data-act="info:${m.entity}"><b>${ic(m.icon || CARE_ICONS[mi % 4])}${pct !== null ? nf(pct, 0) + ' %' : '–'}</b><i><u style="width:${pct ?? 0}%"></u></i><span>${esc(c.label(m) + sub)}</span></div>`;
    }).join('');
    // Knöpfe der Station (Staub leeren, Mopp waschen, Mopp trocknen)
    const dacts = arr(v.dock_actions).map(ent).map((a, i) => {
      const as = c.S(a.entity);
      const on = as?.state === 'on';
      const rem = on && a.remaining ? c.num(a.remaining) : null;
      const remText = rem ? ' · ' + (rem >= 1 ? nf(rem, 1) + ' h' : Math.max(1, Math.round(rem * 60)) + ' min') : '';
      return `<button class="dact${on ? ' on' : ''}${!as || as.state === 'unavailable' ? ' na' : ''}" data-act="vacdock:${i}" data-hold="info:${a.entity}">${ic(on ? 'stop' : a.icon || 'play')}<span>${esc((on ? a.active || c.label(a) : c.label(a)) + remText)}</span></button>`;
    }).join('');
    const warn = probs.length || low;
    const care = v.maintenance.length || dacts ? `<div class="tile care" ${c.in()}>
      <div class="cap">Station und Pflege<span class="pill ${warn ? 'warnp' : 'ok'}" style="letter-spacing:0;text-transform:none">${ic(warn ? 'alert' : 'check')}${esc(probs.length ? probs[0] + (probs.length > 1 ? ` · +${probs.length - 1}` : '') : low ? `${low} × Pflege fällig` : 'Alles bereit')}</span></div>
      ${bars ? `<div class="bars">${bars}</div>` : ''}
      ${dacts ? `<div class="dacts">${dacts}</div>` : ''}
      ${v.note ? `<div class="cnote">${esc(v.note)}</div>` : ''}
    </div>` : '';

    return `<div class="col">${map}</div><div class="col">${status}${clean}${care}</div>`;
  },
  // Kartenbild einpassen, damit die Raum-Marken exakt auf dem Bild sitzen
  after(c) {
    const box = c._root.querySelector('.mapi');
    if (!box) return;
    const img = box.querySelector('img');
    const wrap = box.parentElement;
    const fit = () => {
      const nw = img.naturalWidth, nh = img.naturalHeight;
      if (!nw) return;
      if (c.ui.mapKey !== img.src) { c.ui.mapKey = img.src; c.ui.mapBox = c.cfg.vacuum.map_trim === false ? null : trimBox(img); }
      if (c.ui.mapNat?.w !== nw || c.ui.mapNat?.h !== nh) { c.ui.mapNat = { w: nw, h: nh }; if (c.ui.zone?.rect) setTimeout(() => c.update(true)); }
      const b = c.ui.mapBox || { x0: 0, y0: 0, x1: 1, y1: 1 };
      const W = wrap.clientWidth, H = wrap.clientHeight;
      const bw = (b.x1 - b.x0) * nw, bh = (b.y1 - b.y0) * nh;
      const s = Math.min(W / bw, H / bh);
      box.style.width = nw * s + 'px';
      box.style.height = nh * s + 'px';
      box.style.left = (W - bw * s) / 2 - b.x0 * nw * s + 'px';
      box.style.top = (H - bh * s) / 2 - b.y0 * nh * s + 'px';
    };
    if (img.complete) fit(); else img.onload = fit;
  },
};

// Durchsichtigen Rand der Karte ermitteln, damit der Grundriss die Fläche füllt (Anteile 0–1).
function trimBox(img) {
  try {
    const w = Math.min(240, img.naturalWidth), h = Math.max(1, Math.round((w * img.naturalHeight) / img.naturalWidth));
    const cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    const ctx = cv.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, w, h);
    const d = ctx.getImageData(0, 0, w, h).data;
    let x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 24) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < 0 || (x0 === 0 && y0 === 0 && x1 === w - 1 && y1 === h - 1)) return null;
    const px = (x1 - x0) * 0.06 + 2, py = (y1 - y0) * 0.06 + 2;
    return { x0: Math.max(0, x0 - px) / w, y0: Math.max(0, y0 - py) / h, x1: Math.min(w, x1 + 1 + px) / w, y1: Math.min(h, y1 + 1 + py) / h };
  } catch (e) { return null; }
}

// ---------------------------------------------------------------- Zonenreinigung
// Einstellungen (vacuum.zone: true genügt bei Roborock)
function zoneCfg(c) {
  const z = c.cfg.vacuum.zone;
  if (!z) return null;
  return { service: 'roborock.set_vacuum_zoned_cleaning', position_service: 'roborock.get_vacuum_current_position', mm_per_pixel: 12.5, ...(typeof z === 'object' ? z : {}) };
}
// Größe eines Rechtecks (Anteile des Kartenbilds) in Metern
function zoneSize(c, r) {
  const n = c.ui.mapNat, k = zoneCfg(c)?.mm_per_pixel;
  if (!n || !k) return null;
  return { w: ((r.x1 - r.x0) * n.w * k) / 1000, h: ((r.y1 - r.y0) * n.h * k) / 1000 };
}
// Roboter-Symbol im Kartenbild finden: die einzige rein weiße, runde Fläche. Ergebnis in Bildpunkten des Originalbilds.
function findRobot(img) {
  try {
    const w = img.naturalWidth, h = img.naturalHeight;
    const cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    const ctx = cv.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, w, h).data;
    let n = 0, sx = 0, sy = 0, x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i += 4) {
      if (d[i] > 250 && d[i + 1] > 250 && d[i + 2] > 250 && d[i + 3] > 250) { n++; sx += x; sy += y; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    }
    if (!n) return null;
    const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
    // nur eine kompakte, runde Fläche zählt – sonst lieber nicht einmessen als falsch
    if (bw < 12 || bw > 140 || bw / bh < 0.8 || bw / bh > 1.25 || n / (bw * bh) < 0.55) return null;
    return { x: sx / n, y: sy / n };
  } catch (e) { return null; }
}
// Karte einmessen: wo das Roboter-Symbol im Bild sitzt + welche Position der Roboter dazu meldet.
// Daraus ergibt sich für jeden Bildpunkt die Roboter-Koordinate (Maßstab: mm_per_pixel, y zeigt im Bild nach oben).
async function zoneCalibrate(c) {
  const v = c.cfg.vacuum, zc = zoneCfg(c), nat = c.ui.mapNat;
  const key = 'glass-home-zonecal:' + v.entity;
  const fail = (msg) => ({ error: msg });
  if (!nat) return fail('Karte ist noch nicht geladen');
  if (zc.calibration?.image && zc.calibration?.robot) return { w: nat.w, h: nat.h, ix: +zc.calibration.image[0], iy: +zc.calibration.image[1], rx: +zc.calibration.robot[0], ry: +zc.calibration.robot[1] };
  if (c.isDemo(v.entity)) return { w: nat.w, h: nat.h, ix: nat.w / 2, iy: nat.h / 2, rx: 25500, ry: 25500, demo: true };
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { /* egal */ }
  if (saved && (saved.w !== nat.w || saved.h !== nat.h)) saved = null;
  if (c.S(v.entity)?.state !== 'docked') return saved || fail('Zum Einmessen muss der Roboter einmal in der Station stehen');
  const img = c._root.querySelector('.mapi img');
  const bot = img && findRobot(img);
  if (!bot) return saved || fail('Roboter auf der Karte nicht gefunden – Zone nicht möglich');
  try {
    const [d, sv] = zc.position_service.split('.');
    const r = await c._hass.callService(d, sv, { entity_id: v.entity }, undefined, false, true);
    const p = r?.response?.[v.entity] ?? r?.response;
    if (!isNum(p?.x) || !isNum(p?.y)) throw new Error('keine Position');
    const cal = { w: nat.w, h: nat.h, ix: bot.x, iy: bot.y, rx: Number(p.x), ry: Number(p.y), t: Date.now() };
    try { localStorage.setItem(key, JSON.stringify(cal)); } catch (e) { /* egal */ }
    return cal;
  } catch (e) { return saved || fail('Roboter-Position nicht lesbar – Zone nicht möglich'); }
}
// Rechteck (Anteile des Kartenbilds) → Roboter-Koordinaten in Millimetern
function zoneCoords(c, r, cal) {
  const k = zoneCfg(c).mm_per_pixel;
  const X = (f) => Math.round(cal.rx + (f * cal.w - cal.ix) * k);
  const Y = (f) => Math.round(cal.ry - (f * cal.h - cal.iy) * k);
  return { x1: X(r.x0), y1: Y(r.y1), x2: X(r.x1), y2: Y(r.y0) };
}
ACTIONS.vaczone = async (c) => {
  if (c.ui.zone) { c.ui.zone = null; c.update(true); return; }
  const zone = (c.ui.zone = { rect: null, reps: 1, cal: 'busy' });
  c.ui.vacSel = []; c.ui.vacPreset = null;
  c.update(true);
  const cal = await zoneCalibrate(c);
  if (c.ui.zone !== zone) return;
  if (cal.error) { zone.cal = 'fail'; zone.msg = cal.error; } else { zone.cal = 'ok'; zone.data = cal; }
  c.update(true);
};
ACTIONS.vaczonereps = (c) => {
  const z = c.ui.zone;
  if (!z) return;
  const max = zoneCfg(c).max_repeats ?? 2;
  z.reps = (z.reps || 1) >= max ? 1 : (z.reps || 1) + 1;
  c.update(true);
};
// Ziehen auf der Karte (aufgerufen von der Zeigersteuerung der Karte): a/b = Anteile des Kartenbilds
function zoneDrag(c, a, b, done) {
  const z = c.ui.zone;
  if (!z) return;
  const r = { x0: Math.min(a.x, b.x), y0: Math.min(a.y, b.y), x1: Math.max(a.x, b.x), y1: Math.max(a.y, b.y) };
  if (done) {
    const s = zoneSize(c, r);
    const min = zoneCfg(c).min_size ?? 0.3;
    if (s && (s.w < min || s.h < min)) { z.rect = null; c.toast('Zone zu klein – größer aufziehen'); c.update(true); return; }
  }
  z.rect = r;
  c.update(true);
}

ACTIONS.vacroom = (c, id) => {
  const sel = (c.ui.vacSel ||= []);
  const i = sel.indexOf(id);
  if (i < 0) sel.push(id); else sel.splice(i, 1);
  const key = [...sel].sort().join(',');
  const m = c.cfg.vacuum.presets.findIndex((p) => !p.entity && !p.action && presetIds(c, p).sort().join(',') === key);
  c.ui.vacPreset = m >= 0 && sel.length ? m : null;
  c.update(true);
};
ACTIONS.vacclear = (c) => { c.ui.vacSel = []; c.ui.vacPreset = null; c.update(true); };
ACTIONS.vacpreset = (c, i) => {
  const p = c.cfg.vacuum.presets[+i];
  if (!p) return;
  c.ui.zone = null;
  if (c.ui.vacPreset === +i) { c.ui.vacPreset = null; c.ui.vacSel = []; }
  else { c.ui.vacPreset = +i; c.ui.vacSel = p.entity || p.action ? [] : presetIds(c, p); }
  c.update(true);
};
ACTIONS.vacmode = (c, i) => { c.ui.vacMode = +i; c.update(true); };
// Knopf der Station: Schalter starten/stoppen den Vorgang, alles andere wird einfach ausgelöst
ACTIONS.vacdock = (c, i) => {
  const a = arr(c.cfg.vacuum.dock_actions).map(ent)[+i];
  if (!a) return;
  const s = c.S(a.entity);
  if (!s) { c.toast(PLACEHOLDER); return; }
  if (s.state === 'unavailable') { c.toast('Station ist gerade nicht erreichbar'); return; }
  if (TOGGLE_DOMAINS.includes(a.entity.split('.')[0])) {
    const on = s.state === 'on';
    c.toggle(a.entity);
    c.toast(`${c.label(a)} ${on ? 'gestoppt' : 'gestartet'}`);
  } else { c.run(a); c.toast(`${c.label(a)} gestartet`); }
};
// Saugleistung sofort am Roboter einstellen (geht auch während einer Reinigung)
ACTIONS.vacfan = (c, option) => {
  const v = c.cfg.vacuum;
  const s = c.S(v.entity);
  if (!s) { c.toast(PLACEHOLDER); return; }
  if (s.state === 'unavailable') { c.toast('Saugroboter ist gerade nicht erreichbar'); return; }
  const f = fanSpeeds(c).find((x) => x.option === option);
  c.ui.vacWant = option; // gilt auch noch nach dem Start, siehe keepFan
  clearInterval(c._fanKeep);
  c.ui.vacFan = option; // sofort anzeigen, bis der Roboter die Stufe bestätigt
  clearTimeout(c._fanT);
  if (!s.demo) {
    c.call('vacuum', 'set_fan_speed', { entity_id: v.entity, fan_speed: option });
    c._fanT = setTimeout(() => { c.ui.vacFan = null; c.update(); }, 8000);
  }
  c.toast(`Saugleistung: ${f?.name || option}`);
  c.update(true);
};

// Der Roboter merkt sich die Saugleistung je Modus: Beim Moduswechsel und beim Start kommt sonst die alte zurück.
// Deshalb nach dem Start eine Minute lang nachsehen und die gewählte Stufe bei Bedarf wieder einstellen.
function keepFan(c, want) {
  clearInterval(c._fanKeep);
  if (!want) return;
  const v = c.cfg.vacuum;
  const end = Date.now() + 60000;
  let tries = 0, wait = 0, ok = 0; // ok: Stufe sitzt seit ein paar Sekunden, dann nicht mehr eingreifen
  c._fanKeep = setInterval(() => {
    const s = c.S(v.entity);
    if (Date.now() > end || tries >= 3 || !s) { clearInterval(c._fanKeep); return; }
    if (s.state !== 'cleaning') return;
    if (s.attributes.fan_speed === want) { if (++ok >= 4) clearInterval(c._fanKeep); return; }
    if (Date.now() < wait) return;
    ok = 0;
    tries++; wait = Date.now() + 6000;
    c.call('vacuum', 'set_fan_speed', { entity_id: v.entity, fan_speed: want });
  }, 2000);
}

ACTIONS.vac = async (c, what) => {
  const v = c.cfg.vacuum;
  const s = c.S(v.entity);
  if (!s) { c.toast(PLACEHOLDER); return; }
  if (s.state === 'unavailable') { c.toast('Saugroboter ist gerade nicht erreichbar'); return; }
  if (what === 'pause') { c.call('vacuum', 'pause', { entity_id: v.entity }); c.toast('Pausiert'); return; }
  if (what === 'resume') { c.call('vacuum', 'start', { entity_id: v.entity }); c.toast('Weiter geht’s'); return; }
  if (what === 'dock') { c.call('vacuum', 'return_to_base', { entity_id: v.entity }); c.toast('Fährt zurück zur Station'); return; }
  // Start
  const zone = c.ui.zone;
  if (zone) {
    if (!zone.rect) { c.toast('Erst einen Bereich auf der Karte aufziehen'); return; }
    if (zone.cal !== 'ok') { c.toast(zone.cal === 'busy' ? 'Karte wird noch eingemessen …' : zone.msg); return; }
  }
  // Es gilt die Stufe, die gerade angezeigt wird. Programme bringen ihre eigene mit.
  const prog = !zone && v.presets[c.ui.vacPreset];
  const shown = c.ui.vacWant ?? s.attributes.fan_speed;
  const want = !(prog && (prog.entity || prog.action)) && fanSpeeds(c).some((f) => f.option === shown) ? shown : null;
  const mode = v.modes[c.ui.vacMode ?? -1];
  if (mode?.option && v.mode_entity && c.S(v.mode_entity) && c.S(v.mode_entity).state !== mode.option) {
    await c.call(v.mode_entity.split('.')[0], 'select_option', { entity_id: v.mode_entity, option: mode.option });
  }
  const preset = v.presets[c.ui.vacPreset];
  if (zone) {
    const zc = zoneCfg(c);
    const [d, sv] = zc.service.split('.');
    const size = zoneSize(c, zone.rect);
    // Home Assistant zählt „repeats“ als zusätzliche Durchgänge: 0 = einmal reinigen
    c.call(d, sv, { entity_id: v.entity, ...zoneCoords(c, zone.rect, zone.data), repeats: (zone.reps || 1) - (zc.repeats_from_zero === false ? 0 : 1) });
    c.toast(`Zonenreinigung gestartet${size ? ` · ${nf(size.w, 1)} × ${nf(size.h, 1)} m` : ''}`);
    c.ui.zone = null;
  } else if (preset && (preset.entity || preset.action)) { c.run(preset); c.toast(`${preset.name} gestartet`); }
  else {
    const rooms = vacSelRooms(c);
    const ids = rooms.map((r) => (isNum(r.id) ? Number(r.id) : r.id));
    const sc = v.segment_clean || 'roborock';
    if (!ids.length) c.call('vacuum', 'start', { entity_id: v.entity });
    else if (sc === 'roborock') c.call('vacuum', 'send_command', { entity_id: v.entity, command: 'app_segment_clean', params: [{ segments: ids, repeat: 1 }] });
    else if (sc === 'dreame') c.call('dreame_vacuum', 'vacuum_clean_segment', { entity_id: v.entity, segments: ids });
    else if (typeof sc === 'object' && sc.service) {
      const [d, sv] = sc.service.split('.');
      c.call(d, sv, { entity_id: v.entity, ...(sc.data || {}), [sc.key || 'segments']: ids });
    } else c.call('vacuum', 'start', { entity_id: v.entity });
    c.toast(ids.length ? `Reinigung gestartet · ${rooms.map((r) => r.name).join(', ')}` : 'Reinigung gestartet · ganze Wohnung');
  }
  if (!s.demo) keepFan(c, want);
  c.ui.vacWant = null;
  c.ui.vacSel = []; c.ui.vacPreset = null;
  c.update(true);
};

// ---------------------------------------------------------------- Anmeldung
if (!customElements.get('glass-home-card')) customElements.define('glass-home-card', GlassHomeCard);
window.customCards = window.customCards || [];
if (!window.customCards.some((x) => x.type === 'glass-home-card')) {
  window.customCards.push({ type: 'glass-home-card', name: 'Glass Home', description: 'Wandtablet-Dashboard im Glas-Design, richtet sich aus deinen Bereichen selbst ein', preview: false });
}

// ---------------------------------------------------------------- Raum-Fenster (Tipp auf einen Raum der Startseite)
// Zeigt Licht, Heizung und Geräte eines Raums. Geräte kommen aus dem gleichnamigen Bereich in Home Assistant,
// dazu rooms[].devices; mit rooms[].hide lassen sich einzelne ausblenden.
const ROOM_DOMAINS = ['light', 'media_player', 'vacuum', 'cover', 'fan', 'lock', 'humidifier', 'camera', 'climate', 'switch'];

function areaOf(c, id) {
  const e = c._hass.entities?.[id];
  return e ? e.area_id || c._hass.devices?.[e.device_id]?.area_id || null : null;
}
function roomArea(c, r) {
  if (r.area) return r.area;
  const n = String(r.name || '').toLowerCase();
  const list = Object.values(c._hass.areas || {});
  const a = list.find((x) => x.name.toLowerCase() === n) || (n.length > 2 && list.find((x) => x.name.toLowerCase().startsWith(n)));
  return a ? a.area_id : null;
}

function roomParts(c, r) {
  const area = roomArea(c, r);
  const here = (id) => !!area && areaOf(c, id) === area;
  const hide = new Set(r.hide);
  const heat = climateCards(c).map((k, i) => ({ k, i })).filter(({ k }) => !hide.has(k.climate) && (k.climate === r.climate || here(k.climate)));
  const now = c.cfg.now.map((o, i) => ({ o, i })).filter(({ o }) => o.entity && !['todo', 'calendar', 'ventilation'].includes(o.type) && !hide.has(o.entity) && here(o.entity));
  const used = new Set([...hide, ...c.allLights().map((l) => l.entity), ...climateCards(c).map((k) => k.climate),
    ...c.cfg.now.map((o) => o.entity), ...r.devices.map((d) => d.entity)]);
  const auto = [];
  if (area) {
    const ids = Object.keys(c._hass.entities || {}).filter((id) => ROOM_DOMAINS.includes(id.split('.')[0]) && here(id) && c._hass.states[id]);
    // Hauptgerät je Gerät: Nebenschalter (z. B. Station des Saugroboters, Lautsprecher der Kamera) weglassen
    const main = {};
    for (const id of ids) (main[c._hass.entities[id].device_id] ||= new Set()).add(id.split('.')[0]);
    const vac = new Set(ids.filter((id) => id.startsWith('vacuum.')).map((id) => c._hass.entities[id].platform)); // die Station ist oft ein eigenes Gerät
    for (const id of ids) {
      const e = c._hass.entities[id], dom = id.split('.')[0], m = (e.device_id && main[e.device_id]) || new Set();
      if (used.has(id) || e.hidden || e.entity_category) continue;
      if (dom === 'switch' && ['vacuum', 'media_player', 'camera', 'climate'].some((d) => m.has(d))) continue;
      if (dom === 'switch' && vac.has(e.platform)) continue;
      if (dom === 'media_player' && m.has('camera')) continue;
      auto.push(id);
    }
    auto.sort((x, y) => ROOM_DOMAINS.indexOf(x.split('.')[0]) - ROOM_DOMAINS.indexOf(y.split('.')[0]) || x.localeCompare(y));
  }
  const isCam = (id) => (id || '').startsWith('camera.');
  const camCfg = (id) => c.cfg.cameras.items.find((x) => x.entity === id) || { entity: id };
  return {
    heat, now,
    lights: [...r.lights.filter((l) => !hide.has(l.entity)), ...auto.filter((id) => id.startsWith('light.')).map((entity) => ({ entity }))],
    devices: [...r.devices.filter((d) => !isCam(d.entity)), ...auto.filter((id) => !id.startsWith('light.') && !isCam(id)).map((entity) => ({ entity }))],
    cams: [...r.devices.filter((d) => isCam(d.entity)), ...auto.filter(isCam).map(camCfg)],
  };
}

// „Wohnz. Terrasse“ heißt im Wohnzimmer nur „Terrasse“
const heatName = (c, k, r) => {
  const n = k.name || c.label({ entity: k.climate }), m = /^(\S+?)\.? (.+)$/.exec(n);
  return m && m[1].length > 2 && r.name.toLowerCase().startsWith(m[1].toLowerCase()) ? m[2] : n;
};
function roomHeat(c, { k, i }, single, r) {
  const st = c.S(k.climate), a = st?.attributes || {};
  const pend = c.ui.target?.[k.climate];
  const target = pend ?? (isNum(a.temperature) ? Number(a.temperature) : null);
  const cur = roomTemp(c, k);
  const na = !st || st.state === 'unavailable', off = st?.state === 'off';
  return `<div class="tile hs"><b data-act="info:${k.climate}">${single ? 'Heizung' : esc(heatName(c, k, r))}${cur !== null ? `<em>${nf(cur, 1)}°</em>` : ''}${!off && isHeating(c, k) ? ic('flame', 'fl') : ''}</b>
    ${na ? '<span class="hx">Nicht erreichbar</span>' : off ? `<span class="hx">Aus</span><button class="pw" data-act="climpower:${i}:on">${ic('power')}</button>`
      : `<button class="rb" data-act="temp:${i}:-1">${ic('minus')}</button><span class="set${pend !== undefined ? ' pend' : ''}">${target !== null ? nf(target, 1) + '°' : '–'}</span><button class="rb" data-act="temp:${i}:1">${ic('plus')}</button>`}</div>`;
}

function roomCam(c, o) {
  const u = camUrl(c, o);
  const act = c.cfg.pages.some((p) => p.id === 'cameras') ? 'nav:cameras' : 'info:' + o.entity;
  return `<div class="tile rcam" data-act="${act}">${u ? `<img src="${esc(u)}" alt="">` : ''}<b>${esc(c.label(o))}</b></div>`;
}

function roomSheet(c) {
  const r = c.ui.room == null ? null : c.cfg.rooms[c.ui.room];
  if (!r) return '<div id="sheet"></div>';
  const p = roomParts(c, r);
  // auch Geräte beobachten, die nicht in der Konfiguration stehen
  for (const o of [...p.lights, ...p.devices, ...p.cams]) if (o.entity && !c._watch.includes(o.entity)) c._watch.push(o.entity);
  const t = roomTemp(c, r), hum = c.num(r.humidity), wins = openWindows(c, r);
  const lights = p.lights.length ? `<div class="lg">${p.lights.map((l) => lightTile(c, l)).join('')}</div>` : '';
  const side = p.heat.map((h) => roomHeat(c, h, p.heat.length === 1, r)).join('')
    + p.now.map(({ o, i }) => nowItem(c, o, i)).join('')
    + p.devices.map((o) => nowItem(c, o, -1)).join('')
    + (p.cams.length ? `<div class="rcams">${p.cams.map((o) => roomCam(c, o)).join('')}</div>` : '');
  const two = lights && side;
  return `<div id="sheet" class="open${c.ui.roomOut ? ' out' : ''}"><div class="dim" data-act="roomclose"></div>
    <section class="sheet${two ? '' : ' one'}">
      <div class="shh"><b>${esc(r.name)}</b>${t !== null ? `<span>${nf(t, 1)}°</span>` : ''}${hum !== null ? `<span>${ic('drop')}${nf(hum, 0)} %</span>` : ''}${wins.length ? `<span class="wo">${ic('window')}offen</span>` : ''}
        <button class="rb" data-act="roomclose">${ic('x')}</button></div>
      <div class="shb">${lights ? `<div class="shc scroll">${lights}</div>` : ''}${side ? `<div class="shc scroll">${side}</div>` : ''}${lights || side ? '' : '<div class="empty">Diesem Raum sind noch keine Geräte zugeordnet.</div>'}</div>
    </section></div>`;
}

ACTIONS.room = (c, i) => {
  if (!c.cfg.rooms[+i]) return;
  clearTimeout(c._roomT);
  c.ui.roomOut = false;
  c.ui.room = +i;
  c.update(true);
};
ACTIONS.roomclose = (c) => {
  if (c.ui.room == null || c.ui.roomOut) return;
  c.ui.roomOut = true;
  c.update(true);
  clearTimeout(c._roomT);
  c._roomT = setTimeout(() => { c.ui.room = null; c.ui.roomOut = false; c.update(true); }, 170);
};

// ---------------------------------------------------------------- Verlauf zum Anfassen
// Ein Finger oder die Maus darüber: Wert und Uhrzeit. Zwei Finger, kurz halten und ziehen oder mit der Maus ziehen: Bereich markieren, beim Loslassen wird er groß.
// Im Ausschnitt zoomen und schieben zwei Finger wie auf einer Karte. Doppelt tippen oder „Zurücksetzen“ zeigt wieder alles.
// energy.graph: leiste (Standard) | schlicht | gross
const VL_ART = { schlicht: 'Schlicht', leiste: 'Mit Leiste', gross: 'Groß' };
const VL_MIN = 6e4, VL_TAG = 864e5, VL_TICK = [5, 10, 15, 30, 60, 120, 180, 240, 360, 720, 1440, 2880, 7200, 10080].map((x) => x * VL_MIN);

// Zustand je Zeitspanne: win = Ausschnitt, mark = markierter Bereich, at = Stelle unter dem Finger
function vlS(c, key) {
  if (c.ui.vl?.key !== key) c.ui.vl = { key, win: null, mark: null, at: null };
  return c.ui.vl;
}
const vlWin = (s, S) => s.win || [S.t0, S.t1];
const vlBusy = (c) => !!c._vlP?.size || Date.now() - (c._vlRad || 0) < 350;
const vlNah = (p, t) => { let a = 0, b = p.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (p[m][0] < t) a = m; else b = m; } return p.length && Math.abs(p[a][0] - t) <= Math.abs(p[b][0] - t) ? a : b; };
const vlHoch = (v) => { const e = 10 ** Math.floor(Math.log10(v)); return [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].map((x) => x * e).find((x) => x >= v * 0.999); };

// S: { key, W, H, t0, t1, bis, eng: kleinster Ausschnitt, raster(a, b): Schritt beim Markieren, linien(a, b) → [{ p: [[t, v]], c, dash }], punkt(t, a, b), bereich(a, b), ruhe(), skala(v), strich(t, Schritt, Ausschnitt?), max?, min?, art }
function vlHtml(c, S) {
  c._vl = S;
  return `<div class="vl ${S.art}" data-vl>${vlInner(c, S)}</div>`;
}
function vlInner(c, S) {
  const s = vlS(c, S.key), { W, H } = S, B = H - 22, [a, b] = vlWin(s, S), X = (t) => ((t - a) / (b - a)) * W, f = (v) => v.toFixed(1), tx = (x, t, k = 'middle') => `<text x="${f(x)}" y="${H - 3}" text-anchor="${k}">${t}</text>`;
  const k = s.at !== null ? S.punkt(s.at, a, b) : s.mark ? S.bereich(...s.mark) : s.win ? S.bereich(a, b) : S.ruhe?.();
  const kn = (act, i, n, t = '') => `<button class="${t ? 'mt' : ''}" data-act="${act}" aria-label="${n}">${ic(i)}${t}</button>`;
  const kopf = `<div class="vlk"><strong>${k ? k.v : ''}</strong>${k ? `<span>${k.t}</span>${k.z ? `<em>${k.z}</em>` : ''}` : ''}<div class="vlb">${s.win ? `${kn('vlgeh:-1', 'left', 'Früher')}${kn('vlgeh:1', 'right', 'Später')}${kn('vlall', 'x', 'Zurücksetzen', 'Zurücksetzen')}` : ''}</div></div>`;
  let g = '', dot = '';
  {
    const l = S.linien(a, b).map((o) => ({ ...o, p: o.p.filter((p, i) => (o.p[i + 1]?.[0] ?? p[0]) >= a && (o.p[i - 1]?.[0] ?? p[0]) <= b) })), sicht = l.flatMap((o) => o.p.filter((p) => p[0] >= a && p[0] <= b).map((p) => p[1]));
    const mx = S.max || vlHoch(Math.max(S.min || 0.01, ...sicht)), Y = (v) => B - 1 - clamp(v / mx, 0, 1) * (B - 16);
    g += [1, 0.5].map((q) => `<path class="gi" d="M0 ${f(Y(mx * q))}H${W}"/><text class="ach" x="${W}" y="${f(Y(mx * q) - 4)}" text-anchor="end">${S.skala(mx * q)}</text>`).join('');
    const zug = l.map((o) => { if (o.p.length < 2) return ''; const d = o.p.map(([t, v], i) => `${i ? 'L' : 'M'}${f(X(t))} ${f(Y(v))}`).join(''); return o.dash ? `<path class="da" d="${d}"/>` : `<path d="${d}L${f(X(o.p.at(-1)[0]))} ${B}L${f(X(o.p[0][0]))} ${B}Z" fill="${o.c}" fill-opacity=".2"/><path class="li" d="${d}" stroke="${o.c}"/>`; }).join('');
    const x = s.at !== null ? clamp(X(s.at), 0, W) : W, kl = (id, x0, x1) => `<clipPath id="${id}"><rect x="${f(x0)}" y="-8" width="${f(Math.max(0, x1 - x0))}" height="${H}"/></clipPath>`;
    g += `<defs>${kl('vl1', 0, x)}${kl('vl2', x, W)}</defs>`;
    if (s.mark) { const m0 = clamp(X(s.mark[0]), 0, W), m1 = clamp(X(s.mark[1]), 0, W); g += `<rect class="ma" x="${f(m0)}" y="0" width="${f(m1 - m0)}" height="${B}"/><path class="mr" d="M${f(m0)} 0V${B}M${f(m1)} 0V${B}"/>`; }
    g += `<g clip-path="url(#vl1)">${zug}</g>${s.at !== null ? `<g clip-path="url(#vl2)" opacity=".3">${zug}</g>` : ''}`;
    if (s.at !== null) { dot = `<path class="cu" d="M${f(x)} 0V${B}"/>`; for (const o of l) if (o.p.length && !o.dash) { const p = o.p[vlNah(o.p, s.at)]; dot += `<circle cx="${f(x)}" cy="${f(Y(p[1]))}" r="6.5" fill="#fff" stroke="${o.c}" stroke-width="3"/>`; } }
    else { const p = l.at(-1)?.p.at(-1); if (p && p[0] >= a && p[0] <= b && vlGrenze(S) <= b) dot = `<circle cx="${f(X(p[0]))}" cy="${f(Y(p[1]))}" r="6" fill="#fff"/>`; }
    const st = VL_TICK.find((q) => q >= (S.tick || 0) && (b - a) / q <= (W > 800 ? 9 : 7)) || VL_TICK.at(-1), mitte = st >= VL_TAG ? VL_TAG / 2 : 0; // ganze Tage stehen mittig unter ihrem Tag
    for (let t = S.t0 + Math.ceil((a - S.t0) / st) * st; t + mitte <= b + 1; t += st) { const xx = X(t + mitte); g += tx(xx, S.strich(t + mitte, st, !!s.win), xx < 14 ? 'start' : xx > W - 14 ? 'end' : 'middle'); }
  }
  return `${kopf}<div class="vlp"><svg class="ecv" viewBox="0 0 ${W} ${H}"><path d="M0 ${B}H${W}" stroke="#fff" stroke-opacity=".28"/>${g}${dot}</svg></div>${S.art !== 'schlicht' ? vlLeiste(s, S, a, b) : ''}`;
}
// Der ganze Tag im Kleinen, darauf der Ausschnitt mit zwei Griffen
function vlLeiste(s, S, a, b) {
  const q = (t) => ((t - S.t0) / (S.t1 - S.t0)) * 100, l = S.linien(S.t0, S.t1).filter((o) => !o.dash), mx = Math.max(0.01, S.max || 0, ...l.flatMap((o) => o.p.map((p) => p[1])));
  const d = l.map((o) => (o.p.length < 2 ? '' : `<path d="${o.p.map(([t, v], i) => `${i ? 'L' : 'M'}${q(t).toFixed(2)} ${(30 - (v / mx) * 26).toFixed(1)}`).join('')}L${q(o.p.at(-1)[0]).toFixed(2)} 30L${q(o.p[0][0]).toFixed(2)} 30Z" fill="${o.c}"/>`)).join('');
  return `<div class="vls"><svg viewBox="0 0 100 30" preserveAspectRatio="none">${d}</svg><i style="left:0;width:${q(a).toFixed(2)}%"></i><i style="right:0;width:${(100 - q(b)).toFixed(2)}%"></i><b style="left:${q(a).toFixed(2)}%;width:${(q(b) - q(a)).toFixed(2)}%"></b></div>`;
}

// ---------- Bedienung. Gezeichnet wird dabei nur der Graph, nicht die ganze Seite
function vlNeu(c) {
  const el = c._sheet?.querySelector('[data-vl]');
  if (!el || !c._vl) return;
  const n = el.cloneNode(false);
  n.innerHTML = vlInner(c, c._vl);
  morph(el, n);
}
const vlGrenze = (S) => Math.min(S.t1, S.bis ?? S.t1);
function vlT(c, S, e, sel = '.vlp') {
  const el = c._sheet.querySelector(`[data-vl] ${sel}`), [a, b] = sel === '.vls' ? [S.t0, S.t1] : vlWin(vlS(c, S.key), S);
  return a + c._frac(el, e).x * (b - a);
}
function vlMark(c, S, x, y) {
  const s = vlS(c, S.key), [a, b] = vlWin(s, S), r = S.raster(a, b), lo = Math.min(x, y), hi = Math.max(x, y), g = vlGrenze(S);
  s.mark = r >= VL_TAG ? [S.t0 + Math.floor((clamp(lo, a, S.t1 - 1) - S.t0) / r) * r, S.t0 + Math.ceil((clamp(hi, a + 1, S.t1) - S.t0) / r) * r] : [S.t0 + Math.round((clamp(lo, a, g) - S.t0) / r) * r, S.t0 + Math.round((clamp(hi, a, g) - S.t0) / r) * r];
}
function vlFenster(S, a, b) {
  const w = clamp(b - a, S.eng, S.t1 - S.t0), x = clamp(a, S.t0, S.t1 - w);
  return w >= (S.t1 - S.t0) * 0.98 ? null : [x, x + w];
}
function vlDown(c, e) {
  const S = c._vl, el = S && e.target.closest?.('[data-vl]'), wo = el && e.target.closest('.vlp,.vls');
  if (!wo) return false;
  if (e.pointerType === 'mouse' && e.button) return true;
  const s = vlS(c, S.key), P = (c._vlP ||= new Map());
  try { el.setPointerCapture(e.pointerId); } catch (_) { /* egal */ }
  if (wo.classList.contains('vls')) {
    const t = vlT(c, S, e, '.vls'), [a, b] = vlWin(s, S), rand = (S.t1 - S.t0) * 0.035;
    P.set(e.pointerId, t);
    c._vlG = { m: Math.abs(t - a) < rand ? 'links' : Math.abs(t - b) < rand ? 'rechts' : s.win && t > a && t < b ? 'schieben' : 'neu', t, a, b };
    return true;
  }
  const t = vlT(c, S, e);
  P.set(e.pointerId, t);
  if (P.size === 2) {
    clearTimeout(c._vlH); c._vlTap = null; s.at = s.mark = null;
    if (s.win) c._vlG = { m: 'kneif', ids: [...P.keys()], t: [...P.values()], f: [...P.values()].map((x) => (x - s.win[0]) / (s.win[1] - s.win[0])) };
    else { c._vlG = { m: 'zwei' }; vlMark(c, S, ...P.values()); }
    vlNeu(c);
    return true;
  }
  if (P.size > 2) return true;
  const maus = e.pointerType === 'mouse', jetzt = Date.now();
  if (c._vlTap && jetzt - c._vlTap.z < 320 && Math.hypot(e.clientX - c._vlTap.x, e.clientY - c._vlTap.y) < 24) { s.win = s.mark = null; c._vlTap = null; }
  else c._vlTap = { z: jetzt, x: e.clientX, y: e.clientY };
  const g = (c._vlG = { m: maus ? 'maus' : 'fahren', t, x: e.clientX, y: e.clientY });
  s.at = Math.min(t, vlGrenze(S));
  clearTimeout(c._vlH);
  if (!maus) c._vlH = setTimeout(() => { if (c._vlG === g && !g.weit) { g.m = 'mark'; s.at = null; c.haptic('medium'); vlMark(c, S, g.t, g.t); vlNeu(c); } }, 380);
  vlNeu(c);
  return true;
}
function vlMove(c, e) {
  const S = c._vl; if (!S) return false;
  const s = vlS(c, S.key), P = c._vlP, g = c._vlG;
  if (!P?.has(e.pointerId)) { // Maus ohne Taste: nur ablesen
    if (e.pointerType !== 'mouse' || P?.size) return false;
    const drin = !!e.target.closest?.('[data-vl] .vlp');
    if (drin) { s.at = Math.min(vlT(c, S, e), vlGrenze(S)); vlNeu(c); } else if (s.at !== null) { s.at = null; vlNeu(c); }
    return drin;
  }
  if (['links', 'rechts', 'schieben', 'neu'].includes(g?.m)) {
    const t = vlT(c, S, e, '.vls'), d = t - g.t, min = S.eng;
    s.mark = null;
    if (g.m === 'neu') { if (Math.abs(d) > min) s.win = vlFenster(S, Math.min(t, g.t), Math.max(t, g.t)); }
    else s.win = g.m === 'links' ? vlFenster(S, Math.min(t, g.b - min), g.b) : g.m === 'rechts' ? vlFenster(S, g.a, Math.max(t, g.a + min)) : vlFenster(S, g.a + d, g.b + d);
    vlNeu(c);
    return true;
  }
  if (g?.m === 'kneif') { // die beiden Stellen bleiben unter den Fingern
    const i = g.ids.indexOf(e.pointerId); if (i < 0) return true;
    g.f[i] = c._frac(c._sheet.querySelector('[data-vl] .vlp'), e).x;
    const d = g.f[1] - g.f[0], w = (g.t[1] - g.t[0]) / d;
    if (Math.abs(d) > 0.02 && w > 0) { s.win = vlFenster(S, g.t[0] - g.f[0] * w, g.t[0] + (1 - g.f[0]) * w); vlNeu(c); }
    return true;
  }
  const t = vlT(c, S, e);
  P.set(e.pointerId, t);
  if (!g || g.m === 'fertig') return true;
  if (g.m === 'zwei') { if (P.size > 1) vlMark(c, S, ...P.values()); }
  else {
    if (Math.hypot(e.clientX - g.x, e.clientY - g.y) > 7) { if (!g.weit) { g.weit = true; c._vlTap = null; } if (g.m === 'maus') g.m = 'mark'; }
    if (g.m === 'mark') { s.at = null; vlMark(c, S, g.t, t); } else s.at = Math.min(t, vlGrenze(S));
  }
  vlNeu(c);
  return true;
}
function vlUp(c, e) {
  const P = c._vlP, S = c._vl;
  if (!P?.has(e.pointerId)) return false;
  P.delete(e.pointerId);
  clearTimeout(c._vlH);
  const g = c._vlG;
  if (g?.m === 'zwei' || g?.m === 'kneif') c._vlG = { m: 'fertig' };
  if (P.size) return true;
  c._vlG = null;
  if (!S) return true;
  const s = vlS(c, S.key);
  if (e.pointerType !== 'mouse' || g?.m === 'mark') s.at = null;
  if (s.mark) { // Markiertes gleich groß zeigen; ein Zucken zählt nicht
    const [a, b] = vlWin(s, S), [x, y] = s.mark, m = (x + y) / 2, h = Math.max(y - x, S.eng) / 2;
    if (y - x > (b - a) * 0.015) s.win = vlFenster(S, m - h, m + h);
    s.mark = null;
  }
  c.update(true); // erst jetzt feinere Werte für den Ausschnitt holen
  return true;
}
// Mausrad: vergrößern um die Stelle unter dem Zeiger, seitlich oder mit Umschalttaste verschieben
function vlWheel(c, e) {
  const S = c._vl;
  if (!S || !e.target.closest?.('[data-vl]')) return;
  e.preventDefault();
  const s = vlS(c, S.key), [a, b] = vlWin(s, S), t = vlT(c, S, e), q = e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY), d = (e.deltaX || e.deltaY) * (b - a) / 900, k = e.deltaY > 0 ? 1.2 : 1 / 1.2;
  s.win = q ? (s.win ? vlFenster(S, a + d, b + d) : null) : vlFenster(S, t - (t - a) * k, t + (b - t) * k);
  s.mark = null;
  c._vlRad = Date.now();
  clearTimeout(c._vlW); c._vlW = setTimeout(() => c.update(true), 400);
  vlNeu(c);
}
ACTIONS.vlall = (c) => { if (c.ui.vl) c.ui.vl.win = c.ui.vl.mark = null; c.update(true); };
ACTIONS.vlgeh = (c, n) => { const S = c._vl, s = S && vlS(c, S.key); if (!s?.win) return; const d = (s.win[1] - s.win[0]) * 0.6 * Number(n); s.win = vlFenster(S, s.win[0] + d, s.win[1] + d); c.update(true); };

// Einzelne Messwerte eines Sensors für einen kleinen Ausschnitt, gemittelt auf die Breite des Graphen
async function vlRoh(c, id, a, b, f) {
  const e = Math.min(b, Date.now()), r = await c._hass.callWS({ type: 'history/history_during_period', start_time: new Date(a).toISOString(), end_time: new Date(e).toISOString(), entity_ids: [id], minimal_response: true, no_attributes: true, significant_changes_only: false });
  const l = (r?.[id] || []).filter((x) => isNum(x.s)).map((x) => [Math.max(a, (x.lu ?? x.lc) * 1000), f(Number(x.s))]), br = Math.max(1, (b - a) / 500), m = new Map();
  for (const [t, v] of l) { const k = Math.floor((t - a) / br), o = m.get(k) || [0, 0, 0]; m.set(k, [o[0] + t, o[1] + v, o[2] + 1]); }
  const p = [...m.values()].map(([t, v, n]) => [t / n, v / n]);
  if (p.length) p.push([e, l.at(-1)[1]]);
  return p;
}

// ---------------------------------------------------------------- Energie: weitere Hausdesigns
// energy.house: landhaus (steht in der Szene, Standard) | einfamilienhaus | klassisch | modern | stadthaus
// Maße wie beim Landhaus: Boden bei y 680, Maßstab 0,4. Zwischen x 260 und 980 muss Wand stehen, dort kommen die Leitungen an.
// w Fenster, li Lichtschein [x, y, r], hit [x, Breite] antippbar, pill Ort des Hauswerts, sol Beginn der Solarleitung (20/60 daneben), chim Rauch,
// xm Weihnachten: Ketten [x0, y0, x1, y1, Durchhang], bogen [x, y, Breite], sterne [x, y, r]
const HAUS_NAMEN = { landhaus: 'Landhaus', einfamilienhaus: 'Einfamilienhaus', klassisch: 'Klassisch', modern: 'Modern', stadthaus: 'Stadthaus' };
const EnHaus = ({ R, fen, bank, pvGrid }) => {
const grad = (id, a, b, quer) => `<linearGradient id="${id}" x1="0" y1="0" x2="${quer ? 1 : 0}" y2="${quer ? 0 : 1}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const schatten = (x, y, w, h, o = 0.2) => R(x, y, w, h, '#0d1a3a', `opacity="${o}"`);
const glanz = (l) => l.map(([x, y, w, h]) => { const b = Math.min(w, h * 1.3), k = b * 0.5; return `<path d="M${x + 9} ${y + h - 6}l${k}-${h - 12}h${b * 0.2}l-${k} ${h - 12}z" fill="#fff" opacity=".26"/>`; }).join('');
const H = (o) => ({ s: 0.4, cx: 599, base: 680, px: 600, ...o });

// ---------- Einfamilienhaus: weißer Putz, schlichtes Satteldach mit Dachfenstern, Terrassentür
const FA = [[190, 508, 130, 96, 1], [390, 508, 90, 96], [738, 508, 270, 150, 2]], FD = [[212, 214, 74, 100], [392, 214, 74, 100]];
const FR = 'M124 130H1076L1112 436H88Z', fx = (u, y) => 600 + u * (476 + ((y - 130) / 306) * 36);
const einfamilienhaus = H({ top: 126, hit: [84, 1032], pill: 432, sol: [1032, 246], chim: [545, 66],
  li: [[255, 556, 75], [435, 556, 65], [873, 580, 90], [249, 264, 50], [429, 264, 50]],
  xm: { ketten: [[90, 446, 1110, 446]], bogen: [255, 596, 90], sterne: [[435, 552, 24], [783, 560, 24]] },
  win: (f) => FA.map(([x, y, w, h, t]) => fen(x, y, w, h, '#59616f', f, t)).join('') + FD.map(([x, y, w, h]) => fen(x, y, w, h, '#3a3432', f)).join(''),
  body: (pv) => `<defs>${grad('efw', '#fefefd', '#dcdfe4')}${grad('efd', '#80604f', '#5d4336')}${grad('efh', '#c08a5a', '#99663d')}</defs>
    ${R(524, 70, 42, 74, '#7a5344')}${R(518, 64, 54, 10, '#4b362c', 'rx="3"')}<rect class="snw" x="518" y="56" width="54" height="11" rx="5"/>
    ${R(130, 420, 940, 260, 'url(#efw)')}${R(130, 658, 940, 22, '#8d929c')}${schatten(130, 440, 940, 18)}
    <path d="${FR}" fill="url(#efd)"/><path d="${Array.from({ length: 12 }, (_, i) => 153 + i * 23.5).map((y) => `M${fx(-1, y).toFixed(0)} ${y}H${fx(1, y).toFixed(0)}`).join('')}${Array.from({ length: 29 }, (_, i) => -0.933 + i * 0.0667).map((u) => `M${fx(u, 130).toFixed(0)} 130L${fx(u, 436).toFixed(0)} 436`).join('')}" stroke="#fff" stroke-opacity=".08" stroke-width="2.2" fill="none"/><path class="reif" d="${FR}"/>
    ${pv ? pvGrid((u, v) => { const y = 168 + v * 172; return [fx(0.06 + u * 0.84, y), y]; }, 6, 2) : ''}<path class="snw nur" d="${FR}"/>
    <path d="M124 130L88 436M1076 130L1112 436" stroke="#f4f5f7" stroke-width="8"/>${R(118, 124, 964, 10, '#4b362c', 'rx="4"')}${R(80, 432, 1040, 11, '#f4f5f7', 'rx="4"')}${R(1050, 443, 8, 215, '#c3c8d1')}
    ${einfamilienhaus.win('url(#gl)')}${bank(190, 608, 130)}${bank(390, 608, 90)}
    ${R(538, 500, 146, 158, 'url(#efh)')}<path d="M650 500V658M662 500V658M674 500V658" stroke="#5e3a1f" stroke-opacity=".38" stroke-width="2.4"/>${R(546, 508, 94, 150, '#3d4756')}${R(560, 524, 18, 118, 'url(#gl)', 'rx="2"')}${R(624, 560, 6, 48, '#e7ecf5', 'rx="3"')}
    ${R(522, 488, 178, 11, '#3d4756', 'rx="2"')}<rect class="snw" x="522" y="480" width="178" height="10" rx="4"/>${schatten(538, 499, 146, 8)}
    <path d="M530 658H692L702 680H520Z" fill="#c9cdd5"/><path d="M724 658H1022L1036 680H710Z" fill="#c2a27e"/><path d="M718 668H1029" stroke="#8b6c4b" stroke-width="2.4"/>
    ${glanz([...FA, ...FD])}${EnKulisse.zapfen(88, 1112, 443)}` });

// ---------- Klassisch: Putz, rotes Ziegeldach, Giebel in der Mitte, Fensterläden
const KL = [172, 330, 770, 928].flatMap((x) => [[x, 332, 90, 88, 1], [x, 524, 90, 96, 1]]);
const KG = [[520, 330, 68, 88], [612, 330, 68, 88]];
const kx = (u, y) => 600 + u * (390 + ((y - 70) / 240) * 130), kf = (a, b) => (u, v) => { const y = 112 + v * 156; return [kx(a + (b - a) * u, y), y]; };
const KD = 'M210 70H990L1120 310H80Z';
const klassisch = H({ top: 66, hit: [80, 1040], pill: 470, sol: [1006, 245], chim: [835, 14],
  li: [[296, 376, 65], [296, 572, 75], [600, 374, 70], [894, 376, 65], [894, 572, 75]],
  xm: { ketten: [[84, 320, 474, 320], [726, 320, 1116, 320], [474, 312, 600, 158, 2], [600, 158, 726, 312, 2]], bogen: [973, 612, 62], sterne: [[554, 372, 21], [646, 372, 21]] },
  win: (f) => [...KL, ...KG].map(([x, y, w, h, t]) => fen(x, y, w, h, '#fffdf8', f, t)).join('') + `<circle cx="600" cy="244" r="20" fill="${f}" stroke="#fffdf8" stroke-width="5"/>`,
  body: (pv) => `<defs>${grad('klw', '#fdf6e6', '#e6d6b8')}${grad('kld', '#c4614a', '#93402f')}</defs>
    ${R(812, 18, 46, 74, '#a5533f')}${R(806, 12, 58, 10, '#7f3b2c', 'rx="3"')}<rect class="snw" x="806" y="4" width="58" height="11" rx="5"/>
    ${R(130, 300, 940, 380, 'url(#klw)')}${R(130, 656, 940, 24, '#a99c88')}${schatten(130, 314, 940, 20)}
    <path d="${KD}" fill="url(#kld)"/><path d="${[94, 118, 142, 166, 190, 214, 238, 262, 286].map((y) => `M${kx(-1, y).toFixed(0)} ${y}H${kx(1, y).toFixed(0)}`).join('')}${Array.from({ length: 23 }, (_, i) => -0.92 + i * 0.0836).map((u) => `M${kx(u, 70).toFixed(0)} 70L${kx(u, 310).toFixed(0)} 310`).join('')}" stroke="#4d1c12" stroke-opacity=".2" stroke-width="2.2" fill="none"/><path class="reif" d="${KD}"/>
    ${pv ? pvGrid(kf(-0.88, -0.36), 3, 2) + pvGrid(kf(0.36, 0.88), 3, 2) : ''}<path class="snw nur" d="${KD}"/>
    ${R(202, 64, 796, 10, '#7f3b2c', 'rx="4"')}${R(74, 306, 1052, 11, '#fffdf8', 'rx="4"')}
    <path d="M470 326L600 166 730 326Z" fill="#4d1c12" opacity=".28"/><path d="M490 456V304L600 170 710 304V456Z" fill="url(#klw)"/><path d="M490 334V304L600 170 710 304V334L600 200Z" fill="#0d1a3a" opacity=".14"/>
    <path d="M600 148L738 316 722 328 600 178 478 328 462 316Z" fill="#a34a37"/><path class="snw" d="M600 144L738 312 726 318 600 164 474 318 462 312Z"/>
    ${klassisch.win('url(#gl)')}${KL.map(([x, y, w, h]) => [x - 30, x + w + 4].map((a) => R(a, y - 2, 26, h + 4, '#4f7f78', 'rx="2"') + `<path d="${Array.from({ length: 7 }, (_, i) => `M${a + 5} ${y + 10 + i * ((h - 18) / 6)}h16`).join('')}" stroke="#2f5650" stroke-width="2.4"/>`).join('') + R(x - 5, y + h + 3, w + 10, 7, '#fffdf8', 'rx="2"')).join('')}${bank(520, 421, 160)}
    ${R(542, 522, 116, 136, '#fffdf8', 'rx="3"')}${R(551, 531, 98, 127, '#3f6f69')}${R(566, 545, 68, 40, 'url(#gl)', 'rx="3"')}${R(566, 598, 68, 46, '#356059', 'rx="3"')}<circle cx="640" cy="594" r="4" fill="#f1d58a"/><path d="M532 656H668L678 680H522Z" fill="#cfc6b6"/><path d="M527 668H673" stroke="#a99c88" stroke-width="3"/>
    ${glanz([...KL, ...KG])}${EnKulisse.zapfen(80, 462, 317)}${EnKulisse.zapfen(738, 1120, 317)}` });

// ---------- Modern: zwei versetzte Kuben, Flachdach, Holz und viel Glas
const MO = [[366, 270, 230, 118, 2], [908, 270, 140, 118, 1], [452, 500, 380, 158, 3], [168, 520, 200, 76, 1]];
const modern = H({ top: 160, hit: [96, 1014], pill: 446, sol: [1022, 246], chim: [340, 152],
  li: [[481, 330, 85], [978, 330, 70], [642, 560, 85], [268, 558, 62]],
  xm: { ketten: [[306, 240, 1104, 240], [100, 448, 296, 448]], bogen: [268, 586, 100], sterne: [[424, 326, 24], [538, 326, 24]] },
  win: (f) => MO.map(([x, y, w, h, t]) => fen(x, y, w, h, '#2b3447', f, t)).join(''),
  body: (pv) => `<defs>${grad('mow', '#fbfcff', '#d6dfec')}${grad('moa', '#56627a', '#3d475c')}${grad('moh', '#c08a5a', '#99663d')}</defs>
    ${R(332, 160, 17, 66, '#a9b4c6')}${R(326, 154, 29, 9, '#7f8ba1', 'rx="3"')}<rect class="snw" x="326" y="147" width="29" height="9" rx="4"/>
    ${pv ? Array.from({ length: 6 }, (_, i) => { const x = 392 + i * 106; return `<path d="M${x + 12} 206V224M${x + 82} 206V224" stroke="#7f8ba1" stroke-width="4"/>` + pvGrid((u, v) => [x + u * 94 + (1 - v) * 7, 164 + v * 46], 2, 1); }).join('') + '<path class="snw nur" d="M396 160H1026V169H396Z"/>' : ''}
    ${R(110, 440, 890, 240, 'url(#moa)')}${R(110, 660, 890, 20, '#2b3447')}${schatten(300, 440, 700, 34, 0.32)}
    ${R(300, 226, 800, 214, 'url(#mow)')}${R(300, 226, 10, 214, '#fff')}${R(626, 256, 252, 184, 'url(#moh)')}<path d="${Array.from({ length: 13 }, (_, i) => `M${645 + i * 18} 256V440`).join('')}" stroke="#5e3a1f" stroke-opacity=".38" stroke-width="2.6"/>
    ${R(292, 222, 816, 14, '#2b3447', 'rx="3"')}<rect class="snw" x="292" y="213" width="816" height="12" rx="5"/>${R(300, 432, 800, 10, '#b3c0d4')}
    ${R(100, 436, 200, 10, '#2b3447', 'rx="2"')}<rect class="snw" x="100" y="428" width="200" height="10" rx="4"/>${R(112, 374, 184, 60, '#a9d2f5', 'opacity=".42"')}<path d="M110 374H298M112 374V438M204 374V438" stroke="#2b3447" stroke-width="5"/>
    ${R(1080, 440, 9, 240, '#2b3447')}${modern.win('url(#gl)')}
    ${R(872, 496, 100, 164, '#2b3447')}${R(880, 504, 84, 156, 'url(#moh)')}${R(892, 518, 14, 128, 'url(#gl)', 'rx="2"')}${R(944, 562, 6, 48, '#e7ecf5', 'rx="3"')}
    <path d="M438 660H984L996 680H426Z" fill="#c9d2e2"/>${glanz(MO)}${EnKulisse.zapfen(310, 1100, 236)}${EnKulisse.zapfen(104, 290, 446)}` });

// ---------- Stadthaus: Klinker, drei Etagen, Mansarddach mit Gauben
const SX = [270, 420, 570, 720, 870], SF = SX.flatMap((x) => [[x, 214, 90, 104, 1], [x, 368, 90, 104, 1]]), SE = [[270, 536, 240, 96, 2], [720, 536, 240, 96, 2]], SG = [345, 615, 885].map((x) => [x - 32, 62, 64, 72]);
const SD = 'M276 26H954L1000 164H230Z';
const stadthaus = H({ top: -20, hit: [225, 780], px: 615, pill: 170, sol: [930, 66], chim: [327, -56],
  li: [[390, 266, 85], [840, 266, 85], [615, 420, 85], [390, 582, 90], [840, 582, 90], [615, 100, 60]],
  xm: { ketten: [[228, 180, 1002, 180], [244, 512, 986, 512]], bogen: [390, 624, 110], sterne: [[345, 98, 19], [885, 98, 19]] },
  win: (f) => [...SF, ...SE].map(([x, y, w, h, t]) => fen(x, y, w, h, '#f7f3ea', f, t)).join('') + SG.map(([x, y, w, h]) => fen(x, y, w, h, '#f7f3ea', f, 1)).join('')
    + [420, 720].flatMap((x) => [214, 368].map((y) => `<path d="M${x - 8} ${y + 62}h106M${x - 8} ${y + 106}h106${Array.from({ length: 9 }, (_, i) => `M${x - 7 + i * 13} ${y + 62}v44`).join('')}" stroke="#28334f" stroke-width="3.4" fill="none"/>`)).join(''),
  body: (pv) => `<defs>${grad('stk', '#c27058', '#9c4f3d')}${grad('sts', '#f3eee3', '#d3cab9')}${grad('std', '#566382', '#3b4763')}</defs>
    ${R(302, -50, 50, 90, '#a5583f')}${R(295, -56, 64, 11, '#7d3f2d', 'rx="3"')}<rect class="snw" x="295" y="-64" width="64" height="11" rx="5"/>
    ${pv ? pvGrid((u, v) => [400 + u * 510 + (1 - v) * 10, -20 + v * 42], 7, 1) + '<path d="M420 20V30M650 20V30M890 20V30" stroke="#7f8ba1" stroke-width="5"/><path class="snw nur" d="M410-24H920V-15H410Z"/>' : ''}
    ${R(240, 160, 750, 360, 'url(#stk)')}<path d="${Array.from({ length: 21 }, (_, i) => `M240 ${184 + i * 16}H990`).join('')}" stroke="#f3d9c8" stroke-opacity=".17" stroke-width="2"/><path d="${Array.from({ length: 21 }, (_, i) => Array.from({ length: 19 }, (_, j) => `M${254 + j * 40 + (i % 2) * 20} ${184 + i * 16}v-16`).join('')).join('')}" stroke="#f3d9c8" stroke-opacity=".12" stroke-width="2"/>
    ${R(240, 512, 750, 168, 'url(#sts)')}${R(240, 656, 750, 24, '#8d8779')}${R(232, 506, 766, 13, '#f7f3ea', 'rx="3"')}${schatten(240, 519, 750, 8, 0.15)}${R(236, 342, 758, 8, '#e9dccb')}
    <path d="${SD}" fill="url(#std)"/><path d="M269 49H962M261 72H969M253 95H977M246 118H985M238 141H992" stroke="#fff" stroke-opacity=".09" stroke-width="2.2"/><path class="snw" d="${SD}"/>${R(268, 20, 694, 10, '#28334f', 'rx="4"')}
    ${SG.map(([x, y, w, h]) => R(x - 11, y - 8, w + 22, h + 24, '#e9e2d3') + `<path d="M${x - 20} ${y - 6}Q${x + w / 2} ${y - 46} ${x + w + 20} ${y - 6}Z" fill="#3b4763"/><path class="snw" d="M${x - 20} ${y - 6}Q${x + w / 2} ${y - 46} ${x + w + 20} ${y - 6}Q${x + w / 2} ${y - 28} ${x - 20} ${y - 6}Z"/>`).join('')}
    ${R(224, 158, 782, 18, '#f7f3ea', 'rx="3"')}${schatten(240, 176, 750, 14)}
    ${SF.map(([x, y, w, h]) => R(x - 9, y - 16, w + 18, 14, '#efe6d6', 'rx="2"') + R(x - 9, y + h + 2, w + 18, 9, '#f7f3ea', 'rx="2"')).join('')}${stadthaus.win('url(#gl)')}
    <path d="M558 658V566Q558 530 615 530T672 566V658Z" fill="#f7f3ea"/><path d="M570 658V570Q570 542 615 542T660 570V658Z" fill="#2f4f5e"/><path d="M578 580V573Q580 551 611 550V580ZM652 580V573Q650 551 619 550V580Z" fill="url(#gl)"/><path d="M615 584V658" stroke="#1d3540" stroke-width="3"/><circle cx="607" cy="618" r="3.5" fill="#f1d58a"/><circle cx="623" cy="618" r="3.5" fill="#f1d58a"/><path d="M550 658H680L690 680H540Z" fill="#c4bdae"/>
    ${bank(270, 635, 240)}${bank(720, 635, 240)}${glanz([...SF, ...SE])}${EnKulisse.zapfen(228, 1002, 176)}` });
return { einfamilienhaus, klassisch, modern, stadthaus };
};

// ---------------------------------------------------------------- Energie: Kulisse nach Jahreszeit und Wetter
// Landschaft, Licht und Luft auf der Energie-Seite; energy.season: false schaltet sie ab.
// Jahreszeit aus dem Datum (gleitender Übergang), Reif und Eis aus der Temperatur der weather-Entität.
const EnKulisse = (() => {
const START = [335, 60, 152, 244]; // Tag im Jahr: Winter, Frühling, Sommer, Herbst
const Z = { w: [1, 0, 0, 0], frost: 0, k: 1.7, an: false };
const hx = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mix = (l) => { const c = [0, 0, 0]; l.forEach((h, i) => hx(h).forEach((v, j) => (c[j] += v * Z.w[i]))); return c.map(Math.round); };
const css = (c, a = 1) => `rgba(${c.join()},${a})`;
let sd = 11; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;

function stand(cfg, temp, schnee) {
  const d = new Date(), t = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5);
  const s = START.map((b) => clamp(((((t - b + 182) % 365) + 365) % 365 - 182 + 10) / 20, 0, 1));
  Z.w = s.map((v, i) => v * (1 - s[(i + 1) % 4])); const n = Z.w.reduce((a, b) => a + b, 0) || 1; Z.w = Z.w.map((v) => v / n);
  Z.frost = Math.max(isNum(temp) ? clamp((3 - temp) / 6, 0, 1) : 0, schnee ? 0.5 : 0);
  Z.an = cfg.season !== false; Z.kreise = cfg.design === 'circles'; Z.k = Z.kreise ? 0.35 : 1.7; // hinter den Kreisen ruhiger
  return Z;
}
// Farben für Hügel und Rasen, Reif auf allem, worauf auch Schnee läge
function farben(vars) {
  const on = Z.an, v = (n, l) => vars(n, on ? css(mix(l)) : '');
  if (on) vars('--lawn', css(mix(['#93a99d', '#93cf8b', '#6fb274', '#a9b276'])));
  v('--h1a', ['#b4c8e0', '#a9cde0', '#a5c8e0', '#b9c1cf']); v('--h1b', ['#9db5d2', '#93bfc9', '#8bb6c8', '#aeb0b2']);
  v('--h2a', ['#8ea9c0', '#86baa6', '#74a98d', '#b0a78c']); v('--h2b', ['#7c98b0', '#74a994', '#629a7e', '#9c9878']);
  const q = (x) => String(Math.round(x * 20) / 20);
  vars('--rime', on ? q(Math.min(0.6, Z.frost * 0.28 * Z.k)) : '0'); vars('--ice', on ? q(clamp((Z.frost - 0.35) * 2, 0, 1)) : '0');
  Z.w.forEach((x, i) => vars('--js' + i, on ? q(i ? x : Z.frost) : '0'));
}
// Kleines am Boden: Reifgras, Blüten, Gras mit Blumen, Laub
const BODEN = (() => {
  const viel = (n, f) => Array.from({ length: n }, (_, i) => f(20 + ((i + rnd() * 0.9) / n) * 1240, rnd() * 7 - 1, i)).join('');
  const halm = (x, y, h, c) => { const n = (v) => v.toFixed(1); return `<path d="M${n(x - 1.6)} ${n(y)}q-.2-${n(h * 0.5)}-1.8-${n(h * 0.75)}M${n(x)} ${n(y)}q0-${n(h * 0.6)} .7-${n(h)}M${n(x + 1.8)} ${n(y)}q.2-${n(h * 0.4)} 1.9-${n(h * 0.65)}" stroke="${c}" stroke-width="1" stroke-linecap="round" fill="none"/>`; };
  const punkt = (x, y, r, c) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c}"/>`;
  return [viel(90, (x, y) => halm(x, y + 1, 4 + rnd() * 4, '#eaf4ff')),
    viel(54, (x, y, i) => halm(x, y + 2, 5, '#6fb56c') + punkt(x, y - 4, 1.9, ['#fff', '#ffd9e8', '#ffe68a'][i % 3])),
    viel(60, (x, y, i) => halm(x, y + 2, 5 + rnd() * 5, '#569a60') + (i % 4 ? '' : punkt(x, y - 6, 2, i % 8 ? '#fff3b8' : '#f58a78'))),
    viel(70, (x, y, i) => `<ellipse cx="${x.toFixed(1)}" cy="${(y + 1).toFixed(1)}" rx="3.6" ry="1.7" fill="${['#d98a45', '#c56a3c', '#e0b152', '#a9743f'][i % 4]}" transform="rotate(${Math.round(rnd() * 80 - 40)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`)];
})();
const boden = (g) => BODEN.map((s, i) => `<g transform="translate(0 ${g})" style="opacity:var(--js${i},0)">${s}</g>`).join('');
// Eiszapfen an einer Dachrinne (Maße des Hauses)
const zapfen = (x0, x1, y) => { let s = ''; for (let x = x0 + 8; x < x1 - 8; x += 13 + rnd() * 26) { const h = 9 + rnd() * 21; s += `M${x.toFixed(0)} ${y}h8l-4 ${h.toFixed(0)}z`; } return `<path class="eis" d="${s}"/>`; };
const EIS = zapfen(36, 392, 506) + zapfen(404, 1162, 428) + zapfen(482, 746, 192);

// Leichte Färbung des Tageslichts auf Haus und Landschaft (Rot, Grün, Blau)
const ton = () => (Z.an ? [0, 1, 2].map((c) => 1 + [[-0.07, -0.01, 0.05], [0, 0.02, 0], [0.04, 0.01, -0.05], [0.05, 0, -0.07]].reduce((n, s, i) => n + s[c] * Z.w[i], 0) * Z.k) : [1, 1, 1]);

// ---------- Licht und Luft
const FUNKEL = Array.from({ length: 46 }, () => [rnd() * 1280, 130 + rnd() * 350, rnd() * 6.3, 0.7 + rnd() * 0.9]);
const FLUG = Array.from({ length: 16 }, () => ({ x: rnd() * 1280, y: 90 + rnd() * 380, p: rnd() * 6.3, z: 0.7 + rnd() * 0.6 }));
function himmel(g, V, day) {
  if (!Z.an) return;
  const c = css(mix(['#bfe0ff', '#ffe3ec', '#fff0b8', '#ffc27a'])).replace(',1)', ''), a = [0.2, 0.17, 0.2, 0.22].reduce((n, x, i) => n + x * Z.w[i], 0) * Z.k * (0.25 + 0.75 * day);
  const q = g.createLinearGradient(0, 60, 0, 470); q.addColorStop(0, c + ',0)'); q.addColorStop(1, `${c},${Math.min(0.6, a * 1.7)})`); g.fillStyle = q; g.fillRect(-V.x, -V.y, V.w, V.h);
}
function luft(g, V, now, day, dt, ts, GY, soft) {
  if (!Z.an) return;
  const dry = clamp(1 - Math.max(now.r, now.s, now.g, now.b) * 2, 0, 1), [wi, fr, so, he] = Z.w;
  // Bodendunst: im Winter und Herbst, bei Frost dichter
  const du = Math.min(0.5, (0.12 * wi + 0.17 * he + 0.14 * Z.frost) * Z.k) * (0.4 + 0.6 * day) * (1 - now.f);
  if (du > 0.01 && !Z.kreise) { g.save(); g.beginPath(); g.rect(-V.x, -V.y, V.w, V.y + GY + 8); g.clip(); for (let i = 0; i < 5; i++) { g.globalAlpha = du; g.drawImage(soft, ((i * 430 + ts * 0.006 * (1 + (i % 2) * 0.5)) % 2150) - 800, GY - 85 + (i % 3) * 14, 800, 150); } g.restore(); }
  if (dry <= 0) { g.globalAlpha = 1; return; }
  if (Z.frost > 0.1) { g.fillStyle = '#fff'; for (const [x, y, p, z] of FUNKEL) { const a = Math.max(0, Math.sin(ts / 700 + p * 5)) ** 6; if (a < 0.03) continue; const r = 3.4 * z; g.globalAlpha = Math.min(1, a * Z.frost * dry * 0.75 * Z.k); g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r * 0.22, y); g.lineTo(x, y + r); g.lineTo(x - r * 0.22, y); g.moveTo(x - r, y); g.lineTo(x, y + r * 0.22); g.lineTo(x + r, y); g.lineTo(x, y - r * 0.22); g.fill(); } }
  FLUG.forEach((p, i) => { // Blütenblätter, Pollen oder Glühwürmchen, Laub
    p.p += dt * 1.3; p.x += dt * (9 + now.w * 1.1) * p.z; p.y += dt * (so > 0.5 ? Math.sin(p.p) * 9 : 15 * p.z + Math.sin(p.p) * 14);
    if (p.x > 1300) { p.x = -20; p.y = 60 + Math.random() * 380; } if (p.y > GY + 4) { p.y = 40 + Math.random() * 120; p.x = Math.random() * 1280; }
    if (so > 0.1) {
      const nacht = 1 - day; if (nacht > 0.6) { const y = GY - 8 - ((p.y * 0.37) % 105), a = Math.max(0, Math.sin(ts / 1100 + p.p + i)) ** 2 * so * dry * 0.9; g.globalAlpha = a * 0.5; g.drawImage(soft, p.x - 9, y - 9, 18, 18); g.globalAlpha = a; g.fillStyle = '#eaff8c'; g.beginPath(); g.arc(p.x, y, 1.8, 0, 7); g.fill(); }
      else { g.globalAlpha = 0.5 * so * day * dry; g.fillStyle = '#fff8d8'; g.beginPath(); g.arc(p.x, p.y, 1.5 * p.z, 0, 7); g.fill(); }
    }
    if (fr > 0.1 && i < 12) { g.save(); g.translate(p.x, p.y); g.rotate(p.p); g.scale(1, 0.55 + 0.4 * Math.sin(p.p * 1.7)); g.globalAlpha = 0.8 * fr * dry * (0.4 + 0.6 * day); g.fillStyle = i % 3 ? '#ffd3e2' : '#fff'; g.beginPath(); g.ellipse(0, 0, 4 * p.z, 2.6 * p.z, 0, 0, 7); g.fill(); g.restore(); }
    if (he > 0.1 && i < 9) { g.globalAlpha = 0.85 * he * dry * (0.4 + 0.6 * day); blatt(g, p.x, p.y, p.p, 11 * p.z, ['#dd8f46', '#c96c3c', '#e2b455'][i % 3]); }
  });
  g.globalAlpha = 1;
}
function blatt(g, x, y, r, l, c, rippe = true) {
  g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = c; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * 0.45, -l * 0.42, l, 0); g.quadraticCurveTo(l * 0.45, l * 0.42, 0, 0); g.fill();
  if (rippe) { g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = l * 0.035; g.beginPath(); g.moveTo(0, 0); g.lineTo(l * 0.88, 0); g.stroke(); } g.restore();
}
return { stand, farben, boden, EIS, zapfen, ton, himmel, luft, an: () => Z.an };
})();

// ---------------------------------------------------------------- Energie: Himmel, Haus und Leitungen
// Zeichenwerk der Energie-Seite. Sonne aus sun.sun, Wetter aus der weather-Entität der Karte.
// Gezeichnet wird auf 1280×720 Entwurfspixeln (V = sichtbarer Ausschnitt). Gibt nur Bild und Fläche aus, keine Zustände.
const EN_COL = { solar: '#ffd447', battery: '#6fe3ee', imp: '#ffa793', exp: '#7fe0a8', car: '#cdb6ff', car2: '#ff9fd0', home: '#dfe8f8', water: '#3f86ff', gas: '#ff9a55' };
const EnScene = (() => {
const COL = EN_COL, C2 = COL.car2, V = { x: 0, y: 0, w: 1280, h: 720 };
const RAD = Math.PI / 180, mixN = (a, b, k) => a + (b - a) * k;
let LAT = 54;
const SUN = { rise: 5, set: 21.5, noon: 13.3, dec: 23.4 };
const elev = (h) => Math.asin(Math.sin(LAT * RAD) * Math.sin(SUN.dec * RAD) + Math.cos(LAT * RAD) * Math.cos(SUN.dec * RAD) * Math.cos(15 * (h - SUN.noon) * RAD)) / RAD;
const HOR = 440;
function sunPos(h) {
  const p = (h - SUN.rise) / (SUN.set - SUN.rise), top = 288 + 30 * clamp(elev(SUN.noon) / 60, 0, 1);
  return [60 + p * 1010, HOR - top * (p < 0 || p > 1 ? -Math.min(1, 2.5 * Math.min(Math.abs(p), Math.abs(p - 1))) * 0.5 : Math.sin(Math.PI * p) ** 0.45)];
}

// c Bewölkung, r Regen, s Schnee, f Nebel, g Hagel, b Gewitter, w Wind in km/h
const WX = {
  sunny: { n: 'Sonnig', i: 'sun', c: 0.04, w: 8 }, 'clear-night': { n: 'Klare Nacht', i: 'moon', c: 0, w: 5 },
  partlycloudy: { n: 'Teils bewölkt', i: 'cloud-sun', c: 0.45, w: 14 }, cloudy: { n: 'Bewölkt', i: 'cloud', c: 0.95, w: 12 },
  fog: { n: 'Nebel', i: 'cloud-fog', c: 0.7, f: 1, w: 3 }, rainy: { n: 'Regen', i: 'cloud-rain', c: 0.92, r: 0.45, w: 20 },
  pouring: { n: 'Starkregen', i: 'cloud-rain', c: 1, r: 1, w: 32 }, lightning: { n: 'Gewitter', i: 'cloud-bolt', c: 0.95, b: 1, w: 30 },
  'lightning-rainy': { n: 'Gewitter, Regen', i: 'cloud-bolt', c: 1, r: 0.8, b: 1, w: 38 }, hail: { n: 'Hagel', i: 'cloud-snow', c: 1, g: 1, w: 28 },
  snowy: { n: 'Schnee', i: 'cloud-snow', c: 0.9, s: 1, w: 10 }, 'snowy-rainy': { n: 'Schneeregen', i: 'cloud-snow', c: 0.95, s: 0.45, r: 0.35, w: 18 },
  windy: { n: 'Windig', i: 'wind', c: 0.25, w: 55 }, 'windy-variant': { n: 'Windig, Wolken', i: 'wind', c: 0.7, w: 55 },
  exceptional: { n: 'Unwetter', i: 'alert', c: 1, r: 1, b: 1, w: 80 },
};
const now = { c: 0.04, r: 0, s: 0, f: 0, g: 0, b: 0, w: 8, snow: 0 }, goal = { ...now };

// ---------- Himmel und Wetter: hinten Himmel, Sterne, Sonne, Mond, Wolken, Blitz – vorn Regen, Schnee, Hagel, Nebel, Laub, Rauch
const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), mixC = (a, b, k) => a.map((v, i) => mixN(v, b[i], k)), rgb = (c, a = 1) => `rgba(${c.map((v) => Math.round(v)).join(',')},${a})`;
const SKY = [[-14, '#060b19', '#0d1833', '#1b2c55'], [-7, '#0e1838', '#263663', '#54568c'], [-2, '#223c7a', '#6a70a8', '#e39a78'], [3, '#3f6cb8', '#8fa6cf', '#f6c793'], [10, '#4f83d3', '#82ace6', '#c3daf4'], [90, '#4a80d6', '#7fb0ec', '#bcd9f7']].map(([e, ...c]) => [e, ...c.map(hex)]);
const GREY = [[-14, '#090d18', '#121a2c', '#222b41'], [-2, '#2c3850', '#4a566f', '#77819a'], [8, '#6c7f9f', '#93a4bf', '#b9c5d7'], [90, '#7489ab', '#9bacc7', '#c2cddd']].map(([e, ...c]) => [e, ...c.map(hex)]);
const pick3 = (tab, e) => { let i = 0; while (i < tab.length - 2 && e > tab[i + 1][0]) i++; const k = clamp((e - tab[i][0]) / (tab[i + 1][0] - tab[i][0]), 0, 1); return [1, 2, 3].map((j) => mixC(tab[i][j], tab[i + 1][j], k)); };
const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
const STARS = Array.from({ length: 130 }, () => [rnd() * 1280, rnd() * 400, 0.5 + rnd() * 1.1, rnd() * 6]);
const CLOUDS = Array.from({ length: 13 }, (_, i) => ({ x: rnd() * 1500, y: 92 + ((i * 71) % 190), z: 0.5 + rnd() * 0.75, k: i % 4, at: i / 13 }));
const SHAPES = Array.from({ length: 4 }, () => { const l = [], n = 9; for (let i = 0; i < n; i++) { const u = i / (n - 1), a = Math.sin(Math.PI * u); l.push([50 + u * 260, 122 - a * 34 * (0.6 + rnd() * 0.8), 22 + a * 34 * (0.7 + rnd() * 0.5)]); } return l; });
let sprites = [], sprKey = '';
function cloudSprites(light, shade) {
  const key = rgb(light) + rgb(shade); if (key === sprKey) return; sprKey = key;
  sprites = SHAPES.map((l) => {
    const c = document.createElement('canvas'); c.width = 360; c.height = 180; const g = c.getContext('2d');
    for (const [x, y, r] of l) { const q = g.createRadialGradient(x, y, r * 0.25, x, y, r * 1.12); q.addColorStop(0, '#fff'); q.addColorStop(0.72, 'rgba(255,255,255,.86)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.beginPath(); g.arc(x, y, r * 1.12, 0, 7); g.fill(); }
    g.globalCompositeOperation = 'source-atop'; const q = g.createLinearGradient(0, 50, 0, 160); q.addColorStop(0, rgb(light)); q.addColorStop(1, rgb(shade)); g.fillStyle = q; g.fillRect(0, 0, 360, 180);
    return c;
  });
}
const soft = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.5, 'rgba(255,255,255,.45)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); return c; })();
const DROPS = Array.from({ length: 300 }, () => ({ x: rnd() * 1500, y: rnd() * 720, z: 0.55 + rnd() * 0.6 }));
const FLAKES = Array.from({ length: 220 }, () => ({ x: rnd() * 1280, y: rnd() * 720, z: 0.5 + rnd() * 1.1, p: rnd() * 6 }));
const HAIL = Array.from({ length: 90 }, () => ({ x: rnd() * 1400, y: rnd() * 720, v: 0, up: 0 }));
const LEAVES = Array.from({ length: 16 }, () => ({ x: rnd() * 1280, y: 260 + rnd() * 260, p: rnd() * 6, z: 0.7 + rnd() * 0.6 }));
const SPL = [], SMOKE = []; let bolt = null, boltT = 3, flash = 0;
const moonAge = () => (((Date.now() / 864e5 + 2440587.5 - 2451550.1) / 29.530588) % 1 + 1) % 1;

// offen: freier Himmel (Szene). Hinter den Kreisen nur Licht, keine Sonne, kein Mond und keine Bahn, die durch die Werte laufen
function drawBack(g, h, e, dt, ts, offen) {
  const a = pick3(SKY, e), b = pick3(GREY, e), k = clamp(now.c * 1.05 - 0.12, 0, 0.94) * (now.s > 0.3 ? 0.85 : 1), dk = 1 - 0.22 * Math.max(now.r, now.b, now.g), col = a.map((v, i) => mixC(v, b[i], k).map((x) => x * dk));
  const q = g.createLinearGradient(0, 0, 0, 500); q.addColorStop(0, rgb(col[0])); q.addColorStop(0.55, rgb(col[1])); q.addColorStop(1, rgb(col[2])); g.fillStyle = q; g.fillRect(-V.x, -V.y, V.w, V.h);
  EnKulisse.himmel(g, V, clamp((e + 8) / 16, 0, 1));
  const clear = 1 - clamp(now.c * 1.05, 0, 1), dark = clamp((-e - 3) / 8, 0, 1);
  if (dark * clear > 0.02) { g.fillStyle = '#fff'; for (const [x, y, r, p] of STARS) { g.globalAlpha = dark * clear * (0.55 + 0.4 * Math.sin(ts / 900 + p)); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.globalAlpha = 1; }
  // Mond mit echter Phase
  const nl = 24 - (SUN.set - SUN.rise), np = ((h - SUN.set + 24) % 24) / nl;
  if (offen && np > 0 && np < 1 && dark > 0) {
    const mx = 60 + np * 1010, my = 420 - Math.sin(Math.PI * np) ** 0.45 * 285, r = 23, ph = moonAge(), vis = dark * clamp((0.95 - now.c) * 2.2, 0, 1);
    g.globalAlpha = vis * 0.3; g.drawImage(soft, mx - 95, my - 95, 190, 190); g.globalAlpha = vis * 0.22; g.fillStyle = '#dfe8ff'; g.beginPath(); g.arc(mx, my, r, 0, 7); g.fill();
    g.globalAlpha = vis; g.fillStyle = '#f3f6ff'; g.beginPath(); const wax = ph < 0.5, w = Math.cos(2 * Math.PI * ph) * r;
    g.arc(mx, my, r, -Math.PI / 2, Math.PI / 2, !wax); g.ellipse(mx, my, Math.abs(w), r, 0, Math.PI / 2, -Math.PI / 2, wax ? w > 0 : w < 0); g.fill(); g.globalAlpha = 1;
  }
  // Tagesbogen und Sonne
  if (e > -4) {
    const [x, y] = sunPos(h), low = clamp(1 - e / 14, 0, 1), sc = mixC(hex('#fff1b8'), hex('#ffb066'), low), v = clamp(1.12 - now.c, 0.07, 1) * clamp(1 - now.f * 0.6, 0.2, 1);
    if (offen) { g.strokeStyle = 'rgba(255,255,255,.3)'; g.setLineDash([1, 9]); g.lineCap = 'round'; g.lineWidth = 2.2; g.beginPath(); for (let i = 0; i <= 60; i++) { const [px, py] = sunPos(SUN.rise + ((SUN.set - SUN.rise) * i) / 60); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); g.setLineDash([]); }
    const R = 210 + 18 * Math.sin(ts / 1700), gl = g.createRadialGradient(x, y, 0, x, y, R); gl.addColorStop(0, rgb(sc, 0.85 * v)); gl.addColorStop(0.22, rgb(sc, 0.36 * v)); gl.addColorStop(1, rgb(sc, 0)); g.fillStyle = gl; g.fillRect(x - R, y - R, 2 * R, 2 * R);
    if (offen && v > 0.5) { g.save(); g.translate(x, y); g.rotate(ts / 26000); const rg = g.createRadialGradient(0, 0, 40, 0, 0, 175); rg.addColorStop(0, rgb(sc, 0.5)); rg.addColorStop(1, rgb(sc, 0)); g.globalAlpha = (v - 0.5) * 0.8; g.fillStyle = rg; for (let i = 0; i < 12; i++) { g.rotate(Math.PI / 6); g.beginPath(); g.moveTo(-5, 44); g.lineTo(5, 44); g.lineTo(i % 2 ? 15 : 10, i % 2 ? 175 : 125); g.lineTo(i % 2 ? -15 : -10, i % 2 ? 175 : 125); g.fill(); } g.restore(); }
    if (offen) { g.globalAlpha = clamp(v * 1.4, 0.18, 1); g.fillStyle = rgb(mixC(hex('#ffe27a'), hex('#ff9d5c'), low)); g.beginPath(); g.arc(x, y, 31, 0, 7); g.fill(); g.fillStyle = rgb(sc, 0.8); g.beginPath(); g.arc(x - 3, y - 4, 23, 0, 7); g.fill(); g.globalAlpha = 1; }
  }
  // Wolken
  const day = clamp((e + 8) / 16, 0, 1), sto = Math.max(now.r * 0.8, now.b, now.g * 0.9), q5 = (c) => c.map((x) => Math.round(x / 6) * 6), dusk = clamp(1 - Math.abs(e - 1) / 7, 0, 1) * (1 - sto) * 0.6;
  cloudSprites(q5(mixC(mixC(mixC(hex('#3a4a72'), hex('#ffffff'), day), hex('#ffd0ae'), dusk), hex('#5d6a83'), sto * 0.62 * (0.4 + 0.6 * day))), q5(mixC(mixC(mixC(hex('#1f2b4a'), hex('#b8c9e4'), day), hex('#c98f97'), dusk), hex('#333e55'), sto * 0.75)));
  for (const c of CLOUDS) {
    c.x += dt * (3 + now.w * 0.75) * c.z; if (c.x > 1340) c.x = -430 * c.z;
    const al = clamp((now.c - c.at * 0.92) * 7, 0, 1); if (al <= 0) continue;
    const w = 330 * c.z * (0.9 + now.c * 0.45); g.globalAlpha = al * 0.93; g.drawImage(sprites[c.k], c.x, c.y - 60 * c.z, w, w * 0.5);
  }
  g.globalAlpha = 1;
  // Blitz
  if (now.b > 0.4) { boltT -= dt; if (boltT <= 0) { boltT = 2.5 + Math.random() * 4.5; let x = 120 + Math.random() * 1040, y = 150; const l = [[x, y]]; while (y < 440) { x += (Math.random() - 0.5) * 62; y += 20 + Math.random() * 26; l.push([x, y]); } const i = 3 + Math.floor(Math.random() * 4), [bx, by] = l[i], s = Math.random() < 0.5 ? -1 : 1; bolt = { l, f: [[bx, by], [bx + 32 * s, by + 34], [bx + 46 * s, by + 72]], a: 1 }; flash = 1; } }
  if (bolt) { g.globalAlpha = bolt.a; for (const [w, c] of [[11, 'rgba(180,205,255,.3)'], [3.4, '#fff']]) for (const l of [bolt.l, bolt.f]) { g.strokeStyle = c; g.lineWidth = l === bolt.f ? w * 0.6 : w; g.lineJoin = 'round'; g.beginPath(); l.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.stroke(); } g.globalAlpha = 1; bolt.a -= dt * 2.4; if (bolt.a <= 0) bolt = null; }
  flash = Math.max(0, flash - dt * 3);
}
function drawFront(g, e, dt, ts, sc) {
  g.clearRect(-V.x, -V.y, V.w, V.h);
  const lean = clamp(now.w / 90, 0, 0.9), day = clamp((e + 8) / 16, 0, 1), GY = sc.ground;
  EnWeihnacht.malen(g, V, now, day, dt, ts, GY, soft, !!sc.chimney);
  EnKulisse.luft(g, V, now, day, dt, ts, GY, soft);
  if (sc.chimney && sc.gas > 0) { if (Math.random() < dt * 5) SMOKE.push({ x: sc.chimney[0], y: sc.chimney[1], a: 0 }); }
  for (let i = SMOKE.length - 1; i >= 0; i--) { const p = SMOKE[i]; p.a += dt / 3.2; p.x += dt * (4 + now.w * 1.1); p.y -= dt * (26 - lean * 14); if (p.a >= 1) { SMOKE.splice(i, 1); continue; } const r = 7 + p.a * 24; g.globalAlpha = 0.42 * Math.sin(Math.PI * Math.min(1, p.a * 1.1 + 0.08)) * (0.45 + 0.55 * day); g.drawImage(soft, p.x - r, p.y - r, 2 * r, 2 * r); }
  if (now.f > 0.02) { g.fillStyle = rgb(mixC(hex('#6f7c98'), hex('#e9eff7'), day), 0.34 * now.f); g.fillRect(-V.x, -V.y, V.w, V.h); for (let i = 0; i < 9; i++) { const w = 760, x = ((i * 263 + ts * 0.012 * (1 + (i % 3) * 0.4)) % 2040) - 760; g.globalAlpha = 0.42 * now.f * (0.45 + 0.55 * day); g.drawImage(soft, x, 220 + (i % 4) * 78, w, 250); } }
  if (now.r > 0.02) {
    const n = DROPS.length * now.r; g.lineCap = 'round'; g.strokeStyle = rgb(mixC(hex('#a9c0ea'), hex('#f0f6ff'), day));
    for (let i = 0; i < n; i++) { const d = DROPS[i], v = 900 * d.z; d.y += v * dt; d.x += v * lean * 0.55 * dt; const end = GY + 6 + (i % 9) * 9; if (d.y > end) { if (SPL.length < 60 && i % 2) SPL.push([d.x, end, 0]); d.y = -30 - Math.random() * 60; d.x = Math.random() * 1500 - 220; } g.globalAlpha = 0.5 * d.z; g.lineWidth = 1.5 * d.z; g.beginPath(); g.moveTo(d.x, d.y); g.lineTo(d.x - 21 * d.z * lean * 0.55, d.y - 21 * d.z); g.stroke(); }
    }
  for (let i = SPL.length - 1; i >= 0; i--) { const s = SPL[i]; s[2] += dt * 4; if (s[2] >= 1) { SPL.splice(i, 1); continue; } g.globalAlpha = 0.6 * (1 - s[2]); g.strokeStyle = '#e8f1ff'; g.lineWidth = 1.1; g.beginPath(); g.ellipse(s[0], s[1], 7 * s[2], 2.6 * s[2], 0, 0, 7); g.stroke(); }
  if (now.s > 0.02) { g.fillStyle = '#fff'; const n = FLAKES.length * now.s; for (let i = 0; i < n; i++) { const f = FLAKES[i]; f.y += dt * 52 * f.z; f.x += dt * (Math.sin(ts / 900 + f.p) * 20 + now.w * 1.7 * f.z); if (f.y > GY + 20 + (i % 8) * 11) { f.y = -10; f.x = Math.random() * 1400 - 120; } if (f.x > 1300) f.x = -15; g.globalAlpha = 0.55 + 0.35 * Math.min(1, f.z); g.beginPath(); g.arc(f.x, f.y, 2.3 * f.z, 0, 7); g.fill(); } }
  if (now.g > 0.02) { g.fillStyle = '#f4f9ff'; const n = HAIL.length * now.g; for (let i = 0; i < n; i++) { const p = HAIL[i], end = GY + 4 + (i % 7) * 9; if (p.up) { p.v += 1500 * dt; p.y += p.v * dt; p.x += 45 * dt; if (p.v > 0 && p.y > end) { p.up = 0; p.y = -20 - Math.random() * 200; p.x = Math.random() * 1400 - 150; } } else { p.y += 880 * dt; p.x += 880 * lean * 0.4 * dt; if (p.y > end) { p.y = end; p.up = 1; p.v = -190 - Math.random() * 130; } } g.globalAlpha = 0.92; g.beginPath(); g.arc(p.x, p.y, 3, 0, 7); g.fill(); } }
  const wi = clamp((now.w - 35) / 25, 0, 1);
  if (wi > 0.02) {
    g.strokeStyle = '#fff'; g.lineCap = 'round'; for (let i = 0; i < 6; i++) { const x = ((ts * (0.42 + i * 0.05) + i * 420) % 1900) - 320, y = 150 + i * 58; g.globalAlpha = 0.28 * wi; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 70, y - 13, x + 120, y + 13, x + 190, y); g.bezierCurveTo(x + 214, y - 6, x + 212, y - 25, x + 197, y - 21); g.stroke(); }
    if (now.s < 0.2) for (const l of LEAVES) { l.x += dt * (150 + now.w * 3) * l.z; l.p += dt * 5; l.y += Math.sin(l.p) * 40 * dt; if (l.x > 1300) { l.x = -20; l.y = 260 + Math.random() * 260; } g.save(); g.translate(l.x, l.y); g.rotate(l.p); g.globalAlpha = 0.85 * wi; g.fillStyle = l.z > 1 ? '#e0a45c' : '#b9c06a'; g.beginPath(); g.ellipse(0, 0, 6 * l.z, 2.8 * l.z, 0, 0, 7); g.fill(); g.restore(); }
  }
  if (flash > 0) { g.globalAlpha = flash * 0.3; g.fillStyle = '#dfe9ff'; g.fillRect(-V.x, -V.y, V.w, V.h); }
  g.globalAlpha = 1;
}
// ---------- Leitungen: Tempo und Dicke der Stromleitungen stehen im echten Verhältnis zueinander, der größte Wert gibt den Takt vor.
// Gas und Wasser haben einen eigenen Maßstab, sonst bremst die Heizung den Strom aus: 3 m³/h und 12 l/min sind volles Tempo.
let bezug = 3000; // unter 3 kW wird nicht weiter hochgerechnet, sonst rasen nachts ein paar Watt
const gasW = (m) => ((m.ga || 0) / 3) * bezug, wasserW = (m) => ((m.wa || 0) / 12) * bezug;
const massstab = (m) => { bezug = Math.max(3000, ...[m.grid, m.s, m.batt, m.car, m.car2].map((v) => Math.abs(v || 0))); };
function pipe(d, color, w, max = 9) {
  const a = Math.abs(w || 0);
  if (a < 1) return `<path class="pt" d="${d}"/>`;
  // feine Stufen, damit die Bewegung nicht bei jeder kleinen Schwankung neu anfängt
  const x = Math.min(1, 2 ** (Math.round(Math.log2(a / bezug) * 4) / 4)), v = Math.max(5, 160 * x), s = ((1.8 + 9.2 * x) * max) / 8;
  return `<g class="${w < 0 ? 'rev' : ''}" style="--c:${color};--d:${(36 / v).toFixed(2)}s"><path class="pt" d="${d}"/><path class="pg" d="${d}" stroke-width="${(s * 2.5).toFixed(1)}"/><path class="pc" d="${d}" stroke-width="${s.toFixed(1)}"/><path class="pd" d="${d}" style="stroke-width:${(2.6 + 2.6 * x).toFixed(1)}"/></g>`;
}

// ---------- Teile der Szenen. Farben von Laub und Rasen folgen der Jahreszeit, --snow legt Schnee darauf
const R = (x, y, w, h, f, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${more}/>`;
const SDEF = `<defs><filter id="tone" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"/></filter>
  <linearGradient id="pl" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fbfcff"/><stop offset="1" stop-color="#d3deef"/></linearGradient>
  <linearGradient id="pl2" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e4ebf6"/><stop offset="1" stop-color="#bccbe2"/></linearGradient>
  <linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#b9dcf8"/><stop offset=".5" stop-color="#7eaede"/><stop offset="1" stop-color="#5c8cc8"/></linearGradient>
  <linearGradient id="warm" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffe9b0"/><stop offset="1" stop-color="#ffbf66"/></linearGradient>
  <linearGradient id="pvg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#4b82e6"/><stop offset=".5" stop-color="#20459c"/><stop offset="1" stop-color="#152d69"/></linearGradient>
  <linearGradient id="earth" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#35507f"/><stop offset=".45" stop-color="#22365f"/><stop offset="1" stop-color="#16244a"/></linearGradient>
  <linearGradient id="h1" x1="0" y1="0" x2="0" y2="1"><stop style="stop-color:var(--h1a,#a5c4e4)"/><stop offset="1" style="stop-color:var(--h1b,#8bb0d4)"/></linearGradient>
  <linearGradient id="h2" x1="0" y1="0" x2="0" y2="1"><stop style="stop-color:var(--h2a,#7fa9bd)"/><stop offset="1" style="stop-color:var(--h2b,#6d9baa)"/></linearGradient>
  <radialGradient id="glow"><stop stop-color="#ffd98a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
</defs>`;
const hills = (g) => `<path d="M0 ${g - 78}C130 ${g - 142} 250 ${g - 112} 400 ${g - 76}S720 ${g - 150} 900 ${g - 100} 1150 ${g - 142} 1280 ${g - 108}V${g}H0Z" fill="url(#h1)"/><path d="M0 ${g - 78}C130 ${g - 142} 250 ${g - 112} 400 ${g - 76}S720 ${g - 150} 900 ${g - 100} 1150 ${g - 142} 1280 ${g - 108}V${g}H0Z" class="snw"/>
  <path d="M0 ${g - 34}C200 ${g - 92} 380 ${g - 34} 600 ${g - 44}S1040 ${g - 92} 1280 ${g - 50}V${g}H0Z" fill="url(#h2)"/>${[20, 48, 70, 250, 276, 300, 940, 965, 1230, 1256].map((x, i) => `<path d="M${x} ${g - 42 - (i % 3) * 5}l-11 32h22z" fill="#4f8190"/>`).join('')}
  <path d="M0 ${g - 34}C200 ${g - 92} 380 ${g - 34} 600 ${g - 44}S1040 ${g - 92} 1280 ${g - 50}V${g}H0Z" class="snw"/><path d="M0 ${g - 9}C300 ${g - 20} 700 ${g - 4} 1280 ${g - 15}V${g + 2}H0Z" class="lawn"/><path d="M0 ${g - 9}C300 ${g - 20} 700 ${g - 4} 1280 ${g - 15}V${g + 2}H0Z" class="snw"/>`;
const mast = (x, g, h) => { const k = h / 170; return `<path d="M-10 ${g - h + 51 * k}Q${x * 0.35} ${g - h + 72 * k} ${x - 48 * k} ${g - h + 51 * k}M-10 ${g - h + 88 * k}Q${x * 0.4} ${g - h + 104 * k} ${x - 38 * k} ${g - h + 83 * k}" fill="none" stroke="#e8eefa" stroke-width="1.5" opacity=".8"/><g transform="translate(${x} ${g - h}) scale(${k})" fill="none" stroke="#eef3fc" stroke-width="${2.5 / k}" stroke-linejoin="round" stroke-linecap="round"><path d="M0 0-26 170M0 0 26 170M-48 42H48M-38 74H38M0 0-48 42M0 0 48 42M-10 42-38 74M10 42 38 74M-7 42 12 74M7 42-12 74M-11 74 17 114M11 74-17 114M-17 114 22 142M17 114-22 142M-22 142 26 170M22 142-26 170M-48 42v9M48 42v9M-38 74v9M38 74v9"/></g>`; };
const ev = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="100" cy="68" rx="100" ry="6" fill="#0d1a3a" opacity=".28"/>
  <path d="M7 55C1 42 8 33 27 29L56 24C76 9 95 3 118 3 145 3 160 11 174 25 189 28 196 34 196 46 196 54 193 58 186 58H16C11 58 9 58 7 55Z" fill="#f7f9fd"/><path d="M7 55C4 50 4 45 6 41H196C197 53 193 58 186 58H16C11 58 9 58 7 55Z" fill="#c6d3e8"/>
  <path d="M66 24C82 12 96 8 113 8V25Z" fill="url(#gl)"/><path d="M119 8C140 8 151 14 163 25H119Z" fill="url(#gl)"/><path d="M116 8V56M133 32h12" stroke="#a9b9d3" stroke-width="1.6"/>
  <path d="M10 35q8-4 18-4l-5 7H9Z" fill="#fff6d6"/><path d="M188 32q7 3 8 10h-9Z" fill="#f0705f"/>${[45, 160].map((c) => `<circle cx="${c}" cy="55" r="16" fill="#22304f"/><circle cx="${c}" cy="55" r="10" fill="#dbe4f3"/><path d="M${c} 46v18M${c - 9} 55h18M${c - 6} 49l12 12M${c + 6} 49l-12 12" stroke="#7d8ead" stroke-width="1.7"/>`).join('')}</g>`;
const pvGrid = (q, n, r) => { let s = ''; for (let i = 0; i < n; i++) for (let j = 0; j < r; j++) { const a = [q(i / n + 0.006, j / r + 0.03), q((i + 1) / n - 0.006, j / r + 0.03), q((i + 1) / n - 0.006, (j + 1) / r - 0.03), q(i / n + 0.006, (j + 1) / r - 0.03)]; s += `<polygon points="${a.map((p) => p.map((v) => v.toFixed(1)).join()).join(' ')}" fill="url(#pvg)" stroke="#bcd3f7" stroke-opacity=".75" stroke-width=".9"/>`; } return s; };
const lamp = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#glow)"/>`;
const ground = (g) => R(-800, g, 2880, 720 - g, 'url(#earth)') + R(-800, g, 2880, 9, 'var(--lawn)', 'opacity=".95"') + `<rect class="snw" x="-800" y="${g - 3}" width="2880" height="10" rx="4"/>` + [[80, 40], [240, 78], [330, 30], [700, 92], [1090, 36], [1190, 84], [980, 100]].map(([x, y]) => `<ellipse cx="${x}" cy="${g + y}" rx="${8 + (x % 9)}" ry="4.5" fill="#fff" opacity=".06"/>`).join('');

// ---------- Schlichte Häuser: große Flächen, keine Terrasse, keine Bäume
const berge = (g) => hills(g).replace(/<path d="M\d+ [\d.-]+l-11 32h22z" fill="#4f8190"\/>/g, '');
const fen = (x, y, w, h, c, f, t = 0) => R(x, y, w, h, f, `rx="3" stroke="${c}" stroke-width="4"`) + Array.from({ length: t }, (_, i) => R(x + (w * (i + 1)) / (t + 1) - 1.5, y, 3, h, c)).join('');
// Verhältnisse des Hauses: Wand und Terrassentür fast gleich hoch, Dach gut halb so hoch wie das Haus.
// Der linke Teil steht weiter vorne (Vorderkante 680, rechter Teil 658), dort läuft das Dach bis 500 herunter
const DK = '#33405f', M0 = 614, hb = (y) => 412 + (y - 80) * 0.373, dx = (u, y) => (M0 + u * hb(y)).toFixed(1), feldD = (a, b) => (u, v) => { const y = 116 + v * 216; return [M0 + (a + (b - a) * u) * hb(y), y]; };
const DACH = `M${dx(-1, 80)} 80H${dx(1, 80)}L${dx(1, 424)} 424H400V500H${dx(-1, 500)}Z`;
const ZIEGEL = [102, 126, 151, 177, 204, 232, 261, 291, 322, 354, 387, 421, 456, 491].map((y) => `M${dx(-1, y)} ${y}H${y > 424 ? 400 : dx(1, y)}`).join('') + Array.from({ length: 27 }, (_, i) => -0.963 + i * 0.0741).map((u) => { const e = M0 + u * hb(500) < 400 ? 500 : 424; return `M${dx(u, 80)} 80L${dx(u, e)} ${e}`; }).join('');
const bank = (x, y, w) => R(x - 7, y, w + 14, 8, '#eef2f9', 'rx="2"') + R(x - 5, y + 8, w + 10, 4, '#0d1a3a', 'opacity=".15"');
const SCH = [[138, 532, 188, 104], [472, 458, 116, 108], [768, 458, 244, 128], [690, 458, 78, 198], [522, 212, 82, 88], [624, 212, 82, 88]];
const EIG = { s: 0.4, cx: 599, base: 680, top: 76, hit: [0, 1152], sol: [1034, 224], px: 614, pill: 373, chim: [905, 36],
  li: [[231, 584, 75], [530, 512, 70], [850, 540, 105], [614, 256, 75]],
  xm: { ketten: [[36, 509, 400, 509], [404, 431, 1160, 431], [484, 195, 744, 195, 3]], bogen: [890, 578, 110], sterne: [[563, 254, 22], [665, 254, 22]] },
  win: (f) => SCH.map(([x, y, w, h]) => fen(x, y, w, h, DK, f)).join(''),
  body: (pv) => `<defs><linearGradient id="vor" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#0d1a3a" stop-opacity=".32"/><stop offset="1" stop-color="#0d1a3a" stop-opacity="0"/></linearGradient><linearGradient id="dch" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#46547a"/><stop offset="1" stop-color="#34415f"/></linearGradient></defs>
    ${R(884, 34, 42, 60, '#66718a')}${R(878, 28, 54, 10, '#4c5b7e', 'rx="3"')}<rect class="snw" x="878" y="20" width="54" height="11" rx="5"/>
    ${R(392, 415, 714, 243, 'url(#pl2)')}${R(392, 644, 714, 14, '#8b98b3')}${R(392, 424, 714, 20, '#0d1a3a', 'opacity=".2"')}${R(400, 434, 62, 224, 'url(#vor)')}${R(1088, 430, 8, 228, '#cfd8e8')}
    <path d="M382 490H400V660L382 680Z" fill="#9dabc6"/><path d="M382 664L400 646V660L382 680Z" fill="#6f7d9b"/>
    ${R(82, 490, 300, 190, 'url(#pl)')}${R(82, 664, 300, 16, '#8b98b3')}${R(82, 500, 300, 18, '#0d1a3a', 'opacity=".2"')}${R(92, 506, 8, 174, '#cfd8e8')}
    <path d="${DACH}" fill="url(#dch)"/><path d="${ZIEGEL}" stroke="#fff" stroke-opacity=".07" stroke-width="2.2" fill="none"/><path class="reif" d="${DACH}"/>${pv ? pvGrid(feldD(-0.9, -0.38), 4, 2) + pvGrid(feldD(0.38, 0.9), 4, 2) : ''}<path class="snw nur" d="${DACH}"/>
    ${R(196, 74, 836, 9, '#28334f', 'rx="4"')}${R(394, 420, 9, 84, '#dfe6f2')}${R(394, 418, 768, 11, '#dfe6f2', 'rx="4"')}${R(36, 496, 367, 11, '#dfe6f2', 'rx="4"')}
    <path d="M500 322H728L738 338H490Z" fill="#0d1a3a" opacity=".25"/>${R(504, 184, 220, 138, 'url(#pl)')}${R(504, 192, 220, 12, '#0d1a3a', 'opacity=".2"')}<path d="M516 128H712L740 184H488Z" fill="#55648a"/><path d="M509 142H719M502 156H726M495 170H733" stroke="#fff" stroke-opacity=".09" stroke-width="2.2"/><path class="snw" d="M516 128H712L740 184H488Z"/>${R(482, 182, 264, 11, '#dfe6f2', 'rx="4"')}
    ${EIG.win('url(#gl)')}${R(757, 556, 5, 26, '#eef2f9', 'rx="2"')}${bank(138, 640, 188)}${bank(472, 570, 116)}${R(772, 590, 247, 8, '#eef2f9', 'rx="2"')}${R(772, 598, 245, 4, '#0d1a3a', 'opacity=".15"')}${bank(522, 304, 184)}
    ${SCH.map(([x, y, w, h]) => { const b = Math.min(w, h * 1.3), k = b * 0.5; return `<path d="M${x + 9} ${y + h - 6}l${k}-${h - 12}h${b * 0.2}l-${k} ${h - 12}z" fill="#fff" opacity=".26"/>`; }).join('')}
    <path d="M680 658H778L784 670H674Z" fill="#c9d2e2"/>${EnKulisse.EIS}` };
// Das gewählte Haus (energy.house), das Landhaus ist der Standard
const HAEUSER = { landhaus: EIG, ...EnHaus({ R, fen, bank, pvGrid }) };
let H = EIG;
const haus = (k) => { H = Object.hasOwn(HAEUSER, k) ? HAEUSER[k] : EIG; };
const auto = (g) => `<g transform="translate(-930 ${g - 520})">${R(972, 398, 256, 11, '#33405f', 'rx="3"')}${R(982, 409, 7, 111, '#4c5b7e')}${R(1212, 409, 7, 111, '#4c5b7e')}<path class="snw" d="M972 399q8-10 40-7h180q30-3 36 7z"/>${ev(1004, 459, 0.9)}</g>`;
const ev2 = (x, y, k) => ev(x, y, k).split('#f7f9fd').join('#6f86b8').split('#c6d3e8').join('#50659a');
// Doppelcarport: Auto 1 hinten, Auto 2 vorne
const auto2 = (g) => `${R(982, g - 122, 290, 11, '#33405f', 'rx="3"')}${R(993, g - 111, 7, 111, '#4c5b7e')}${R(1253, g - 111, 7, 111, '#4c5b7e')}<path class="snw" d="M982 ${g - 121}q8-10 40-7h214q30-3 36 7z"/><g transform="translate(1172 0) scale(-1 1)">${ev(0, g - 66, 0.78)}</g><g transform="translate(1242 0) scale(-1 1)">${ev2(0, g - 49, 0.8)}</g>`;
const cabinet = (x, y, w, h, m) => { // Speicher mit Füllstand in Segmenten
  const n = 8, gh = (h - 34) / n, on = Math.round(((m.soc ?? 0) / 100) * n);
  return `${R(x - 1, y + h - 3, w + 2, 6, '#0d1a3a', 'opacity=".3" rx="3"')}${R(x, y, w, h, 'url(#pl)', 'rx="9" stroke="#b7c6de"')}${R(x + 9, y + 9, w - 18, h - 18, '#22365f', 'rx="6"')}` + Array.from({ length: n }, (_, i) => R(x + 13, y + h - 15 - (i + 1) * gh + 1.5, w - 26, gh - 3, i < on ? COL.battery : 'rgba(255,255,255,.12)', `rx="2" ${i < on && m.ch > 1 ? `class="cell" style="animation-delay:${i * 0.2}s"` : ''}`)).join('');
};
const wallbox = (x, y, w, col) => `${R(x, y, 24, 38, '#f4f7fc', 'rx="6" stroke="#b7c6de"')}<circle cx="${x + 12}" cy="${y + 13}" r="6" fill="none" stroke="${w > 1 ? col : '#9fb0cc'}" stroke-width="3"${w > 1 ? ' class="cell"' : ''}/>`;

// ---------- Szene: links alles, was von außen kommt (Strom, Wasser, Gas), rechts die eigene Technik.
// Mit zwei Autos rückt alles etwas zusammen, jede Wallbox bekommt ihre eigene Leitung.
const EIN = { grid: 402, water: 440, gas: 478, solar: 694, battery: 656, car: 618, car2: 580 }, MX = 96, BX = 818, SX = 780; // Leitung und Speicher dicht am Haus, davor bleibt bis zum Carport Platz für die Tonnen
const UP = 30; // Abstand der untersten Leitung zur Menüleiste
function lage(two) {
  const g = (two ? 496 : 502) - UP, tx = 542 - H.cx * H.s, ty = g - H.base * H.s;
  const D = two ? { grid: 519, water: 561, gas: 603, solar: 519, battery: 553, car: 590, car2: 627 } : { grid: 525, water: 567, gas: 609, solar: 525, battery: 567, car: 609 };
  for (const k in D) D[k] -= UP;
  return { g, D, X: (x) => tx + x * H.s, Y: (y) => ty + y * H.s, inH: `transform="translate(${tx} ${ty}) scale(${H.s})"` };
}
const szene = {
  body(m) {
    const { g, inH } = lage(m.cars.length > 1);
    return `<g transform="translate(${-V.x} 0) scale(${V.w / 1280} 1)">${berge(g)}</g>${mast(MX, g, 236)}<g ${inH}>${H.body(m.has.solar)}</g>${m.cars.length > 1 ? auto2(g) : m.cars.length ? `<g transform="translate(1283 0) scale(-1 1)">${m.cars[0] === 'car2' ? auto(g).replace('#f7f9fd', '#6f86b8').replace('#c6d3e8', '#50659a') : auto(g)}</g>` : ''}${ground(g)}${EnKulisse.boden(g)}`;
  },
  lights(m) {
    const { X, Y, inH } = lage(m.cars.length > 1);
    return `<g ${inH}>${H.win('url(#warm)')}</g>${H.li.map(([x, y, r]) => lamp(X(x), Y(y), r)).join('')}`;
  },
  dyn(m) {
    const two = m.cars.length > 1, { g, D, X, Y } = lage(two), a = X(H.sol[0]) - 8, b = Y(H.sol[1]) - 24;
    const an = (x, y0, k) => { const d = D[k], t = EIN[k], r = t > x ? 11 : -11; return `M${x} ${y0}V${d - 11}Q${x} ${d} ${x + r} ${d}H${t - r}Q${t} ${d} ${t} ${d - 11}V${g}`; };
    const rein = (k) => `M-400 ${D[k]}H${EIN[k] - 11}Q${EIN[k]} ${D[k]} ${EIN[k]} ${D[k] - 11}V${g}`;
    let s = pipe(an(MX, g, 'grid'), m.exp > 1 ? COL.exp : COL.imp, m.grid, 8);
    if (m.has.battery) s += cabinet(BX - 26, g - 92, 52, 92, m) + pipe(an(BX, g, 'battery'), COL.battery, m.batt, 8);
    m.cars.forEach((k, i) => {
      const w = m[k], c = COL[k], x = i ? 1256 : 997, kabel = i ? `M1256 ${g - 38}Q1252 ${g - 4} 1238 ${g - 18}` : `M997 ${g - 38}Q1011 ${g + 2} ${two ? 1019 : 1033} ${g - (two ? 34 : 26)}`;
      const line = two ? an(x, g - 36, k) : an(x, g - 36, 'car');
      s += wallbox(x - 12, g - 74, Math.abs(w), c) + (Math.abs(w) > 1 ? pipe(kabel, c, w, 4) : '') + pipe(line, c, -w, 8);
    });
    if (m.has.water) s += pipe(rein('water'), COL.water, wasserW(m), 8);
    if (m.has.gas) s += pipe(rein('gas'), COL.gas, gasW(m), 8);
    const d = D.solar, e = EIN.solar;
    if (m.has.solar) s += pipe(`M${a} ${b}H${SX - 11}Q${SX} ${b} ${SX} ${b + 11}V${d - 11}Q${SX} ${d} ${SX - 11} ${d}H${e + 11}Q${e} ${d} ${e} ${d - 11}V${g}`, COL.solar, m.s, 8);
    return s;
  },
  // Wo die Werte stehen und was antippbar ist
  orte(m) {
    const two = m.cars.length > 1, { g, D, X, Y } = lage(two), o = { grid: [250, D.grid] };
    for (const k of ['water', 'gas']) if (m.has[k]) o[k] = [250, D[k]];
    if (m.has.solar) o.solar = [SX, 330 - UP];
    if (m.has.battery) o.battery = [737, D.battery];
    m.cars.forEach((k) => { o[k] = [796, two ? D[k] : D.car]; });
    const hit = [['home', X(H.hit[0]), Y(H.top), H.hit[1] * H.s, (H.base - H.top) * H.s], ['grid', MX - 60, g - 236, 120, 236]];
    if (m.has.battery) hit.push(['battery', BX - 34, g - 120, 68, 120]);
    m.cars.forEach((k, i) => hit.push(i ? [k, 1100, g - 122, 172, 122] : [k, 985, g - 122, 256, 122]));
    return { o, hit, g, home: [X(H.px), Y(H.pill)], soc: [BX, g - 120] };
  },
};

// ---------- Bild im Detail-Fenster: Auto und Speicher mit Füllstand, Tropfen und Flamme füllen sich
function bild(k, m, ring, c) {
  const v = clamp(ring ?? 0, 0, 100);
  const fuell = (d, [x, y, w, h]) => { const hh = (h * v) / 100; return `<clipPath id="fc"><path d="${d}"/></clipPath><path d="${d}" fill="#fff" fill-opacity=".12"/><rect x="${x}" y="${y + h - hh}" width="${w}" height="${hh}" fill="${c}" clip-path="url(#fc)"/><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3"/>`; };
  const wagen = () => (k === 'car2' ? ev2 : ev)(20, 42, 1) + (ring === null ? '' : R(20, 128, 200, 16, '#fff', 'opacity=".16" rx="8"') + R(20, 128, 2 * v, 16, c, 'rx="8"') + R(179, 124, 2, 24, '#fff'));
  return `<svg viewBox="0 0 240 156">${{ car: wagen, car2: wagen, battery: () => cabinet(78, 2, 84, 148, m),
    water: () => fuell('M120 4C120 4 68 66 68 100a52 50 0 0 0 104 0C172 66 120 4 120 4Z', [60, 4, 120, 146]),
    gas: () => fuell('M124 2C130 40 172 58 172 102a52 48 0 0 1-104 0C68 78 84 66 90 46 98 58 104 62 108 62 118 46 114 22 124 2Z', [60, 2, 120, 148]),
    grid: () => mast(120, 150, 146).replace(/^<path[^>]*>/, ''),
    solar: () => `<circle cx="188" cy="30" r="20" fill="#ffd447" opacity="${m.s > 1 ? 1 : 0.25}"/>${pvGrid((u, t) => [112 + (u * 2 - 1) * (62 + t * 40), 52 + t * 88], 4, 3)}${R(108, 140, 8, 12, '#8b98b3')}`,
    home: () => `<g transform="translate(8 14) scale(.2)">${H.body(m.has.solar)}</g>` }[k]()}</svg>`;
}

// ---------- Laufwerk: hängt sich an die Seite, zeichnet Himmel und Wetter und hört auf, sobald die Seite weg ist
let card = null, box = null, el = {}, raf = 0, last = 0, m = null, sig = {}, temp = null;
const put = (n, html) => { if (sig[n] !== html) { sig[n] = html; el[n].innerHTML = html; } };
const vars = (n, v) => { if (sig[n] !== v) { sig[n] = v; box.style.setProperty(n, v); } };
const stunde = (d) => d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600;
function wetter() {
  const w = card.S(card.cfg.weather), a = w?.attributes || {}, x = WX[w?.state] || WX.cloudy;
  for (const k of 'crsfgbw') goal[k] = x[k] || 0;
  if (isNum(a.cloud_coverage)) goal.c = a.cloud_coverage / 100;
  if (isNum(a.wind_speed)) goal.w = Number(a.wind_speed) * ({ 'm/s': 3.6, mph: 1.61, kn: 1.85 }[a.wind_speed_unit] || 1);
  const d = new Date(), doy = (d - new Date(d.getFullYear(), 0, 0)) / 864e5, s = card.S('sun.sun')?.attributes || {}, mo = d.getMonth();
  LAT = card._hass.config?.latitude ?? 54;
  SUN.dec = -23.44 * Math.cos((2 * Math.PI * (doy + 10)) / 365);
  if (s.next_noon) SUN.noon = stunde(new Date(s.next_noon));
  if (s.next_rising) SUN.rise = stunde(new Date(s.next_rising));
  if (s.next_setting) SUN.set = stunde(new Date(s.next_setting));
  const j = mo < 2 || mo > 10 ? 0 : mo < 5 || mo > 8 ? 1 : 2;
  EnKulisse.stand(card.cfg.energy, a.temperature, goal.s > 0.4); EnKulisse.farben(vars);
  if (!EnKulisse.an()) vars('--lawn', ['#8fae9c', '#8cc79a', '#7cb98c'][j]);
}
function size() {
  const k = Math.min(card._sw / 1280, (card._sh + 80) / 720), key = [card._sw, card._sh, card._scale].join();
  if (sig.size === key) return false;
  sig.size = key;
  Object.assign(V, { w: card._sw / k, h: card._sh / k }); V.x = (V.w - 1280) / 2; V.y = V.h - 720;
  box.style.width = card._sw + 'px'; box.style.height = card._sh + 'px';
  el.svg.setAttribute('viewBox', `${-V.x} ${-V.y} ${V.w} ${V.h}`);
  const q = clamp(card._scale * k, 0.6, 1.1); // Himmel und Wetter sind weich, mehr Auflösung kostet nur Leistung
  for (const n of ['back', 'front']) { const cv = el[n]; cv.width = Math.round(V.w * q); cv.height = Math.round(V.h * q); cv.getContext('2d').setTransform(q, 0, 0, q, V.x * q, V.y * q); }
  return true;
}
function malen(dt, ts) {
  const h = stunde(new Date()), e = elev(h), sc = !!m && m.design === 'scene', g = lage(m.cars.length > 1);
  for (const k of 'crsfgbw') now[k] = mixN(now[k], goal[k], dt < 0 ? 1 : 1 - Math.exp(-dt * 1.6));
  now.snow = dt < 0 ? (goal.s > 0.5 ? 1 : 0) : clamp(now.snow + (goal.s > 0.5 ? dt / 6 : goal.s > 0 ? (now.snow < 0.45 ? dt / 8 : -dt / 8) : -dt / 3), 0, 1);
  const day = clamp((e + 7) / 14, 0, 1), qz = (v, n) => Math.round(v * n) / n, t = Math.max(0, dt);
  vars('--snow', qz(now.snow, 25));
  vars('--lit', qz(clamp(Math.max((5 - e) / 8, (now.b + now.r + now.f) * 0.3), 0, 1) * (h > 23.4 || h < 5.4 ? 0.4 : 1), 20));
  // Tageslicht auf Haus und Landschaft: nachts blau abgedunkelt, bei Wolken matter
  const dim = 1 - 0.16 * now.c - 0.1 * Math.max(now.b, now.r), gy = 0.3 * now.c;
  const tn = EnKulisse.ton(), f = [0.27, 0.36, 0.62].map((n, r) => { const v = mixN(n, 1, day) * dim * tn[r]; return [0.3, 0.55, 0.15].map((l, k) => qz(v * (gy * l + (r === k ? 1 - gy : 0)), 50)).join(' ') + ' 0 0'; }).join(' ') + ' 0 0 0 1 0';
  if (sig.tone !== f) { sig.tone = f; el.tone.setAttribute('values', f); }
  drawBack(el.back.getContext('2d'), h, e, t, ts, sc);
  drawFront(el.front.getContext('2d'), e, t, ts, { ground: sc ? g.g : 740, chimney: sc && [g.X(H.chim[0]), g.Y(H.chim[1])], gas: m.has.gas ? m.ga || 0 : 0 });
}
const still = () => card.cfg.energy.motion === false;
function step(ts) {
  if (!box?.isConnected || !m || still()) { raf = 0; if (!box?.isConnected) box = null; return; }
  raf = requestAnimationFrame(step);
  if (ts - last < 38) return;
  const dt = Math.min(0.1, (ts - last) / 1000); last = ts;
  malen(dt, ts);
}
return {
  WX, szene, haus, bild, mini: (k, pv) => `<svg viewBox="0 -80 1200 770">${HAEUSER[k].body(pv)}</svg>`, pipe, massstab, gasW, wasserW, cabinet, defs: () => SDEF,
  sun: SUN,
  offset: () => V,
  after(c, model) {
    const b = c._main.querySelector('.env');
    if (!b) return;
    card = c; m = model;
    const neu = b !== box;
    if (neu) {
      box = b; sig = {};
      b.innerHTML = `<canvas class="ecb"></canvas><svg class="esv">${SDEF}<g class="ebd" filter="url(#tone)"></g><g class="exv" filter="url(#tone)"></g><g class="eli"></g><g class="exf"></g><g class="edy"></g><g class="ebn"></g></svg><canvas class="ecf"></canvas>`;
      const f = (s) => b.querySelector(s);
      el = { back: f(".ecb"), front: f(".ecf"), svg: f('.esv'), body: f(".ebd"), lights: f(".eli"), xv: f(".exv"), xf: f(".exf"), dyn: f(".edy"), bins: f(".ebn"), tone: f('#tone feColorMatrix') };
    }
    const g = size();
    const sc = m.design === 'scene', xm = EnWeihnacht.bauen(xmCfg(c), sc, { ...lage(m.cars.length > 1), cars: m.cars.length, two: m.cars.length > 1, H });
    wetter();
    put('xv', xm.vorn); put('xf', xm.fenster);
    el.back.style.filter = sc ? '' : 'brightness(.8)';
    put('body', sc ? szene.body(m) : ''); put('lights', sc ? szene.lights(m) : ''); put('dyn', sc ? szene.dyn(m) : '');
    put('bins', sc ? EnTonnen.bauen(c, lage(m.cars.length > 1).g, !!(m.has.solar || m.has.battery)) : '');
    if (neu || g || still()) malen(-1, performance.now());
    b.classList.toggle('still', still());
    if (!raf && !still()) { last = performance.now(); raf = requestAnimationFrame(step); }
  },
};
})();

// ---------------------------------------------------------------- Energie: Mülltonnen neben dem Haus
// energy.bins: { on, days, blink, blink_hour, blink_off, blink_off_hour, calendar, types: [{ id, name, color, shape, words }], assign: { Termin: id } }. Termine kommen aus den Kalendern der Karte.
// Ab `days` Tage vorher leuchtet die Tonne in ihrer Farbe und wird sanft größer und kleiner, am Abholtag (oder `blink` Tage vorher, ab `blink_hour` Uhr) blinkt sie, die übrigen stehen durchscheinend daneben. Antippen zeigt die Termine.
// Mit `blink_off` ist am Abholtag ab `blink_off_hour` Uhr Schluss: die Tonne gilt als geleert und steht bis zum nächsten Termin wieder blass da.
const BIN_STD = { on: true, days: 3, blink: 0, blink_hour: 0, blink_off: false, blink_off_hour: 10 }; // blink: -1 = nie
const BIN_TYPES = [
  { id: 'bio', name: 'Bio', color: '#8a5a36', shape: 'tonne', words: ['bio'] },
  { id: 'rest', name: 'Restmüll', color: '#3a404c', shape: 'tonne', words: ['rest'] },
  { id: 'papier', name: 'Papier', color: '#2f6fd0', shape: 'tonne', words: ['papier', 'pappe'] },
  { id: 'gelb', name: 'Gelber Sack', color: '#f4cf3a', shape: 'sack', words: ['gelb', 'wertstoff'] },
];
const BIN_COLORS = ['#8a5a36', '#3a404c', '#2f6fd0', '#f4cf3a', '#3f9b57', '#c9463d', '#e88a2e', '#8b93a3', '#7a55c7'];
const binTypes = (bins) => (Array.isArray(bins?.types) ? bins.types : BIN_TYPES);
const binCfg = (c) => ({ ...BIN_STD, ...(c.cfg.energy.bins || {}) });
// Welche Tonne ein Kalendereintrag meint: feste Zuordnung zuerst ('' = keine), sonst das erste passende Suchwort. fest: false = nur Suchwörter
function binOf(bins, title, fest = true) {
  const l = binTypes(bins), t = String(title || '').trim(), z = fest && Object.hasOwn(bins?.assign || {}, t) ? bins.assign[t] : null;
  if (z === '') return null;
  return l.find((x) => z && x.id === z) || l.find((x) => arr(x.words).some((w) => w && t.toLowerCase().includes(String(w).toLowerCase()))) || null;
}
const EnTonnen = (() => {
// k Körper, d Deckel, l Kante, h dasselbe leuchtend, s Schein. Für andere Farben wird der Satz berechnet
const SATZ = {
  '#8a5a36': { k: '#8a5a36', d: '#6f4526', l: '#b07c50', s: '#ff9d4d', h: ['#d9803a', '#b8642a', '#ffc48e'] },
  '#3a404c': { k: '#3a404c', d: '#262b35', l: '#667085', s: '#e4ebfa', h: ['#59627a', '#434b60', '#eef3ff'] },
  '#2f6fd0': { k: '#2f6fd0', d: '#2357a8', l: '#6a9df0', s: '#4c97ff', h: ['#3f8dff', '#2a70e6', '#b9d6ff'] },
  '#f4cf3a': { k: '#f4cf3a', d: '#d9b021', l: '#fff0a0', s: '#ffdf3d', h: ['#ffe04a', '#eebd17', '#fffbd6'] },
};
const mix = (a, b, t) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
function farben(x) {
  const c = /^#[0-9a-f]{6}$/i.test(x.color || '') ? x.color.toLowerCase() : '#8b93a3';
  return (SATZ[c] ||= { k: c, d: mix(c, '#000000', 0.24), l: mix(c, '#ffffff', 0.35), s: mix(c, '#ffffff', 0.25), h: [mix(c, '#ffffff', 0.18), mix(c, '#000000', 0.06), mix(c, '#ffffff', 0.68)] });
}
const HAUS = { x: 776, dx: 33, s: 1 }, CARPORT = { x: 871, dx: 29.5, s: 0.94 }; // ohne Solar und Speicher stehen sie direkt am Haus
// mehr als vier Tonnen rücken zusammen, damit die Reihe gleich breit bleibt
const platz = (technik, n) => { const p = technik ? CARPORT : HAUS, z = n > 4 ? 3 / (n - 1) : 1; return { x: p.x, dx: p.dx * z, s: p.s * Math.max(0.6, z ** 0.6) }; };

// Kommende Abholtage je Tonne, der nächste zuerst. Eigener Abruf über 60 Tage, damit auch die Termine danach da sind
function termine(c, cfg) {
  const t0 = +dayStart(), o = {};
  for (const e of c.load('tonnen', 36e5, () => c.fetchEvents(60)) || c.events()) {
    if (cfg.calendar && e.cal !== cfg.calendar) continue;
    const d = dayStart(e.s), x = binOf(cfg, e.title), a = x && binTypes(cfg).indexOf(x);
    if (x && +d >= t0 && !(o[a] ||= []).some((x) => +x === +d)) o[a].push(d);
  }
  for (const a in o) o[a].sort((p, q) => p - q);
  return o;
}
// Fußpunkt 0/0, 28 breit und 46 hoch
function tonne(x, hell) {
  const A = farben(x), [k, d, l] = hell ? A.h : [A.k, A.d, A.l];
  if (x.shape === 'sack') return `<path d="M-13-1C-18-10-15-24-5-30L-3-33H3L5-30C15-24 18-10 13-1Q0 2-13-1Z" fill="${k}"/><path d="M-3-33Q-9-38-7-42-3-40 0-37 3-41 7-42 8-37 3-33Z" fill="${k}"/><path d="M-4-32.5H4" stroke="${d}" stroke-width="2.4" stroke-linecap="round"/><path d="M-3-29Q-7-20-6-10M4-28Q8-19 6-7" stroke="${d}" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M-9.5-20Q-12-13-10.5-7" stroke="${l}" stroke-width="2" fill="none" stroke-linecap="round"/><path class="snw nur" d="M-8-28Q-4-33 0-32.5 5-32 8-27 3-30 0-29-4-28-8-28Z"/>`;
  return `<circle cx="9.5" cy="-3.5" r="4" fill="#1b2130"/><circle cx="9.5" cy="-3.5" r="1.5" fill="#7d889d"/><path d="M-13-38H13L10.5-1.5Q10.4 0 9 0H-9Q-10.4 0-10.5-1.5Z" fill="${k}"/><path d="M-9.5-34L-8-4" stroke="${l}" stroke-width="2" stroke-linecap="round" opacity=".75"/><path d="M-3.5-33V-6M3.5-33V-6" stroke="${d}" stroke-width="1.4" stroke-linecap="round" opacity=".7"/><path d="M-15-38Q-14-45-8-45.5H9Q14-45 15-38Z" fill="${d}"/><path d="M-11-42.5Q-9-43.7-6-43.7H7" stroke="${l}" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".8"/>${R(-15.5, -39.5, 31, 3, d, 'rx="1.5"')}<rect class="snw nur" x="-12" y="-47.5" width="24" height="3.5" rx="1.7"/>`;
}
const R = (x, y, w, h, f, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
// heute: sie blinkt, davor wird sie nur sanft größer und kleiner
const stueck = (t, i, x, y, s, an, heute) => `<g${heute ? ' class="bnh"' : ''} transform="translate(${x} ${y}) scale(${s})">${an && !heute ? `<ellipse class="bns" cy="-22" rx="40" ry="46" fill="url(#bn-${i})"/>` : ''}<ellipse cy="1" rx="17" ry="2.6" fill="#0b1530" opacity=".3"/>${an
  ? `${heute ? `<g class="bnd">${tonne(t)}</g>` : ''}<g class="bnp">${tonne(t, true)}</g>` : `<g opacity=".32" filter="url(#tone)">${tonne(t)}</g>`}</g>`;

const defs = (l) => `<defs>${l.map((x, i) => { const { s } = farben(x); return `<radialGradient id="bn-${i}"><stop offset="0" stop-color="${s}" stop-opacity=".85"/><stop offset=".45" stop-color="${s}" stop-opacity=".38"/><stop offset="1" stop-color="${s}" stop-opacity="0"/></radialGradient>`; }).join('')}</defs>`;
const blinkt = (cfg, d) => { const n = Number(cfg.blink), t = new Date(d); if (n < 0) return false; t.setDate(t.getDate() - n); t.setHours(Number(cfg.blink_hour) || 0); return Date.now() >= +t; };
const geleert = (cfg, d) => { if (!cfg.blink_off) return false; const t = new Date(d); t.setHours(Number(cfg.blink_off_hour) || 0); return Date.now() >= +t; };
const nah = (cfg, d) => !geleert(cfg, d) && (dayDiff(d) <= cfg.days || blinkt(cfg, d));
// der Termin, auf den die Tonne gerade wartet
const dran = (cfg, l) => l?.find((d) => !geleert(cfg, d));
const daVon = (o) => Object.keys(o).map(Number);
// g Bodenhöhe, technik: Solar oder Speicher vorhanden
function bauen(c, g, technik) {
  const cfg = binCfg(c); if (!cfg.on) return '';
  const o = termine(c, cfg), da = daVon(o); if (!da.length) return ''; // kein Abfallkalender
  const l = binTypes(cfg), P = platz(technik, l.length), an = (a) => { const d = dran(cfg, o[a]); return !!d && nah(cfg, d); };
  const teil = (v) => l.map((x, a) => a).filter((a) => an(a) === v).map((a) => stueck(l[a], a, P.x + a * P.dx, g, P.s, v, v && blinkt(cfg, dran(cfg, o[a])))).join('');
  return defs(l) + teil(false) + teil(true);
}
// Antippfläche über der ganzen Reihe: [links, oben, breit, hoch]
function flaeche(c, g, technik) {
  const cfg = binCfg(c); if (!cfg.on || !daVon(termine(c, cfg)).length) return null;
  const n = binTypes(cfg).length, P = platz(technik, n); return [P.x - 18, g - 62, (n - 1) * P.dx + 36, 74];
}
const wann = (d) => { const n = dayDiff(d); return n === 0 ? 'Heute' : n === 1 ? 'Morgen' : `in ${n} Tagen`; };
// Fenster: je Tonne der nächste Termin und der danach, die nächste Abholung zuerst
function fenster(c) {
  const cfg = binCfg(c), T = binTypes(cfg), o = termine(c, cfg), l = daVon(o).sort((p, q) => o[p][0] - o[q][0]); if (!l.length) return null;
  const erste = l.filter((a) => +o[a][0] === +o[l[0]][0]), tag = (d, x) => d.toLocaleDateString(DE, x);
  return enWrap(c, `<div class="enph"><div class="ebi">${ic('trash')}</div><div class="eti"><b>Müllabfuhr</b><span>${wann(o[l[0]][0])}: ${erste.map((a) => esc(T[a].name || 'Tonne')).join(', ')}</span></div><button class="rb" data-act="enzu">${ic('x')}</button></div>
    <div class="etn${c.cfg.energy.motion === false ? ' still' : ''}">${l.map((a) => { const [d, danach] = o[a]; return `<div class="${nah(cfg, d) ? 'an' : ''}" style="--t:${farben(T[a]).s}"><svg viewBox="-20 -50 40 54">${tonne(T[a], true)}</svg><span>${esc(T[a].name || 'Tonne')}</span><b>${wann(d)}</b><strong>${tag(d, { weekday: 'long' })}<br>${tag(d, { day: 'numeric', month: 'long' })}</strong><i>${danach ? 'danach ' + tag(danach, { weekday: 'short', day: 'numeric', month: 'numeric' }) : '&nbsp;'}</i></div>`; }).join('')}</div>`, farben(T[l[0]]).s);
}
return { bauen, flaeche, fenster, bild: (x) => `<svg viewBox="-20 -50 40 54">${tonne(x)}</svg>` };
})();

// ---------------------------------------------------------------- Energie: Weihnachtsdesign mit Zeitraum
// energy.xmas: { on, from: 'MM-TT', to: 'MM-TT' }. Der Zeitraum darf über den Jahreswechsel gehen.
// Festes (Baum, Geschenke, Fensterschmuck) ist SVG, alles Leuchtende und Bewegte kommt auf die vordere Zeichenfläche.
const XM_STD = { on: true, from: '12-01', to: '01-06' };
const xmCfg = (c) => ({ ...XM_STD, ...(c.cfg.energy.xmas || {}) });
const EnWeihnacht = (() => {
const heute = (x) => { if (x.on === false) return false; const d = new Date(), t = String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); return x.from <= x.to ? t >= x.from && t <= x.to : t >= x.from || t <= x.to; };
let D = false, L = [], key = '', sd = 5;
const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
const WARM = ['#ffdf9a'];
const lampe = {};
const schein = (c) => (lampe[c] ||= (() => { const v = document.createElement('canvas'); v.width = v.height = 48; const g = v.getContext('2d'), q = g.createRadialGradient(24, 24, 0, 24, 24, 24); q.addColorStop(0, '#fffdf2'); q.addColorStop(0.13, '#fffdf2'); q.addColorStop(0.2, c); q.addColorStop(0.34, c + '70'); q.addColorStop(1, c + '00'); g.fillStyle = q; g.fillRect(0, 0, 48, 48); return v; })());
// Lichterkette zwischen zwei Punkten, hängt je Haken leicht durch
function kette(x0, y0, x1, y1, farben, haken = 26, ab = 8.5, tief = 4) {
  const l = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.round(l / ab)), b = Math.max(1, Math.round(l / haken));
  for (let i = 0; i <= n; i++) { const u = i / n; L.push([x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + tief * Math.abs(Math.sin(Math.PI * b * u)), farben[i % farben.length], rnd() * 6.3, 1]); }
}
const licht = (x, y, c, s = 1) => L.push([x, y, c, rnd() * 6.3, s]);

// ---------- Festes
const tanne = (x, y, h) => { // Fußpunkt x/y, Höhe h
  const k = h / 130, stufe = (o, b, u) => `<path d="M0 ${o}C${b * 0.25} ${o + (u - o) * 0.55} ${b * 0.6} ${u - 8} ${b} ${u}Q${b * 0.5} ${u + 7} 0 ${u + 5}T${-b} ${u}C${-b * 0.6} ${u - 8} ${-b * 0.25} ${o + (u - o) * 0.55} 0 ${o}Z"`;
  const T = [[-62, 46, -14], [-88, 37, -44], [-111, 28, -72], [-130, 18, -99]];
  return `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="1" rx="44" ry="4" fill="#0d1a3a" opacity=".25"/><path d="M-6-14h12V0h-12z" fill="#7a5a48"/>${T.map(([o, b, u], i) => stufe(o, b, u) + ` fill="${['#2f6f58', '#357a60', '#3b8468', '#428e70'][i]}"/>` + stufe(o, b, u) + ' class="reif"/>').join('')}
    ${[[-26, -21, 0], [6, -17, 1], [27, -23, 2], [-12, -38, 2], [17, -47, 0], [-23, -51, 1], [3, -63, 0], [-12, -78, 2], [14, -79, 1], [-3, -98, 0]].map(([a, b, f]) => `<circle cx="${a}" cy="${b}" r="3.6" fill="${['#e2574f', '#f2c25a', '#e9eef8'][f]}"/><circle cx="${a - 1.1}" cy="${b - 1.2}" r="1" fill="#fff" opacity=".8"/>`).join('')}</g>`;
};
const paket = (x, y, w, h, c, b) => `<g transform="translate(${x} ${y - h})"><rect width="${w}" height="${h}" rx="1.5" fill="${c}"/><rect x="${w / 2 - 1.5}" width="3" height="${h}" fill="${b}"/><path d="M${w / 2} 0q-7-7-7-2t7 2q7-7 7-2t-7 2z" fill="${b}"/></g>`;
// Schwibbogen im Fenster: Mitte, Unterkante, Breite (Maße des Hauses)
const bogen = (x, y, b) => `<g transform="translate(${x} ${y})"><path d="M${-b / 2} 0a${b / 2} ${b * 0.42} 0 0 1 ${b} 0" fill="none" stroke="#8a5a3c" stroke-width="5"/><path d="M${-b / 2 - 5} 0h${b + 10}" stroke="#8a5a3c" stroke-width="7" stroke-linecap="round"/><path d="M${-b * 0.2} 0v-14l-7 5 7-12 7 12-7-5M${b * 0.2} 0v-14l-7 5 7-12 7 12-7-5M0 0v-20" stroke="#8a5a3c" stroke-width="3" fill="none" stroke-linejoin="round"/></g>`;
const zacken = (x, y, r, f) => `<path d="M${Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 8, q = i % 2 ? r * 0.42 : r * (i % 4 ? 0.8 : 1); return `${(x + Math.sin(a) * q).toFixed(1)} ${(y - Math.cos(a) * q).toFixed(1)}`; }).join('L')}Z" fill="${f}"/>`;

// p: { g, X, Y, inH, cars, two, H: Haus } – liefert Festes vor dem Haus und Fensterschmuck
function bauen(cfg, szene, p) {
  D = heute(cfg);
  if (!D || !szene) { key = ''; L = []; return { vorn: '', fenster: '' }; }
  const { g, X, Y, inH, cars, two, H } = p, { ketten, bogen: bo, sterne } = H.xm, k = [g, cars, H.hit, H.top].join('/'), neu = k !== key; key = k;
  if (neu) {
    L = []; sd = 5; const f = WARM;
    for (const [a, b, c, d, t] of ketten) kette(X(a), Y(b), X(c), Y(d), f, 26, 8.5, t);
    if (cars) kette(two ? 984 : 987, g - 110, two ? 1270 : 1240, g - 110, f, 32, 9.5, 5);
    for (let r = 0; r < 5; r++) { const y = g - 22 - r * 23, b = 38 - r * 7.5, n = 6 - r; for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) : 0.5; licht(240 + (u * 2 - 1) * b * 0.82, y + Math.sin(u * Math.PI) * 5 - u * 4, WARM[0]); } }
    licht(240, g - 134, '#ffd35c', 3.4);
    for (const [x, y, b] of [bo]) for (let i = 0; i < 7; i++) { const a = Math.PI * (i / 6); licht(X(x - Math.cos(a) * b * 0.5), Y(y - Math.sin(a) * b * 0.42 - 9), '#ffcf7a', 0.62); }
    for (const [x, y] of sterne) licht(X(x), Y(y), '#ffd98a', 1.5);
  }
  return {
    vorn: tanne(240, g, 132) + paket(196, g + 1, 19, 14, '#d8574f', '#f6dfae') + paket(268, g + 1, 15, 19, '#5d86c9', '#fff') + paket(285, g + 1, 18, 11, '#e6b455', '#d8574f'),
    fenster: `<g ${inH}>${bogen(...bo)}${sterne.map((s) => zacken(...s, '#fff1c9')).join('')}</g>`,
  };
}

// ---------- Schlitten: zieht ab und zu über den Himmel
function rentier(g, t) {
  const s = Math.sin(t) * 4; g.beginPath(); g.ellipse(0, 0, 9, 4, -0.08, 0, 7); g.fill();
  g.lineWidth = 2; g.beginPath(); g.moveTo(6, 2); g.lineTo(11 + s, 9); g.moveTo(4, 2); g.lineTo(7 - s, 10); g.moveTo(-6, 2); g.lineTo(-11 - s, 9); g.moveTo(-5, 2); g.lineTo(-7 + s, 10); g.stroke();
  g.lineWidth = 3.4; g.beginPath(); g.moveTo(7, -1); g.lineTo(12, -8); g.stroke(); g.beginPath(); g.ellipse(14.5, -8.5, 4, 2.2, 0.35, 0, 7); g.fill();
  g.lineWidth = 1.2; g.beginPath(); g.moveTo(12, -10); g.quadraticCurveTo(8, -14, 10, -18); g.moveTo(10, -14); g.lineTo(6.5, -16); g.moveTo(12.5, -10); g.quadraticCurveTo(12, -15, 15, -18); g.moveTo(12.6, -14); g.lineTo(16.5, -14.5); g.moveTo(-8.5, -2); g.lineTo(-11, -4); g.stroke();
}
function schlitten(g, V, night, ts, soft) {
  const t = ((ts + 60000) % 90000) / 17000; if (t > 1) return;
  const wo = (u) => [-V.x - 150 + u * (V.w + 330), 178 - Math.sin(u * Math.PI) * 62], [x, y] = wo(t), [x2, y2] = wo(t + 0.01), c = night > 0.5 ? '#f3e2ba' : '#33436e';
  for (let i = 1; i < 26; i++) { const [a, b] = wo(t - i * 0.0055); g.globalAlpha = (1 - i / 26) * 0.75 * (0.4 + 0.6 * Math.abs(Math.sin(ts / 260 + i * 1.9))); const r = 2.2 + (i % 3); g.drawImage(soft, a - 24 - r, b + 5 + Math.sin(i * 2.4) * 5 - r, 2 * r, 2 * r); }
  g.save(); g.translate(x, y); g.rotate(Math.atan2(y2 - y, x2 - x)); g.globalAlpha = 0.92; g.fillStyle = g.strokeStyle = c; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(-22, -10); g.quadraticCurveTo(-20, 3, -10, 4); g.lineTo(10, 4); g.quadraticCurveTo(18, 3, 18, -6); g.quadraticCurveTo(12, -1, 6, -3); g.lineTo(-10, -4); g.quadraticCurveTo(-17, -5, -22, -10); g.fill();
  g.lineWidth = 1.7; g.beginPath(); g.moveTo(-18, 10); g.lineTo(16, 10); g.quadraticCurveTo(24, 9, 23, 3); g.moveTo(-9, 4); g.lineTo(-11, 10); g.moveTo(8, 4); g.lineTo(10, 10); g.stroke();
  g.beginPath(); g.arc(-11, -9, 7.5, 0, 7); g.fill(); g.beginPath(); g.ellipse(2, -8, 5.4, 6.5, 0, 0, 7); g.fill(); g.beginPath(); g.arc(3, -17, 3.6, 0, 7); g.fill(); g.beginPath(); g.moveTo(-0.5, -18.5); g.quadraticCurveTo(-1, -26, -7, -22); g.quadraticCurveTo(-2, -23, 6.5, -18.5); g.fill();
  g.lineWidth = 0.9; g.beginPath(); g.moveTo(7, -9); g.quadraticCurveTo(50, -4, 112, -3); g.stroke();
  for (let i = 0; i < 3; i++) { g.save(); g.translate(46 + i * 32, Math.sin(ts / 260 + i) * 1.6); rentier(g, ts / 130 + i * 1.3); g.restore(); }
  g.restore();
  g.globalAlpha = 0.95; g.drawImage(schein('#ff7a6a'), x + 128 - 6, y - 15, 12, 12);
}
function malen(g, V, now, day, dt, ts, GY, soft, szene) {
  if (!D) return;
  const night = 1 - day;
  if (szene && now.b < 0.3) schlitten(g, V, night, ts, soft);
  for (const [x, y, c, p, s] of L) { const f = 0.82 + 0.18 * Math.sin(ts / 900 + p), r = (6.2 + 3.4 * night) * s; g.globalAlpha = (0.72 + 0.28 * night) * f; g.drawImage(schein(c), x - r, y - r, 2 * r, 2 * r); }
  g.globalAlpha = 1;
}
return { bauen, malen };
})();

// ---------------------------------------------------------------- Internet: Kachel auf „Sonstiges“ und Fenster mit Verlauf
// now: { type: internet, download, upload, max: 1000 }
const NET_UNIT = { 'bit/s': 1e-6, 'kbit/s': 1e-3, 'Mbit/s': 1, 'Gbit/s': 1e3, 'B/s': 8e-6, 'kB/s': 8e-3, 'MB/s': 8, 'GB/s': 8e3, 'KiB/s': 0.008192, 'MiB/s': 8.388608, 'GiB/s': 8589.934592 }; // → Mbit/s
const netK = (c, id) => NET_UNIT[c._hass.states[id]?.attributes.unit_of_measurement] || 1;
const netNow = (c, id) => { const v = id ? c.num(id) : null; return v === null ? null : v * netK(c, id); };
const netMb = (v) => (v === null || v === undefined ? '–' : nf(v, v < 9.95 ? 1 : 0));
const netGb = (v) => (v >= 1000 ? `${nf(v / 1000, 2)}<small>TB</small>` : v >= 1 ? `${nf(v, 1)}<small>GB</small>` : `${nf(v * 1000, 0)}<small>MB</small>`);
const netPct = (o, v) => clamp((100 * (v || 0)) / (Number(o.max) || 1000), 0, 100);

function netTile(c, o, i) {
  const d = netNow(c, o.download), u = netNow(c, o.upload), bar = (v, k) => `<i class="${k}"><s style="width:${netPct(o, v).toFixed(1)}%"></s></i>`;
  return `<div class="tile now tap net" ${c.in()} data-act="netauf:${i}"><div class="ni">${ic(o.icon || 'globe')}</div>
    <div class="nv"><strong><em>↓</em>${netMb(d)}<small>Mbit/s</small></strong><span><em>↑</em>${netMb(u)}<small>Mbit/s</small></span></div>
    <div class="nt"><b>${esc(o.name || 'Internet')}</b><div class="nb">${bar(d, 'dn')}${bar(u, 'up')}</div></div></div>`;
}

// Langzeitstatistik (nur lesen): heute je 5 Minuten, sonst je Tag. Datenmenge = mittlerer Durchsatz × Zeit
async function netStat(c, o, tage) {
  const start = dayStart(), period = tage === 1 ? '5minute' : 'day', ids = [o.download, o.upload].filter(Boolean);
  start.setDate(start.getDate() - (tage - 1));
  const r = await c._hass.callWS({ type: 'recorder/statistics_during_period', start_time: start.toISOString(), statistic_ids: ids, period, types: ['mean', 'max'] }), m = new Map();
  ids.forEach((id) => { const k = netK(c, id), up = id === o.upload; for (const p of r[id] || []) {
    const t = typeof p.start === 'number' ? p.start : Date.parse(p.start), x = m.get(t) || { t, d: 0, u: 0, top: 0 };
    x[up ? 'u' : 'd'] = (p.mean || 0) * k; if (!up) x.top = (p.max || 0) * k;
    m.set(t, x);
  } });
  return [...m.values()].sort((a, b) => a.t - b.t);
}
const netLoad = (c, o, n) => c.load(`net${n}:${o.download}:${o.upload}:${dayStart().getTime()}`, n === 1 ? 300e3 : 1800e3, () => netStat(c, o, n));
const NET_GB = 300 / 8000; // Mbit/s über 5 Minuten → GB

function netChart(l, tage, W, H) {
  const B = H - 22, tx = (x, t, a = 'middle') => `<text x="${x}" y="${H - 3}" text-anchor="${a}">${t}</text>`;
  let g = '';
  if (tage === 1) {
    const t0 = dayStart().getTime(), mx = Math.max(1, ...l.map((o) => Math.max(o.d, o.u)));
    const li = (k, col) => { const p = l.map((o) => [clamp((o.t - t0) / 864e5, 0, 1) * W, B - 2 - (o[k] / mx) * (B - 18)]); if (p.length < 2) return ''; const d = p.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(''); return `<path d="${d}L${p.at(-1)[0].toFixed(1)} ${B}L${p[0][0].toFixed(1)} ${B}Z" fill="${col}" fill-opacity=".18"/><path d="${d}" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>`; };
    g = li('d', 'var(--c)') + li('u', '#fff') + [0, 6, 12, 18, 24].map((h) => tx((h / 24) * W, h, h === 0 ? 'start' : h === 24 ? 'end' : 'middle')).join('') + (l.length ? `<text x="${W}" y="11" text-anchor="end" opacity=".75">${netMb(mx)} Mbit/s</text>` : '');
  } else {
    const v = Array(tage).fill(0); for (const o of l) { const i = tage - 1 + dayDiff(o.t); if (i >= 0 && i < tage) v[i] = o.gb; }
    const mx = Math.max(0.01, ...v), s = W / tage, b = Math.min(46, s * 0.66);
    g = v.map((x, i) => { const h = x ? Math.max(3, (x / mx) * (B - 26)) : 0, le = i * s + (s - b) / 2, mi = (le + b / 2).toFixed(1), n = tage - 1 - i, d = new Date(); d.setDate(d.getDate() - n);
      return (h ? `<rect x="${le.toFixed(1)}" y="${(B - h).toFixed(1)}" width="${b.toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(7, b / 3).toFixed(1)}" fill="var(--c)" opacity="${n ? 0.55 : 1}"/>` : '') + (tage === 7 ? (h ? `<text x="${mi}" y="${(B - h - 6).toFixed(1)}" text-anchor="middle">${nf(x, x < 10 ? 1 : 0)}</text>` : '') + tx(mi, n ? wdShort(d) : 'Heute') : n % 7 ? '' : tx(n ? mi : W, n ? dm(d) : 'Heute', n ? 'middle' : 'end')); }).join('');
  }
  return `<svg class="ecv" viewBox="0 0 ${W} ${H}"><path d="M0 ${B}H${W}" stroke="#fff" stroke-opacity=".28"/>${g}</svg>`;
}

function netSheet(c) {
  const o = c.ui.netPop == null ? null : c.cfg.now[c.ui.netPop];
  if (o?.type !== 'internet') return null;
  const span = c.ui.netSpan || 'tag', n = { tag: 1, woche: 7, monat: 30 }[span], wann = { tag: 'heute', woche: '7 Tage', monat: '30 Tage' }[span];
  const h = netLoad(c, o, 1), gb = (k) => h.reduce((s, x) => s + x[k] * NET_GB, 0), alt = n > 1 && h ? netLoad(c, o, n) : null;
  // heute kommt immer aus den 5-Minuten-Werten, ältere Tage zählen voll
  let l = h, dn = null, up = null, top = null;
  if (h && n === 1) { dn = gb('d'); up = gb('u'); top = Math.max(0, ...h.map((x) => x.top)); }
  if (alt) {
    const vor = alt.filter((x) => dayDiff(x.t) < 0).map((x) => ({ ...x, gb: x.d * 288 * NET_GB, gu: x.u * 288 * NET_GB }));
    l = [...vor, { t: Date.now(), gb: gb('d') }];
    dn = l.reduce((s, x) => s + x.gb, 0); up = vor.reduce((s, x) => s + x.gu, gb('u')); top = Math.max(0, ...h.map((x) => x.top), ...vor.map((x) => x.top));
  } else if (n > 1) l = null;
  const d = netNow(c, o.download), u = netNow(c, o.upload), pc = netPct(o, Math.max(d || 0, u || 0)), f = (t, v) => `<div><span>${t}</span><b>${v}</b></div>`, mb = (v) => `${netMb(v)}<small>Mbit/s</small>`;
  return `<div id="sheet" class="open"><div class="dim" data-act="netzu"></div><section class="sheet enpop" style="--c:#8fc3ff"><div class="enph"><div class="ebi">${ic(o.icon || 'globe')}</div><div class="eti"><b>${esc(o.name || 'Internet')}</b><span>${pc > 0 && pc < 1 ? 'unter 1' : nf(pc, 0)} % von ${nf(Number(o.max) || 1000, 0)} Mbit/s</span></div>
      <div class="spn">${[['tag', 'Heute'], ['woche', '7 Tage'], ['monat', '30 Tage']].map(([a, t]) => `<button class="${span === a ? 'on' : ''}" data-act="netspan:${a}">${t}</button>`).join('')}</div><button class="rb" data-act="netzu">${ic('x')}</button></div>
    ${netChart(l || [], n, 910, 210)}
    <div class="efkt">${f('Jetzt', `↓ ${netMb(d)} &nbsp;↑ ${netMb(u)}`)}${f(`Geladen ${wann}`, dn === null ? '–' : netGb(dn))}${f(`Gesendet ${wann}`, up === null ? '–' : netGb(up))}${f(`Spitze ${wann}`, top === null ? '–' : mb(top))}</div></section></div>`;
}
ACTIONS.netauf = (c, i) => { c.ui.netPop = Number(i); c.update(true); };
ACTIONS.netspan = (c, s) => { c.ui.netSpan = s; c.update(true); };
ACTIONS.netzu = (c) => { c.ui.netPop = null; c.update(true); };

// ---------------------------------------------------------------- Seite: Netzwerk
// Thread-Netz aus der Matter-Integration (nur lesen): wer hängt an wem und wie gut ist der Empfang.
// Wie die Tabellen zu lesen sind, hat die Mesh Network Card gezeigt (github.com/gekoul/mesh-network-card, MIT-Lizenz).
// network: { view: plan | radar | tree | rooms, switch: true, plan: vacuum | rooms | image, map, image, rooms: [{ name, area, x, y, w, h }], pos: { vacuum: { Gerät: [x, y] } }, … }
const NW_VIEWS = { plan: 'Grundriss', radar: 'Radar', tree: 'Baum', rooms: 'Räume' };
const NW_COL = { good: '#7fe0a8', fair: '#f8c754', poor: '#ff8a70', none: '#c3cfe6' };
const NW_TXT = { good: 'Gut', fair: 'Mittel', poor: 'Schwach', none: 'Kein Messwert' };
const NW_TYPES = { 769: 'thermometer', 770: 'thermometer', 775: 'drop', 256: 'bulb', 257: 'bulb', 268: 'bulb', 269: 'bulb', 266: 'plug', 267: 'plug', 21: 'door', 263: 'walk', 514: 'blinds', 10: 'lock' };
const NW_COST = { 3: 1, 2: 2, 1: 4 }; // Linkqualität → Wegkosten, wie OpenThread rechnet
const NW_BR = 'br';

const nwDevs = (c) => Object.values(c._hass.devices || {}).filter((d) => arr(d.identifiers).some((i) => i?.[0] === 'matter'));
const nwKey = (hex) => { try { return Number(BigInt('0x' + hex)); } catch (e) { return NaN; } }; // gleich gerundet wie die Zahlen in den Tabellen

// Eigene Thread-Adresse eines Geräts; ohne sie hängt es nicht am Thread-Netz
function nwAddr(a) {
  const i = arr(a['0/51/0']).find((x) => Number(x?.['7']) === 4);
  try { const b = atob(i['4']); return b.length === 8 ? [...b].map((x) => x.charCodeAt(0).toString(16).padStart(2, '0')).join('') : null; } catch (e) { return null; }
}

async function nwFetch(c) {
  const h = c._hass, devs = nwDevs(c);
  if (!devs.length) return { nodes: [], links: [] };
  const entry = arr(await h.callWS({ type: 'config_entries/get', domain: 'matter' }))[0]?.entry_id;
  // aus der Antwort zählen nur Adresse und Kanal, die Zugangsdaten des Netzes bleiben liegen
  const brs = await h.callWS({ type: 'otbr/info' }).then((r) => Object.values(r || {}).map((b) => ({ ext: String(b.extended_address || '').toLowerCase(), channel: b.channel })).filter((b) => b.ext), () => []);
  const raw = [], todo = [...devs];
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let d; (d = todo.shift());) {
      const r = await h.callApi('GET', `diagnostics/config_entry/${entry}/device/${d.id}`).catch(() => null), n = r?.data?.node ?? r?.data?.data?.node;
      if (n) raw.push({ id: d.id, a: n.attributes || {}, ok: n.available !== false, t: Date.parse(n.last_interview) || null });
    }
  }));
  if (!raw.length) throw new Error('keine Gerätedaten');
  raw.sort((a, b) => devs.findIndex((d) => d.id === a.id) - devs.findIndex((d) => d.id === b.id)); // feste Reihenfolge, sonst springt das Bild
  return nwModel(raw, brs);
}

function nwModel(raw, brs) {
  const nodes = [], at = new Map(), links = new Map();
  if (brs.length) { nodes.push({ id: NW_BR, role: 'br' }); for (const b of brs) at.set(nwKey(b.ext), NW_BR); }
  for (const r of raw) {
    const ext = nwAddr(r.a);
    if (!ext) continue;
    const types = Object.keys(r.a).filter((k) => /^\d+\/29\/0$/.test(k)).flatMap((k) => arr(r.a[k]).map((t) => Number(t?.['0'])));
    nodes.push({ id: r.id, role: [5, 6].includes(Number(r.a['0/53/1'])) ? 'router' : 'end', ok: r.ok, icon: NW_TYPES[types.find((t) => NW_TYPES[t])], nb: arr(r.a['0/53/7']), rt: arr(r.a['0/53/8']), tab: Array.isArray(r.a['0/53/7']) });
    at.set(nwKey(ext), r.id);
  }
  const N = new Map(nodes.map((n) => [n.id, n]));
  let fremd = false; // ein Verstärker, der nicht in Matter ist: dann lässt sich nicht schließen, wo der Rest hängt
  for (const n of nodes) for (const b of arr(n.nb)) {
    const o = at.get(Number(b['0'])), rssi = b['6'] ?? b['7'];
    if (!o) { if (!b['13'] && !(Number(b['2']) & 1023)) fremd = true; continue; }
    if (o === n.id) continue;
    const t = N.get(o), k = [n.id, o].sort().join('|'), l = links.get(k) || { a: n.id, b: o, v: [] };
    if (isNum(rssi)) l.v.push(Number(rssi));
    links.set(k, l);
    if (t.rid === undefined && !b['13']) t.rid = Number(b['2']) >> 10;
    if (b['13']) { t.up = n.id; t.role = 'end'; }
  }
  for (const l of links.values()) l.rssi = l.v.length ? Math.round(l.v.reduce((s, x) => s + x, 0) / l.v.length) : null;
  const link = (a, b) => links.get([a, b].sort().join('|'));
  // Weg der Verstärker zur Zentrale: direkt oder über den nächsten Nachbarn, je nachdem was weniger kostet
  const br = N.get(NW_BR), byRid = new Map(nodes.filter((n) => n.rid !== undefined).map((n) => [n.rid, n.id])), cost = (e) => NW_COST[Math.min(...[Number(e?.['5']), Number(e?.['6'])].filter((x) => x > 0))] ?? Infinity;
  for (const n of nodes) {
    if (n.role !== 'router' || br?.rid === undefined) continue;
    const e = n.rt.find((x) => Number(x['2']) === br.rid), hop = Number(e?.['3']), he = n.rt.find((x) => Number(x['2']) === hop && x['9']);
    const direkt = e?.['9'] ? cost(e) : Infinity, um = byRid.has(hop) && byRid.get(hop) !== n.id ? cost(he) + Number(e['4'] || 0) : Infinity;
    if (Math.min(direkt, um) < Infinity) n.up = direkt <= um ? NW_BR : byRid.get(hop);
  }
  // Die Zentrale verrät nicht, wer an ihr hängt. Wer an keinem Verstärker gemeldet ist, kann dann nur dort sein
  const alle = br && !fremd && nodes.every((n) => n.role !== 'router' || n.tab);
  for (const n of nodes) if (n.role === 'end' && !n.up && alle) { n.up = NW_BR; n.guess = true; }
  for (const n of nodes) { n.rssi = n.up ? link(n.id, n.up)?.rssi ?? null : null; delete n.nb; delete n.rt; }
  return { nodes, links: [...links.values()].map(({ a, b, rssi }) => ({ a, b, rssi })), channel: brs[0]?.channel ?? raw.map((r) => r.a['0/53/0']).find(isNum),
    // Home Assistant liest die Tabellen nur beim Abfragen eines Geräts: der älteste Stand zählt
    stand: Math.min(...raw.filter((r) => r.t && N.get(r.id)?.role === 'router').map((r) => r.t)), neu: Math.max(...raw.filter((r) => r.t && N.get(r.id)?.role === 'router').map((r) => r.t)) };
}

// ---------- Aufbereitung für die Anzeige
const nwQ = (c, rssi) => (rssi === null || rssi === undefined ? 'none' : rssi >= Number(c.cfg.network.good) ? 'good' : rssi >= Number(c.cfg.network.weak) ? 'fair' : 'poor');
const nwDb = (v) => (v === null || v === undefined ? '–' : `−${Math.abs(v)}`);
const nwEnts = (c, id) => Object.values(c._hass.entities || {}).filter((e) => e.device_id === id).map((e) => e.entity_id);

function nwData(c) {
  const d = c.load('nw', 300e3, () => nwFetch(c));
  if (!d) return null;
  const lights = c.allLights();
  const nodes = d.nodes.map((n) => {
    if (n.id === NW_BR) return { ...n, name: c.cfg.network.gateway || 'Zentrale', icon: 'globe', ok: true, room: '' };
    const dv = c._hass.devices?.[n.id] || {}, name = dv.name_by_user || dv.name || 'Gerät', room = c._hass.areas?.[dv.area_id]?.name || '';
    const ids = nwEnts(c, n.id), st = ids.map((i) => c._hass.states[i]).filter(Boolean), licht = lights.find((l) => ids.includes(l.entity));
    return { ...n, name, room, area: dv.area_id, icon: licht ? licht.icon || 'lamp' : n.icon || 'plug', ok: n.ok && !(st.length && st.every((s) => s.state === 'unavailable')) };
  });
  return { ...d, nodes, by: new Map(nodes.map((n) => [n.id, n])) };
}

// ---------- Lage der Geräte. Alle Angaben in Prozent der Zeichenfläche (beim Saugroboter: des Kartenbilds)
const nwSrc = (c) => (c.cfg.network.plan === 'vacuum' && !nwMap(c) ? 'rooms' : c.cfg.network.plan);
const nwMap = (c) => c.cfg.network.map || c.cfg.vacuum.map;
const nwGleich = (a, b) => !!a && !!b && a.toLowerCase().slice(0, 3) === b.toLowerCase().slice(0, 3) && (a.toLowerCase().startsWith(b.toLowerCase()) || b.toLowerCase().startsWith(a.toLowerCase())); // „Bad“ = „Badezimmer“

function nwRooms(c) {
  const own = c.ui.nwEdit?.rooms || arr(c.cfg.network.rooms);
  const l = own.length ? own : c.cfg.rooms.map((r) => ({ name: r.name, area: roomArea(c, r) }));
  const k = Math.max(1, Math.ceil(Math.sqrt(l.length * 1.2))), z = Math.max(1, Math.ceil(l.length / k)), W = 92 / k, H = 90 / z;
  return l.map((r, i) => ({ ...r, ...(isNum(r.x) && isNum(r.w) ? {} : { x: 4 + (i % k) * W, y: 5 + Math.floor(i / k) * H, w: W, h: H }) }));
}

function nwPos(c, nodes) {
  const src = nwSrc(c), own = c.ui.nwEdit?.pos || c.cfg.network.pos?.[src] || {}, out = new Map(), frei = [], je = new Map();
  const rooms = src !== 'vacuum' ? nwRooms(c).map((r) => ({ ...r, cx: r.x + r.w / 2, cy: r.y + r.h / 2, dx: r.w / 4.4, dy: r.h / 4.6 }))
    : c.cfg.vacuum.rooms.filter((r) => isNum(r.x) && isNum(r.y)).map((r) => ({ name: r.name, cx: Number(r.x), cy: Number(r.y), dx: 5.8, dy: 4 }));
  for (const n of nodes) {
    if (Array.isArray(own[n.id])) { out.set(n.id, { x: own[n.id][0], y: own[n.id][1] }); continue; }
    const r = rooms.find((x) => x.area && x.area === n.area) || rooms.find((x) => nwGleich(x.name, n.room));
    if (r) je.set(r, [...(je.get(r) || []), n.id]); else frei.push(n.id);
  }
  for (const [r, ids] of je) ids.forEach((id, i) => {
    const sp = ids.length > 2 ? 2 : 1, ze = Math.ceil(ids.length / sp), q = Math.floor(i / sp), allein = sp === 2 && i === ids.length - 1 && ids.length % 2;
    out.set(id, { x: r.cx + (sp === 1 || allein ? 0 : i % 2 ? r.dx : -r.dx), y: r.cy + (ze === 1 ? 0 : (q / (ze - 1)) * 2 - 1) * r.dy });
  });
  // ohne passenden Raum: am rechten Rand aufgereiht, bis jemand sie an ihren Platz zieht
  if (src === 'image' && c.ui.nwBox) { const k = c.ui.nwBox; for (const [id, p] of out) if (!Array.isArray(own[id])) out.set(id, { x: (k.x0 + (k.x1 - k.x0) * p.x / 100) * 100, y: (k.y0 + (k.y1 - k.y0) * p.y / 100) * 100 }); }
  const b = (src !== 'rooms' && c.ui.nwBox) || { x0: 0, y0: 0, x1: 1, y1: 1 }, rand = src === 'vacuum' ? b.x1 * 100 + 5 : 94;
  frei.forEach((id, i) => out.set(id, { x: rand, y: (b.y0 + (b.y1 - b.y0) * ((i + 0.7) / (frei.length + 0.4))) * 100, frei: true }));
  return out;
}

// Ansicht „Radar“: je näher an der Mitte, desto besser der Empfang. Ringe = Grenzen aus den Einstellungen
const NW_R = [19, 30, 40]; // bis hier gut, mittel, schwach (Prozent der Fläche); ohne Messwert ganz außen
function nwRadius(c, n) {
  const g = Number(c.cfg.network.good), w = Number(c.cfg.network.weak), v = n.rssi;
  if (!n.ok || v === null || v === undefined) return 46;
  const t = (x, von, bis, r0, r1) => r0 + clamp((von - x) / (von - bis), 0, 1) * (r1 - r0);
  return v >= g ? t(v, g + 20, g, 15.5, NW_R[0] - 1) : v >= w ? t(v, g, w, NW_R[0] + 2, NW_R[1] - 2) : t(v, w, w - 12, NW_R[1] + 2, NW_R[2] - 1);
}
function nwRadar(c, nodes) {
  const key = JSON.stringify(nodes.map((n) => [n.id, n.up, nwRadius(c, n)]));
  if (c.ui.nwRad?.key === key) return c.ui.nwRad.out;
  // wer zusammengehört, liegt im Kreis nebeneinander; probiert werden Reihenfolge und Drehung, bis sich möglichst wenige Namen überdecken
  const kette = (n, l = []) => { if (!l.includes(n)) { l.push(n); nodes.filter((x) => x.up === n.id).forEach((x) => kette(x, l)); } return l; };
  let fam = nodes.filter((n) => n.id !== NW_BR && (n.up === NW_BR || !n.up)).map((n) => kette(n)), z = 7, best = null;
  const rest = nodes.filter((n) => n.id !== NW_BR && !fam.some((f) => f.includes(n))); if (rest.length) fam.push(rest);
  const wuerfel = () => (z = (z * 16807) % 2147483647) / 2147483647; // immer dieselbe Folge, damit das Bild gleich bleibt
  const ort = (n, w) => { const r = nwRadius(c, n); return { x: 50 + Math.min(r, 43) * Math.cos(w), y: NW_MY + r * NW_HY * Math.sin(w) }; };
  const winkel = (ring, dreh) => ring.map((n, i) => ((i + dreh) / ring.length) * 2 * Math.PI), lage = (ring, w) => ring.map((n, i) => ort(n, w[i]));
  const eng = (l) => { let t = 0; const q = [...l, { x: 50, y: NW_MY }]; for (let i = 0; i < q.length; i++) for (let j = i + 1; j < q.length; j++) t += Math.max(0, 122 - Math.abs(q[i].x - q[j].x) * 8.4) * Math.max(0, 78 - Math.abs(q[i].y - q[j].y) * 4.8); return t; };
  for (let v = 0; v < 200 && !(best?.t === 0); v++) {
    const ring = fam.flat();
    for (let d = 0; d < 1; d += 0.25) for (let k = 0; k < ring.length; k++) { const w = winkel(ring, k + d), l = lage(ring, w), t = eng(l); if (!best || t < best.t) best = { t, l, ring, w }; }
    fam = fam.map((f) => [wuerfel(), wuerfel() < 0.5 ? f : [...f].reverse()]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
  }
  // Feinschliff: einzelne Geräte auf ihrem Ring etwas verschieben, der Abstand zur Mitte bleibt
  for (let v = 0; v < 1500 && best?.t > 0; v++) { const i = Math.floor(wuerfel() * best.ring.length), w = [...best.w]; w[i] += (wuerfel() - 0.5) * 0.7; const l = [...best.l]; l[i] = ort(best.ring[i], w[i]); const t = eng(l); if (t < best.t) best = { ...best, t, l, w }; }
  const out = new Map([[NW_BR, { x: 50, y: NW_MY }], ...(best?.ring || []).map((n, i) => [n.id, best.l[i]])]);
  c.ui.nwRad = { key, out };
  return out;
}
const NW_MY = 47, NW_HY = 0.95; // unten bleibt Platz für die Namen

// Ansicht „Baum“: links die Zentrale, dann was direkt an ihr hängt, rechts was an einem Verstärker hängt
function nwTree(nodes) {
  const out = new Map(), by = new Map(nodes.map((n) => [n.id, n])), kids = (id) => nodes.filter((n) => n.up === id && n.id !== NW_BR);
  const top = nodes.filter((n) => n.id !== NW_BR && (!by.has(n.up) || n.up === NW_BR)).sort((a, b) => kids(b.id).length - kids(a.id).length || (a.guess ? 1 : 0) - (b.guess ? 1 : 0) || (b.rssi ?? -999) - (a.rssi ?? -999));
  const gr = (id, weg = []) => Math.max(1, kids(id).filter((k) => !weg.includes(k.id)).reduce((t, k) => t + gr(k.id, [...weg, id]), 0)), ges = top.reduce((t, n) => t + gr(n.id), 0) || 1, H = 97 / ges;
  const setz = (n, von, x, weg) => { out.set(n.id, { x, y: 1.5 + (von + gr(n.id, weg) / 2) * H }); let q = von; for (const k of kids(n.id)) if (!weg.includes(k.id)) { setz(k, q, Math.min(88, x + 35), [...weg, n.id]); q += gr(k.id, [...weg, n.id]); } };
  let q = 0;
  for (const n of top) { setz(n, q, 33, [n.id]); q += gr(n.id); }
  out.set(NW_BR, { x: 6, y: 50 });
  return out;
}

// ---------- Platz schaffen
// Symbole, die sich verdecken, rücken in der Anzeige auseinander; gespeichert bleibt der gewählte Platz
const nwR = (n) => (n.id === NW_BR ? 25 : n.role === 'router' ? 20 : 18); // Radius in Punkten, wie im Stylesheet
function nwLuft(c, nodes, pos) {
  const px = c.ui.nwPx; if (!px) return pos;
  const l = nodes.filter((n) => pos.has(n.id)).map((n) => { const p = pos.get(n.id); return { n, r: nwR(n), x: p.x / 100 * px[0], y: p.y / 100 * px[1] }; });
  for (let v = 0, eng = true; v < 80 && eng; v++) {
    eng = false;
    for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) {
      const a = l[i], b = l[j], dx = b.x - a.x || 0.1, dy = b.y - a.y || 0.1, d = Math.hypot(dx, dy), f = a.r + b.r + 5 - d;
      if (f < 0.3) continue;
      eng = true;
      const t = a.n.id === NW_BR ? 0 : b.n.id === NW_BR ? 1 : 0.5;
      a.x -= dx / d * f * t; a.y -= dy / d * f * t; b.x += dx / d * f * (1 - t); b.y += dy / d * f * (1 - t);
    }
  }
  return new Map(l.map((a) => [a.n.id, { ...pos.get(a.n.id), x: a.x / px[0] * 100, y: a.y / px[1] * 100 }]));
}

// Namen suchen sich rund um ihr Symbol den Platz, an dem sie nichts verdecken: am liebsten darunter
const NW_ORT = [[0, 1, 0], [0, -1, 5], [1, 0, 7], [-1, 0, 7], [0.5, 1, 6], [-0.5, 1, 6], [0.5, -1, 9], [-0.5, -1, 9], [1, 1, 10], [-1, 1, 10], [1, -1, 12], [-1, -1, 12], [1, 0.5, 9], [-1, 0.5, 9], [1, -0.5, 9], [-1, -0.5, 9]];
function nwNamen(c, box) {
  const pl = box.parentElement, nah = !!nwZ(c), W = pl.clientWidth, H = pl.clientHeight, ox = nah ? 0 : box.offsetLeft, oy = nah ? 0 : box.offsetTop; // vergrößert zählt der Rand nicht, sonst springen Namen beim Schieben
  const l = [...box.querySelectorAll('.nwn')].map((el) => ({ id: el.dataset.nw, s: el.querySelector('span'), x: el.offsetLeft, y: el.offsetTop, r: el.querySelector('i').offsetWidth / 2 })).filter((n) => n.s);
  if (!l.length || !W) return;
  for (const n of l) { // umbrochene Namen auf ihre wirkliche Breite bringen
    n.s.style.width = ''; n.w = n.s.offsetWidth; n.h = n.s.offsetHeight;
    if (n.h > 26) { const g = document.createRange(); g.selectNodeContents(n.s); const k = n.s.getBoundingClientRect().width / n.w || 1, m = Math.ceil(g.getBoundingClientRect().width / k) + 18; if (m < n.w) { n.s.style.width = `${m}px`; if (n.s.offsetHeight > n.h) n.s.style.width = ''; else n.w = m; } }
  }
  const key = JSON.stringify([W, H, ox, oy, nah, l.map((n) => [n.id, n.x, n.y, n.w, n.h])]);
  let wahl = c.ui.nwOrt?.key === key ? c.ui.nwOrt.wahl : null;
  const kasten = (n, [a, b]) => { const g = 3, schraeg = Math.abs(a) === 1 && Math.abs(b) === 1 ? 0.72 : 1; return { x: n.x + (Math.abs(a) === 1 ? a * (n.r * schraeg + g + n.w / 2) : a * (n.w / 2)) - n.w / 2, y: n.y + (Math.abs(b) === 1 ? b * (n.r * schraeg + g + n.h / 2) : b * (n.h / 2)) - n.h / 2, w: n.w, h: n.h }; };
  const ueber = (p, q, d = 2) => Math.max(0, Math.min(p.x + p.w, q.x + q.w) - Math.max(p.x, q.x) + d) * Math.max(0, Math.min(p.y + p.h, q.y + q.h) - Math.max(p.y, q.y) + d);
  if (!wahl && (c._drag?.nw || c._nwG?.on) && c.ui.nwOrt) wahl = l.map((n) => c.ui.nwOrt.wahl[c.ui.nwOrt.ids.indexOf(n.id)] || 0); // beim Ziehen springt nichts
  else if (!wahl) {
    const strich = [...box.querySelectorAll('.nwl path:not(.nl)')].map((p) => { const z = p.getAttribute('d').match(/-?[\d.]+/g).map(Number); return [z[0] / 100 * box.clientWidth, z[1] / 100 * box.clientHeight, z[2] / 100 * box.clientWidth, z[3] / 100 * box.clientHeight]; });
    const titel = [...box.querySelectorAll('.nwr b')].map((b) => ({ x: b.parentElement.offsetLeft + b.offsetLeft, y: b.parentElement.offsetTop + b.offsetTop, w: b.offsetWidth, h: b.offsetHeight }));
    const hinter = (k, [x1, y1, x2, y2]) => { let a = 0, b = 1; for (const [o, d, von, bis] of [[x1, x2 - x1, k.x, k.x + k.w], [y1, y2 - y1, k.y, k.y + k.h]]) { if (!d) { if (o < von || o > bis) return 0; continue; } const s = (von - o) / d, t = (bis - o) / d; a = Math.max(a, Math.min(s, t)); b = Math.min(b, Math.max(s, t)); } return b > a ? (b - a) * Math.hypot(x2 - x1, y2 - y1) : 0; };
    const fest = l.map((n) => NW_ORT.map((o) => { // was unabhängig von den anderen Namen stört
      const k = kasten(n, o), raus = nah ? 0 : Math.max(0, -ox - k.x) + Math.max(0, k.x + k.w + ox - W) + Math.max(0, -oy - 10 - k.y) + Math.max(0, k.y + k.h + oy - H - 4);
      return { k, t: o[2] + raus * 60 + l.reduce((t, m) => t + (m === n ? 0 : ueber(k, { x: m.x - m.r, y: m.y - m.r, w: m.r * 2, h: m.r * 2 }) * 6), 0) + titel.reduce((t, b) => t + ueber(k, b) * 2, 0) + strich.reduce((t, g) => t + hinter(k, g) * 0.22, 0) };
    }));
    let z = 11, best = null; const wuerfel = () => (z = (z * 16807) % 2147483647) / 2147483647;
    for (let v = 0, n = l.length > 30 ? 8 : 40; v < n; v++) {
      const w = l.map(() => (v ? Math.floor(wuerfel() * NW_ORT.length) : 0));
      for (let u = 0, neu = true; u < 12 && neu; u++) {
        neu = false;
        l.forEach((_, i) => { let bi = w[i], bt = Infinity; NW_ORT.forEach((__, o) => { let t = fest[i][o].t; for (let j = 0; j < l.length; j++) if (j !== i) t += ueber(fest[i][o].k, fest[j][w[j]].k) * 3; if (t < bt - 1e-6) { bt = t; bi = o; } }); if (bi !== w[i]) { w[i] = bi; neu = true; } });
      }
      let t = 0; w.forEach((o, i) => { t += fest[i][o].t; for (let j = i + 1; j < l.length; j++) t += ueber(fest[i][o].k, fest[j][w[j]].k) * 3; });
      if (!best || t < best.t) best = { t, w };
    }
    wahl = best.w;
  }
  if (!c._drag?.nw && !c._nwG?.on) c.ui.nwOrt = { key, wahl, ids: l.map((n) => n.id) };
  l.forEach((n, i) => { const k = kasten(n, NW_ORT[wahl[i]]); Object.assign(n.s.style, { left: `${k.x - n.x}px`, top: `${k.y - n.y}px`, transform: 'none' }); });
}

// ---------- Zeichnen
const nwBars = (c, rssi) => { const q = nwQ(c, rssi), n = { good: 3, fair: 2, poor: 1, none: 0 }[q]; return `<i class="nwb" style="--q:${NW_COL[q]}">${[1, 2, 3].map((i) => `<s class="${i <= n ? 'on' : ''}"></s>`).join('')}</i>`; };

function nwScene(c, d, pos, edit, art = '') {
  const sel = d.by.has(c.ui.nwSel) ? c.ui.nwSel : null, o = c.cfg.network, nah = new Set([sel]);
  const line = (a, b, rssi, k) => { const p = pos.get(a), q = pos.get(b); if (!p || !q) return ''; const m = ((p.x + q.x) / 2).toFixed(2), f = (v) => v.toFixed(2); return `<path class="${k}" d="M${f(q.x)} ${f(q.y)}${art === 'baum' ? `C${m} ${f(q.y)} ${m} ${f(p.y)} ` : 'L'}${f(p.x)} ${f(p.y)}" stroke="${NW_COL[nwQ(c, rssi)]}"/>`; };
  const weg = d.nodes.filter((n) => n.up && n.ok), fest = new Set(weg.map((n) => [n.id, n.up].sort().join('|')));
  for (const n of weg) { if (n.id === sel) nah.add(n.up); if (n.up === sel) nah.add(n.id); }
  const neben = art === 'baum' ? [] : d.links.filter((l) => !fest.has([l.a, l.b].sort().join('|')) && d.by.get(l.a)?.ok && d.by.get(l.b)?.ok && (sel ? l.a === sel || l.b === sel : o.links === 'all'));
  if (sel) for (const l of neben) nah.add(l.a === sel ? l.b : l.a);
  const svg = `<svg class="nwl" viewBox="0 0 100 100" preserveAspectRatio="none">${neben.map((l) => line(l.a, l.b, l.rssi, `nl${sel ? ' an' : ''}`)).join('')}${weg.map((n) => line(n.id, n.up, n.rssi, `${n.guess ? 'gu' : ''}${sel && n.id !== sel && n.up !== sel ? ' aus' : ''}`)).join('')}</svg>`;
  return svg + d.nodes.map((n) => {
    const p = pos.get(n.id), q = n.ok ? nwQ(c, n.rssi) : 'none'; if (!p) return '';
    const wert = o.values === false || n.id === NW_BR ? '' : n.ok ? (n.rssi === null ? '' : `<em>${nwDb(n.rssi)}</em>`) : '<em>offline</em>';
    return `<button class="nwn ${n.role}${art === 'baum' && d.nodes.some((x) => x.up === n.id) ? ' voll' : ''}${n.ok ? '' : ' off'}${n.id === sel ? ' sel' : ''}${sel && !nah.has(n.id) ? ' aus' : ''}${p.frei && edit ? ' frei' : ''}" style="left:${p.x.toFixed(2)}%;top:${p.y.toFixed(2)}%;--q:${n.id === NW_BR ? '#8fc3ff' : NW_COL[q]}" data-nw="${esc(n.id)}"${edit ? '' : ` data-act="nwsel:${esc(n.id)}"`} aria-label="${esc(n.name)}"><i>${ic(n.icon)}</i>${o.names === false && n.id !== sel ? wert && `<span>${wert}</span>` : `<span>${esc(n.name)}${wert}</span>`}</button>`;
  }).join('');
}

function nwPlan(c, d) {
  const src = nwSrc(c), edit = !!c.ui.nwEdit, pos = edit ? nwPos(c, d.nodes) : nwLuft(c, d.nodes, nwPos(c, d.nodes)), plain = c.cfg.network.tint !== 'color';
  let bg = '', url = null;
  if (src === 'rooms') bg = nwRooms(c).map((r, i) => `<div class="nwr${edit ? ' ed' : ''}" data-nwr="${i}" style="left:${r.x}%;top:${r.y}%;width:${r.w}%;height:${r.h}%"><b>${esc(r.name || c._hass.areas?.[r.area]?.name || '')}</b>${edit ? '<u data-nwz></u>' : ''}</div>`).join('');
  else {
    const s = src === 'vacuum' ? c.S(nwMap(c)) : null, pic = src === 'image' ? c.cfg.network.image : s?.attributes?.entity_picture;
    if (pic) { url = c.url(pic); if (s && !/[?&]state=/.test(url)) url += `${url.includes('?') ? '&' : '?'}_v=${encodeURIComponent(s.state)}`; }
    bg = url ? `<img class="${plain ? 'pl' : ''}" src="${esc(url)}" alt="">` : `<div class="nwx">${src === 'image' ? 'Noch kein Bild eingetragen' : 'Die Karte ist gerade nicht da'}</div>`;
  }
  return `<div class="nwp${edit ? ' ed' : ''}"><div class="nwi ${src}" data-js>${bg}${nwScene(c, d, pos, edit)}</div></div>`;
}

const nwRow = (c, n, sub, rssi = n.rssi) => `<button class="nwz${n.ok ? '' : ' off'}" data-act="nwsel:${esc(n.id)}"><span class="ni">${ic(n.icon)}</span><span class="nt"><b>${esc(n.name)}</b><span>${esc(sub)}</span></span>${n.id === NW_BR && rssi === null ? '' : `<strong>${n.ok ? nwDb(rssi) : 'offline'}</strong>${nwBars(c, n.ok ? rssi : null)}`}</button>`;
const nwVia = (d, n) => (!n.ok ? 'Nicht erreichbar' : n.up ? `über ${d.by.get(n.up).name}` : 'Verbindung unbekannt');
// schwächster zuerst, ohne Messwert ganz unten
const nwSort = (l) => [...l].sort((a, b) => a.ok - b.ok || (a.rssi ?? 0) - (b.rssi ?? 0) || a.name.localeCompare(b.name, 'de'));

// Geräteliste: nach Empfang, Name oder Raum, nochmal antippen dreht die Richtung. Ohne Messwert immer unten, offline zählt als schwächster
const NW_SORT = { rssi: 'Empfang', name: 'Name', room: 'Raum' };
function nwListe(c, l) {
  const { k, ab } = c.ui.nwSort || { k: 'rssi' }, r = ab ? -1 : 1, leer = (n) => (k === 'rssi' ? n.ok && n.rssi === null : k === 'room' && !n.room), de = (a, b) => a.localeCompare(b, 'de');
  const v = { rssi: (a, b) => (a.ok ? a.rssi : -999) - (b.ok ? b.rssi : -999), name: (a, b) => de(a.name, b.name), room: (a, b) => de(a.room, b.room) }[k];
  return [...l].sort((a, b) => leer(a) - leer(b) || (leer(a) ? 0 : v(a, b) * r) || de(a.name, b.name));
}
ACTIONS.nwsort = (c, k) => { const s = c.ui.nwSort || { k: 'rssi' }; c.ui.nwSort = { k, ab: s.k === k ? !s.ab : false }; c.update(true); };
const nwLogBtn = '<button class="zb nwlb" data-act="nwlog">' + ic('clock') + 'Protokoll</button>';

// Protokoll: wann ein Gerät für Home Assistant nicht erreichbar war, aus dem Verlauf je einer Entität (nur lesen)
const NW_TAGE = 10;
async function nwLogLoad(c, nodes) {
  const w = (e) => { const i = ['climate', 'light', 'switch', 'cover', 'lock', 'binary_sensor', 'sensor'].indexOf(e.split('.')[0]); return i < 0 ? 99 : i; };
  const wer = new Map(nodes.map((n) => [nwEnts(c, n.id).filter((e) => c._hass.states[e]).sort((a, b) => w(a) - w(b))[0], n.id]).filter((x) => x[0]));
  if (!wer.size) return [];
  const von = Date.now() - NW_TAGE * 864e5, r = await c._hass.callWS({ type: 'history/history_during_period', start_time: new Date(von).toISOString(), entity_ids: [...wer.keys()], minimal_response: true, no_attributes: true, significant_changes_only: false });
  const l = [];
  for (const [e, id] of wer) {
    const neu = (Number(c._hass.devices[id]?.created_at) || 0) * 1000; // davor gehörte der Verlauf zu einer anderen Anbindung
    let weg = null;
    for (const x of r?.[e] || []) {
      const t = (x.lc ?? x.lu) * 1000;
      if (x.s === 'unavailable') weg ??= t;
      else if (weg !== null) { if (weg >= neu) l.push({ ids: [id], a: weg, b: t }); weg = null; }
    }
    if (weg !== null) l.push({ ids: [id], a: Math.max(weg, neu), b: null });
  }
  // Was viele im selben Moment trifft, ist ein Neustart oder die Zentrale: eine Zeile
  const out = [], viele = Math.max(3, wer.size / 2);
  l.sort((a, b) => a.a - b.a);
  for (let i = 0; i < l.length;) {
    let j = i; while (j < l.length && l[j].a - l[i].a < 15e3) j++;
    const g = l.slice(i, j), ids = [...new Set(g.flatMap((x) => x.ids))];
    if (ids.length >= viele) out.push({ ids, a: l[i].a, b: g.some((x) => x.b === null) ? null : Math.max(...g.map((x) => x.b)) });
    else out.push(...g.filter((x) => x.b === null || x.b - x.a >= 2000)); // ein einzelnes Zucken ist nur das Neuladen in Home Assistant
    i = j;
  }
  return out.reverse();
}
const nwDauer = (ms) => { const s = Math.round(ms / 1000), m = Math.floor(s / 60), h = Math.floor(m / 60); return s < 2 ? 'kurz' : s < 60 ? `${s} s` : m < 60 ? `${m} min` : h < 48 ? `${h} h${m % 60 ? ` ${m % 60} min` : ''}` : `${Math.round(h / 24)} Tage`; };
function nwSheet(c) {
  if (!c.ui.nwLog || c._page !== 'network') return null;
  const d = nwData(c); if (!d) return null;
  const nodes = d.nodes.filter((n) => n.id !== NW_BR), sel = d.by.get(c.ui.nwSel), eins = sel && sel.id !== NW_BR ? sel : null, key = 'nwlog', alle = c.load(key, 60e3, () => nwLogLoad(c, nodes));
  const l = alle?.filter((x) => !eins || x.ids.includes(eins.id)), tag = (t) => { const n = dayDiff(t); return n === 0 ? 'Heute' : n === -1 ? 'Gestern' : `${wdShort(new Date(t))}, ${dm(new Date(t))}`; }, uhr = (t, a) => `${dayDiff(t) === dayDiff(a) ? '' : `${tag(t)} `}${hm(t)}`;
  let vor = '';
  const zeile = (x) => {
    const n = d.by.get(x.ids[0]), viele = x.ids.length > 1, t = tag(x.a), kopf = t === vor ? '' : `<div class="cap">${t}</div>`; vor = t;
    const wieder = x.b === null ? 'noch nicht wieder da' : `wieder da ${uhr(x.b, x.a)}`;
    return `${kopf}<div class="nwz${x.b === null ? ' weg' : ''}"><span class="ni">${ic(viele ? 'mesh' : n?.icon || 'plug')}</span><span class="nt"><b>${viele ? `${x.ids.length} Geräte gleichzeitig` : esc(n?.name || 'Gerät')}</b><span>weg ${hm(x.a)} · ${wieder}</span></span><strong>${nwDauer((x.b ?? Date.now()) - x.a)}</strong></div>`;
  };
  const inhalt = l ? (l.length ? l.slice(0, 200).map(zeile).join('') : '<div class="nwx">Keine Abbrüche aufgezeichnet</div>') : `<div class="nwx">${c.data[key]?.err ? 'Verlauf nicht lesbar' : 'Wird gelesen …'}</div>`;
  return `<div id="sheet" class="open"><div class="dim" data-act="nwlog"></div><section class="sheet enpop nwpp" style="--c:#8fc3ff"><div class="enph"><div class="ebi">${ic('clock')}</div><div class="eti"><b>Protokoll</b><span>${eins ? esc(eins.name) : 'Alle Geräte'} · letzte ${NW_TAGE} Tage</span></div><button class="rb" data-act="nwlog" aria-label="Schließen">${ic('x')}</button></div><div class="nwpl scroll">${inhalt}</div></section></div>`;
}
ACTIONS.nwlog = (c) => { c.ui.nwLog = !c.ui.nwLog; c.update(true); };

function nwSide(c, d) {
  const n = d.by.get(c.ui.nwSel), fact = (v, t, k = '') => `<div class="${k}"><b>${v}</b><span>${t}</span></div>`;
  if (n) {
    const kids = nwSort(d.nodes.filter((x) => x.up === n.id)), rest = d.links.filter((l) => l.a === n.id || l.b === n.id).map((l) => ({ n: d.by.get(l.a === n.id ? l.b : l.a), rssi: l.rssi })).filter((x) => x.n.id !== n.up && !kids.includes(x.n)).sort((a, b) => (b.rssi ?? -999) - (a.rssi ?? -999));
    const art = n.id === NW_BR ? 'Zentrale' : n.role === 'router' ? 'Verstärker' : 'Endgerät';
    return `<div class="tile nwt" ${c.in()}><div class="nwh"><div class="ni">${ic(n.icon)}</div><div class="nt"><b>${esc(n.name)}</b><span>${esc([n.room, art].filter(Boolean).join(' · '))}</span></div><button class="rb" data-act="nwsel:" aria-label="Schließen">${ic('x')}</button></div>
      ${n.id === NW_BR ? '' : `<div class="nwk" style="--q:${NW_COL[n.ok ? nwQ(c, n.rssi) : 'none']}"><b>${n.ok ? (n.rssi === null ? NW_TXT.none : `${nwDb(n.rssi)}<small>dBm</small>`) : 'Offline'}</b><span>${esc(nwVia(d, n))}${n.guess && n.ok ? ' (erschlossen)' : ''}</span></div>`}
      <div class="nws scroll">${kids.length ? `<div class="cap">Hängt hier dran</div>${kids.map((x) => nwRow(c, x, x.room)).join('')}` : ''}${rest.length ? `<div class="cap">Hört auch</div>${rest.map((x) => nwRow(c, x.n, x.n.room, x.rssi)).join('')}` : ''}</div>${n.id === NW_BR ? '' : nwLogBtn}</div>`;
  }
  const g = d.nodes.filter((x) => x.id !== NW_BR), weak = g.filter((x) => x.ok && nwQ(c, x.rssi) === 'poor').length, off = g.filter((x) => !x.ok).length, so = c.ui.nwSort || { k: 'rssi' };
  return `<div class="tile nwt" ${c.in()}><div class="cap">Thread-Netz${d.channel ? `<small>${[`Kanal ${d.channel}`, isFinite(d.stand) ? `Stand ${when(d.stand)}` : ''].filter(Boolean).join(' · ')}</small>` : ''}</div>
    <div class="nwf">${fact(g.length, 'Geräte')}${fact(g.filter((x) => x.role === 'router').length, 'Verstärker')}${fact(weak, 'Schwach', weak ? 'poor' : '')}${fact(off, 'Offline', off ? 'poor' : '')}</div>
    <div class="cap">Geräte<div class="nwsb">${Object.entries(NW_SORT).map(([k, t]) => `<button class="${k === so.k ? 'on' : ''}" data-act="nwsort:${k}" aria-label="Nach ${t} sortieren">${t}${k === so.k ? `<i>${so.ab ? '↓' : '↑'}</i>` : ''}</button>`).join('')}</div></div><div class="nws scroll">${nwListe(c, g).map((x) => nwRow(c, x, so.k === 'room' ? x.room || 'Ohne Raum' : nwVia(d, x))).join('')}</div>${nwLogBtn}</div>`;
}

// Ansicht „Räume“: je Raum eine Karte, schwächster Empfang zuerst
function nwRoomCards(c, d) {
  const m = new Map();
  for (const n of nwSort(d.nodes.filter((x) => x.id !== NW_BR))) m.set(n.room || 'Ohne Raum', [...(m.get(n.room || 'Ohne Raum') || []), n]);
  return `<div class="nwrc scroll">${[...m].sort((a, b) => b[1].length - a[1].length).map(([r, l]) => `<div class="nwq"><div class="cap">${esc(r)}</div>${l.map((n) => nwRow(c, n, nwVia(d, n))).join('')}</div>`).join('')}</div>`;
}

PAGES.network = {
  watch: (c) => nwDevs(c).flatMap((d) => nwEnts(c, d.id)),
  head(c) {
    const ks = Object.keys(NW_VIEWS), k0 = ks.length, i = ks.indexOf(nwView(c));
    return c.ui.nwEdit || !c.cfg.network.switch ? '' : `<div class="seg nwv"><div class="si" style="left:calc(4px + ${i} * (100% - 8px) / ${k0});width:calc((100% - 8px) / ${k0})"></div>${ks.map((k) => `<button data-act="nwview:${k}">${NW_VIEWS[k]}</button>`).join('')}</div>`;
  },
  render(c) {
    if (!nwDevs(c).length) return '<div class="empty">Keine Matter-Geräte gefunden.</div>';
    const d = nwData(c), v = nwView(c), e = c.ui.nwEdit;
    if (!d) return `<div class="tile nwm"><div class="nwx">${c.data.nw?.err ? 'Netz nicht lesbar. Dafür muss das angemeldete Konto Verwalter sein.' : 'Netz wird gelesen …'}</div></div>`;
    const btn = (a, i, t, k = '') => `<button class="zb${k}" data-act="${a}">${i ? ic(i) : ''}${t}</button>`;
    const gz = nwZ(c) ? btn('nwzall', e ? 'grid' : 'x', e ? 'Ganze Karte' : 'Zurücksetzen') : '';
    const rechts = gz + (e ? `${btn('nwundo', 'left', 'Zurück', e.past.length ? '' : ' na')}${btn('nwcancel', 'x', 'Abbrechen')}${btn('nwsave', 'check', 'Fertig', ' on')}`
      : `${v === 'plan' ? btn('nwedit', 'grid', 'Anordnen') : ''}<button class="zb ri${c.ui.nwBusy ? ' dreh' : ''}" data-act="nwload" aria-label="Neu messen">${ic('refresh')}</button>`);
    const leg = e ? `<span>${nwSrc(c) === 'rooms' ? 'Räume und Geräte ziehen, an der Ecke die Größe ändern' : 'Geräte an ihren Platz ziehen'}</span>` : `<span class="nwg">${['good', 'fair', 'poor'].map((q) => `<i style="background:${NW_COL[q]}"></i>${NW_TXT[q]}`).join('')}<u></u>Kein Messwert</span>`;
    const body = v === 'plan' ? nwPlan(c, d) : v === 'radar' ? `<div class="nwp"><div class="nwi radar" data-js>${[2, 1, 0].map((i) => `<div class="nwo" style="--r:${NW_R[i]};--h:${NW_R[i] * NW_HY};--m:${NW_MY};--q:${NW_COL[['good', 'fair', 'poor'][i]]}"></div>`).join('')}${nwScene(c, d, nwRadar(c, d.nodes), false, 'radar')}</div></div>`
      : v === 'tree' ? `<div class="nwp"><div class="nwi baum" data-js>${nwScene(c, d, nwTree(d.nodes), false, 'baum')}</div></div>` : nwRoomCards(c, d);
    return `<div class="tile nwm" ${c.in()}><div class="mh">${leg}<div class="nwa">${rechts}</div></div>${body}</div><div class="nwc">${nwSide(c, d)}</div>`;
  },
  // Zeichenfläche einpassen: Kartenbild ohne leeren Rand, sonst die ganze Fläche
  after(c) {
    const box = c._root.querySelector('.nwi'), img = box?.querySelector('img');
    if (!box) return;
    const namen = () => {
      if (box.classList.contains('baum') || c._nwG?.on) return;
      const px = [box.clientWidth, box.clientHeight];
      if (!box.classList.contains('radar') && px[0] && String(px) !== String(c.ui.nwPx)) { c.ui.nwPx = px; setTimeout(() => c.update(true)); }
      nwNamen(c, box);
    };
    if (!img) { c._nwB = null; nwZeig(c, box); namen(); return; }
    const fit = () => {
      if (!box.parentElement) return; // inzwischen ein anderes Design
      const nw = img.naturalWidth, nh = img.naturalHeight, W = box.parentElement.clientWidth, H = box.parentElement.clientHeight - 30; // unten Platz für Namen
      if (!nw) return;
      if (c.ui.nwKey !== img.src) { c.ui.nwKey = img.src; const b = trimBox(img), neu = JSON.stringify(b) !== JSON.stringify(c.ui.nwBox); c.ui.nwBox = b; if (neu) setTimeout(() => c.update(true)); }
      const b = c.ui.nwBox || { x0: 0, y0: 0, x1: 1, y1: 1 }, bw = (b.x1 - b.x0) * nw, bh = (b.y1 - b.y0) * nh, s = Math.min(W / bw, H / bh);
      c._nwB = { l: (W - bw * s) / 2 - b.x0 * nw * s, t: (H - bh * s) / 2 - b.y0 * nh * s, w: nw * s, h: nh * s };
      nwZeig(c, box);
      namen();
    };
    if (img.complete) fit(); else img.onload = fit;
  },
};
// Das Design kommt aus den Einstellungen. Mit „switch“ lässt es sich auch auf der Seite wechseln, bis in den Einstellungen ein anderes gewählt wird
const nwView = (c) => { const v = NW_VIEWS[c.cfg.network.view] ? c.cfg.network.view : 'plan', u = c.ui.nwView; return c.cfg.network.switch && u?.von === v && NW_VIEWS[u.v] ? u.v : v; };

ACTIONS.nwview = (c, v) => { c.ui.nwView = { v, von: c.cfg.network.view }; c.update(true); };
ACTIONS.nwsel = (c, id) => { c.ui.nwSel = id && id !== c.ui.nwSel ? id : null; c.update(true); };
// Neu messen: die Verstärker am Strom einzeln abfragen lassen (wie „Neu abfragen“ in Home Assistant), Batteriegeräte bleiben in Ruhe
// Automatisch im Takt der Uhr, ab Mitternacht gezählt: bei 60 Minuten immer zur vollen Stunde, egal welche Seite offen ist.
// Laufen mehrere Dashboards, fangen sie leicht versetzt an; wer sieht, dass schon gemessen wurde, lässt es
function nwAuto(c) {
  const o = c.cfg?.network;
  if (!o?.auto || !c._hass || !c.cfg.pages.some((p) => p.id === 'network') || c.ui.nwBusy || c.ui.nwEdit || c._nwG) return;
  const ms = clamp(Number(o.auto_minutes) || 60, 5, 1440) * 6e4, j = Date.now(), t0 = +dayStart(), takt = t0 + Math.floor((j - t0) / ms) * ms, d = c.data.nw;
  c._nwWarte ??= Math.random() * 2e4;
  if (c._nwTakt === takt || j - takt > 12e4 || j - takt < c._nwWarte || d?.loading) return; // verpasst: erst beim nächsten Mal wieder
  if (!d || d.t < takt) { if (d) d.t = 0; c.load('nw', 300e3, () => nwFetch(c)); return; }
  if (!d.v) return;
  c._nwTakt = takt;
  if (!(d.v.neu >= takt)) ACTIONS.nwload(c, 'auto');
}
ACTIONS.nwload = async (c, still) => {
  if (c.ui.nwBusy || !c.data.nw?.v) return;
  c.ui.nwBusy = true;
  if (!still) c.toast('Empfang wird neu gemessen', 4000);
  c.update(true);
  let fehler = 0;
  for (const n of c.data.nw.v.nodes.filter((x) => x.role === 'router')) await c._hass.callWS({ type: 'matter/interview_node', device_id: n.id }).catch(() => { fehler++; });
  c.ui.nwBusy = false;
  c.data.nw.t = 0;
  if (fehler && !still) c.toast(`${fehler} ${plural(fehler, 'Gerät hat', 'Geräte haben')} nicht geantwortet`, 3600);
  c.update(true);
};

// ---------- Zoomen und Schieben: nur die Abstände wachsen, Symbole und Namen bleiben gleich groß
// nwZm: { k: Design, z: Vergrößerung, x, y: Verschiebung in Punkten }
const nwZk = (c) => `${nwView(c)}:${nwSrc(c)}`;
const nwZ = (c) => (c.ui.nwZm?.k === nwZk(c) ? c.ui.nwZm : null);
function nwZeig(c, box) {
  const p = box.parentElement, W = p.clientWidth, H = p.clientHeight, b = c._nwB || { l: 0, t: 0, w: W, h: H }, z = nwZ(c);
  p.classList.toggle('zo', !!z);
  if (!z) { if (c._nwB) Object.assign(box.style, { width: `${b.w}px`, height: `${b.h}px`, left: `${b.l}px`, top: `${b.t}px` }); else box.removeAttribute('style'); return; }
  Object.assign(box.style, { width: `${b.w * z.z}px`, height: `${b.h * z.z}px`, left: `${z.x + b.l * z.z}px`, top: `${z.y + b.t * z.z}px` });
}
function nwZoom(c, box, z, x, y) {
  const p = box.parentElement;
  z = Math.min(z, 5);
  c.ui.nwZm = z < 1.03 ? null : { k: nwZk(c), z, x: clamp(x, p.clientWidth * (1 - z), 0), y: clamp(y, p.clientHeight * (1 - z), 0) };
  nwZeig(c, box);
}
const nwBox = (c) => c._root.querySelector('.nwp .nwi');
const nwOrtE = (c, e) => { const p = nwBox(c).parentElement, f = c._frac(p, e); return [f.x * p.clientWidth, f.y * p.clientHeight]; };
// Ausgangslage merken: bei zwei Fingern Mitte und Abstand, bei einem nur die Stelle
function nwzStart(c, on) {
  const l = [...c._nwP.values()], z = nwZ(c) || { z: 1, x: 0, y: 0 }, m = l.length > 1 ? [(l[0][0] + l[1][0]) / 2, (l[0][1] + l[1][1]) / 2] : l[0];
  c._nwG = { on, m, d: l.length > 1 ? Math.max(20, Math.hypot(l[0][0] - l[1][0], l[0][1] - l[1][1])) : 0, z: z.z, x: z.x, y: z.y };
}
function nwzDown(c, e) {
  if (e.isPrimary) { c._nwP = new Map(); c._nwG = null; }
  const p = e.target.closest?.('.nwp');
  if (!p || (e.pointerType === 'mouse' && e.button) || c._drag?.on) return false;
  const P = (c._nwP ||= new Map());
  if (P.size > 1) return true;
  P.set(e.pointerId, nwOrtE(c, e));
  if (P.size === 2) {
    c._drag = null; c._nwTap = null;
    for (const id of P.keys()) try { p.setPointerCapture(id); } catch (_) { /* egal */ }
    nwzStart(c, true);
    return true;
  }
  if (e.target.closest('.nwp.ed :is([data-nw],[data-nwr])')) return false; // beim Anordnen wird das Gerät gezogen
  if (!e.target.closest('[data-nw]')) { // doppelt tippen: hinein oder wieder alles
    const t = c._nwTap, j = Date.now();
    if (t && j - t.z < 320 && Math.hypot(e.clientX - t.x, e.clientY - t.y) < 24) { const [x, y] = nwOrtE(c, e); c._nwTap = null; if (nwZ(c)) c.ui.nwZm = null; else nwZoom(c, nwBox(c), 2.2, x * -1.2, y * -1.2); c.update(true); } else c._nwTap = { z: j, x: e.clientX, y: e.clientY };
  }
  nwzStart(c, false);
  return true;
}
function nwzMove(c, e) {
  const P = c._nwP, g = c._nwG;
  if (!g || !P?.has(e.pointerId)) return false;
  if (e.pointerType === 'mouse' && !e.buttons) { P.clear(); c._nwG = null; return false; }
  const box = nwBox(c); if (!box) return true;
  P.set(e.pointerId, nwOrtE(c, e));
  const l = [...P.values()];
  if (l.length > 1) {
    const d = Math.max(20, Math.hypot(l[0][0] - l[1][0], l[0][1] - l[1][1])), z = clamp(g.z * d / g.d, 1, 5), q = z / g.z;
    nwZoom(c, box, z, (l[0][0] + l[1][0]) / 2 - (g.m[0] - g.x) * q, (l[0][1] + l[1][1]) / 2 - (g.m[1] - g.y) * q);
  } else if (nwZ(c)) {
    const dx = l[0][0] - g.m[0], dy = l[0][1] - g.m[1];
    if (!g.on) { if (Math.hypot(dx, dy) < 7) return true; g.on = true; c._nwTap = null; try { box.parentElement.setPointerCapture(e.pointerId); } catch (_) { /* egal */ } }
    nwZoom(c, box, g.z, g.x + dx, g.y + dy);
  }
  return true;
}
function nwzUp(c, e) {
  const P = c._nwP, g = c._nwG;
  if (!P?.has(e.pointerId)) return false;
  P.delete(e.pointerId);
  if (!g) return false;
  if (P.size) { nwzStart(c, true); return true; }
  c._nwG = null;
  if (g.on) { c._held = true; setTimeout(() => { c._held = false; }, 60); c.update(true); } // den folgenden Klick verschlucken
  return true;
}
function nwzWheel(c, e) {
  const box = e.target.closest?.('.nwp') && nwBox(c);
  if (!box) return;
  e.preventDefault();
  const [x, y] = nwOrtE(c, e), a = nwZ(c) || { z: 1, x: 0, y: 0 }, z = clamp(a.z * (e.deltaY > 0 ? 1 / 1.18 : 1.18), 1, 5), q = z / a.z;
  nwZoom(c, box, z, x - (x - a.x) * q, y - (y - a.y) * q);
  clearTimeout(c._nwW); c._nwW = setTimeout(() => c.update(true), 180);
}
ACTIONS.nwzall = (c) => { c.ui.nwZm = null; c.update(true); };

// ---------- Anordnen: alles bleibt ein Entwurf, bis „Fertig“ gedrückt wird
const nwCopy = (e) => ({ pos: structuredClone(e.pos), rooms: structuredClone(e.rooms) });
ACTIONS.nwedit = (c) => {
  const src = nwSrc(c);
  c.ui.nwSel = null;
  c.ui.nwEdit = { pos: { ...(c.cfg.network.pos?.[src] || {}) }, rooms: src === 'rooms' ? nwRooms(c) : null, past: [] };
  c.update(true);
};
ACTIONS.nwundo = (c) => { const e = c.ui.nwEdit, p = e?.past.pop(); if (p) Object.assign(e, p); c.update(true); };
ACTIONS.nwcancel = (c) => { c.ui.nwEdit = null; c.update(true); };
ACTIONS.nwsave = (c) => {
  const e = c.ui.nwEdit, src = nwSrc(c), cur = c.editable(), n = { ...(cur.network || {}) };
  c.ui.nwEdit = null;
  if (e?.past.length) {
    n.pos = { ...(n.pos || {}), [src]: e.pos };
    if (src === 'rooms') n.rooms = e.rooms;
    c.edited({ ...cur, network: n });
  }
  c.update(true);
};
// Ziehen: was angefasst wurde (Gerät, Raum oder Ecke eines Raums)
function nwGrab(c, e) {
  const box = c.ui.nwEdit && e.target.closest?.('.nwp.ed .nwi');
  if (!box) return null;
  const n = e.target.closest('[data-nw]'), r = e.target.closest('[data-nwr]');
  if (!n && !r) return null;
  const d = nwData(c), pos = nwPos(c, d.nodes), i = r && Number(r.dataset.nwr), room = r && { ...c.ui.nwEdit.rooms[i] };
  const g = { nw: true, el: box.parentElement, box, x: e.clientX, y: e.clientY, a: c._frac(box, e), was: nwCopy(c.ui.nwEdit), on: false };
  if (n) return { ...g, id: n.dataset.nw, p: pos.get(n.dataset.nw) };
  // wer im Raum steht, zieht mit um
  return { ...g, i, room, size: !!e.target.closest('[data-nwz]'), mit: [...pos].filter(([, p]) => p.x >= room.x && p.x <= room.x + room.w && p.y >= room.y && p.y <= room.y + room.h) };
}
function nwDrag(c, g, e) {
  const ed = c.ui.nwEdit, b = c._frac(c._root.querySelector('.nwi'), e), dx = (b.x - g.a.x) * 100, dy = (b.y - g.a.y) * 100, r1 = (v) => Math.round(v * 10) / 10, ra = (v) => Math.round(v);
  if (!ed) return;
  if (g.id) ed.pos[g.id] = [r1(clamp(g.p.x + dx, 1, 99)), r1(clamp(g.p.y + dy, 1, 99))];
  else if (g.size) Object.assign(ed.rooms[g.i], { w: ra(clamp(g.room.w + dx, 8, 100 - g.room.x)), h: ra(clamp(g.room.h + dy, 10, 100 - g.room.y)) });
  else {
    const x = ra(clamp(g.room.x + dx, 0, 100 - g.room.w)), y = ra(clamp(g.room.y + dy, 0, 100 - g.room.h));
    Object.assign(ed.rooms[g.i], { x, y });
    for (const [id, p] of g.mit) ed.pos[id] = [r1(p.x + x - g.room.x), r1(p.y + y - g.room.y)];
  }
  c.update(true);
}
function nwDrop(c, g, cancel) {
  const ed = c.ui.nwEdit;
  if (!ed) return;
  if (cancel) Object.assign(ed, g.was); else { ed.past.push(g.was); if (ed.past.length > 50) ed.past.shift(); }
  c.update(true);
}

// ---------------------------------------------------------------- Seite: Sonstiges
// Alle Einträge aus now mit place: other – je Gerät eine große Kachel
PAGES.other = {
  scroll: true,
  render(c) {
    return c.cfg.now.map((o, i) => (o.place === 'other' ? nowItem(c, o, i) : '')).join('') || '<div class="empty">Noch keine Geräte hinterlegt.</div>';
  },
};

// ---------------------------------------------------------------- Seite: Energie
// Findet alle Leistungssensoren (device_class power) selbst. Abweichungen stehen in energy.devices und
// lassen sich über das Zahnrad einstellen. Zwei Ansichten: Szene (Haus mit Himmel) und Kreise.
// Plätze (energy.slots) geben jedem Teil Namen, Zähler, Ladestand usw.; gezeigt wird nur, was zugeordnet ist.
const EN_ROLES = {
  device: { name: 'Gerät', icon: 'plug', color: '#ffcf7a' },
  car: { name: 'Auto 1', icon: 'car', color: '#c3a9ff' },
  car2: { name: 'Auto 2', icon: 'car', color: '#ff9fd0' },
  heat: { name: 'Wärmepumpe', icon: 'flame', color: '#ff9d76' },
  solar: { name: 'Solar', icon: 'solar', color: '#ffd447', src: true },
  battery: { name: 'Akku', icon: 'battery', color: '#6fdcea', src: true },
  grid: { name: 'Netz', icon: 'pylon', color: '#9cc4ff', src: true },
};
const EN_PAL = ['#ffcf7a', '#8fd6ff', '#c9b3ff', '#ffab9a', '#8fe6c0', '#f5b6dc', '#b7c9ff', '#ffe39a', '#a5e3f0', '#e0b8a0', '#c4e89a', '#e3a9f0'];
const EN_ROOM_ICONS = [[/wohn|winterg/i, 'sofa'], [/küche|kueche/i, 'coffee'], [/schlaf|kinder|gäste/i, 'bed'], [/arbeit|büro/i, 'lamp'], [/flur|diele/i, 'door'], [/bad|wc/i, 'drop'], [/garten|terras|außen|hof/i, 'tree'], [/heiz|keller|wasch/i, 'washer']];
const EN_FACTOR = { W: 1, kW: 1000, MW: 1e6, mW: 0.001 };

function enGuess(s) {
  if (/wechselrichter|solar|photovolt|balkonkraft|\bpv\b|inverter/i.test(s)) return 'solar';
  if (/wallbox|ladestation|e-?auto|\bev\b|charger/i.test(s)) return 'car';
  if (/w(ä|ae)rmepumpe|heat ?pump/i.test(s)) return 'heat';
  if (/hausakku|stromspeicher|batteriespeicher|powerwall/i.test(s)) return 'battery';
  if (/stromz(ä|ae)hler|hausanschluss|netzbezug|netzeinspeisung|smart ?meter|3em\b/i.test(s)) return 'grid';
  return 'device';
}

// Alle bekannten Leistungssensoren samt Rolle; hide = nicht anzeigen
function enDevices(c) {
  const cfg = new Map(c.cfg.energy.devices.map((d) => [d.entity, d]));
  const H = c._hass, ids = [];
  for (const id in H.states) {
    if (!id.startsWith('sensor.')) continue;
    if (cfg.has(id)) { ids.push(id); continue; }
    if (H.states[id].attributes.device_class !== 'power') continue;
    const e = H.entities?.[id];
    if (e && (e.hidden || e.entity_category || e.platform === 'mobile_app')) continue;
    ids.push(id);
  }
  const text = (id) => `${H.states[id].attributes.friendly_name || ''} ${id.split('.')[1].replace(/_/g, ' ')}`;
  // Zähler mit Phasen: gibt es am selben Gerät eine Summe, zählt nur sie
  const sums = new Set(ids.filter((id) => /total|gesamt|summe/i.test(text(id))).map((id) => H.entities?.[id]?.device_id).filter(Boolean));
  return ids.map((id) => {
    const o = cfg.get(id) || {}, a = H.states[id].attributes, e = H.entities?.[id];
    const dev = H.devices?.[e?.device_id], t = text(id);
    let role = EN_ROLES[o.role] ? o.role : enGuess(`${t} ${dev?.name_by_user || dev?.name || ''} ${dev?.model || ''}`);
    // Pro 3EM ohne Summe = drei einzelne Stromkreise, kein Hauszähler
    if (!EN_ROLES[o.role] && role === 'grid' && /3em/i.test(dev?.model || '') && !sums.has(e.device_id) && enGuess(t) !== 'grid') role = enGuess(t);
    const st = H.states[id].state;
    const w = isNum(st) ? Number(st) * (EN_FACTOR[a.unit_of_measurement] || 1) * (o.invert ? -1 : 1) : null;
    const hide = o.hide ?? (sums.has(e?.device_id) && !/total|gesamt|summe/i.test(t));
    return { ...o, entity: id, role, w, hide, name: o.name || (a.friendly_name || id).replace(/[ _-]*(wirk)?(leistung|power)$/i, '') || id, area: areaOf(c, id), device: e?.device_id };
  }).sort((a, b) => a.name.localeCompare(b.name, 'de'));
}

const enSum = (l) => l.reduce((s, d) => s + (d.w || 0), 0);
// Netz/Akku: + = Strom kommt ins Haus, − = Strom geht hinaus; dir: in/out für Sensoren, die nur eine Richtung messen
const enSigned = (l) => l.reduce((s, d) => s + (d.dir === 'in' ? Math.abs(d.w || 0) : d.dir === 'out' ? -Math.abs(d.w || 0) : d.w || 0), 0);

// ---------- Plätze der Übersicht. fields: was man zuordnen kann [Schlüssel, Name, Art]
const EN_SLOTS = {
  grid: { name: 'Netz', icon: 'pylon', color: EN_COL.imp, fields: [['power', 'Leistung jetzt', 'power'], ['energy', 'Zähler Bezug', 'energy'], ['energy_out', 'Zähler Einspeisung', 'energy']] },
  solar: { name: 'Solar', icon: 'solar', color: EN_COL.solar, fields: [['power', 'Leistung jetzt', 'power'], ['energy', 'Zähler Ertrag', 'energy']] },
  battery: { name: 'Speicher', icon: 'battery', color: EN_COL.battery, cap: 1, fields: [['power', 'Leistung jetzt', 'power'], ['soc', 'Ladestand', 'soc'], ['energy', 'Zähler Entladen', 'energy'], ['energy_out', 'Zähler Laden', 'energy']] },
  home: { name: 'Haus', icon: 'home', color: EN_COL.home, fields: [['power', 'Geräte', 'power'], ['energy', 'Zähler Verbrauch', 'energy']] },
  car: { name: 'Auto 1', icon: 'car', color: EN_COL.car, cap: 1, fields: [['power', 'Ladeleistung', 'power'], ['soc', 'Ladestand', 'soc'], ['range', 'Reichweite', 'range'], ['energy', 'Zähler Ladung', 'energy']] },
  car2: { name: 'Auto 2', icon: 'car', color: EN_COL.car2, cap: 1, fields: [['power', 'Ladeleistung', 'power'], ['soc', 'Ladestand', 'soc'], ['range', 'Reichweite', 'range'], ['energy', 'Zähler Ladung', 'energy']] },
  water: { name: 'Wasser', icon: 'drop', color: EN_COL.water, fields: [['energy', 'Zählerstand', 'volume'], ['flow', 'Durchfluss jetzt', 'flow']] },
  gas: { name: 'Gas', icon: 'flame', color: EN_COL.gas, fields: [['energy', 'Zählerstand', 'volume'], ['flow', 'Durchfluss jetzt', 'flow']] },
};
const SLOT_OF = { device: 'home', heat: 'home', car: 'car', car2: 'car2', solar: 'solar', battery: 'battery', grid: 'grid' };
const EN_UNITS = { power: /^[mkM]?W$/, energy: /^[kM]?Wh$/, soc: /^%$/, range: /^(km|mi)$/, volume: /^(m³|L|ft³|CCF|gal)$/i, flow: /^(m³|L|mL|gal|ft³)\/(h|min|s)$/i };
const EN_GAS_MAX = 20; // m³/h, mehr schafft kein Hausanschluss
const EN_FLOW = { 'l/min': 1, 'l/h': 1 / 60, 'l/s': 60, 'ml/s': 0.06, 'm³/h': 1000 / 60, 'm³/min': 1000, 'm³/s': 6e4, 'gal/min': 3.785, 'ft³/min': 28.32 }; // → l/min

const enSlot = (c, k) => c.cfg.energy.slots?.[k] || {};
const enHasCar = (c, k, dev) => (dev || enDevices(c)).some((d) => d.role === k && !d.hide) || ['soc', 'range', 'energy'].some((f) => enSlot(c, k)[f]);
// Name in der Übersicht; mit nur einem Auto heißt es schlicht „Auto“
function enName(c, k, full) {
  if (k !== 'grid' && enSlot(c, k).name) return enSlot(c, k).name; // das Netz heißt immer nach der Richtung
  if ((k === 'car' || k === 'car2') && !full && !enHasCar(c, k === 'car' ? 'car2' : 'car')) return 'Auto';
  return EN_SLOTS[k].name;
}
// Ladestand: zugeordnet oder am selben Gerät gefunden
function enSocId(c, k, l) {
  if (enSlot(c, k).soc) return enSlot(c, k).soc;
  for (const d of l) {
    const id = d.soc || (d.device && Object.keys(c._hass.entities || {}).find((x) => c._hass.entities[x].device_id === d.device && c._hass.states[x]?.attributes.device_class === 'battery'));
    if (id) return id;
  }
  return null;
}
const enPlus = (l) => l.reduce((s, d) => s + Math.max(0, d.w || 0), 0);

// ---------- Alles, was gerade läuft
function enLive(c) {
  const all = enDevices(c), vis = all.filter((d) => !d.hide), by = (r) => vis.filter((d) => d.role === r);
  const L = { grid: by('grid'), solar: by('solar'), battery: by('battery'), car: by('car'), car2: by('car2'), home: vis.filter((d) => SLOT_OF[d.role] === 'home') };
  const sl = (k) => enSlot(c, k), cars = ['car', 'car2'].filter((k) => enHasCar(c, k, all));
  const S = Math.max(0, enSum(L.solar)), B = enSigned(L.battery), use = [...L.home, ...L.car, ...L.car2], used = enSum(use), meter = L.grid.length > 0;
  // ohne Zähler am Hausanschluss ist das Netz das, was die gemessenen Geräte noch brauchen
  const G = meter ? enSigned(L.grid) : Math.max(0, used - S - B);
  const back = use.reduce((s, d) => s + Math.max(0, -(d.w || 0)), 0); // z. B. Auto, das zurückspeist
  const m = { design: c.cfg.energy.design === 'circles' ? 'circles' : 'scene', L, cars, meter, s: S, batt: B, dis: Math.max(0, B), ch: Math.max(0, -B), grid: G, imp: Math.max(0, G), exp: Math.max(0, -G), car: enSum(L.car), car2: enSum(L.car2) };
  m.h = meter ? Math.max(0, S + G + B + back - enPlus(L.car) - enPlus(L.car2)) : Math.max(0, enSum(L.home));
  m.has = { solar: L.solar.length > 0 || !!sl('solar').energy, battery: L.battery.length > 0 || !!sl('battery').soc, water: !!(sl('water').energy || sl('water').flow), gas: !!(sl('gas').energy || sl('gas').flow) };
  const pct = (k) => { const id = enSocId(c, k, L[k]), v = id ? c.num(id) : null; return v === null ? null : clamp(v, 0, 100); };
  m.soc = m.has.battery ? pct('battery') : null;
  m.carSoc = Object.fromEntries(cars.map((k) => [k, pct(k)]));
  // Durchfluss: eigener Sensor, sonst aus dem Zählerstand der letzten Minuten
  const flow = (k) => {
    const id = sl(k).flow, st = id && c._hass.states[id];
    if (st && isNum(st.state)) return Number(st.state) * (EN_FLOW[String(st.attributes.unit_of_measurement).toLowerCase()] || 1);
    const r = m.has[k] && !id ? enToday(c)?.rows.at(-1) : null;
    return r && Date.now() - r.t < 15 * 6e4 ? (r[k] * 1000) / 5 : m.has[k] && !id ? 0 : null;
  };
  m.wa = m.has.water ? flow('water') : null;
  const g = m.has.gas ? flow('gas') : null;
  // springt der Zählerstand (neu eingestellt), meldet der Sensor kurz Tausende m³/h: nicht anzeigen
  m.ga = g === null || (g * 60) / 1000 > EN_GAS_MAX ? null : (g * 60) / 1000;
  // wer versorgt wen: erst Solar, dann Speicher, dann Netz
  const need = { home: m.h, car: Math.max(0, m.car) + Math.max(0, m.car2), battery: m.ch, grid: m.exp }, have = { solar: S, battery: m.dis, grid: m.imp };
  m.f = {};
  for (const a of ['solar', 'battery', 'grid']) for (const b of ['home', 'car', 'battery', 'grid']) { const w = a === b ? 0 : Math.min(have[a], need[b]); have[a] -= w; need[b] -= w; m.f[a + '_' + b] = w; }
  m.share = ['solar', 'battery', 'grid'].map((a) => (m.h > 0 ? m.f[a + '_home'] / m.h : 0));
  EnScene.massstab(m); EnScene.haus(c.cfg.energy.house);
  return m;
}

// ---------- Zählerstände: verbraucht ist, was zwischen zwei Ständen liegt (Stand um Mitternacht → jetzt)
const EN_STAND = { wh: 0.001, kwh: 1, mwh: 1000, 'm³': 1, l: 0.001, 'ft³': 0.0283168, ccf: 2.83168, gal: 0.00378541 }; // → kWh bzw. m³
const enStandF = (c, id) => EN_STAND[String(c._hass.states[id]?.attributes.unit_of_measurement).toLowerCase()] || 1;
const enIstKwh = (c, id) => /wh$/i.test(c._hass.states[id]?.attributes.unit_of_measurement || '');
// Verlauf eines Zählers als [Zeit, Stand]; Stand ist null, solange er nicht erreichbar war. Der erste Eintrag gilt für den Beginn.
async function enVerlauf(c, id, a, b) {
  const r = await c._hass.callWS({ type: 'history/history_during_period', start_time: new Date(a).toISOString(), end_time: new Date(b).toISOString(), entity_ids: [id], minimal_response: true, no_attributes: true, significant_changes_only: false }), f = enStandF(c, id);
  return (r?.[id] || []).map((x) => [Math.max(a, (x.lu ?? x.lc) * 1000), isNum(x.s) ? Number(x.s) * f : null]);
}
// Verbrauch zwischen a und b je Abschnitt (ms). Fällt der Stand kurz auf 0 oder wird er neu eingestellt, zählt der Sprung nicht.
async function enAbschnitte(c, id, a, b, step) {
  const l = await enVerlauf(c, id, a, b), max = enIstKwh(c, id) ? 45 : 20, out = new Map();
  let last = null, hoch = null;
  if (l.length && l[0][1] === null) last = (await enVerlauf(c, id, a - 864e5, a)).filter((x) => x[1] !== null).at(-1) || null; // um Mitternacht nicht erreichbar: letzter Stand davor
  for (const [t, v] of l) {
    if (v === null) continue;
    if (last) {
      const darf = max * Math.max(1 / 12, (t - last[0]) / 36e5); let d = v - last[1];
      if (d < 0) { hoch = Math.max(hoch ?? 0, last[1]); d = 0; } else if (d > darf) { d = hoch !== null && v >= hoch && v - hoch <= darf ? v - hoch : 0; }
      const k = a + Math.floor((t - a) / step) * step, o = out.get(k) || { start: k, change: 0 };
      o.change += d; o.state = v; out.set(k, o);
    }
    last = [t, v];
  }
  return [...out.values()];
}
// Zähler ohne Statistik über mehrere Tage: nur die Stände um Mitternacht, den ganzen Verlauf bloß an Tagen, an denen etwas nicht passt
async function enTage(c, id, start) {
  const n = -dayDiff(start), at = (i) => { const d = new Date(start); d.setDate(d.getDate() + i); return +d; }, max = enIstKwh(c, id) ? 300 : 60;
  const st = await Promise.all(Array.from({ length: n + 1 }, (_, i) => enVerlauf(c, id, at(i), at(i) + 1000).then((l) => l[0])));
  const tage = await Promise.all(st.slice(0, n).map(async (a, i) => {
    const b = st[i + 1]; if (!a && !b) return null;
    const d = a && b && a[1] !== null && b[1] !== null ? b[1] - a[1] : -1;
    if (d >= 0 && d <= max) return { start: at(i), change: d, state: b[1] };
    const l = await enAbschnitte(c, id, at(i), at(i + 1) - 1, 864e5 * 2); return l[0] || null;
  }));
  return tage.filter(Boolean);
}

// ---------- Heute und die letzten 30 Tage aus der Langzeitstatistik von Home Assistant (nur lesen)
const enKey = (c) => hash(JSON.stringify([c.cfg.energy.devices, c.cfg.energy.slots]));
async function enStat(c, start, period, fein) {
  const { L, meter } = enLiveBase(c), sl = (k) => enSlot(c, k), ids = new Set(), need = meter || sl('grid').energy;
  for (const k of ['grid', 'solar', 'battery', 'car', 'car2', ...(need ? [] : ['home'])]) for (const d of L[k]) ids.add(d.entity);
  for (const k in EN_SLOTS) for (const f of ['energy', 'energy_out', 'flow']) if (sl(k)[f]) ids.add(sl(k)[f]);
  if (period === '5minute') for (const k of ['battery', 'car', 'car2']) { const id = enSocId(c, k, L[k]); if (id) ids.add(id); }
  if (!ids.size) return [];
  const r = await c._hass.callWS({ type: 'recorder/statistics_during_period', start_time: start.toISOString(), statistic_ids: [...ids], period, types: ['mean', 'change', 'state'], units: { power: 'W', energy: 'kWh', volume: 'm³', volume_flow_rate: 'm³/h' } });
  const H = { '5minute': 1 / 12, hour: 1, day: 24 }[period], rows = new Map(), stand = Object.keys(EN_SLOTS).flatMap((k) => [sl(k).energy, sl(k).energy_out]).filter(Boolean);
  // Zähler, für die Home Assistant keine Statistik führt (ohne state_class): Stände aus dem Verlauf
  await Promise.all(stand.filter((id) => !r[id]?.length && c._hass.states[id]).map(async (id) => { try { r[id] = await (period === '5minute' || fein ? enAbschnitte(c, id, +start, Date.now(), period === '5minute' ? 3e5 : 36e5) : enTage(c, id, start)); } catch (e) { /* ohne Verlauf bleibt der Zähler leer */ } }));
  for (const id in r) for (const p of r[id]) { const t = typeof p.start === 'number' ? p.start : Date.parse(p.start); if (!rows.has(t)) rows.set(t, {}); rows.get(t)[id] = p; }
  // Statistik gibt es nur alle 5 Minuten: der Rest bis zum aktuellen Zählerstand kommt als angefangener Abschnitt dazu
  const offen = {};
  if (period === '5minute') for (const id of stand) {
    const p = r[id]?.at(-1), s = c._hass.states[id]?.state, d = p && isNum(p.state) && isNum(s) ? Number(s) * enStandF(c, id) - p.state : 0;
    if (d > 0 && d < (enIstKwh(c, id) ? 45 : 20) / 2) offen[id] = { change: d, state: p.state + d };
  }
  if (Object.keys(offen).length) rows.set(Infinity, offen);
  const out = [];
  for (const [t, v] of [...rows].sort((a, b) => a[0] - b[0])) {
    const mean = (id) => v[id]?.mean ?? null;
    // Meldet ein Lesekopf nach dem Neustart kurz 0, verbucht Home Assistant danach den ganzen Zählerstand: max = mehr geht je Stunde nicht
    const chg = (id, max) => { const p = id && v[id]; return !p || !isNum(p.change) || (p.change > max * H && p.change > p.state * 0.9) ? null : Math.max(0, p.change); };
    const pow = (k) => L[k].reduce((s, d) => { const w = (mean(d.entity) || 0) * (d.invert ? -1 : 1); return s + (d.dir === 'in' ? Math.abs(w) : d.dir === 'out' ? -Math.abs(w) : w); }, 0);
    const kwh = (k, f, w) => { const p = (Math.max(0, w) * H) / 1000; return sl(k)[f] ? chg(sl(k)[f], 45) ?? (v[sl(k)[f]] ? p : 0) : p; }, vol = (k) => { if (sl(k).energy) return chg(sl(k).energy, 20) ?? 0; const f = mean(sl(k).flow) || 0; return k === 'gas' && f > EN_GAS_MAX ? 0 : f * H; };
    const G = pow('grid'), B = pow('battery');
    const o = { t, solar: kwh('solar', 'energy', pow('solar')), dis: kwh('battery', 'energy', B), ch: kwh('battery', 'energy_out', -B), car: kwh('car', 'energy', pow('car')), car2: kwh('car2', 'energy', pow('car2')), water: vol('water'), gas: vol('gas') };
    const cars = o.car + o.car2;
    if (need) { o.imp = kwh('grid', 'energy', G); o.exp = kwh('grid', 'energy_out', -G); }
    o.home = sl('home').energy ? chg(sl('home').energy, 45) ?? 0 : need ? Math.max(0, o.solar + o.imp - o.exp + o.dis - o.ch - cars) : Math.max(0, pow('home') * H / 1000);
    if (!need) { o.imp = Math.max(0, o.home + cars + o.ch - o.solar - o.dis); o.exp = 0; }
    // wie viel davon aus dem Netz kam und Geld kostet
    const q = Math.min(1, o.imp / Math.max(1e-9, o.home + cars));
    o.homeN = o.home * q; o.carN = o.car * q; o.car2N = o.car2 * q;
    if (period === '5minute') for (const k of ['battery', 'car', 'car2']) { const id = enSocId(c, k, L[k]); if (id) o[k + 'Soc'] = mean(id); }
    out.push(o);
  }
  return out;
}
// Geräte je Platz ohne den aktuellen Durchfluss (der selbst wieder die Statistik braucht)
function enLiveBase(c) {
  const vis = enDevices(c).filter((d) => !d.hide), L = {};
  for (const k of ['grid', 'solar', 'battery', 'car', 'car2', 'home']) L[k] = vis.filter((d) => SLOT_OF[d.role] === k);
  return { L, meter: L.grid.length > 0 };
}
const EN_SUMS = ['solar', 'dis', 'ch', 'car', 'car2', 'water', 'gas', 'imp', 'exp', 'home', 'homeN', 'carN', 'car2N'];
const enAdd = (l) => Object.fromEntries(EN_SUMS.map((k) => [k, l.reduce((s, o) => s + (o[k] || 0), 0)]));
const enToday = (c) => c.load(`entoday${enKey(c)}:${dayStart().getTime()}`, 300e3, async () => { const rows = await enStat(c, dayStart(), '5minute'); return { rows: rows.filter((o) => o.t < Infinity), sum: enAdd(rows) }; });
// 30 Tage, der letzte ist heute
function enMonth(c) {
  const { L, meter } = enLiveBase(c), fine = meter || L.battery.length || L.solar.length;
  return c.load(`enmonth${enKey(c)}:${dayStart().getTime()}`, 1800e3, async () => {
    const start = dayStart(); start.setDate(start.getDate() - 29);
    const days = Array.from({ length: 30 }, () => []);
    for (const o of await enStat(c, start, fine ? 'hour' : 'day')) { const i = 29 + dayDiff(o.t); if (days[i]) days[i].push(o); }
    return days.map(enAdd);
  });
}

// ---------- Texte
const enVal = (w) => {
  if (w === null || w === undefined) return '–';
  const v = Math.abs(w);
  return v >= 1000 ? `${nf(v / 1000, v >= 9995 ? 1 : 2)}<small>kW</small>` : `${nf(v, v > 0 && v < 9.95 && v % 1 ? 1 : 0)}<small>W</small>`;
};
const enKwh = (v) => `${nf(v, v < 0.95 && v > 0 ? 2 : 1)}<small>kWh</small>`;
const enM3 = (v) => `${nf(v, 1)}<small>m³</small>`, enLit = (v) => (v >= 1 ? `${nf(v, 2)}<small>m³</small>` : `${nf(v * 1000, 0)}<small>l</small>`);
const enEur = (v, plus) => (v === null ? '–' : `${plus ? '+' : ''}${nf(v, 2)}<small>€</small>`);
const enPrice = (c, k) => Number(c.cfg.energy[k]) || 0;
// laufende Kosten: ct je Stunde → Text in der gewählten Einheit
function enRate(c, ct, plus) {
  const min = c.cfg.energy.per === 'minute', v = min ? ct / 60 : ct;
  return `${plus ? '+' : ''}${v >= 100 ? nf(v / 100, 2) + ' €' : nf(v, v < 0.005 ? 0 : v < 1 || min ? 2 : v < 10 ? 1 : 0) + ' ct'}/${min ? 'min' : 'h'}`;
}
// Was auf der Leitung bzw. im Kreis steht
function enField(c, m, k) {
  const S = EN_SLOTS[k], o = { k, n: enName(c, k), i: S.icon, c: S.color, on: false, mo: '' };
  if (k === 'grid') {
    const out = m.exp > 1, p = enPrice(c, out ? 'feed_in' : 'price');
    Object.assign(o, { v: enVal(m.grid), on: Math.abs(m.grid) > 1, c: out ? EN_COL.exp : EN_COL.imp, good: out });
    o.n = out ? 'Einspeisung' : o.on ? 'Bezug' : 'Netz';
    if (p) o.mo = enRate(c, (Math.abs(m.grid) / 1000) * p, out);
  } else if (k === 'water' || k === 'gas') {
    const v = k === 'water' ? m.wa : m.ga, p = enPrice(c, k + '_price');
    Object.assign(o, { v: v === null ? '–' : `${nf(v, 1)}<small>${k === 'water' ? 'l/min' : 'm³/h'}</small>`, on: v > 0.01 });
    if (p && v !== null) o.mo = enRate(c, (k === 'water' ? (v * 60) / 1000 : v) * p * 100);
  } else {
    const w = { home: m.h, solar: m.s, battery: m.batt }[k] ?? m[k];
    Object.assign(o, { v: enVal(m.L[k].length || (k === 'home' && m.meter) ? w : null), on: Math.abs(w) > 1 });
    if (k === 'battery' && o.on) o.dir = w < 0 ? 'lädt' : 'gibt';
  }
  return o;
}

// ---------- Ansicht „Szene“: Werte auf den Leitungen
function enScene(c, m) {
  const { o, hit, home, soc, g } = EnScene.szene.orte(m), tn = EnTonnen.flaeche(c, g, !!(m.has.solar || m.has.battery));
  if (tn) hit.push(['bins', ...tn]);
  return hit.map(([k, x, y, w, h]) => `<div class="hit" style="left:${x.toFixed(0)}px;top:${y.toFixed(0)}px;width:${w.toFixed(0)}px;height:${h.toFixed(0)}px" data-act="eninfo:${k}"></div>`).join('')
    + Object.entries(o).map(([k, [x, y]]) => { const f = enField(c, m, k); return `<div class="efl${f.on ? '' : ' aus'}" style="--c:${f.c};left:${x}px;top:${y}px" data-act="eninfo:${k}"><em>${ic(f.i)}</em><span>${esc(f.n)}</span>${f.dir ? `<span>${f.dir}</span>` : ''}<strong>${f.v}</strong>${f.mo && f.on ? `<b${f.good ? ' class="good"' : ''}>${f.mo}</b>` : ''}</div>`; }).join('')
    + `<div class="efl gross" style="--c:#fff;left:${home[0].toFixed(0)}px;top:${home[1].toFixed(0)}px" data-act="eninfo:home"><em>${ic('home')}</em>${enSlot(c, 'home').name ? `<span>${esc(enName(c, 'home'))}</span>` : ''}<strong>${enVal(m.h)}</strong></div>`
    + (m.has.battery && m.soc !== null ? `<div class="esoc" style="left:${soc[0]}px;top:${soc[1]}px">${nf(m.soc, 0)} %</div>` : '');
}

// ---------- Ansicht „Kreise“
function enCircles(c, m) {
  const f = m.f, pipe = EnScene.pipe, t = enToday(c)?.sum, p = enPrice(c, 'price');
  const arc = (l, r) => { let o = 0; return l.map(([v, col]) => { const s = v > 0.004 ? `<circle r="${r}" pathLength="100" stroke="${col}" stroke-dasharray="${(v * 100 - (v < 0.99 ? 1.2 : 0)).toFixed(2)} 100" stroke-dashoffset="${(-o * 100).toFixed(2)}"/>` : ''; o += v; return s; }).join(''); };
  const node = (k, x, y, r, share, sub) => {
    const F = enField(c, m, k), big = k === 'home', w = big ? 11 : 7;
    return `<div class="node${big ? ' big' : sub && r < 70 ? ' eng4' : ''}" style="left:${x + dx - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px" data-act="eninfo:${k}"><svg viewBox="${-r} ${-r} ${2 * r} ${2 * r}"><g transform="rotate(-90)" fill="none" stroke-width="${w}"><circle r="${r - 7}" stroke="#fff" stroke-opacity=".2"/>${arc(Array.isArray(share) ? share : [[clamp(share, 0, 1), F.c]], r - 7)}</g></svg>${ic(F.i)}<strong>${F.v}</strong><span>${esc(F.n)}</span>${sub ? `<i>${sub}</i>` : ''}</div>`;
  };
  const tile = (k, x, y, n, v, sub) => `<div class="tile ecor" style="left:${x}px;top:${y}px" data-act="eninfo:${k}"><h4>${n}</h4><strong>${v}</strong><p>${sub}</p></div>`;
  const cost = (k, x, y) => { const F = enField(c, m, k); return F.mo ? `<div class="eside" style="left:${x + dx}px;top:${y}px">Kosten<br><b>${F.mo}</b></div>` : ''; };
  const two = m.cars.length > 1, H = m.has, G = enField(c, m, 'grid'), dx = H.solar || H.battery || m.cars.length ? 0 : 111; // nur Netz und Haus: in die Mitte
  const carW = (k) => (Math.abs(m[k]) > 1 ? 1 : 0);
  let s = '';
  if (H.solar) s += (m.meter ? pipe('M486 252C486 340 400 352 256 352', EN_COL.exp, f.solar_grid) : '') + (H.battery ? pipe('M514 260V476', EN_COL.solar, f.solar_battery) : '') + pipe('M542 250C542 334 610 344 722 346', EN_COL.solar, f.solar_home + f.solar_car);
  s += pipe('M256 370H718', EN_COL.imp, f.grid_home + f.grid_car);
  if (H.battery) s += pipe('M542 486C542 400 610 396 722 394', EN_COL.battery, f.battery_home + f.battery_car);
  if (two) s += pipe('M950 336C990 326 1000 295 1050 293', EN_COL.car, m.car) + pipe('M950 404C990 414 1000 445 1050 447', EN_COL.car2, m.car2);
  else if (m.cars.length) s += pipe('M956 370H1024', EN_COL[m.cars[0]], m[m.cars[0]]);
  if (H.gas) s += pipe('M838 218V252', EN_COL.gas, EnScene.gasW(m));
  if (H.water) s += pipe('M838 522V488', EN_COL.water, EnScene.wasserW(m));
  const pct = (v) => (v === null || v === undefined ? '' : `${nf(v, 0)} %`);
  let h = `<svg class="ekp" viewBox="0 0 1280 720"><g transform="translate(${dx} 0)">${s}</g></svg>`;
  if (H.gas) h += node('gas', 838, 160, 58, (m.ga || 0) / 3) + cost('gas', 906, 138);
  if (H.water) h += node('water', 838, 578, 56, (m.wa || 0) / 12) + cost('water', 904, 556);
  if (H.solar) h += node('solar', 514, 182, 76, m.s / 8000);
  h += node('grid', 178, 368, 76, Math.abs(m.grid) / 5000, G.on ? G.mo : '');
  if (H.battery) h += node('battery', 514, 554, 76, (m.soc ?? 0) / 100, pct(m.soc));
  h += node('home', 838, 370, 118, m.share.map((v, i) => [v, [EN_COL.solar, EN_COL.battery, EN_COL.imp][i]]));
  if (two) h += node('car', 1112, 293, 62, carW('car'), pct(m.carSoc.car)) + node('car2', 1112, 447, 62, carW('car2'), pct(m.carSoc.car2));
  else if (m.cars.length) h += node(m.cars[0], 1100, 370, 76, carW(m.cars[0]), pct(m.carSoc[m.cars[0]]));
  const dash = (v, fn) => (t ? fn(v) : '–');
  h += p ? tile('grid', 26, 104, 'Strom heute', dash(0, () => enEur(t.imp * p / 100)), dash(0, () => `<b>${nf(t.imp)}</b> kWh Bezug`)) : tile('grid', 26, 104, 'Strom heute', dash(0, () => enKwh(t.imp)), 'Bezug');
  if (H.water || H.gas) {
    const wp = enPrice(c, 'water_price'), gp = enPrice(c, 'gas_price'), txt = dash(0, () => [H.water && enLit(t.water).replace(/<small>/, ' ').replace('</small>', ''), H.gas && `${nf(t.gas)} m³`].filter(Boolean).join(' · '));
    const n = [H.water && enName(c, 'water'), H.gas && enName(c, 'gas')].filter(Boolean).map(esc).join(' und ') + ' heute';
    h += tile(H.water ? 'water' : 'gas', 26, 520, n, (H.water && wp) || (H.gas && gp) ? dash(0, () => enEur(t.water * wp + t.gas * gp)) : txt, (H.water && wp) || (H.gas && gp) ? txt : 'Verbrauch');
  }
  if (H.solar) {
    h += tile('solar', 1028, 104, `${esc(enName(c, 'solar'))} heute`, dash(0, () => enKwh(t.solar)), dash(0, () => (t.solar > 0.05 ? `<b>${nf(100 * clamp(1 - t.exp / t.solar, 0, 1), 0)} %</b> selbst genutzt` : 'Noch nichts')));
    if (m.meter) h += tile('grid', 1028, 520, 'Einspeisung heute', dash(0, () => (enPrice(c, 'feed_in') ? enEur(t.exp * enPrice(c, 'feed_in') / 100, 1) : enKwh(t.exp))), dash(0, () => `<b>${nf(t.exp)}</b> kWh`));
  }
  return h + (t ? `<div class="eside" style="left:${940 + dx}px;top:${two ? 474 : 462}px">Heute<br><b>${nf(t.home)} kWh</b></div>` : '');
}

PAGES.energy = {
  watch: (c) => [...enDevices(c).map((d) => d.entity), ...Object.values(c.cfg.energy.slots || {}).flatMap((s) => ['soc', 'range', 'flow'].map((f) => s?.[f]).filter(Boolean)), ...['battery', 'car', 'car2'].map((k) => enSocId(c, k, enDevices(c).filter((d) => d.role === k))).filter(Boolean), c.cfg.weather].filter(Boolean),
  // Wetter und nächster Sonnenauf- oder -untergang ganz rechts oben
  head(c) {
    const w = c.S(c.cfg.weather), s = c.S('sun.sun'), up = s?.state === 'above_horizon', at = s?.attributes[up ? 'next_setting' : 'next_rising'], t = w?.attributes.temperature;
    return w ? `<div class="enhw" data-act="info:${c.cfg.weather}"><b>${isNum(t) ? nf(t, Number(t) % 1 ? 1 : 0) + '° ' : ''}${esc(EnScene.WX[w.state]?.n || w.state)}</b>${at ? `<span>${up ? 'Untergang' : 'Aufgang'} ${hm(at)}</span>` : ''}</div>` : '';
  },
  render(c) {
    const m = (c._enM = enLive(c)), k = Math.min(c._sw / 1280, (c._sh + 80) / 720);
    return `<div class="env" data-js data-opaque></div><div class="enly" style="left:${((c._sw - 1280 * k) / 2).toFixed(1)}px;top:${(c._sh - 720 * k - 92).toFixed(1)}px${Math.abs(k - 1) > 0.001 ? `;transform:scale(${k.toFixed(4)})` : ''}">${m.design === 'circles' ? enCircles(c, m) : enScene(c, m)}</div>`;
  },
  after: (c) => EnScene.after(c, c._enM),
};

// ---------- Detail-Fenster: überall gleich – Jetzt · Heute · Kosten · etwas Passendes, dazu der Verlauf
// Geräte bzw. Räume im Haus, größte zuerst
function enRooms(c, m) {
  const list = m.L.home, out = [];
  if (c.cfg.energy.group === 'devices') list.forEach((d) => out.push({ n: d.name, w: d.w, i: d.icon || EN_ROLES[d.role].icon, act: 'info:' + d.entity }));
  else {
    const g = new Map(), order = c.cfg.rooms.map((r) => roomArea(c, r));
    for (const d of list) { const k = d.role === 'heat' ? '~' + d.entity : d.area || ''; if (!g.has(k)) g.set(k, []); g.get(k).push(d); }
    for (const [k, l] of g) {
      const n = k[0] === '~' ? l[0].name : c._hass.areas?.[k]?.name || 'Ohne Raum';
      out.push({ n, w: l.every((d) => d.w === null) ? null : enSum(l), i: k[0] === '~' ? 'flame' : EN_ROOM_ICONS.find(([re]) => re.test(n))?.[1] || 'plug', act: l.length > 1 && order.includes(k) ? 'enroom:' + order.indexOf(k) : 'info:' + l[0].entity });
    }
  }
  const pal = new Map([...out].sort((a, b) => a.n.localeCompare(b.n, 'de')).map((o, i) => [o, EN_PAL[i % EN_PAL.length]]));
  const rest = m.meter ? m.h - enSum(list) : 0;
  const l = out.map((o) => ({ ...o, c: pal.get(o) })).sort((a, b) => (b.w || 0) - (a.w || 0));
  if (rest > Math.max(5, m.h * 0.02)) l.push({ n: 'Übrige', w: rest, i: 'home', c: '#c5d3ea', act: '' });
  return l;
}
function enDetail(c, m, k) {
  const F = enField(c, m, k), T = enToday(c), mon = enMonth(c), S = T?.sum, sl = enSlot(c, k), span = c.ui.enSpan || 'tag', N = { tag: 1, woche: 7, monat: 30 }[span];
  const q = { grid: 'imp', battery: 'dis' }[k] || k, E = k === 'water' ? enLit : k === 'gas' ? enM3 : enKwh, p = enPrice(c, 'price') / 100, fi = enPrice(c, 'feed_in') / 100, wann = { tag: 'heute', woche: '7 Tage', monat: '30 Tage' }[span];
  const days = N === 1 ? (S ? [S] : null) : mon && S ? [...mon.slice(-N, -1), S] : null, sum = (x) => days.reduce((a, d) => a + d[x], 0), own = m.has.solar || m.has.battery, isCar = k === 'car' || k === 'car2';
  const y = mon?.[28]?.[q], cap = Number(sl.cap) || 0, soc = k === 'battery' ? m.soc : isCar ? m.carSoc[k] : null, w = Math.abs(isCar ? m[k] : m.batt), when = (kw) => hm(Date.now() + kw * 36e5);
  const gest = ['Gestern', y === undefined ? '–' : E(y)], voll = days ? N - Math.max(0, days.findIndex((d) => EN_SUMS.some((e) => d[e] > 0))) : N, mid = ['Im Schnitt am Tag', days ? E(sum(q) / voll) : '–'], vgl = N === 1 ? gest : mid;
  let ring = null, rt = '', eu = null, plus = false, vier = vgl, verb = 'Verbraucht';
  if (k === 'grid') {
    verb = 'Bezogen'; if (p && days) eu = sum('imp') * p;
    if (own && S && S.home + S.car + S.car2 > 0.05) { ring = 100 * Math.min(1, S.imp / (S.home + S.car + S.car2)); rt = 'vom Netz'; }
    if (m.has.solar && m.meter) vier = [`Eingespeist ${wann}`, days ? (fi ? `<span class="good">${enEur(sum('exp') * fi, 1)}</span>` : enKwh(sum('exp'))) : '–', fi && days ? `${nf(sum('exp'))} kWh` : ''];
  } else if (k === 'water' || k === 'gas') {
    const pr = enPrice(c, k + '_price'); if (pr && days) eu = sum(k) * pr;
    if (S && y > 0) { ring = (100 * S[k]) / y; rt = 'von gestern'; }
  } else if (k === 'home') {
    if (p && days) eu = sum('homeN') * p;
    if (own && S?.home > 0.05) { ring = 100 * (1 - S.homeN / S.home); rt = 'eigener Strom'; }
    const top = enRooms(c, m)[0]; if (N === 1 && top?.w > 1) vier = ['Braucht am meisten', esc(top.n), enVal(top.w)];
  } else if (k === 'solar') {
    verb = 'Erzeugt'; plus = true; if ((p || fi) && days) eu = Math.max(0, sum('solar') - sum('exp')) * p + sum('exp') * fi;
    if (S?.solar > 0.05 && m.meter) { ring = 100 * clamp(1 - S.exp / S.solar, 0, 1); rt = 'selbst genutzt'; }
    if (m.meter) vier = [`Eingespeist ${wann}`, days ? enKwh(sum('exp')) : '–', fi && days ? enEur(sum('exp') * fi, 1) : ''];
  } else if (k === 'battery') {
    verb = 'Abgegeben'; plus = true; if (p && days) eu = sum('dis') * p;
    ring = soc; rt = cap && soc !== null ? `${nf((soc / 100) * cap)} von ${nf(cap, 0)} kWh` : 'geladen';
    vier = cap && soc !== null && w > 20 ? (m.ch > 1 ? ['Voll um', when(((100 - soc) / 100) * cap / (w / 1000))] : ['Reicht bis', when((soc / 100) * cap / (w / 1000))]) : [`Geladen ${wann}`, days ? enKwh(sum('ch')) : '–'];
  } else {
    verb = 'Geladen'; if (p && days) eu = sum(k + 'N') * p;
    const km = sl.range ? c.num(sl.range) : null; ring = soc; rt = km !== null ? `etwa ${nf(km, 0)} ${esc(c.S(sl.range).attributes.unit_of_measurement || 'km')}` : 'geladen';
    if (cap && soc !== null && soc < 80) vier = w > 100 ? ['Bei 80 % um', when(((80 - soc) / 100) * cap / (w / 1000))] : ['Fehlt bis 80 %', enKwh(((80 - soc) / 100) * cap)];
  }
  const pr = { water: 'water_price', gas: 'gas_price' }[k], geld = pr ? enPrice(c, pr) && ((o) => o[k] * enPrice(c, pr)) : k === 'solar' ? (p || fi) && ((o) => Math.max(0, o.solar - o.exp) * p + o.exp * fi) : p && ((o) => o[{ grid: 'imp', battery: 'dis' }[k] || k + 'N'] * p); // Kosten eines Abschnitts
  const st = { grid: !F.on ? 'Gerade kein Strom vom Netz' : m.exp > 1 ? 'Einspeisung' : m.meter ? 'Bezug' : 'Summe der Geräte', water: F.on ? 'Läuft gerade' : 'Läuft nicht', gas: F.on ? 'Läuft gerade' : 'Läuft nicht', solar: F.on ? 'Liefert gerade' : 'Liefert nichts', battery: m.ch > 1 ? 'Lädt' : m.dis > 1 ? 'Gibt Strom ab' : m.soc > 98 ? 'Voll' : 'Ruht',
    home: own ? 'aus ' + ['solar', 'battery', 'grid'].filter((_, i) => m.share[i] > 0.03).map((x) => enName(c, x)).join(' + ') : 'aus dem Netz' }[k] ?? (m[k] > 1 ? 'Lädt' : m[k] < -1 ? 'Gibt Strom ab' : 'Lädt nicht');
  return { k, F, n: k === 'grid' ? 'Strom' : F.n, col: k === 'grid' ? EN_COL.imp : EN_SLOTS[k].color, st, ring, rt, span, E, days, q, geld, rows: T?.rows,
    f: [['Jetzt', F.v, F.mo], [`${verb} ${wann}`, days ? E(sum(q)) : '–'], [`${plus ? 'Gespart' : 'Kosten'} ${wann}`, eu === null ? '–' : plus ? `<span class="good">${enEur(eu, 1)}</span>` : enEur(eu)], vier] };
}
// Gestern in 5-Minuten-Schritten, auf die Uhrzeiten von heute gelegt (nur im großen Graph)
const enGestern = (c) => c.load(`engestern${enKey(c)}:${dayStart().getTime()}`, 7200e3, async () => { const d = dayStart(), h = +d; d.setDate(d.getDate() - 1); return (await enStat(c, d, '5minute')).filter((o) => o.t < h).map((o) => ({ ...o, t: o.t + h - +d })); });
// Sensor, der sich für einen kleinen Ausschnitt genauer lesen lässt: [Entität, Umrechnung in die Einheit des Graphen]
function enFein(c, m, k) {
  const u = (id) => String(c._hass.states[id]?.attributes.unit_of_measurement || '').toLowerCase(), g = enLiveBase(c).L.grid;
  if (k === 'grid' || (k === 'home' && !m.has.solar && !m.has.battery && !m.cars.length)) {
    const d = g.length === 1 && g[0], f = d && { w: 0.001, kw: 1 }[u(d.entity)];
    return f && d.dir !== 'out' ? [d.entity, (v) => Math.max(0, (d.dir === 'in' ? Math.abs(v) : d.invert ? -v : v) * f)] : null;
  }
  const id = k === 'water' && enSlot(c, k).flow, f = id && { 'm³/h': 1000 / 60, 'l/min': 1, 'l/h': 1 / 60 }[u(id)];
  return f ? [id, (v) => v * f] : null;
}
const enGraph = (c) => (VL_ART[c.cfg.energy.graph] ? c.cfg.energy.graph : 'leiste');
// Die letzten 7 Tage: je Stunde, für kleinere Ausschnitte je 5 Minuten
const enWoche = (c, period) => c.load(`enwoche${period}${enKey(c)}:${dayStart().getTime()}`, 900e3, async () => { const d = dayStart(); d.setDate(d.getDate() - 6); return (await enStat(c, d, period, true)).filter((o) => o.t < Infinity); });
// Heute, 7 und 30 Tage sehen gleich aus und lassen sich gleich bedienen; bei 30 Tagen steht jeder Punkt für einen Tag
function enChart(c, m, D, W, H) {
  const art = enGraph(c), k = D.k, tag = D.span === 'tag', monat = D.span === 'monat', N = { tag: 1, woche: 7, monat: 30 }[D.span], A = dayStart(), E0 = +A + VL_TAG;
  A.setDate(A.getDate() - (N - 1));
  const t0 = +A, t1 = E0, soc = k + 'Soc', lit = k === 'water', gas = k === 'gas', std = monat ? VL_TAG : tag ? 3e5 : 36e5;
  const l = (monat ? D.days?.map((d, i) => { const t = new Date(t0); t.setDate(t.getDate() + i); return { ...d, t: +t }; }).filter((d, i, x) => x.slice(0, i + 1).some((o) => EN_SUMS.some((e) => o[e] > 0))) : tag ? D.rows : enWoche(c, 'hour')) || [], alt = art === 'gross' && tag ? enGestern(c) : null, bySoc = tag && l.some((o) => isNum(o[soc]));
  // Zeilen für einen Ausschnitt: in der Woche ab anderthalb Tagen in 5-Minuten-Schritten
  const zeilen = (a, b) => { const f = !tag && !monat && b - a <= 1.5 * VL_TAG && (vlBusy(c) ? c.data[`enwoche5minute${enKey(c)}:${dayStart().getTime()}`]?.v : enWoche(c, '5minute')); return f?.length ? [f, 3e5] : [l, std]; };
  // Menge je Abschnitt → kW, l/min bzw. m³/h, bei 30 Tagen bleibt es die Menge am Tag; 5-Minuten-Werte über mehr als 6 Stunden geglättet
  const reihe = (r, h, key, glatt) => r.map((o, i) => [o.t + h / 2, bySoc ? o[soc] ?? 0 : (glatt ? [i - 1, i, i + 1].reduce((s, j) => s + (r[clamp(j, 0, r.length - 1)][key] || 0), 0) / 3 : o[key] || 0) * (monat ? 1 : ((lit ? 1000 / 60 : 1) * 36e5) / h)]);
  const S0 = enAdd(l), out = k === 'grid' && S0.exp > Math.max(0.02, S0.imp * 0.01), ab = l[0]?.t ?? t1, nichts = (t) => ({ v: '–', t, z: 'Keine Werte' }), F = enFein(c, m, k), geld = (o) => (D.geld ? enEur(D.geld(o)) : '');
  const fein = (a, b) => {
    if (!F || bySoc || b - a > 108e5) return null;
    const r = (x, f) => t0 + f((x - t0) / 3e5) * 3e5, x = r(a, Math.floor), y = r(b, Math.ceil), key = `enfein${F[0]}:${x}:${y}`;
    const p = vlBusy(c) ? c.data[key]?.v : c.load(key, y > Date.now() ? 60e3 : 3600e3, () => vlRoh(c, F[0], x, y, F[1]));
    return p?.length > 1 ? p : null;
  };
  const wert = (v) => (bySoc ? `${nf(v, 0)}<small>%</small>` : monat ? D.E(v) : lit ? `${nf(v, 1)}<small>l/min</small>` : gas ? `${nf(v, 2)}<small>m³/h</small>` : enVal(v * 1000));
  const teil = (x, y) => { const [r, h] = zeilen(x, y); return r.reduce((s, o) => { const q = clamp((Math.min(y, o.t + h) - Math.max(x, o.t)) / h, 0, 1); if (q) for (const e of EN_SUMS) s[e] += (o[e] || 0) * q; return s; }, Object.fromEntries(EN_SUMS.map((e) => [e, 0]))); };
  const linien = (a, b) => { const [r, h] = zeilen(a, b), g = h === 3e5 && b - a > 216e5; return [...(alt?.length ? [{ p: reihe(alt, 3e5, D.q, g), dash: true }] : []), ...(out ? [{ p: reihe(r, h, 'exp', g), c: EN_COL.exp }] : []), { p: fein(a, b) || reihe(r, h, D.q, g), c: D.col }]; };
  const tg = (t) => { const d = dayDiff(t); return d === 0 ? 'Heute' : d === -1 ? 'Gestern' : `${wdShort(new Date(t))}, ${dm(new Date(t))}`; }, uhr = (t) => (t >= E0 ? '24:00' : hm(t)), wo = (t) => (monat ? tg(t) : tag ? `${uhr(t)} Uhr` : `${tg(Math.min(t, E0 - 1))} ${uhr(t)}`);
  const heute = (t) => { const d = dayStart(new Date(t)); return +d; };
  const summe = (a, b) => { if (b <= ab) return nichts(`${wo(a)}`); const o = teil(a, b), x = o[D.q]; return { v: x < 10 && !lit ? `${nf(x, 2)}<small>${gas ? 'm³' : 'kWh'}</small>` : D.E(x), t: monat ? (b - a > 1.5 * VL_TAG ? `${tg(a)} – ${tg(b - 1)}` : tg(a)) : tag ? `${uhr(a)} – ${uhr(b)} Uhr` : `${wo(a)} – ${heute(a) === heute(b - 1) ? uhr(b) : wo(b)}`, z: geld(o) }; };
  return vlHtml(c, { key: D.span, W, H, art, t0, t1, bis: monat ? t1 : Date.now(), eng: monat ? 3 * VL_TAG : 15 * VL_MIN, tick: monat ? VL_TAG : 0, max: bySoc ? 100 : 0, min: lit || gas ? 0.1 : 0.01, linien,
    raster: (a, b) => (monat ? VL_TAG : b - a <= 36e5 ? VL_MIN : b - a <= 1.5 * VL_TAG ? 3e5 : 36e5),
    skala: (v) => (bySoc ? `${nf(v, 0)} %` : lit ? (monat ? `${nf(v * 1000, 0)} l` : `${nf(v)} l/min`) : gas ? `${nf(v, v % 0.1 > 0.001 && v < 1 ? 2 : 1)} ${monat ? 'm³' : 'm³/h'}` : monat ? `${nf(v)} kWh` : v < 1 ? `${nf(v * 1000, 0)} W` : `${nf(v)} kW`),
    strich: (t, st, nah) => (st >= VL_TAG ? (monat ? dm(new Date(t)) : dayDiff(t) === 0 ? 'Heute' : wdShort(new Date(t))) : tag && !nah ? Math.round((t - t0) / 36e5) : !tag && new Date(t).getHours() + new Date(t).getMinutes() === 0 && t < E0 ? wdShort(new Date(t)) : uhr(t)),
    punkt: (t, a, b) => { const r = linien(a, b), p = r.at(-1).p; if (!p.length || t < ab) return nichts(wo(t)); const x = p[vlNah(p, t)], e = out ? r.at(-2).p[vlNah(r.at(-2).p, t)]?.[1] || 0 : 0, g = alt?.length ? r[0].p[vlNah(r[0].p, t)] : null, d0 = heute(t);
      return { v: wert(Math.max(e, x[1])), t: `${wo(monat ? x[0] : t)}${e > x[1] ? ' · Einspeisung' : ''}`, z: monat ? geld(teil(heute(x[0]), heute(x[0]) + VL_TAG)) : g ? `gestern ${wert(g[1])}` : tag ? `bis dahin ${D.E(teil(t0, t)[D.q])}` : `am Tag ${D.E(l.reduce((s, o) => s + (o.t >= d0 && o.t < d0 + VL_TAG ? o[D.q] || 0 : 0), 0))}` }; },
    bereich: summe,
    ruhe: () => { const r = reihe(l, std, D.q, tag); if (bySoc || !r.length) return null; const x = r.reduce((s, p) => (p[1] > s[1] ? p : s)); return x[1] > 0 ? { v: wert(x[1]), t: `${monat ? 'Höchster Tag:' : 'Spitze:'} ${wo(x[0])}`, z: alt?.length ? '<u></u>gestern' : '' } : null; } });
}
const enWrap = (c, inner, col) => `<div id="sheet" class="open"><div class="dim" data-act="enzu"></div><section class="sheet enpop${c.ui.enCfg ? ' encf' : ''}" style="--c:${col}">${inner}</section></div>`;
// Fenster der Energie-Seite; null = keins offen
function enSheet(c) {
  if (c.ui.enCfg) return enCfgSheet(c);
  const k = c.ui.enPop;
  if (!k || c._page !== 'energy') return null;
  if (k === 'bins') return EnTonnen.fenster(c);
  const m = enLive(c), D = enDetail(c, m, k), have = ['grid', 'water', 'gas', 'home', 'solar', 'battery', 'car', 'car2'].filter((x) => ['grid', 'home'].includes(x) || m.has[x] || m.cars.includes(x));
  const rooms = k === 'home' ? enRooms(c, m) : [];
  return enWrap(c, `<div class="enph"><div class="ebi">${ic(EN_SLOTS[k].icon)}</div><div class="eti"><b>${esc(D.n)}</b><span>${esc(D.st)}</span></div>
      <div class="spn">${[['tag', 'Heute'], ['woche', '7 Tage'], ['monat', '30 Tage']].map(([a, n]) => `<button class="${D.span === a ? 'on' : ''}" data-act="enspan:${a}">${n}</button>`).join('')}</div><button class="rb" data-act="enzu">${ic('x')}</button></div>
    ${enGraph(c) === 'gross' ? enChart(c, m, D, 910, k === 'home' ? 200 : 250) : `<div class="emit"><div class="ebld">${EnScene.bild(k, m, D.ring, D.col)}${D.ring === null ? '' : `<strong>${nf(D.ring, 0)} %</strong><span>${D.rt}</span>`}</div>${enChart(c, m, D, 640, 190)}</div>`}
    <div class="efkt">${D.f.map(([n, v, z]) => `<div><span>${n}</span><b>${v}</b>${z ? `<i>${z}</i>` : ''}</div>`).join('')}</div>
    ${rooms.length ? `<div class="erme scroll">${rooms.map((o) => `<div${o.act ? ` data-act="${o.act}"` : ''}><em style="--c:${o.c}">${ic(o.i)}</em><span>${esc(o.n)}</span><b>${enVal(o.w)}</b></div>`).join('')}</div>` : ''}
    <div class="ehop">${have.map((a) => `<button class="${a === k ? 'on' : ''}" style="--c:${EN_SLOTS[a].color}" data-act="eninfo:${a}" aria-label="${esc(enName(c, a))}">${ic(EN_SLOTS[a].icon)}</button>`).join('')}</div>`, D.col);
}
ACTIONS.eninfo = (c, k) => { c.ui.enPop = k; c.update(true); };
ACTIONS.enspan = (c, s) => { c.ui.enSpan = s; c.update(true); };
ACTIONS.enzu = (c) => { Object.assign(c.ui, { vl: null, enPop: null, enCfg: null, enField: null, enQ: '' }); c.update(true); };
ACTIONS.enroom = (c, i) => { c.ui.enPop = null; ACTIONS.room(c, i); };

// ---------- Zuordnen: für jeden Platz Name und Entitäten wählen
const enHasField = (c, k, f, dev) => (f === 'power' ? dev.filter((d) => !d.hide && SLOT_OF[d.role] === k).map((d) => d.entity) : arr(enSlot(c, k)[f]));
function enSlotRow(c, k) {
  const S = EN_SLOTS[k], dev = enDevices(c), n = S.fields.reduce((s, [f]) => s + enHasField(c, k, f, dev).length, 0);
  return `<div class="enl2${n ? '' : ' leer'}" data-act="encfg:${k}"><div class="eni" style="--ec:${S.color}">${ic(S.icon)}</div><div class="nt"><b>${esc(enName(c, k, true))}</b><span>${n ? `${n} ${plural(n, 'Sensor', 'Sensoren')}` : 'Nichts zugeordnet'}</span></div>${ic('right', 'chev')}</div>`;
}
const enLabel = (c, id) => c._hass.states[id]?.attributes.friendly_name || id;
const enNow = (c, id) => { const s = c._hass.states[id]; return !s ? 'fehlt' : isNum(s.state) ? `${nf(s.state, Number(s.state) % 1 ? 1 : 0)} ${esc(s.attributes.unit_of_measurement || '')}` : '–'; };
function enCfgSheet(c) {
  const k = c.ui.enCfg, S = EN_SLOTS[k], dev = enDevices(c), sl = enSlot(c, k), F = S.fields.find(([f]) => f === c.ui.enField);
  const head = (back, t, sub) => `<div class="enph">${back ? `<button class="rb" data-act="enfield:">${ic('left')}</button>` : `<div class="ebi">${ic(S.icon)}</div>`}<div class="eti"><b>${esc(t)}</b><span>${esc(sub)}</span></div><button class="rb zu" data-act="enzu">${ic('x')}</button></div>`;
  if (F) { // Entität auswählen
    const [f, name, kind] = F, on = enHasField(c, k, f, dev), words = (c.ui.enQ || '').toLowerCase().split(/\s+/).filter(Boolean);
    const cls = { power: ['power'], energy: ['energy'], soc: ['battery'], range: ['distance'], volume: k === 'gas' ? ['gas'] : ['water'], flow: ['volume_flow_rate'] }[kind];
    const l = Object.values(c._hass.states).filter((s) => on.includes(s.entity_id) || ((f === 'power' ? /^sensor\./ : /^(sensor|number|input_number)\./).test(s.entity_id) && EN_UNITS[kind].test(s.attributes.unit_of_measurement || ''))).map((s) => ({ id: s.entity_id, n: s.attributes.friendly_name || s.entity_id, r: on.includes(s.entity_id) ? 0 : cls.includes(s.attributes.device_class) ? 1 : 2, w: dev.find((d) => d.entity === s.entity_id) }))
      .filter((x) => words.every((q) => `${x.n} ${x.id}`.toLowerCase().includes(q))).sort((a, b) => a.r - b.r || a.n.localeCompare(b.n, 'de'));
    const wo = (x) => (f === 'power' && x.w && !x.w.hide && SLOT_OF[x.w.role] !== k ? ` · zählt bei ${enName(c, SLOT_OF[x.w.role], true)}` : '');
    return enWrap(c, `${head(1, name, enName(c, k, true))}<input class="tin enin q-${k}-${f}" data-js data-inp="enq" placeholder="Suchen" value="">
      <div class="enpk scroll">${l.slice(0, 80).map((x) => `<div class="${on.includes(x.id) ? 'on' : ''}" data-act="enpick:${x.id}"><i>${on.includes(x.id) ? ic('check') : ''}</i><div class="nt"><b>${esc(x.n)}</b><span>${esc(x.id + wo(x))}</span></div><strong>${enNow(c, x.id)}</strong></div>`).join('') || '<div class="enn">Nichts Passendes gefunden</div>'}</div>`, S.color);
  }
  const auto = !sl.soc && S.fields.some(([f]) => f === 'soc') ? enSocId(c, k, dev.filter((d) => d.role === k && !d.hide)) : null;
  const rows = S.fields.map(([f, name]) => { const l = enHasField(c, k, f, dev), t = l.length > 2 ? `${l.length} Sensoren` : l.map((x) => enLabel(c, x)).join(', ') || (f === 'soc' && auto ? enLabel(c, auto) : ''); return `<div class="enfr${t ? '' : ' leer'}" data-act="enfield:${f}"><div class="nt"><b>${name}</b><span>${esc(t || 'Nicht zugeordnet')}</span></div>${l.length === 1 ? `<strong>${enNow(c, l[0])}</strong>` : ''}${ic('right', 'chev')}</div>`; }).join('');
  const two = k === 'grid' || k === 'battery' ? dev.filter((d) => d.role === k && !d.hide).map((d) => `<div class="enfr ri"><div class="nt"><b>Richtung</b><span>${esc(d.name)}</span></div>${enDirs(d)}</div>`).join('') : '';
  const cap = S.cap ? `<div class="enfr"><div class="nt"><b>${k === 'battery' ? 'Speichergröße' : 'Akkugröße'}</b><span>für Uhrzeit und Restmenge</span></div><div class="stp enp">${[-10, -1].map((d) => `<button class="rb" data-act="encap:${d}">−${-d}</button>`).join('')}<div class="set">${Number(sl.cap) ? `${nf(sl.cap, 0)} kWh` : 'Aus'}</div>${[1, 10].map((d) => `<button class="rb" data-act="encap:${d}">+${d}</button>`).join('')}</div></div>` : '';
  return enWrap(c, `${head(0, enName(c, k, true), k === 'grid' ? 'Entitäten' : 'Name und Entitäten')}
    ${k === 'grid' ? '' : `<div class="enfr nam"><div class="nt"><b>Name in der Übersicht</b></div><input class="tin enin n-${k}" data-js data-chg="enname" maxlength="16" placeholder="${esc(EN_SLOTS[k].name)}" value="${esc(sl.name || '')}"></div>`}
    <div class="enfs scroll">${rows}${two}${cap}</div>`, S.color);
}
const enDirs = (d) => {
  const chip = (on, act, text) => `<button class="enc${on ? ' on' : ''}" data-act="${act}">${text}</button>`, [i, o] = d.role === 'grid' ? ['Nur Bezug', 'Nur Einspeisung'] : ['Nur Entladen', 'Nur Laden'], [p, m] = d.role === 'grid' ? ['Bezug', 'Einspeisung'] : ['Entladen', 'Laden'];
  return `<div class="enx">${chip(!d.dir, `endir::${d.entity}`, `+ ${d.invert ? m : p} / − ${d.invert ? p : m}`)}${chip(d.dir === 'in', `endir:in:${d.entity}`, i)}${chip(d.dir === 'out', `endir:out:${d.entity}`, o)}${d.dir ? '' : chip(d.invert, `eninv:${d.entity}`, 'Umdrehen')}</div>`;
};
function enSlotSet(c, k, patch) {
  const e = c.cfg.energy, next = { ...enSlot(c, k), ...patch }, slots = { ...e.slots };
  for (const x of Object.keys(next)) if (next[x] === undefined || next[x] === '' || next[x] === 0) delete next[x];
  if (Object.keys(next).length) slots[k] = next; else delete slots[k];
  c.setSetting('energy', { ...e, slots });
  c.update(true);
}
ACTIONS.encfg = (c, k) => { Object.assign(c.ui, { enCfg: k, enField: null, enQ: '' }); c.update(true); };
ACTIONS.enfield = (c, f) => { c.ui.enField = f || null; c.ui.enQ = ''; c.update(true); };
ACTIONS.enpick = (c, id) => {
  const k = c.ui.enCfg, f = c.ui.enField;
  if (f === 'power') {
    const d = enDevices(c).find((x) => x.entity === id), on = d && !d.hide && SLOT_OF[d.role] === k;
    enPatch(c, id, on ? { hide: true } : { role: k === 'home' ? 'device' : k, hide: false, dir: undefined, invert: undefined });
  } else {
    enSlotSet(c, k, { [f]: enSlot(c, k)[f] === id ? undefined : id });
    c.ui.enField = null; c.ui.enQ = '';
    c.update(true);
  }
};
ACTIONS.encap = (c, d) => { const k = c.ui.enCfg, cur = Number(enSlot(c, k).cap) || 0; enSlotSet(c, k, { cap: !cur && Number(d) > 0 ? (k === 'battery' ? 10 : 60) : clamp(cur + Number(d), 0, 300) }); };
ACTIONS.enname = (c, _, el) => enSlotSet(c, c.ui.enCfg, { name: el.value.trim() || undefined });
ACTIONS.enq = (c, _, el) => { c.ui.enQ = el.value; c.update(); };
ACTIONS.endesign = (c, design) => { c.setSetting('energy', { ...c.cfg.energy, design }); c.update(true); };
ACTIONS.engraph = (c, k) => { c.setSetting('energy', { ...c.cfg.energy, graph: k }); c.update(true); };
ACTIONS.enhaus = (c, k) => { c.setSetting('energy', { ...c.cfg.energy, house: k }); c.update(true); };
ACTIONS.enmotion = (c) => { c.setSetting('energy', { ...c.cfg.energy, motion: c.cfg.energy.motion === false }); c.update(true); };
ACTIONS.enseason = (c) => { c.setSetting('energy', { ...c.cfg.energy, season: c.cfg.energy.season === false }); c.update(true); };

// ---------- Einstellungen: Kachel „Energie“ auf der Zahnrad-Seite
// Weihnachtsdesign: Schalter und Zeitraum (Tag und Monat, jedes Jahr wieder)
const xmDatum = (s) => { const [mo, d] = s.split('-'); return new Date(2024, mo - 1, d); };
function xmRow(c) {
  const x = xmCfg(c), b = (k, d, t) => `<button class="rb" data-act="enxdat:${k}:${d}">${t}</button>`;
  const wahl = (k, n) => `<div class="ar"><div class="ni blue">${ic('calendar')}</div><div class="nt"><b>${n}</b></div><div class="stp enp">${b(k, -7, '−7')}${b(k, -1, '−1')}<div class="set">${xmDatum(x[k]).toLocaleDateString('de-DE', { day: 'numeric', month: 'short' })}</div>${b(k, 1, '+1')}${b(k, 7, '+7')}</div></div>`;
  return `<div class="ar"><div class="ni tan">${ic('star')}</div><div class="nt"><b>Weihnachtsdesign</b></div><div class="sw${x.on ? ' on' : ''}" data-act="enxmas"></div></div>${x.on ? `<div class="sg2">${wahl('from', 'Von')}${wahl('to', 'Bis')}</div>` : ''}`;
}
const xmSet = (c, p) => { c.setSetting('energy', { ...c.cfg.energy, xmas: { ...c.cfg.energy.xmas, ...p } }); c.update(true); };
ACTIONS.enxmas = (c) => xmSet(c, { on: !xmCfg(c).on });
ACTIONS.enxdat = (c, a) => { const [k, n] = enCut(a), d = xmDatum(xmCfg(c)[k]); d.setDate(d.getDate() + Number(n)); xmSet(c, { [k]: String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') }); };
function enSettings(c) {
  if (!c.cfg.pages.some((p) => p.id === 'energy')) return '';
  const dev = c.cfg.energy.group === 'devices';
  const price = (key, icon, color, name, unit = 'ct') => {
    const v = Number(c.cfg.energy[key]) || 0, b = (d, t) => `<button class="rb" data-act="enprice:${key}:${d}">${t}</button>`;
    return `<div class="ar"><div class="ni ${color}">${ic(icon)}</div><div class="nt"><b>${name}</b></div><div class="stp enp">${b(-1, '−1')}${b(-0.1, '−0,1')}${b(-0.01, '−0,01')}<div class="set">${v ? `${nf(v, 2)} ${unit}` : 'Aus'}</div>${b(0.01, '+0,01')}${b(0.1, '+0,1')}${b(1, '+1')}</div></div>`;
  };
  const haus = Object.hasOwn(HAUS_NAMEN, c.cfg.energy.house || '') ? c.cfg.energy.house : 'landhaus';
  return `<div class="tile stt enset" ${c.in()}>
    <div class="enhd"><div class="cap">Ansicht</div><div class="seg"><div class="si" style="left:${c.cfg.energy.design === 'circles' ? '50%' : '4px'};width:calc(50% - 4px)"></div>
      <button data-act="endesign:scene">Szene</button><button data-act="endesign:circles">Kreise</button></div></div>
    ${c.cfg.energy.design === 'circles' ? '' : `<div class="cap sub">Haus</div><div class="ehs"><svg width="0" height="0">${EnScene.defs().replace(/<filter.*?<\/filter>/s, '')}</svg>${Object.entries(HAUS_NAMEN).map(([k, n]) => `<button class="${k === haus ? 'on' : ''}" data-act="enhaus:${k}">${EnScene.mini(k, enDevices(c).some((d) => d.role === 'solar' && !d.hide) || !!enSlot(c, 'solar').energy)}<span>${n}</span></button>`).join('')}</div>`}
    <div class="cap sub">Übersicht</div><div class="sg2 enq">${Object.keys(EN_SLOTS).map((k) => enSlotRow(c, k)).join('')}</div>
    <div class="ar"><div class="ni blue">${ic('cloud')}</div><div class="nt"><b>Himmel und Wetter bewegt</b></div><div class="sw${c.cfg.energy.motion === false ? '' : ' on'}" data-act="enmotion"></div></div>
    <div class="ar"><div class="ni greenb">${ic('sparkles')}</div><div class="nt"><b>Landschaft folgt der Jahreszeit</b></div><div class="sw${c.cfg.energy.season === false ? '' : ' on'}" data-act="enseason"></div></div>
    ${xmRow(c)}
    <div class="cap sub enpr">Verlauf<div class="seg gr3"><div class="si" style="left:calc(4px + ${Object.keys(VL_ART).indexOf(enGraph(c))} * (100% - 8px) / 3);width:calc((100% - 8px) / 3)"></div>
      ${Object.entries(VL_ART).map(([k, n]) => `<button data-act="engraph:${k}">${n}</button>`).join('')}</div></div>
    <div class="cap sub enpr">Haus aufteilen nach<div class="seg"><div class="si" style="left:${dev ? '50%' : '4px'};width:calc(50% - 4px)"></div>
      <button data-act="engroup:rooms">Räume</button><button data-act="engroup:devices">Geräte</button></div></div>
    <div class="cap sub enpr">Preise<div class="seg"><div class="si" style="left:${c.cfg.energy.per === 'minute' ? '4px' : '50%'};width:calc(50% - 4px)"></div>
      <button data-act="enper:minute">pro Minute</button><button data-act="enper:hour">pro Stunde</button></div></div><div class="sg2">${price('price', 'euro', 'tan', 'Strompreis')}${price('feed_in', 'solar', 'greenb', 'Einspeisung')}${price('water_price', 'drop', 'blue', 'Wasser je m³', '€')}${price('gas_price', 'flame', 'sand', 'Gas je m³', '€')}</div>
  </div>`;
}

function enPatch(c, id, patch) {
  const e = c.cfg.energy;
  const next = { ...(e.devices.find((d) => d.entity === id) || { entity: id }), ...patch };
  for (const k of Object.keys(next)) if (next[k] === undefined) delete next[k];
  const has = e.devices.some((d) => d.entity === id);
  c.setSetting('energy', { ...e, devices: has ? e.devices.map((d) => (d.entity === id ? next : d)) : [...e.devices, next] });
  c.update(true);
}
const enCut = (a) => { const i = a.indexOf(':'); return [a.slice(0, i), a.slice(i + 1)]; };
ACTIONS.endir = (c, a) => { const [dir, id] = enCut(a); enPatch(c, id, { dir: dir || undefined, invert: undefined }); };
ACTIONS.eninv = (c, id) => enPatch(c, id, { invert: c.cfg.energy.devices.find((d) => d.entity === id)?.invert ? undefined : true });
// erster Tipp auf + beginnt bei einem üblichen Wert statt bei 0
ACTIONS.enprice = (c, a) => {
  const [key, d] = enCut(a), cur = Number(c.cfg.energy[key]) || 0;
  const next = !cur && Number(d) > 0 ? ({ price: 30, feed_in: 8, water_price: 4.5, gas_price: 1.2 }[key]) : clamp(Math.round((cur + Number(d)) * 100) / 100, 0, 200);
  c.setSetting('energy', { ...c.cfg.energy, [key]: next });
  c.update(true);
};
ACTIONS.enper = (c, per) => { c.setSetting('energy', { ...c.cfg.energy, per }); c.update(true); };
ACTIONS.engroup = (c, group) => { c.setSetting('energy', { ...c.cfg.energy, group }); c.update(true); };

// ---------------------------------------------------------------- Editor: die ganze Konfiguration ohne YAML pflegen
// Steckt in den Einstellungen des Dashboards (je Reiter ein Bereich) und im Bearbeiten-Fenster von Home Assistant (alle Bereiche).
// Was es zu pflegen gibt, steht unten in ED_SECTIONS; Felder, die dort fehlen, bleiben in der Konfiguration unangetastet.
// Pfade: "rooms/0/lights/1/name". Geändert wird immer eine Kopie, gemeldet mit config-changed.
const ED_ICONS = Object.keys(ICONS).filter((k) => !['dots', 'gear', 'left', 'right', 'up', 'down', 'x', 'check', 'plus', 'minus', 'dock', 'zone', 'filter'].includes(k));
// Welche Entitäten zur Wahl stehen: Art und bevorzugte Geräteklasse. Mit einem Suchwort erscheinen auch die ohne passende Klasse
const ED_KINDS = {
  climate: [/^climate\./], temperature: [/^sensor\./, ['temperature']], humidity: [/^sensor\./, ['humidity']], co2: [/^sensor\./, ['carbon_dioxide']], battery: [/^sensor\./, ['battery']],
  light: [/^(light|switch|input_boolean)\./], cover: [/^cover\./], camera: [/^(camera|image)\./], image: [/^(image|camera)\./], vacuum: [/^vacuum\./], weather: [/^weather\./], calendar: [/^calendar\./], todo: [/^todo\./], person: [/^(person|device_tracker)\./],
  lux: [/^sensor\./, ['illuminance']], opening: [/^binary_sensor\./, ['window', 'door', 'opening', 'garage_door']], binary: [/^binary_sensor\./], sensor: [/^sensor\./], state: [/^(binary_sensor|sensor|input_boolean|switch|lock|cover)\./], rate: [/^sensor\./, ['data_rate']],
  press: [/^(button|input_button|script|scene|switch|input_boolean)\./], toggle: [/^(input_boolean|switch|automation)\./], select: [/^(select|input_select)\./], tracker: [/^device_tracker\./], lock: [/^lock\./], alarm: [/^alarm_control_panel\./], switch: [/^(switch|input_boolean)\./], any: [/./],
};
const ED_NAMED = { violet: '#7c70ec', tan: '#c4aa8a', blue: '#5c80ec', sand: '#d6ccba', red: '#e86e5a', greenb: '#4ab886' };
const ED_HEX = ['#ff5d5d', '#ffb24d', '#ffe04a', '#8fe3b0', '#5cc8ff', '#7c9cff', '#c9a3ff', '#ff9fd0'];

// ---------- Feldarten
const F = {
  ent: (k, n, d, x) => ({ t: 'ent', k, n, d, ...x }), text: (k, n, ph, x) => ({ t: 'text', k, n, ph, ...x }), nr: (k, n, ph) => ({ t: 'text', k, n, ph, as: 'nr' }),
  words: (k, n, ph) => ({ t: 'text', k, n, ph, as: 'words' }), nrs: (k, n, ph) => ({ t: 'text', k, n, ph, as: 'nrs' }),
  num: (k, n, std, step, lo, hi, u = '') => ({ t: 'num', k, n, std, step, lo, hi, u }), sw: (k, n, std = false, sub = '') => ({ t: 'sw', k, n, std, sub }),
  opt: (k, n, o, std) => ({ t: 'opt', k, n, o, std }), icon: (std) => ({ t: 'icon', k: 'icon', n: 'Symbol', std }), color: (hex) => ({ t: 'color', k: 'color', n: 'Farbe', hex }), multi: (k, n, o) => ({ t: 'multi', k, n, o }),
  time: (k, n) => ({ t: 'time', k, n }), map: (k, n) => ({ t: 'map', k, n }), pages: () => ({ t: 'pages', k: 'pages' }), area: () => ({ t: 'area', k: 'area', n: 'Bereich' }),
  // Liste: n = ein Eintrag, i = Felder eines Eintrags, add = Entitätsart | 'leer' | 'area' | [[Name, Vorgabe], …]
  list: (k, n, add, i, x) => ({ t: 'list', k, n, add, i, ...x }), ents: (k, n, d) => ({ t: 'ents', k, n, d }),
};
const edName = F.text('name', 'Name');
const edProblem = () => [['', F.text('text', 'Meldung'), F.ent('entity', 'Gerät', 'state')], ['Wann melden', F.text('state', 'Bei Zustand', 'on'), F.nr('below', 'Unter dem Wert'), F.words('ok', 'Außer bei', 'none, ok')]];
const edKlima = [F.ent('climate', 'Thermostat', 'climate'), F.ent('temperature', 'Temperatur', 'temperature'), F.ent('humidity', 'Luftfeuchtigkeit', 'humidity'), F.ent('co2', 'CO₂', 'co2'), F.ent('valve', 'Ventil', 'sensor')];
const edLight = () => [['', edName, F.ent('entity', 'Gerät', 'light'), F.icon('lamp')]];
const ED_PLACE = [['home', 'Übersicht'], ['other', 'Sonstiges'], ['room', 'Nur im Raum']];
const edDevice = (place) => (o, c) => {
  const wo = place ? [F.opt('place', 'Zeigen auf', ED_PLACE, 'home')] : [];
  if (o.type === 'internet') return [['', edName, F.icon('globe'), ...wo], ['Messwerte', F.ent('download', 'Download', 'rate'), F.ent('upload', 'Upload', 'rate'), F.num('max', 'Leitung', 1000, 50, 50, 10000, ' Mbit/s')]];
  if (o.type === 'ventilation') return [['', edName, F.icon('wind'), ...wo], ['Hinweis ab', F.num('humidity_max', 'Feuchte', 60, 1, 30, 90, ' %'), F.num('co2_max', 'CO₂', 1200, 50, 600, 3000, ' ppm')]];
  if (o.type === 'calendar') return [['', edName, F.icon('calendar'), F.opt('calendar', 'Kalender', arr(c.calendars).map(ent).map((k) => [k.name || k.entity, k.name || k.entity])), ...wo]];
  if (o.type === 'todo') return [['', edName, F.ent('entity', 'Liste', 'todo'), F.icon('cart'), ...wo]];
  return [['', edName, F.ent('entity', 'Gerät', 'any'), F.icon('info'), ...wo], ['Anzeige', F.sw('status', 'Zustand anzeigen', true), F.ent('secondary', 'Zweiter Wert', 'sensor'), F.map('states', 'Eigene Texte')],
    ['Ein- und ausschalten', F.num('on_timeout', 'Ohne Meldung aus nach', 60, 5, 5, 600, ' min'), F.ent('on', 'Taste „An“', 'press'), F.ent('off', 'Taste „Aus“', 'press'), F.words('off_states', 'Gilt als aus', 'standby, off'), F.sw('split', 'Zwei Tasten statt Schalter')], ['Meldungen', F.list('problems', 'Meldung', 'state', edProblem)]];
};
const ED_NOW = [['Gerät', { place: 'other' }], ['Internet', { type: 'internet', name: 'Internet', place: 'other' }], ['Nächster Termin', { type: 'calendar', icon: 'calendar', place: 'other' }], ['Einkaufsliste', { type: 'todo', place: 'other' }], ['Lüften empfohlen', { type: 'ventilation', place: 'other' }]];
const edPart = (d, i) => () => [['', edName, F.ent('entity', 'Gerät', d), ...(i ? [F.icon(i)] : [])]];
const edVacModes = (c, h) => arr(h?.states[c.vacuum?.mode_entity]?.attributes.options).map((o) => [o, o]);

// ---------- Bereiche: [Überschrift, Feld, Feld, …]
const ED_SECTIONS = {
  general: { n: 'Allgemein', g: (c) => [['Seiten', F.pages()], ['Kopfzeile', F.ent('weather', 'Wetter', 'weather'), F.sw('demo', 'Platzhalter anzeigen', false, 'Beispielgeräte, die es noch nicht gibt'), F.opt('ambient', 'Hintergrund', [[false, 'Schlicht'], [true, 'Wolken'], ['motion', 'Bewegt']], true)],
    ['Hell und dunkel', F.ent('theme/sensor', 'Helligkeitssensor', 'lux'), ...(c.theme?.sensor ? [F.num('theme/dark_below', 'Dunkel unter', 10, 1, 0, 500, ' lx'), F.num('theme/light_above', 'Hell über', 20, 1, 1, 1000, ' lx')] : []), F.text('theme/background', 'Hintergrund hell', 'CSS, z. B. #5a8fd8'), F.text('theme/background_dark', 'Hintergrund dunkel', 'CSS, z. B. #0b1024')],
    ['Hinweise oben rechts', F.list('alerts', 'Hinweis', 'state', () => [['', F.text('text', 'Text'), F.ent('entity', 'Gerät', 'state'), F.text('state', 'Bei Zustand', 'on'), F.icon('alert')]])], ['Personen oben rechts', F.list('people', 'Person', 'person', edPart('person'))],
    ['Technik', F.opt('kiosk', 'Vollbild', [['auto', 'Mit ?kiosk'], [true, 'Immer'], [false, 'Nie']], 'auto'), F.sw('auto_reload', 'Neue Version selbst laden', true), F.opt('scaling', 'Skalierung', [[undefined, 'Normal'], ['transform', 'Für alte Browser']])]] },
  bins: { n: 'Mülltonnen', g: (c, h) => [['', F.sw('energy/bins/on', 'Am Haus zeigen', true), F.num('energy/bins/days', 'Leuchtet vorher', 3, 1, 0, 14, ' Tage'), F.opt('energy/bins/blink', 'Blinkt ab', [[0, 'Abholtag'], [1, '1 Tag vorher'], [2, '2 Tage'], [3, '3 Tage'], [-1, 'Nie']], 0), ...(Number(c.energy?.bins?.blink ?? 0) >= 0 ? [F.num('energy/bins/blink_hour', 'Uhrzeit dafür', 0, 1, 0, 23, ' Uhr')] : []), F.sw('energy/bins/blink_off', 'Am Abholtag abschalten', false), ...(c.energy?.bins?.blink_off ? [F.num('energy/bins/blink_off_hour', 'Abschalten ab', 10, 1, 0, 23, ' Uhr')] : []), F.opt('energy/bins/calendar', 'Kalender', [[undefined, 'Alle'], ...arr(c.calendars).map(ent).map((k) => k.name || h?.states[k.entity]?.attributes.friendly_name || k.entity).map((n) => [n, n])])],
    ['Tonnen', F.list('energy/bins/types', 'Tonne', 'leer', () => [['', edName, F.opt('shape', 'Form', [['tonne', 'Tonne'], ['sack', 'Sack']], 'tonne'), F.color(BIN_COLORS), F.words('words', 'Suchwörter', 'z. B. Bio, Grün')]], { neu: () => ({ id: `t${Date.now().toString(36)}`, name: '', color: '#3f9b57', shape: 'tonne' }), bild: (o) => EnTonnen.bild(o) })],
    ['Welcher Termin gehört wozu?', { t: 'assign', k: 'energy/bins/assign' }]] },
  home: { n: 'Übersicht', g: () => [['Kacheln', F.sw('weather_tile', 'Wetter', true), F.sw('calendar_tile', 'Kalender')],
    ['Szenen', F.list('scenes', 'Szene', [['Szene oder Skript', {}], ['Alle Lichter aus', { name: 'Alles aus', icon: 'power', action: 'lights_off' }]], (o) => [['', edName, ...(o.action ? [] : [F.ent('entity', 'Auslöser', 'press')]), F.icon('sparkles'), F.text('confirm', 'Nachfrage', 'ohne Nachfrage')]])],
    ['Sicherheit', F.ent('security/alarm', 'Alarmanlage', 'alarm'), F.list('security/locks', 'Schloss', 'lock', edPart('lock'))], ['Türen', F.list('security/doors', 'Tür', 'opening', edPart('opening'))], ['Fenster', F.list('security/windows', 'Fenster', 'opening', edPart('opening'))],
    ['Melder', F.list('security/sensors', 'Melder', 'binary', () => [['', F.ent('entity', 'Gerät', 'binary'), F.text('text', 'Text bei Meldung'), F.text('ok', 'Text sonst')]])]] },
  rooms: { n: 'Räume', g: () => [['', F.list('rooms', 'Raum', 'area', () => [['', edName, F.area(), F.text('light_group', 'Lichtgruppe', 'wie der Raum')], ['Lichter', F.list('lights', 'Licht', 'light', edLight, { std: 'lamp' })], ['Klima', ...edKlima, F.sw('outdoor', 'Außenbereich', false, 'Zählt nicht zum Raumklima')], ['Fenster', F.ents('windows', 'Fenster', 'opening')],
    ['Weitere Geräte', F.list('devices', 'Gerät', 'any', edDevice(false))], ['Im Raum ausblenden', F.ents('hide', 'Gerät', 'any')]])]] },
  climate: { n: 'Heizung', g: () => [['', F.ent('climate/main', 'Heizungsanlage', 'climate'), F.text('climate/title', 'Titel', 'Heizung'), F.num('climate/boost_temperature', 'Boost', 25, 0.5, 5, 30, '°'), F.num('climate/step', 'Schritt bei + und −', 0.5, 0.1, 0.1, 2, '°')],
    ['Heizkörper', F.list('climate/cards', 'Heizkörper', 'area', () => [['', edName, ...edKlima], ['Fenster', F.ents('windows', 'Fenster', 'opening')]], { own: true })],
    ['Angaben zur Heizung', F.list('climate/info', 'Angabe', 'state', () => [['', edName, F.ent('entity', 'Gerät', 'state'), F.text('text', 'Zusatz'), F.icon('info'), F.color()], ['Eigene Texte', F.map('states')]])], ['Namen der Betriebsarten', F.map('climate/mode_labels')]] },
  covers: { n: 'Rollos', g: () => [['Rollos', F.list('covers/items', 'Rollo', 'cover', () => [['', edName, F.ent('entity', 'Rollo', 'cover'), F.ent('door', 'Türkontakt', 'opening'), F.ent('window', 'Fensterkontakt', 'opening'), F.sw('manual', 'Nur von Hand', false, 'Zeigt einen Hinweis')]])],
    ['Automatik', F.ent('covers/master', 'Schalter', 'toggle'), F.text('covers/master_name', 'Name', 'Automatik'), F.list('covers/automations', 'Automation', 'toggle', () => [['', edName, F.ent('entity', 'Automation', 'toggle'), F.text('text', 'Zusatz', 'heute {time} · alle auf'), F.time('time', 'Zeit für {time}'), F.icon('clock'), F.color()]])],
    ['Zeitleiste', F.num('covers/timeline_start', 'Beginn', 5, 1, 0, 12, ' Uhr'), F.num('covers/timeline_end', 'Ende', 22, 1, 13, 24, ' Uhr'), F.list('covers/timeline', 'Zeitpunkt', [['Zeitpunkt', { time: '07:00' }], ['Zeitraum', { from: '09:00', to: '15:00' }]], (o) => [['', F.text('label', 'Name'), ...(o.from !== undefined || o.to !== undefined ? [F.time('from', 'Von'), F.time('to', 'Bis')] : [F.time('time', 'Zeit')])]])],
    ['Auslassen', F.text('covers/skip/label', 'Überschrift', 'Heute Abend auslassen'), F.list('covers/skip/items', 'Schalter', 'switch', edPart('switch'))]] },
  cameras: { n: 'Kameras', g: () => [['Kameras', F.list('cameras/items', 'Kamera', 'camera', () => [['', edName, F.ent('entity', 'Kamera', 'camera'), F.text('sub', 'Zusatz'), F.sw('live', 'Live-Bild', true)], ['Anzeigen auf dem Bild', F.ent('motion', 'Bewegung', 'binary'), F.ent('person', 'Person', 'binary'), F.ent('battery', 'Akku', 'battery')], ['Größe', F.num('width', 'Breite', 1, 1, 1, 4, '×')]])],
    ['Darstellung', F.opt('cameras/live', 'Bild', [[true, 'Live'], ['mjpeg', 'Einfach'], [false, 'Standbild']], true), F.num('cameras/refresh', 'Standbild alle', 10, 1, 2, 120, ' s'), F.opt('cameras/columns', 'Nebeneinander', [[undefined, 'Automatisch'], [1, '1'], [2, '2'], [3, '3'], [4, '4']])],
    ['Eigene Aufteilung', F.nrs('cameras/rows', 'Kameras je Zeile', 'z. B. 1, 4'), F.nrs('cameras/heights', 'Höhe der Zeilen', 'z. B. 2, 1'), F.num('cameras/visible_rows', 'Zeilen auf dem Bildschirm', 2, 1, 1, 4), F.num('cameras/per_row', 'Höchstens je Zeile', 4, 1, 1, 8), F.num('cameras/min_height', 'Mindesthöhe', 140, 10, 80, 600, ' px')]] },
  vacuum: { n: 'Saugroboter', g: (c, h) => [['', F.ent('vacuum/entity', 'Saugroboter', 'vacuum'), F.text('vacuum/brand', 'Name'), F.text('vacuum/model', 'Modell'), F.ent('vacuum/map', 'Karte', 'image'), F.ent('vacuum/battery', 'Akku', 'battery'), F.ent('vacuum/status', 'Status', 'sensor'), F.ent('vacuum/last_clean', 'Letzte Reinigung', 'sensor')],
    ['Räume auf der Karte', F.list('vacuum/rooms', 'Raum', 'leer', () => [['', edName, F.nr('id', 'Nummer beim Roboter')], ['Lage auf der Karte', F.num('x', 'Von links', 50, 0.5, 0, 100, ' %'), F.num('y', 'Von oben', 50, 0.5, 0, 100, ' %')], ['Schätzwerte', F.num('minutes', 'Dauer', 10, 1, 1, 180, ' min'), F.num('area', 'Fläche', 10, 1, 1, 300, ' m²')]]), F.opt('vacuum/segment_clean', 'Raumreinigung', [['roborock', 'Roborock'], ['dreame', 'Dreame'], [typeof c.vacuum?.segment_clean === 'object' ? c.vacuum.segment_clean : { service: '', key: 'segments' }, 'Eigener Dienst']], 'roborock'), ...(typeof c.vacuum?.segment_clean === 'object' ? [F.text('vacuum/segment_clean/service', 'Dienst', 'z. B. vacuum.send_command'), F.text('vacuum/segment_clean/key', 'Feld für die Räume', 'segments')] : []), F.sw('vacuum/map_trim', 'Kartenrand abschneiden', true)],
    ['Zonen', F.sw('vacuum/zone', 'Zonen aufziehen', false, 'Nur Roborock'), ...(c.vacuum?.zone ? [F.num('vacuum/zone/max_repeats', 'Durchgänge höchstens', 2, 1, 1, 3), F.num('vacuum/zone/min_size', 'Kleinste Kante', 0.3, 0.1, 0.1, 2, ' m'), F.num('vacuum/zone/mm_per_pixel', 'Maßstab der Karte', 12.5, 0.5, 1, 100, ' mm')] : [])],
    ['Saugstärke', F.multi('vacuum/fan_speeds', 'Stufen', arr(h?.states[c.vacuum?.entity]?.attributes.fan_speed_list).map((o) => [o, FAN_TEXT[o] || o]))],
    ['Programme', F.ent('vacuum/mode_entity', 'Reinigungsmodus', 'select'), F.list('vacuum/modes', 'Modus', 'leer', () => [['', edName, edVacModes(c, h).length ? F.opt('option', 'Einstellung', edVacModes(c, h)) : F.text('option', 'Einstellung')]])],
    ['Schnellwahl', F.list('vacuum/presets', 'Programm', [['Taste oder Skript', {}], ['Bestimmte Räume', { rooms: [] }], ['Alle Räume', { name: 'Alles', rooms: 'all' }]], (o) => [['', edName, F.text('sub', 'Zusatz'), ...(o.rooms === undefined ? [F.ent('entity', 'Auslöser', 'press')] : o.rooms === 'all' ? [] : [F.nrs('rooms', 'Nummern der Räume', 'z. B. 3, 2')])]])],
    ['Knöpfe der Station', F.list('vacuum/dock_actions', 'Knopf', 'press', () => [['', edName, F.ent('entity', 'Schalter oder Taste', 'press'), F.icon('play'), F.text('active', 'Text beim Laufen'), F.ent('remaining', 'Restzeit', 'sensor')]])],
    ['Pflege', F.list('vacuum/maintenance', 'Teil', 'sensor', () => [['', edName, F.ent('entity', 'Restzeit', 'sensor'), F.num('max', 'Neu hält es', 100, 10, 10, 1000, ' h'), F.icon('brush')]])], ['Meldungen', F.list('vacuum/problems', 'Meldung', 'state', edProblem)]] },
  planer: { n: 'Planer', g: () => [['Kalender', F.list('calendars', 'Kalender', 'calendar', () => [['', edName, F.ent('entity', 'Kalender', 'calendar'), F.color(true)]]), F.num('planer/days', 'Tage in der Liste', 14, 1, 1, 90)],
    ['Einkaufsliste', F.ent('planer/todo', 'Liste', 'todo'), F.text('planer/todo_name', 'Name'), F.num('planer/todo_done', 'Zuletzt gekauft', 8, 1, 0, 30), F.text('planer/todo_done_name', 'Überschrift dazu', 'Zuletzt gekauft')]] },
  network: { n: 'Netzwerk', g: (c) => { const q = c.network?.plan || 'vacuum', gr = (c.network?.view || 'plan') === 'plan' || c.network?.switch; return [['Anzeige', F.opt('network/view', 'Design', Object.entries(NW_VIEWS), 'plan'), F.sw('network/switch', 'Auf der Seite umschalten', false), F.opt('network/links', 'Verbindungen', [[undefined, 'Genutzte'], ['all', 'Alle']]), F.sw('network/names', 'Namen', true), F.sw('network/values', 'Empfang in dBm', true)],
    ...(gr ? [['Grundriss', F.opt('network/plan', 'Woher', [['vacuum', 'Saugroboter'], ['rooms', 'Selbst zeichnen'], ['image', 'Eigenes Bild']], 'vacuum'), ...(q === 'vacuum' ? [F.ent('network/map', 'Karte', 'image', { std: c.vacuum?.map })] : q === 'image' ? [F.text('network/image', 'Adresse des Bildes', '/local/grundriss.png')] : []), ...(q === 'rooms' ? [] : [F.opt('network/tint', 'Farben', [[undefined, 'Schlicht'], ['color', 'Wie im Bild']])])],
    ...(q === 'rooms' ? [['Räume', F.list('network/rooms', 'Raum', 'area', () => [['', edName, F.area()]], { auto: 'Aus deinen Räumen' })]] : [])] : []),
    ['Empfang', F.num('network/good', 'Gut ab', -75, 1, -95, -40, ' dBm'), F.num('network/weak', 'Schwach unter', -85, 1, -100, -50, ' dBm'), F.text('network/gateway', 'Name der Zentrale', 'Zentrale')],
    ['Messen', F.sw('network/auto', 'Automatisch neu messen', false, 'Im Takt der Uhr, bei 60 min zur vollen Stunde'), ...(c.network?.auto ? [F.num('network/auto_minutes', 'Alle', 60, 5, 5, 240, ' min')] : [])]]; } },
  other: { n: 'Sonstiges', g: () => [['', F.list('now', 'Kachel', ED_NOW, edDevice(true))]] },
  groupalarm: { n: 'Groupalarm', g: () => [['Einsatz', ...[['active', 'Alarm aktiv', 'binary'], ['keyword', 'Stichwort'], ['message', 'Meldung'], ['address', 'Adresse'], ['distance', 'Entfernung'], ['priority', 'Priorität'], ['time', 'Alarmzeit'], ['units', 'Einheiten'], ['location', 'Einsatzort', 'tracker']].map(([k, n, d]) => F.ent('groupalarm/' + k, n, d || 'sensor'))],
    ['Rückmeldung', ...[['accepted', 'Zusagen'], ['declined', 'Absagen'], ['open', 'Offen'], ['feedback', 'Meine Rückmeldung'], ['accept', 'Taste „Zusagen“', 'press'], ['decline', 'Taste „Absagen“', 'press'], ['available', 'Verfügbar', 'switch']].map(([k, n, d]) => F.ent('groupalarm/' + k, n, d || 'sensor'))], ['Mehr', F.ent('groupalarm/calendar', 'Termine', 'calendar'), F.num('groupalarm/map_zoom', 'Kartenzoom', 16, 1, 6, 18), F.text('groupalarm/map_tiles', 'Andere Karte', 'https://…/{z}/{x}/{y}.png'), F.text('groupalarm/map_credit', 'Quellenangabe', '© basemap.de / BKG')]] },
};
const ED_KEYS = ['pages', 'default_page', 'weather', 'demo', 'ambient', 'alerts', 'people', 'weather_tile', 'calendar_tile', 'scenes', 'security', 'rooms', 'climate', 'covers', 'cameras', 'vacuum', 'calendars', 'planer', 'network', 'now', 'groupalarm', 'energy', 'kiosk', 'auto_reload', 'scaling'];
const edNorm = (config) => { const c = structuredClone(config); for (const k of ['covers', 'cameras']) if (Array.isArray(c[k])) c[k] = { items: c[k] }; return c; };
// gleicher Inhalt, egal in welcher Reihenfolge die Felder stehen
const ED_BINS = 'energy/bins/types';
const edPlain = (o) => JSON.stringify(o, (k, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map((x) => [x, v[x]])) : v));
const edSame = (a, b) => edPlain(a) === edPlain(b);
const edGet = (c, p) => p.split('/').reduce((o, k) => (o === null || o === undefined || typeof o !== 'object' ? undefined : o[k]), c);
// setzt einen Wert, legt fehlende Stufen an und macht aus „light.x“ bei Bedarf { entity: light.x }; undefined entfernt das Feld
function edSet(c, p, v) {
  const ks = p.split('/'), last = ks.pop();
  let o = c;
  ks.forEach((k, i) => { const nx = ks[i + 1] ?? last; if (typeof o[k] === 'string' && o[k]) o[k] = /^\d+$/.test(nx) ? [o[k]] : { entity: o[k] }; else if (o[k] === null || typeof o[k] !== 'object') { if (v === undefined) o[k] = undefined; else o[k] = /^\d+$/.test(nx) ? [] : {}; } if (o[k] === undefined) { delete o[k]; o = {}; } else o = o[k]; });
  if (v === undefined) delete o[last]; else o[last] = v;
}
const ED_CSS = `
:host{display:block;font-size:15px;line-height:1.35;color:var(--primary-text-color,#1c2333);--l:var(--divider-color,#dfe3ea);--p:var(--primary-color,#2f6fd0);--t:var(--ged-text,var(--p));--k:var(--ged-on,#fff);--s:var(--secondary-text-color,#667085);--b:var(--secondary-background-color,#f2f4f8)}
*{box-sizing:border-box}button,input{font:inherit;color:inherit}button{cursor:pointer;border:0;background:none;padding:0}
.ic{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;flex:none;display:block}.ic.f{fill:currentColor}
button:focus-visible,input:focus-visible{outline:2px solid var(--p);outline-offset:1px}
.top{display:flex;align-items:center;gap:8px;margin-bottom:14px;min-height:44px}
.top .add{padding:0 2px;flex:1}.top h4{margin:0 2px;flex:1}
.top h3{font-size:18px;font-weight:500;margin:0;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.seg{display:flex;flex:1;background:var(--b);border-radius:12px;padding:3px}.seg button{flex:1;height:38px;border-radius:10px;color:var(--s)}.seg .on{background:var(--card-background-color,#fff);color:inherit;font-weight:500;box-shadow:0 1px 3px #0002}
.ib{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;color:var(--s);flex:none}.ib:hover:not(:disabled){background:var(--b);color:inherit}.ib:disabled{opacity:.25;cursor:default}
.sm{width:34px}.undo{padding:0 12px;height:40px;border-radius:12px;color:var(--t)}.undo:disabled{opacity:.35;cursor:default}
.box{border:1px solid var(--l);border-radius:14px;overflow:hidden;margin-bottom:12px}
.row{display:flex;align-items:center;gap:4px;min-height:56px;padding:4px 6px 4px 14px}.row+.row{border-top:1px solid var(--l)}
.nt{flex:1;min-width:0;text-align:left;display:block;padding:4px 0}.nt b,.nt span{display:block;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nt span{font-size:13px;font-weight:400;color:var(--s)}
.nt.leer span{opacity:.8}.nt.aus{opacity:.5}
h4{font-size:14px;font-weight:500;color:var(--s);margin:18px 2px 8px}
.in{width:100%;height:44px;border:1px solid var(--l);border-radius:12px;padding:0 14px;background:var(--card-background-color,#fff)}
.sym{width:40px;height:40px;border-radius:12px;background:var(--b);display:grid;place-items:center;flex:none;margin:0 10px 0 -4px}
.add{display:flex;align-items:center;gap:10px;width:100%;min-height:48px;padding:0 14px;color:var(--t);font-weight:500}.row+.add{border-top:1px solid var(--l)}
.sw{width:48px;height:28px;border-radius:14px;background:var(--l);position:relative;margin-right:8px;flex:none}.sw::after{content:'';position:absolute;left:3px;top:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:transform .15s}.sw.on{background:var(--ged-sw,var(--p))}.sw.on::after{transform:translateX(20px)}
.sym2{display:flex;flex-wrap:wrap;gap:6px;padding:8px 12px 12px}.sym2 button{width:40px;height:40px;border-radius:10px;display:grid;place-items:center;color:var(--s)}.sym2 button:hover{background:var(--b)}.sym2 .on{background:var(--p);color:var(--k)}
.pk{border:1px solid var(--l);border-radius:14px;margin-top:10px;max-height:min(58vh,520px);overflow:auto}.pk button{display:flex;width:100%;align-items:center;gap:10px;min-height:54px;padding:4px 14px}.pk button+button{border-top:1px solid var(--l)}.pk button:hover{background:var(--b)}.pk em{font-style:normal;color:var(--s);font-size:13px;flex:none}.pk p{padding:18px;margin:0;color:var(--s)}
.pk .on{color:var(--t);background:var(--b)}
.val{display:flex;align-items:center;gap:2px}.val b{min-width:52px;text-align:center;font-weight:500}
.del{color:var(--error-color,#c5372c);padding:0 14px;height:44px;border-radius:12px;display:flex;align-items:center;gap:8px}.del:hover{background:var(--b)}
.row.f{padding-right:12px;gap:14px;flex-wrap:wrap}.row.f>b{font-weight:500;flex:0 1 36%;min-width:110px}.row.f>.in{flex:1;width:auto;min-width:150px;height:42px}
.chips{display:flex;align-items:center;flex-wrap:wrap;gap:6px;flex:1;justify-content:flex-end;padding:6px 0}.chips button{min-height:38px;padding:0 14px;border-radius:19px;background:var(--b)}.chips .on{background:var(--p);color:var(--k)}
.chips .co{width:34px;min-height:34px;padding:0;border-radius:50%;border:3px solid transparent;background-clip:padding-box}.chips .co.on{border-color:currentColor;color:inherit}.bl svg{width:26px;height:30px}.bl .snw{display:none}.row.as{gap:8px}.row.as>b{flex:0 1 21%}.chips .pt{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:7px;vertical-align:-1px;box-shadow:0 0 0 1px #fff8}.chips input[type=color]{width:42px;height:38px;padding:2px;border:1px solid var(--l);border-radius:12px;background:none;cursor:pointer}
.sym.k{width:34px;height:34px;margin:0 10px 0 0;border-radius:10px}.pair{gap:8px}.pair .in{height:42px;min-width:0}
input[type=time]{color-scheme:inherit}.in[type=time]{max-width:130px}
`;

// ---------- Ersteinrichtung aus dem, was Home Assistant schon kennt
const edKind = (h, d, id, loose) => { const [re, cls] = ED_KINDS[d]; return re.test(id) && (loose || !cls || cls.includes(h.states[id]?.attributes.device_class)); };
const edUsable = (h) => Object.keys(h.states).filter((id) => { const e = h.entities?.[id]; return !(e?.hidden || e?.entity_category); });
function edSibling(h, id, d) { // passende Entität am selben Gerät
  const E = h.entities || {}, dev = E[id]?.device_id;
  return dev ? Object.keys(E).find((x) => E[x].device_id === dev && h.states[x] && edKind(h, d, x)) : undefined;
}
// Raum oder Heizkörper aus einem Bereich
function edFromArea(h, area, rooms) {
  const o = { name: h.areas[area].name }, ids = edUsable(h).filter((id) => areaOf({ _hass: h }, id) === area);
  if (rooms) o.area = area;
  for (const d of ['climate', 'temperature', 'humidity']) { const x = (d !== 'climate' && o.climate && edSibling(h, o.climate, d)) || ids.find((id) => edKind(h, d, id)); if (x) o[d] = x; }
  if (rooms) o.lights = ids.filter((id) => id.startsWith('light.')).map((entity) => ({ entity }));
  if (rooms && /garten|terrasse|balkon|außen|aussen|hof|einfahrt/i.test(o.name)) o.outdoor = true;
  return o;
}
// Vorschlag für eine neue Karte: was es nicht gibt, wird ausgeblendet und lässt sich später einschalten
function edSetup(h) {
  const ids = edUsable(h), all = (re) => ids.filter((id) => re.test(id)), items = (re) => all(re).map((entity) => ({ entity }));
  const c = { rooms: Object.keys(h.areas || {}).map((a) => edFromArea(h, a, true)).filter((r) => r.lights.length || r.climate).sort((a, b) => a.name.localeCompare(b.name, 'de')) };
  const covers = items(/^cover\./), cams = items(/^camera\./), cals = items(/^calendar\./), [weather] = all(/^weather\./), [todo] = all(/^todo\./), [robot] = all(/^vacuum\./);
  c.energy = { house: 'klassisch' };
  if (weather) c.weather = weather;
  if (covers.length) c.covers = { items: covers };
  if (cams.length) c.cameras = { items: cams };
  if (cals.length) c.calendars = cals;
  if (todo) c.planer = { todo };
  if (robot) { const map = edSibling(h, robot, 'image'), battery = edSibling(h, robot, 'battery'); c.vacuum = { entity: robot, ...(map ? { map } : {}), ...(battery ? { battery } : {}) }; }
  if (robot === undefined) c.network = { plan: 'rooms' };
  const matter = nwDevs({ _hass: h }).length > 0;
  const no = { climate: !c.rooms.some((r) => r.climate), covers: !covers.length, cameras: !cams.length, vacuum: !robot, planer: !weather && !cals.length && !todo };
  if (matter || Object.values(no).some(Boolean)) c.pages = [...pageList({}), ...(matter ? [{ id: 'network' }] : [])].map((p) => (no[p.id] ? { ...p, hidden: true } : Object.keys(p).length === 1 ? p.id : p));
  return c;
}

class GlassHomeEditor extends HTMLElement {
  constructor() {
    super();
    this._c = null;
    this._undo = [];
    this._v = { tab: null, stack: [], pick: null, sym: null, q: '' }; // stack: geöffnete Einträge [{ p: Pfad, f: Listenfeld }]
    this.attachShadow({ mode: 'open' }).innerHTML = `<style>${ED_CSS}</style><div id="e"></div>`;
    this._e = this.shadowRoot.getElementById('e');
    this._e.addEventListener('click', (ev) => { const b = ev.target.closest('[data-a]'); if (b && !b.disabled) { const [a, ...r] = b.dataset.a.split('|'); this['_' + a](...r); } });
    this._e.addEventListener('input', (ev) => this._type(ev.target));
    this._e.addEventListener('change', (ev) => this._key(ev.target));
  }

  setConfig(config) {
    const c = edNorm(config);
    if (this._c && edSame(c, this._c)) return; // eigene Änderung kommt zurück
    if (this._c) this._undo.length = 0;
    this._c = c;
    this._last = null;
    this._trim(); this._draw();
  }
  // In den Einstellungen des Dashboards: nur ein Bereich, die Reiter stehen dort schon oben
  only(tab) { if (this._only === tab) return; this._only = tab; Object.assign(this._v, { tab, stack: [], pick: null, sym: null }); this._draw(); }
  set hass(h) { const first = !this._h; this._h = h; if (first) this._draw(); }

  // ---------- Daten
  // ohne eigene Liste gelten die vier üblichen Tonnen; erst beim Ändern kommen sie in die Konfiguration
  _get(p) { return edGet(!this._c.energy?.bins?.types && p.startsWith(ED_BINS) ? { energy: { bins: { types: BIN_TYPES } } } : this._c, p); }
  _top() { return this._v.stack.at(-1); }
  _abs(k) { const t = this._top(); return t ? `${t.p}/${k}` : k; }
  _groups() { const t = this._top(); return t ? t.f.i(ent(this._get(t.p)), this._c) : ED_SECTIONS[this._v.tab].g(this._c, this._h); }
  _field(k) { for (const [, ...l] of this._groups()) for (const f of l) if (f.k === k) return f; return null; }
  _trim() { const s = this._v.stack; while (s.length && this._get(s.at(-1).p) === undefined) s.pop(); Object.assign(this._v, { pick: null, sym: null }); }
  // key: Tippen im selben Feld zählt als ein Schritt
  _change(fn, key) {
    const next = structuredClone(this._c), leer = !edGet(next, ED_BINS), bins = next.energy?.bins;
    if (leer && this._v.tab === 'bins') edSet(next, ED_BINS, structuredClone(BIN_TYPES));
    fn(next);
    if (leer && JSON.stringify(edGet(next, ED_BINS)) === JSON.stringify(BIN_TYPES)) { delete next.energy.bins.types; if (!bins && !Object.keys(next.energy.bins).length) delete next.energy.bins; if (!this._c.energy && !Object.keys(next.energy).length) delete next.energy; }
    if (JSON.stringify(next) === JSON.stringify(this._c)) return;
    if (!key || this._last !== key) { this._undo.push(this._c); if (this._undo.length > 50) this._undo.shift(); }
    this._last = key || null;
    this._c = next;
    this._send();
  }
  _set(k, v) { this._change((c) => edSet(c, this._abs(k), v)); this._draw(); }
  _rw(c, k) { const p = this._abs(k), l = arr(edGet(c, p)); edSet(c, p, l); return l; } // Liste zum Ändern
  _send() { this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: structuredClone(this._c) }, bubbles: true, composed: true })); }
  _st(id) { return this._h?.states[id]; }
  _label(id) { return this._st(id)?.attributes.friendly_name || id || ''; }
  _areaOf(id) { return areaOf({ _hass: this._h }, id); }
  _areaName(id) { return this._h?.areas?.[this._areaOf(id)]?.name || ''; }
  _ok(d, id, loose) { return edKind(this._h, d, id, loose); }
  _now(id) {
    const s = this._st(id); if (!s) return '';
    if (id.startsWith('climate.')) return isNum(s.attributes.current_temperature) ? `${nf(s.attributes.current_temperature)} °C` : '';
    if (/^(button|scene|image|calendar|camera|input_button)\./.test(id)) return '';
    return isNum(s.state) ? `${nf(s.state, Number(s.state) % 1 ? 1 : 0)} ${s.attributes.unit_of_measurement || ''}` : { on: 'an', off: 'aus', unavailable: 'nicht erreichbar', unknown: '–' }[s.state] || (s.state.length > 24 ? '' : s.state);
  }
  _sibling(id, d) { return edSibling(this._h, id, d); }

  // ---------- Aktionen
  _tab(t) { Object.assign(this._v, { tab: t || null, stack: [], pick: null, sym: null }); this._draw(); }
  _open(k, i) { const f = this._field(k); this._v.stack.push({ p: `${this._abs(k)}/${i}`, f }); Object.assign(this._v, { pick: null, sym: null }); this._draw(); }
  _back() { const v = this._v; if (v.pick) v.pick = null; else if (v.stack.length) v.stack.pop(); else v.tab = null; v.sym = null; this._draw(); }
  _revert() { if (!this._undo.length) return; this._c = this._undo.pop(); this._last = null; this._trim(); this._send(); this._draw(); }
  _move(k, i, d) { i = Number(i); d = Number(d); this._change((c) => { const l = this._rw(c, k); if (l[i + d] !== undefined) [l[i], l[i + d]] = [l[i + d], l[i]]; }); this._draw(); }
  _del(k, i) { this._change((c) => { this._rw(c, k).splice(Number(i), 1); }); this._draw(); }
  _remove() { // geöffneten Eintrag entfernen
    const p = this._top().p, i = p.lastIndexOf('/');
    this._change((c) => { edGet(c, p.slice(0, i)).splice(Number(p.slice(i + 1)), 1); });
    this._v.stack.pop(); this._v.sym = null; this._draw();
  }
  _toggle(k) { const f = this._field(k), on = this._get(this._abs(k)) ?? f.std; this._set(k, !on === f.std ? undefined : !on); }
  _step(k, d) { const f = this._field(k), v = Number(this._get(this._abs(k)) ?? f.std), n = clamp(Math.round((v + Number(d) * f.step) * 100) / 100, f.lo, f.hi); this._set(k, n); }
  _opt(k, i) { const f = this._field(k), v = f.o[i][0]; this._set(k, v); }
  _multi(k, i) { // alle an = nichts eintragen, alle aus = false
    const f = this._field(k), v = this._get(this._abs(k)), l = arr(v), id = (x) => x?.option ?? x, an = new Set(v === false ? [] : l.length ? l.map(id) : f.o.map(([x]) => x)), w = f.o[i][0];
    if (an.has(w)) an.delete(w); else an.add(w);
    this._set(k, !an.size ? false : an.size === f.o.length && !l.some((x) => typeof x === 'object') ? undefined : f.o.filter(([x]) => an.has(x)).map(([x]) => l.find((y) => id(y) === x) ?? x));
  }
  _assign(i, id) {
    const t = this._titles()[i], b = this._c.energy?.bins, std = binOf(b, t, false)?.id ?? '', z = { ...(b?.assign || {}) };
    if (id === std) delete z[t]; else z[t] = id;
    this._set('energy/bins/assign', Object.keys(z).length ? z : undefined);
  }
  // Titel der kommenden Termine, einmal je Kalenderauswahl geladen
  _titles() {
    const b = this._c.energy?.bins, cals = arr(this._c.calendars).map(ent).filter((k) => this._st(k.entity) && (!b?.calendar || b.calendar === (k.name || this._label(k.entity)))), key = cals.map((k) => k.entity).join();
    if (this._evK !== key) {
      this._evK = key; this._ev = null;
      const von = dayStart(), bis = new Date(+von + 120 * 864e5);
      Promise.all(cals.map((k) => this._h.callApi('GET', `calendars/${k.entity}?start=${encodeURIComponent(von.toISOString())}&end=${encodeURIComponent(bis.toISOString())}`).catch(() => []))).then((r) => { if (this._evK !== key) return; this._ev = [...new Set(r.flat().map((e) => String(e.summary || '').trim()).filter(Boolean))]; if (this._v.tab === 'bins' && !this._v.stack.length) this._draw(); });
    }
    if (!this._ev) return null;
    const l = [...new Set([...this._ev, ...Object.keys(b?.assign || {})])];
    return l.sort((x, y) => !binOf(b, x) - !binOf(b, y) || x.localeCompare(y, 'de'));
  }
  _val(k, v) { this._v.sym = null; this._set(k, v || undefined); }
  _sym(k) { this._v.sym = this._v.sym === k ? null : k; this._draw(); }
  _pairadd(k) { this._change((c) => { const p = this._abs(k); edSet(c, p, { ...(edGet(c, p) || {}), '': '' }); }); this._draw(); const l = this._e.querySelectorAll(`[data-pk="${k}"]`); l[l.length - 1]?.focus(); }
  _pairdel(k, i) { this._change((c) => { const p = this._abs(k), l = Object.entries(edGet(c, p)); l.splice(i, 1); edSet(c, p, l.length ? Object.fromEntries(l) : undefined); }); this._draw(); }
  // Seiten: erst beim Ändern entsteht eine eigene Liste. Ausgeblendete behalten darin Platz und Namen (hidden: true)
  _pages() {
    const l = pageList(this._c);
    if (!this._c.groupalarm) l.forEach((p, i) => { if (p.id === 'groupalarm') l[i] = { ...p, hidden: true }; });
    return [...l, ...Object.keys(PAGE_META).filter((id) => id !== 'settings' && !l.some((p) => p.id === id)).map((id) => ({ id, ...(id === 'home' ? { name: 'Übersicht' } : {}), hidden: true }))];
  }
  _start(l) { const on = l.filter((p) => !p.hidden); return (on.find((p) => p.id === this._c.default_page) || on[0])?.id; }
  _pgset(l, ga) {
    const erste = this._pages().find((p) => !p.hidden)?.id, neu = l.find((p) => !p.hidden).id;
    this._change((c) => {
      if (ga && !c.groupalarm) c.groupalarm = {}; // zum ersten Mal eingeschaltet: die Geräte kommen im eigenen Tab dazu
      if (neu !== erste) delete c.default_page; // die oberste Seite ist die Startseite
      c.pages = l.map((p) => (Object.keys(p).length === 1 ? p.id : p));
    });
    this._draw();
  }
  _pgmove(i, d) { const l = this._pages(); i = Number(i); d = Number(d); [l[i], l[i + d]] = [l[i + d], l[i]]; this._pgset(l); }
  _pgsw(id) {
    const l = this._pages().map((p) => { if (p.id !== id) return p; const { hidden, ...o } = p; return hidden ? o : { ...o, hidden: true }; });
    if (l.some((p) => !p.hidden && p.id !== 'groupalarm')) this._pgset(l, id === 'groupalarm'); // eine Seite muss bleiben
  }
  _own() { // eigene Klima-Karten aus den Räumen anlegen, um sie getrennt zu ordnen
    this._change((c) => edSet(c, 'climate/cards', arr(c.rooms).filter((r) => r.climate).map(({ name, climate, temperature, humidity, co2, valve, windows }) => JSON.parse(JSON.stringify({ name, climate, temperature, humidity, co2, valve, windows })))));
    this._draw();
  }
  _nwown() { const r = nwRooms({ ui: {}, _hass: this._h, cfg: { network: {}, rooms: arr(this._c.rooms) } }); this._set('network/rooms', r.map((x) => JSON.parse(JSON.stringify(x)))); }
  _pick(k) { Object.assign(this._v, { pick: k, q: '', sym: null }); this._draw(); this._e.querySelector('[data-t=q]')?.focus(); }
  _add(k) { const f = this._field(k); if (f.add === 'leer') this._new(k, f.neu?.() || {}); else this._pick(k); }
  _new(k, o) { this._change((c) => { this._rw(c, k).push(o); }); const i = arr(this._get(this._abs(k))).length - 1; this._open(k, i); this._e.querySelector('[data-t]')?.focus(); }
  _variant(i) { const k = this._v.pick; this._new(k, structuredClone(this._field(k).add[i][1])); }
  _choose(id) {
    const k = this._v.pick, f = this._field(k);
    this._v.pick = null;
    this._change((c) => {
      if (f.t === 'ents') { this._rw(c, k).push(id); return; }
      if (f.t === 'list') { this._rw(c, k).push({ entity: id }); return; }
      edSet(c, this._abs(k), id || undefined);
      if (id && k === 'climate') { delete edGet(c, this._top().p).entity; for (const d of ['temperature', 'humidity']) if (!edGet(c, this._abs(d))) { const x = this._sibling(id, d); if (x) edSet(c, this._abs(d), x); } }
      if (!id && k === 'climate') edSet(c, this._abs('entity'), undefined);
    });
    this._draw();
  }
  // Neuer Raum oder Heizkörper: aus einem Bereich von Home Assistant vorausgefüllt oder leer
  _area(area) {
    const k = this._v.pick;
    if (this._field(k).t === 'area') { this._v.pick = null; this._set(k, area || undefined); return; }
    const o = k === 'network/rooms' ? { name: this._h?.areas?.[area]?.name || '', ...(area ? { area } : {}), x: 38, y: 38, w: 24, h: 24 } : this._h?.areas?.[area] ? edFromArea(this._h, area, k === 'rooms') : { name: '' };
    this._new(k, o);
  }
  _type(el) {
    const [t, k, i] = (el.dataset.t || '').split('|'), v = el.value;
    if (t === 'q') { this._v.q = v; this._e.querySelector('.pk').innerHTML = this._hits(); return; }
    if (t !== 'f' && t !== 'pv') return;
    const p = this._abs(k), key = `${p}|${i ?? ''}`, neu = this._last !== key;
    this._change((c) => {
      if (t === 'pv') { const l = Object.entries(edGet(c, p)); l[i][1] = v; edSet(c, p, Object.fromEntries(l)); return; }
      const as = this._field(k).as, w = v.split(',').map((x) => x.trim()).filter(Boolean);
      // Der Raum findet seine Geräte über den gleichnamigen Bereich. Beim Umbenennen wird der Bereich deshalb festgehalten (nur der Name vor dem Tippen zählt)
      if (neu && k === 'name' && /^rooms\/\d+$/.test(this._top()?.p)) { const r = edGet(c, this._top().p), a = !r.area && roomArea({ _hass: this._h }, r); if (a) r.area = a; }
      edSet(c, p, !v.trim() ? undefined : as === 'nr' ? (isNum(v.replace(',', '.')) ? Number(v.replace(',', '.')) : v) : as === 'words' ? w : as === 'nrs' ? w.map((x) => (isNum(x) ? Number(x) : x)) : v);
    }, key);
    const u = this._e.querySelector('.undo'); if (u) u.disabled = !this._undo.length;
    const h = this._top() && this._e.querySelector('h3'); if (h) h.textContent = this._title(this._get(this._top().p));
  }
  _key(el) { // Zustand in „Eigene Texte“: erst nach dem Verlassen des Feldes, halbe Wörter könnten andere Einträge treffen
    if (el.type === 'color') { this._draw(); return; }
    const k = el.dataset.pk; if (k === undefined) return;
    this._change((c) => { const p = this._abs(k), l = Object.entries(edGet(c, p)), n = el.value.trim(); if (!l.some(([x], j) => x === n && j !== Number(el.dataset.i))) l[el.dataset.i][0] = n; edSet(c, p, Object.fromEntries(l)); });
    if (this._get(this._abs(k))[el.value.trim()] === undefined) this._draw();
  }

  // ---------- Darstellung
  _draw() {
    if (!this._c || !this._h) return;
    const v = this._v, wo = [v.tab, v.stack.at(-1)?.p, v.pick].join();
    if (this._wo !== undefined && this._wo !== wo) this.dispatchEvent(new CustomEvent('ed-top'));
    this._wo = wo;
    if (v.pick) { this._e.innerHTML = this._picker(); return; }
    if (!v.tab) { this._e.innerHTML = `<div class="top"><h3>Dashboard</h3>${this._undoBtn()}</div><div class="box">${this._tabs().map((k) => `<div class="row"><button class="nt" data-a="tab|${k}"><b>${ED_SECTIONS[k].n}</b></button><button class="ib sm" data-a="tab|${k}" aria-label="Öffnen">${ic('right')}</button></div>`).join('')}</div>`; return; }
    const t = this._top(), g = this._groups().filter((x) => x.length > 1);
    const zu = t || !this._only ? `<button class="ib" data-a="back" aria-label="Zurück">${ic('left')}</button><h3>${esc(t ? this._title(this._get(t.p)) : ED_SECTIONS[v.tab].n)}</h3>` : `<h4>${g[0][0]}</h4>`;
    this._e.innerHTML = `<div class="top">${zu}${this._undoBtn()}</div>${g.map(([n, ...l], i) => `${n && (i || t || !this._only) ? `<h4>${n}</h4>` : ''}<div class="box">${l.map((f) => this[`_r_${f.t}`](f, this._get(this._abs(f.k)))).join('')}</div>`).join('')}${t ? `<button class="del" data-a="remove">${ic('trash')}${t.f.n} entfernen</button>` : ''}`;
  }
  _tabs() { return Object.keys(ED_SECTIONS).filter((k) => pageShown(this._c, k) && (k !== 'groupalarm' || this._c.groupalarm)); }
  _title(x) { const o = ent(x); return o.name || o.text || o.label || (o.entity || o.climate ? this._label(o.entity || o.climate) : '') || { internet: 'Internet', calendar: 'Nächster Termin', todo: 'Einkaufsliste', ventilation: 'Lüften empfohlen' }[o.type] || 'Ohne Namen'; }
  _undoBtn() { return `<button class="undo" data-a="revert"${this._undo.length ? '' : ' disabled'}>Rückgängig</button>`; }
  _arrows(a, i, n) { return `<button class="ib sm" data-a="${a}|${i}|-1" aria-label="Nach oben"${i ? '' : ' disabled'}>${ic('up')}</button><button class="ib sm" data-a="${a}|${i}|1" aria-label="Nach unten"${i < n - 1 ? '' : ' disabled'}>${ic('down')}</button>`; }
  _who(id) { return this._st(id) ? this._label(id) : /platzhalter/.test(id) ? 'Platzhalter' : `${id} – gibt es nicht`; }
  _switch(a, on, n) { return `<button class="sw${on ? ' on' : ''}" data-a="${a}" role="switch" aria-checked="${!!on}" aria-label="${esc(n)}"></button>`; }
  _r_ent(f, id) {
    if (f.k === 'climate' && !id) id = this._get(this._abs('entity'));
    if (!id) id = f.std;
    return `<div class="row"><button class="nt${id ? '' : ' leer'}" data-a="pick|${f.k}"><b>${f.n}</b><span>${id ? esc(this._who(id)) : 'Auswählen'}</span></button><button class="ib sm" data-a="pick|${f.k}" aria-label="${esc(f.n)} auswählen">${ic('right')}</button></div>`;
  }
  _r_area(f, id) {
    const o = ent(this._get(this._top().p)), a = roomArea({ _hass: this._h }, o);
    return `<div class="row"><button class="nt" data-a="pick|area"><b>${f.n}</b><span>${esc(this._h.areas?.[a]?.name || 'Auswählen')}</span></button><button class="ib sm" data-a="pick|area" aria-label="Bereich auswählen">${ic('right')}</button></div>`;
  }
  _r_text(f, v) { const e = f.k === 'name' && this._top() ? ent(this._get(this._top().p)) : {}; return `<label class="row f"><b>${f.n}</b><input class="in" data-t="f|${f.k}" value="${esc(Array.isArray(v) ? v.join(', ') : v ?? '')}" placeholder="${esc(f.ph || (e.entity ? this._label(e.entity) : ''))}"></label>`; }
  _r_num(f, v) { const n = Number(v ?? f.std), d = f.step % 1 ? 1 : 0; return `<div class="row"><div class="nt"><b>${f.n}</b></div><div class="val"><button class="ib sm" data-a="step|${f.k}|-1" aria-label="Weniger">${ic('minus')}</button><b>${nf(n, n % 1 ? Math.max(1, d) : d)}${f.u}</b><button class="ib sm" data-a="step|${f.k}|1" aria-label="Mehr">${ic('plus')}</button></div></div>`; }
  _r_sw(f, v) { return `<div class="row"><div class="nt"><b>${f.n}</b>${f.sub ? `<span>${f.sub}</span>` : ''}</div>${this._switch(`toggle|${f.k}`, v ?? f.std, f.n)}</div>`; }
  _r_opt(f, v) { return `<div class="row f"><b>${f.n}</b><div class="chips">${f.o.map(([x, n], i) => `<button class="${(v ?? f.std) === x ? 'on' : ''}" data-a="opt|${f.k}|${i}">${esc(n)}</button>`).join('')}</div></div>`; }
  _r_multi(f, v) { const l = arr(v), an = (x) => v !== false && (!l.length || l.some((y) => (y?.option ?? y) === x)); return `<div class="row f"><b>${f.n}</b><div class="chips">${f.o.map(([x, n], i) => `<button class="${an(x) ? 'on' : ''}" data-a="multi|${f.k}|${i}">${esc(n)}</button>`).join('') || '<span>Der Saugroboter meldet keine Stufen</span>'}</div></div>`; }
  _r_assign() {
    const l = this._titles(), b = this._c.energy?.bins, T = binTypes(b);
    if (!l?.length) return `<div class="row"><div class="nt leer"><span>${l ? 'Keine Termine gefunden. Kalender hinzufügen: Reiter Planer.' : 'Termine laden …'}</span></div></div>`;
    return l.map((t, i) => { const x = binOf(b, t); return `<div class="row f as"><b>${esc(t)}</b><div class="chips">${[...T, { id: '', name: 'Keine' }].map((y) => `<button class="${(x?.id ?? '') === y.id ? 'on' : ''}" data-a="assign|${i}|${esc(y.id)}">${y.color ? `<i class="pt" style="background:${esc(y.color)}"></i>` : ''}${esc(y.name || 'Ohne Namen')}</button>`).join('')}</div></div>`; }).join('');
  }
  _r_color(f, v) { return `<div class="row f"><b>${f.n}</b><div class="chips">${(f.hex ? [...new Set([...(Array.isArray(f.hex) ? f.hex : ED_HEX), ...(v ? [v] : [])])].map((x) => [x, x]) : Object.entries(ED_NAMED)).map(([x, c]) => `<button class="co${x === v ? ' on' : ''}" style="background-color:${esc(c)}" data-a="val|${f.k}|${esc(x)}" aria-label="Farbe ${esc(x)}"></button>`).join('')}${f.hex ? `<input type="color" data-t="f|${f.k}" value="${/^#[0-9a-f]{6}$/i.test(v || '') ? v : '#8b93a3'}" aria-label="Eigene Farbe">` : ''}</div></div>`; }
  _r_icon(f, v) {
    const cur = v || f.std;
    return `<div class="row"><button class="nt" data-a="sym|${f.k}"><b>${f.n}</b></button><button class="sym k" data-a="sym|${f.k}" aria-label="Symbol ändern">${ic(cur)}</button></div>${this._v.sym === f.k ? `<div class="sym2">${ED_ICONS.map((s) => `<button class="${s === cur ? 'on' : ''}" data-a="val|${f.k}|${s}" aria-label="${s}">${ic(s)}</button>`).join('')}</div><label class="row f"><b>Material-Symbol</b><input class="in" data-t="f|${f.k}" value="${esc(String(v || '').includes(':') ? v : '')}" placeholder="mdi:fridge"></label>` : ''}`;
  }
  _r_time(f, v) {
    const sun = v === 'sunrise' || v === 'sunset', uhr = !v || /^\d{1,2}:\d{2}$/.test(v);
    return `<div class="row f"><b>${f.n}</b><div class="chips">${sun ? `<button data-a="val|${f.k}|07:00">Uhrzeit</button>` : `<input class="in"${uhr ? ' type="time"' : ''} data-t="f|${f.k}" value="${esc(uhr && v ? v.padStart(5, '0') : v || '')}" aria-label="${esc(f.n)}">`}<button class="${v === 'sunrise' ? 'on' : ''}" data-a="val|${f.k}|sunrise">Sonnenaufgang</button><button class="${v === 'sunset' ? 'on' : ''}" data-a="val|${f.k}|sunset">Sonnenuntergang</button></div></div>`;
  }
  _r_map(f, v) {
    const e = this._top() && this._st(ent(this._get(this._top().p)).entity);
    return `${Object.entries(v || {}).map(([k, x], i) => `<div class="row pair"><input class="in" data-pk="${f.k}" data-i="${i}" value="${esc(k)}" placeholder="${esc(e?.state || 'Zustand')}" aria-label="Zustand"><input class="in" data-t="pv|${f.k}|${i}" value="${esc(x)}" placeholder="Text" aria-label="Text"><button class="ib sm" data-a="pairdel|${f.k}|${i}" aria-label="Entfernen">${ic('trash')}</button></div>`).join('')}${v && '' in v ? '' : `<div class="row"><button class="add" style="padding:0" data-a="pairadd|${f.k}">${ic('plus')}${f.n ? 'Eigener Text' : 'Text'} für einen Zustand</button></div>`}`;
  }
  _r_ents(f, v) { return `${arr(v).map((x, i) => { const id = ent(x).entity; return `<div class="row"><div class="nt"><b>${esc(this._who(id))}</b></div><button class="ib sm" data-a="del|${f.k}|${i}" aria-label="Entfernen">${ic('trash')}</button></div>`; }).join('')}<div class="row"><button class="add" style="padding:0" data-a="pick|${f.k}">${ic('plus')}${f.n} hinzufügen</button></div>`; }
  _r_pages() {
    const l = this._pages(), start = this._start(l);
    return l.map((p, i) => (`<div class="row"><div class="nt${p.hidden ? ' aus' : ''}"><b>${esc(p.name || PAGE_META[p.id].name)}</b>${p.id === start ? '<span>Startseite</span>' : ''}</div>${this._arrows('pgmove', i, l.length)}${this._switch(`pgsw|${p.id}`, !p.hidden, `${p.name || PAGE_META[p.id].name} anzeigen`)}</div>`)).join('');
  }
  _r_list(f, v) {
    const l = arr(v), sub = (o) => {
      if (f.k === 'rooms') return [arr(o.lights).length ? `${arr(o.lights).length} ${plural(arr(o.lights).length, 'Licht', 'Lichter')}` : '', o.climate ? 'Heizung' : ''].filter(Boolean).join(' · ') || 'Noch leer';
      if (f.bild) return arr(o.words).join(', ');
      const id = o.entity || o.climate; return id ? (this._st(id) ? (o.name || o.text ? this._label(id) : '') : this._who(id)) : o.time || (o.from ? `${o.from} – ${o.to || ''}` : '');
    }, zeit = (s) => String(s).replace('sunrise', 'Sonnenaufgang').replace('sunset', 'Sonnenuntergang');
    if (f.own && !l.length) return `<div class="row"><div class="nt"><b>Wie unter „Räume“</b><span>Alle Räume mit Thermostat</span></div></div><div class="row"><button class="add" style="padding:0" data-a="own">Eigene Liste anlegen</button></div>`;
    if (f.auto && !l.length) return `<div class="row"><div class="nt"><b>${f.auto}</b><span>Ziehen auf der Seite Netzwerk mit „Anordnen“</span></div></div><div class="row"><button class="add" style="padding:0" data-a="nwown">Eigene Liste anlegen</button></div>`;
    return `${l.map((x, i) => { const o = ent(x), s = sub(o); return `<div class="row">${f.bild ? `<span class="sym k bl">${f.bild(o)}</span>` : o.icon || f.std ? `<span class="sym k">${ic(o.icon || f.std)}</span>` : ''}<button class="nt" data-a="open|${f.k}|${i}"><b>${esc(this._title(o))}</b>${s ? `<span>${esc(zeit(s))}</span>` : ''}</button>${this._arrows(`move|${f.k}`, i, l.length)}<button class="ib sm" data-a="open|${f.k}|${i}" aria-label="Bearbeiten">${ic('right')}</button></div>`; }).join('')}<div class="row"><button class="add" style="padding:0" data-a="add|${f.k}">${ic('plus')}${f.n} hinzufügen</button></div>`;
  }
  _picker() {
    const f = this._field(this._v.pick), such = !Array.isArray(f.add);
    return `<div class="top"><button class="ib" data-a="back" aria-label="Zurück">${ic('left')}</button><h3>${f.add === 'area' ? 'Aus Home Assistant übernehmen' : f.n}</h3></div>${such ? `<input class="in" data-t="q" value="${esc(this._v.q)}" placeholder="Suchen" aria-label="Suchen">` : ''}<div class="pk">${this._hits()}</div>`;
  }
  _hits() {
    const k = this._v.pick, f = this._field(k), p = this._abs(k), words = this._v.q.toLowerCase().split(/\s+/).filter(Boolean), hit = (s) => words.every((w) => s.toLowerCase().includes(w));
    if (Array.isArray(f.add)) return f.add.map(([n], i) => `<button data-a="variant|${i}"><span class="nt"><b>${n}</b></span></button>`).join('');
    if (f.t === 'area' || f.add === 'area') {
      // schon angelegte Räume weglassen; ein Bereich kann aber mehrere Heizkörper haben
      const used = k === 'rooms' ? arr(this._c.rooms).map((r) => roomArea({ _hass: this._h }, r)) : [];
      const l = Object.values(this._h.areas || {}).filter((a) => hit(a.name) && !used.includes(a.area_id)).sort((a, b) => a.name.localeCompare(b.name, 'de'));
      return `<button data-a="area|">${ic(f.t === 'area' ? 'x' : 'plus')}<span class="nt"><b>${f.t === 'area' ? 'Wie der Raumname' : 'Leer anfangen'}</b></span></button>${l.map((a) => `<button data-a="area|${esc(a.area_id)}"><span class="nt"><b>${esc(a.name)}</b></span></button>`).join('')}`;
    }
    const many = f.t !== 'ent', d = many ? f.d || f.add : f.d, val = this._get(p) ?? (k === 'climate' ? this._get(this._abs('entity')) : undefined), cur = many ? arr(val).map((x) => ent(x).entity) : [val];
    const r = this._v.stack.length ? ent(this._get(this._v.stack[0].p)) : null, here = r && /^(rooms|climate\/cards)\//.test(this._v.stack[0].p) ? roomArea({ _hass: this._h }, r) : null;
    const alle = words.length > 0 || !Object.keys(this._h.states).some((id) => this._ok(d, id)); // gibt es nichts mit passender Klasse, stehen alle dieser Art da
    const l = Object.keys(this._h.states).filter((id) => { const e = this._h.entities?.[id]; return this._ok(d, id, alle) && !e?.hidden && !(many && cur.includes(id)) && (d !== 'light' || !e?.entity_category); })
      .map((id) => ({ id, n: this._label(id), a: this._areaName(id) })).filter((x) => hit(`${x.n} ${x.id} ${x.a}`))
      .map((x) => ({ ...x, r: cur.includes(x.id) ? 0 : (here && this._areaOf(x.id) === here ? 1 : 2) + (this._ok(d, x.id) ? 0 : 3) + (d === 'light' && !x.id.startsWith('light.') ? 1 : 0) }))
      .sort((a, b) => a.r - b.r || a.n.localeCompare(b.n, 'de'));
    const none = !many && cur[0] && !words.length ? `<button data-a="choose|">${ic('x')}<span class="nt"><b>Nichts zuordnen</b></span></button>` : '';
    return none + (l.slice(0, 100).map((x) => `<button class="${x.r === 0 ? 'on' : ''}" data-a="choose|${esc(x.id)}"><span class="nt"><b>${esc(x.n)}</b><span>${esc([x.a, x.id].filter(Boolean).join(' · '))}</span></span><em>${esc(this._now(x.id))}</em></button>`).join('') || '<p>Nichts Passendes gefunden</p>');
  }
}
if (!customElements.get('glass-home-card-editor')) customElements.define('glass-home-card-editor', GlassHomeEditor);
GlassHomeCard.getStubConfig = (hass) => (hass?.states ? edSetup(hass) : { rooms: [] });
GlassHomeCard.getConfigElement = () => document.createElement('glass-home-card-editor');

})();
