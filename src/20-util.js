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
