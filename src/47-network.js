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
