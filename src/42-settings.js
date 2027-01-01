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
