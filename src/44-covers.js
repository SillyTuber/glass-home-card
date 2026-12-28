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
