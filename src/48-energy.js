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
async function enStat(c, start, period) {
  const { L, meter } = enLiveBase(c), sl = (k) => enSlot(c, k), ids = new Set(), need = meter || sl('grid').energy;
  for (const k of ['grid', 'solar', 'battery', 'car', 'car2', ...(need ? [] : ['home'])]) for (const d of L[k]) ids.add(d.entity);
  for (const k in EN_SLOTS) for (const f of ['energy', 'energy_out', 'flow']) if (sl(k)[f]) ids.add(sl(k)[f]);
  if (period === '5minute') for (const k of ['battery', 'car', 'car2']) { const id = enSocId(c, k, L[k]); if (id) ids.add(id); }
  if (!ids.size) return [];
  const r = await c._hass.callWS({ type: 'recorder/statistics_during_period', start_time: start.toISOString(), statistic_ids: [...ids], period, types: ['mean', 'change', 'state'], units: { power: 'W', energy: 'kWh', volume: 'm³', volume_flow_rate: 'm³/h' } });
  const H = { '5minute': 1 / 12, hour: 1, day: 24 }[period], rows = new Map(), stand = Object.keys(EN_SLOTS).flatMap((k) => [sl(k).energy, sl(k).energy_out]).filter(Boolean);
  // Zähler, für die Home Assistant keine Statistik führt (ohne state_class): Stände aus dem Verlauf
  await Promise.all(stand.filter((id) => !r[id]?.length && c._hass.states[id]).map(async (id) => { try { r[id] = await (period === '5minute' ? enAbschnitte(c, id, +start, Date.now(), 3e5) : enTage(c, id, start)); } catch (e) { /* ohne Verlauf bleibt der Zähler leer */ } }));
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
  const gest = ['Gestern', y === undefined ? '–' : E(y)], mid = ['Im Schnitt am Tag', days ? E(sum(q) / N) : '–'], vgl = N === 1 ? gest : mid;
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
  const st = { grid: !F.on ? 'Gerade kein Strom vom Netz' : m.exp > 1 ? 'Einspeisung' : m.meter ? 'Bezug' : 'Summe der Geräte', water: F.on ? 'Läuft gerade' : 'Läuft nicht', gas: F.on ? 'Läuft gerade' : 'Läuft nicht', solar: F.on ? 'Liefert gerade' : 'Liefert nichts', battery: m.ch > 1 ? 'Lädt' : m.dis > 1 ? 'Gibt Strom ab' : m.soc > 98 ? 'Voll' : 'Ruht',
    home: own ? 'aus ' + ['solar', 'battery', 'grid'].filter((_, i) => m.share[i] > 0.03).map((x) => enName(c, x)).join(' + ') : 'aus dem Netz' }[k] ?? (m[k] > 1 ? 'Lädt' : m[k] < -1 ? 'Gibt Strom ab' : 'Lädt nicht');
  return { k, F, n: k === 'grid' ? 'Strom' : F.n, col: k === 'grid' ? EN_COL.imp : EN_SLOTS[k].color, st, ring, rt, span, E, days, q, rows: T?.rows,
    f: [['Jetzt', F.v, F.mo], [`${verb} ${wann}`, days ? E(sum(q)) : '–'], [`${plus ? 'Gespart' : 'Kosten'} ${wann}`, eu === null ? '–' : plus ? `<span class="good">${enEur(eu, 1)}</span>` : enEur(eu)], vier] };
}
// Heute als Linie, sonst ein Balken je Tag
function enChart(D, W, H) {
  const B = H - 22, tx = (x, t, a = 'middle') => `<text x="${x}" y="${H - 3}" text-anchor="${a}">${t}</text>`; let g = '';
  if (!D.days) return `<svg class="ecv" viewBox="0 0 ${W} ${H}"><path d="M0 ${B}H${W}" stroke="#fff" stroke-opacity=".28"/></svg>`;
  if (D.span === 'tag') {
    const t0 = dayStart().getTime(), l = D.rows, soc = D.k + 'Soc', bySoc = l.some((o) => isNum(o[soc])), lit = D.k === 'water', gas = D.k === 'gas';
    // je 5 Minuten: kWh → kW, m³ → l/min bzw. m³/h; geglättet über 15 Minuten
    const f = (key) => (o, i) => (bySoc ? o[soc] ?? 0 : [i - 1, i, i + 1].reduce((s, j) => s + (l[clamp(j, 0, l.length - 1)][key] || 0), 0) / 3 * (lit ? 200 : 12));
    const li = (fn, c, mx, dot) => { const X = (o) => clamp((o.t - t0) / 864e5, 0, 1) * W, pts = l.map((o, i) => [X(o), B - 2 - (clamp(fn(o, i) / mx, 0, 1)) * (B - 14)]); if (pts.length < 2) return ''; const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(''), z = pts.at(-1); return `<path d="${d}L${z[0].toFixed(1)} ${B}L${pts[0][0].toFixed(1)} ${B}Z" fill="${c}" fill-opacity=".22"/><path d="${d}" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>${dot ? `<circle cx="${z[0].toFixed(1)}" cy="${z[1].toFixed(1)}" r="6" fill="#fff"/>` : ''}`; };
    const a = f(D.q), e = f('exp'), out = D.k === 'grid' && l.some((o) => o.exp > 0.001), mx = bySoc ? 100 : Math.max(lit || gas ? 0.1 : 0.01, ...l.map(a), ...(out ? l.map(e) : []));
    g = (out ? li(e, EN_COL.exp, mx) : '') + li(a, D.col, mx, 1) + [0, 6, 12, 18, 24].map((h) => tx((h / 24) * W, h, h === 0 ? 'start' : h === 24 ? 'end' : 'middle')).join('') + `<text x="${W}" y="11" text-anchor="end" opacity=".75">${bySoc ? '100 %' : lit ? nf(mx) + ' l/min' : gas ? nf(mx) + ' m³/h' : mx < 1 ? nf(mx * 1000, 0) + ' W' : nf(mx) + ' kW'}</text>`;
  } else {
    const v = D.days.map((d) => d[D.q] * (D.k === 'water' ? 1000 : 1)), n = v.length, mx = Math.max(0.01, ...v), s = W / n, b = Math.min(46, s * 0.66);
    g = v.map((x, i) => { const h = Math.max(3, (x / mx) * (B - 26)), l = i * s + (s - b) / 2, mitte = (l + b / 2).toFixed(1), d = new Date(); d.setDate(d.getDate() - (n - 1 - i));
      return `<rect x="${l.toFixed(1)}" y="${(B - h).toFixed(1)}" width="${b.toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(7, b / 3).toFixed(1)}" fill="${D.col}" opacity="${i === n - 1 ? 1 : 0.55}"/>` + (n === 7 ? `<text x="${mitte}" y="${(B - h - 6).toFixed(1)}" text-anchor="middle">${nf(x, D.k === 'water' ? 0 : x < 1 && x > 0 ? 2 : 1)}</text>${tx(mitte, i === 6 ? 'Heute' : wdShort(d))}` : (n - 1 - i) % 7 === 0 ? tx(i === n - 1 ? W : mitte, i === n - 1 ? 'Heute' : dm(d), i === n - 1 ? 'end' : 'middle') : ''); }).join('');
  }
  return `<svg class="ecv" viewBox="0 0 ${W} ${H}"><path d="M0 ${B}H${W}" stroke="#fff" stroke-opacity=".28"/>${g}</svg>`;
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
    <div class="emit"><div class="ebld">${EnScene.bild(k, m, D.ring, D.col)}${D.ring === null ? '' : `<strong>${nf(D.ring, 0)} %</strong><span>${D.rt}</span>`}</div>${enChart(D, 640, 190)}</div>
    <div class="efkt">${D.f.map(([n, v, z]) => `<div><span>${n}</span><b>${v}</b>${z ? `<i>${z}</i>` : ''}</div>`).join('')}</div>
    ${rooms.length ? `<div class="erme scroll">${rooms.map((o) => `<div${o.act ? ` data-act="${o.act}"` : ''}><em style="--c:${o.c}">${ic(o.i)}</em><span>${esc(o.n)}</span><b>${enVal(o.w)}</b></div>`).join('')}</div>` : ''}
    <div class="ehop">${have.map((a) => `<button class="${a === k ? 'on' : ''}" style="--c:${EN_SLOTS[a].color}" data-act="eninfo:${a}" aria-label="${esc(enName(c, a))}">${ic(EN_SLOTS[a].icon)}</button>`).join('')}</div>`, D.col);
}
ACTIONS.eninfo = (c, k) => { c.ui.enPop = k; c.update(true); };
ACTIONS.enspan = (c, s) => { c.ui.enSpan = s; c.update(true); };
ACTIONS.enzu = (c) => { Object.assign(c.ui, { enPop: null, enCfg: null, enField: null, enQ: '' }); c.update(true); };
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
