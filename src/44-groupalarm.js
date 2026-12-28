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
