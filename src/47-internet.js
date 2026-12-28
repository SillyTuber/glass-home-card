// ---------------------------------------------------------------- Internet: Kachel auf „Sonstiges“ und Fenster mit Verlauf
// now: { type: internet, download, upload, max: 1000 }
const NET_UNIT = { 'bit/s': 1e-6, 'kbit/s': 1e-3, 'Mbit/s': 1, 'Gbit/s': 1e3, 'B/s': 8e-6, 'kB/s': 8e-3, 'MB/s': 8, 'GB/s': 8e3, 'KiB/s': 0.008192, 'MiB/s': 8.388608, 'GiB/s': 8589.934592 }; // → Mbit/s
const netK = (c, id) => NET_UNIT[c._hass.states[id]?.attributes.unit_of_measurement] || 1;
const netNow = (c, id) => { const v = id ? c.num(id) : null; return v === null ? null : v * netK(c, id); };
const netMb = (v) => (v === null || v === undefined ? '–' : nf(v, v < 9.95 ? 1 : 0));
const netGb = (v) => (v >= 1000 ? `${nf(v / 1000, 2)}<small>TB</small>` : v >= 1 ? `${nf(v, 1)}<small>GB</small>` : `${nf(v * 1000, 0)}<small>MB</small>`);
const netPct = (o, v) => clamp((100 * (v || 0)) / (Number(o.max) || 1000), 0, 100);

function netTile(c, o, i) {
  const d = netNow(c, o.download), u = netNow(c, o.upload), bar = (v, k) => `<i class="${k}"><s style="width:${netPct(o, v).toFixed(1)}%"></s></i>`;
  return `<div class="tile now tap net" ${c.in()} data-act="netauf:${i}"><div class="ni">${ic(o.icon || 'globe')}</div>
    <div class="nv"><strong><em>↓</em>${netMb(d)}<small>Mbit/s</small></strong><span><em>↑</em>${netMb(u)}<small>Mbit/s</small></span></div>
    <div class="nt"><b>${esc(o.name || 'Internet')}</b><div class="nb">${bar(d, 'dn')}${bar(u, 'up')}</div></div></div>`;
}

// Langzeitstatistik (nur lesen): heute je 5 Minuten, sonst je Tag. Datenmenge = mittlerer Durchsatz × Zeit
async function netStat(c, o, tage) {
  const start = dayStart(), period = tage === 1 ? '5minute' : 'day', ids = [o.download, o.upload].filter(Boolean);
  start.setDate(start.getDate() - (tage - 1));
  const r = await c._hass.callWS({ type: 'recorder/statistics_during_period', start_time: start.toISOString(), statistic_ids: ids, period, types: ['mean', 'max'] }), m = new Map();
  ids.forEach((id) => { const k = netK(c, id), up = id === o.upload; for (const p of r[id] || []) {
    const t = typeof p.start === 'number' ? p.start : Date.parse(p.start), x = m.get(t) || { t, d: 0, u: 0, top: 0 };
    x[up ? 'u' : 'd'] = (p.mean || 0) * k; if (!up) x.top = (p.max || 0) * k;
    m.set(t, x);
  } });
  return [...m.values()].sort((a, b) => a.t - b.t);
}
const netLoad = (c, o, n) => c.load(`net${n}:${o.download}:${o.upload}:${dayStart().getTime()}`, n === 1 ? 300e3 : 1800e3, () => netStat(c, o, n));
const NET_GB = 300 / 8000; // Mbit/s über 5 Minuten → GB

