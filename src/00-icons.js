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
