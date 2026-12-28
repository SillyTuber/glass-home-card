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
