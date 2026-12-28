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
