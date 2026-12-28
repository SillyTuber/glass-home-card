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