function netChart(l, tage, W, H) {
  const B = H - 22, tx = (x, t, a = 'middle') => `<text x="${x}" y="${H - 3}" text-anchor="${a}">${t}</text>`;
  let g = '';
  if (tage === 1) {
    const t0 = dayStart().getTime(), mx = Math.max(1, ...l.map((o) => Math.max(o.d, o.u)));
    const li = (k, col) => { const p = l.map((o) => [clamp((o.t - t0) / 864e5, 0, 1) * W, B - 2 - (o[k] / mx) * (B - 18)]); if (p.length < 2) return ''; const d = p.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(''); return `<path d="${d}L${p.at(-1)[0].toFixed(1)} ${B}L${p[0][0].toFixed(1)} ${B}Z" fill="${col}" fill-opacity=".18"/><path d="${d}" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>`; };
    g = li('d', 'var(--c)') + li('u', '#fff') + [0, 6, 12, 18, 24].map((h) => tx((h / 24) * W, h, h === 0 ? 'start' : h === 24 ? 'end' : 'middle')).join('') + (l.length ? `<text x="${W}" y="11" text-anchor="end" opacity=".75">${netMb(mx)} Mbit/s</text>` : '');
  } else {
    const v = Array(tage).fill(0); for (const o of l) { const i = tage - 1 + dayDiff(o.t); if (i >= 0 && i < tage) v[i] = o.gb; }
    const mx = Math.max(0.01, ...v), s = W / tage, b = Math.min(46, s * 0.66);
    g = v.map((x, i) => { const h = x ? Math.max(3, (x / mx) * (B - 26)) : 0, le = i * s + (s - b) / 2, mi = (le + b / 2).toFixed(1), n = tage - 1 - i, d = new Date(); d.setDate(d.getDate() - n);
      return (h ? `<rect x="${le.toFixed(1)}" y="${(B - h).toFixed(1)}" width="${b.toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(7, b / 3).toFixed(1)}" fill="var(--c)" opacity="${n ? 0.55 : 1}"/>` : '') + (tage === 7 ? (h ? `<text x="${mi}" y="${(B - h - 6).toFixed(1)}" text-anchor="middle">${nf(x, x < 10 ? 1 : 0)}</text>` : '') + tx(mi, n ? wdShort(d) : 'Heute') : n % 7 ? '' : tx(n ? mi : W, n ? dm(d) : 'Heute', n ? 'middle' : 'end')); }).join('');
  }
  return `<svg class="ecv" viewBox="0 0 ${W} ${H}"><path d="M0 ${B}H${W}" stroke="#fff" stroke-opacity=".28"/>${g}</svg>`;
}

function netSheet(c) {
  const o = c.ui.netPop == null ? null : c.cfg.now[c.ui.netPop];
  if (o?.type !== 'internet') return null;
  const span = c.ui.netSpan || 'tag', n = { tag: 1, woche: 7, monat: 30 }[span], wann = { tag: 'heute', woche: '7 Tage', monat: '30 Tage' }[span];
  const h = netLoad(c, o, 1), gb = (k) => h.reduce((s, x) => s + x[k] * NET_GB, 0), alt = n > 1 && h ? netLoad(c, o, n) : null;
  // heute kommt immer aus den 5-Minuten-Werten, ältere Tage zählen voll
  let l = h, dn = null, up = null, top = null;
  if (h && n === 1) { dn = gb('d'); up = gb('u'); top = Math.max(0, ...h.map((x) => x.top)); }
  if (alt) {
    const vor = alt.filter((x) => dayDiff(x.t) < 0).map((x) => ({ ...x, gb: x.d * 288 * NET_GB, gu: x.u * 288 * NET_GB }));
    l = [...vor, { t: Date.now(), gb: gb('d') }];
    dn = l.reduce((s, x) => s + x.gb, 0); up = vor.reduce((s, x) => s + x.gu, gb('u')); top = Math.max(0, ...h.map((x) => x.top), ...vor.map((x) => x.top));
  } else if (n > 1) l = null;
  const d = netNow(c, o.download), u = netNow(c, o.upload), pc = netPct(o, Math.max(d || 0, u || 0)), f = (t, v) => `<div><span>${t}</span><b>${v}</b></div>`, mb = (v) => `${netMb(v)}<small>Mbit/s</small>`;
  return `<div id="sheet" class="open"><div class="dim" data-act="netzu"></div><section class="sheet enpop" style="--c:#8fc3ff"><div class="enph"><div class="ebi">${ic(o.icon || 'globe')}</div><div class="eti"><b>${esc(o.name || 'Internet')}</b><span>${pc > 0 && pc < 1 ? 'unter 1' : nf(pc, 0)} % von ${nf(Number(o.max) || 1000, 0)} Mbit/s</span></div>
      <div class="spn">${[['tag', 'Heute'], ['woche', '7 Tage'], ['monat', '30 Tage']].map(([a, t]) => `<button class="${span === a ? 'on' : ''}" data-act="netspan:${a}">${t}</button>`).join('')}</div><button class="rb" data-act="netzu">${ic('x')}</button></div>
    ${netChart(l || [], n, 910, 210)}
    <div class="efkt">${f('Jetzt', `↓ ${netMb(d)} &nbsp;↑ ${netMb(u)}`)}${f(`Geladen ${wann}`, dn === null ? '–' : netGb(dn))}${f(`Gesendet ${wann}`, up === null ? '–' : netGb(up))}${f(`Spitze ${wann}`, top === null ? '–' : mb(top))}</div></section></div>`;
}
ACTIONS.netauf = (c, i) => { c.ui.netPop = Number(i); c.update(true); };
ACTIONS.netspan = (c, s) => { c.ui.netSpan = s; c.update(true); };
ACTIONS.netzu = (c) => { c.ui.netPop = null; c.update(true); };
