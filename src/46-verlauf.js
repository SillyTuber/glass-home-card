// ---------------------------------------------------------------- Verlauf zum Anfassen
// Ein Finger oder die Maus darüber: Wert und Uhrzeit. Zwei Finger, kurz halten und ziehen oder mit der Maus ziehen: Bereich markieren, beim Loslassen wird er groß.
// Im Ausschnitt zoomen und schieben zwei Finger wie auf einer Karte. Doppelt tippen oder „Zurücksetzen“ zeigt wieder alles.
// energy.graph: leiste (Standard) | schlicht | gross
const VL_ART = { schlicht: 'Schlicht', leiste: 'Mit Leiste', gross: 'Groß' };
const VL_MIN = 6e4, VL_TAG = 864e5, VL_TICK = [5, 10, 15, 30, 60, 120, 180, 240, 360, 720, 1440, 2880, 7200, 10080].map((x) => x * VL_MIN);

// Zustand je Zeitspanne: win = Ausschnitt, mark = markierter Bereich, at = Stelle unter dem Finger
function vlS(c, key) {
  if (c.ui.vl?.key !== key) c.ui.vl = { key, win: null, mark: null, at: null };
  return c.ui.vl;
}
const vlWin = (s, S) => s.win || [S.t0, S.t1];
const vlBusy = (c) => !!c._vlP?.size || Date.now() - (c._vlRad || 0) < 350;
const vlNah = (p, t) => { let a = 0, b = p.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (p[m][0] < t) a = m; else b = m; } return p.length && Math.abs(p[a][0] - t) <= Math.abs(p[b][0] - t) ? a : b; };
const vlHoch = (v) => { const e = 10 ** Math.floor(Math.log10(v)); return [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].map((x) => x * e).find((x) => x >= v * 0.999); };

// S: { key, W, H, t0, t1, bis, eng: kleinster Ausschnitt, raster(a, b): Schritt beim Markieren, linien(a, b) → [{ p: [[t, v]], c, dash }], punkt(t, a, b), bereich(a, b), ruhe(), skala(v), strich(t, Schritt, Ausschnitt?), max?, min?, art }
function vlHtml(c, S) {
  c._vl = S;
  return `<div class="vl ${S.art}" data-vl>${vlInner(c, S)}</div>`;
}
function vlInner(c, S) {
  const s = vlS(c, S.key), { W, H } = S, B = H - 22, [a, b] = vlWin(s, S), X = (t) => ((t - a) / (b - a)) * W, f = (v) => v.toFixed(1), tx = (x, t, k = 'middle') => `<text x="${f(x)}" y="${H - 3}" text-anchor="${k}">${t}</text>`;
  const k = s.at !== null ? S.punkt(s.at, a, b) : s.mark ? S.bereich(...s.mark) : s.win ? S.bereich(a, b) : S.ruhe?.();
  const kn = (act, i, n, t = '') => `<button class="${t ? 'mt' : ''}" data-act="${act}" aria-label="${n}">${ic(i)}${t}</button>`;
  const kopf = `<div class="vlk"><strong>${k ? k.v : ''}</strong>${k ? `<span>${k.t}</span>${k.z ? `<em>${k.z}</em>` : ''}` : ''}<div class="vlb">${s.win ? `${kn('vlgeh:-1', 'left', 'Früher')}${kn('vlgeh:1', 'right', 'Später')}${kn('vlall', 'x', 'Zurücksetzen', 'Zurücksetzen')}` : ''}</div></div>`;
  let g = '', dot = '';
  {
    const l = S.linien(a, b).map((o) => ({ ...o, p: o.p.filter((p, i) => (o.p[i + 1]?.[0] ?? p[0]) >= a && (o.p[i - 1]?.[0] ?? p[0]) <= b) })), sicht = l.flatMap((o) => o.p.filter((p) => p[0] >= a && p[0] <= b).map((p) => p[1]));
    const mx = S.max || vlHoch(Math.max(S.min || 0.01, ...sicht)), Y = (v) => B - 1 - clamp(v / mx, 0, 1) * (B - 16);
    g += [1, 0.5].map((q) => `<path class="gi" d="M0 ${f(Y(mx * q))}H${W}"/><text class="ach" x="${W}" y="${f(Y(mx * q) - 4)}" text-anchor="end">${S.skala(mx * q)}</text>`).join('');
    const zug = l.map((o) => { if (o.p.length < 2) return ''; const d = o.p.map(([t, v], i) => `${i ? 'L' : 'M'}${f(X(t))} ${f(Y(v))}`).join(''); return o.dash ? `<path class="da" d="${d}"/>` : `<path d="${d}L${f(X(o.p.at(-1)[0]))} ${B}L${f(X(o.p[0][0]))} ${B}Z" fill="${o.c}" fill-opacity=".2"/><path class="li" d="${d}" stroke="${o.c}"/>`; }).join('');
    const x = s.at !== null ? clamp(X(s.at), 0, W) : W, kl = (id, x0, x1) => `<clipPath id="${id}"><rect x="${f(x0)}" y="-8" width="${f(Math.max(0, x1 - x0))}" height="${H}"/></clipPath>`;
    g += `<defs>${kl('vl1', 0, x)}${kl('vl2', x, W)}</defs>`;
    if (s.mark) { const m0 = clamp(X(s.mark[0]), 0, W), m1 = clamp(X(s.mark[1]), 0, W); g += `<rect class="ma" x="${f(m0)}" y="0" width="${f(m1 - m0)}" height="${B}"/><path class="mr" d="M${f(m0)} 0V${B}M${f(m1)} 0V${B}"/>`; }
    g += `<g clip-path="url(#vl1)">${zug}</g>${s.at !== null ? `<g clip-path="url(#vl2)" opacity=".3">${zug}</g>` : ''}`;
    if (s.at !== null) { dot = `<path class="cu" d="M${f(x)} 0V${B}"/>`; for (const o of l) if (o.p.length && !o.dash) { const p = o.p[vlNah(o.p, s.at)]; dot += `<circle cx="${f(x)}" cy="${f(Y(p[1]))}" r="6.5" fill="#fff" stroke="${o.c}" stroke-width="3"/>`; } }
    else { const p = l.at(-1)?.p.at(-1); if (p && p[0] >= a && p[0] <= b && vlGrenze(S) <= b) dot = `<circle cx="${f(X(p[0]))}" cy="${f(Y(p[1]))}" r="6" fill="#fff"/>`; }
    const st = VL_TICK.find((q) => q >= (S.tick || 0) && (b - a) / q <= (W > 800 ? 9 : 7)) || VL_TICK.at(-1), mitte = st >= VL_TAG ? VL_TAG / 2 : 0; // ganze Tage stehen mittig unter ihrem Tag
    for (let t = S.t0 + Math.ceil((a - S.t0) / st) * st; t + mitte <= b + 1; t += st) { const xx = X(t + mitte); g += tx(xx, S.strich(t + mitte, st, !!s.win), xx < 14 ? 'start' : xx > W - 14 ? 'end' : 'middle'); }
  }
  return `${kopf}<div class="vlp"><svg class="ecv" viewBox="0 0 ${W} ${H}"><path d="M0 ${B}H${W}" stroke="#fff" stroke-opacity=".28"/>${g}${dot}</svg></div>${S.art !== 'schlicht' ? vlLeiste(s, S, a, b) : ''}`;
}
// Der ganze Tag im Kleinen, darauf der Ausschnitt mit zwei Griffen
function vlLeiste(s, S, a, b) {
  const q = (t) => ((t - S.t0) / (S.t1 - S.t0)) * 100, l = S.linien(S.t0, S.t1).filter((o) => !o.dash), mx = Math.max(0.01, S.max || 0, ...l.flatMap((o) => o.p.map((p) => p[1])));
  const d = l.map((o) => (o.p.length < 2 ? '' : `<path d="${o.p.map(([t, v], i) => `${i ? 'L' : 'M'}${q(t).toFixed(2)} ${(30 - (v / mx) * 26).toFixed(1)}`).join('')}L${q(o.p.at(-1)[0]).toFixed(2)} 30L${q(o.p[0][0]).toFixed(2)} 30Z" fill="${o.c}"/>`)).join('');
  return `<div class="vls"><svg viewBox="0 0 100 30" preserveAspectRatio="none">${d}</svg><i style="left:0;width:${q(a).toFixed(2)}%"></i><i style="right:0;width:${(100 - q(b)).toFixed(2)}%"></i><b style="left:${q(a).toFixed(2)}%;width:${(q(b) - q(a)).toFixed(2)}%"></b></div>`;
}

// ---------- Bedienung. Gezeichnet wird dabei nur der Graph, nicht die ganze Seite
function vlNeu(c) {
  const el = c._sheet?.querySelector('[data-vl]');
  if (!el || !c._vl) return;
  const n = el.cloneNode(false);
  n.innerHTML = vlInner(c, c._vl);
  morph(el, n);
}
const vlGrenze = (S) => Math.min(S.t1, S.bis ?? S.t1);
function vlT(c, S, e, sel = '.vlp') {
  const el = c._sheet.querySelector(`[data-vl] ${sel}`), [a, b] = sel === '.vls' ? [S.t0, S.t1] : vlWin(vlS(c, S.key), S);
  return a + c._frac(el, e).x * (b - a);
}
function vlMark(c, S, x, y) {
  const s = vlS(c, S.key), [a, b] = vlWin(s, S), r = S.raster(a, b), lo = Math.min(x, y), hi = Math.max(x, y), g = vlGrenze(S);
  s.mark = r >= VL_TAG ? [S.t0 + Math.floor((clamp(lo, a, S.t1 - 1) - S.t0) / r) * r, S.t0 + Math.ceil((clamp(hi, a + 1, S.t1) - S.t0) / r) * r] : [S.t0 + Math.round((clamp(lo, a, g) - S.t0) / r) * r, S.t0 + Math.round((clamp(hi, a, g) - S.t0) / r) * r];
}
function vlFenster(S, a, b) {
  const w = clamp(b - a, S.eng, S.t1 - S.t0), x = clamp(a, S.t0, S.t1 - w);
  return w >= (S.t1 - S.t0) * 0.98 ? null : [x, x + w];
}
function vlDown(c, e) {
  const S = c._vl, el = S && e.target.closest?.('[data-vl]'), wo = el && e.target.closest('.vlp,.vls');
  if (!wo) return false;
  if (e.pointerType === 'mouse' && e.button) return true;
  const s = vlS(c, S.key), P = (c._vlP ||= new Map());
  try { el.setPointerCapture(e.pointerId); } catch (_) { /* egal */ }
  if (wo.classList.contains('vls')) {
    const t = vlT(c, S, e, '.vls'), [a, b] = vlWin(s, S), rand = (S.t1 - S.t0) * 0.035;
    P.set(e.pointerId, t);
    c._vlG = { m: Math.abs(t - a) < rand ? 'links' : Math.abs(t - b) < rand ? 'rechts' : s.win && t > a && t < b ? 'schieben' : 'neu', t, a, b };
    return true;
  }
  const t = vlT(c, S, e);
  P.set(e.pointerId, t);
  if (P.size === 2) {
    clearTimeout(c._vlH); c._vlTap = null; s.at = s.mark = null;
    if (s.win) c._vlG = { m: 'kneif', ids: [...P.keys()], t: [...P.values()], f: [...P.values()].map((x) => (x - s.win[0]) / (s.win[1] - s.win[0])) };
    else { c._vlG = { m: 'zwei' }; vlMark(c, S, ...P.values()); }
    vlNeu(c);
    return true;
  }
  if (P.size > 2) return true;
  const maus = e.pointerType === 'mouse', jetzt = Date.now();
  if (c._vlTap && jetzt - c._vlTap.z < 320 && Math.hypot(e.clientX - c._vlTap.x, e.clientY - c._vlTap.y) < 24) { s.win = s.mark = null; c._vlTap = null; }
  else c._vlTap = { z: jetzt, x: e.clientX, y: e.clientY };
  const g = (c._vlG = { m: maus ? 'maus' : 'fahren', t, x: e.clientX, y: e.clientY });
  s.at = Math.min(t, vlGrenze(S));
  clearTimeout(c._vlH);
  if (!maus) c._vlH = setTimeout(() => { if (c._vlG === g && !g.weit) { g.m = 'mark'; s.at = null; c.haptic('medium'); vlMark(c, S, g.t, g.t); vlNeu(c); } }, 380);
  vlNeu(c);
  return true;
}
function vlMove(c, e) {
  const S = c._vl; if (!S) return false;
  const s = vlS(c, S.key), P = c._vlP, g = c._vlG;
  if (!P?.has(e.pointerId)) { // Maus ohne Taste: nur ablesen
    if (e.pointerType !== 'mouse' || P?.size) return false;
    const drin = !!e.target.closest?.('[data-vl] .vlp');
    if (drin) { s.at = Math.min(vlT(c, S, e), vlGrenze(S)); vlNeu(c); } else if (s.at !== null) { s.at = null; vlNeu(c); }
    return drin;
  }
  if (['links', 'rechts', 'schieben', 'neu'].includes(g?.m)) {
    const t = vlT(c, S, e, '.vls'), d = t - g.t, min = S.eng;
    s.mark = null;
    if (g.m === 'neu') { if (Math.abs(d) > min) s.win = vlFenster(S, Math.min(t, g.t), Math.max(t, g.t)); }
    else s.win = g.m === 'links' ? vlFenster(S, Math.min(t, g.b - min), g.b) : g.m === 'rechts' ? vlFenster(S, g.a, Math.max(t, g.a + min)) : vlFenster(S, g.a + d, g.b + d);
    vlNeu(c);
    return true;
  }
  if (g?.m === 'kneif') { // die beiden Stellen bleiben unter den Fingern
    const i = g.ids.indexOf(e.pointerId); if (i < 0) return true;
    g.f[i] = c._frac(c._sheet.querySelector('[data-vl] .vlp'), e).x;
    const d = g.f[1] - g.f[0], w = (g.t[1] - g.t[0]) / d;
    if (Math.abs(d) > 0.02 && w > 0) { s.win = vlFenster(S, g.t[0] - g.f[0] * w, g.t[0] + (1 - g.f[0]) * w); vlNeu(c); }
    return true;
  }
  const t = vlT(c, S, e);
  P.set(e.pointerId, t);
  if (!g || g.m === 'fertig') return true;
  if (g.m === 'zwei') { if (P.size > 1) vlMark(c, S, ...P.values()); }
  else {
    if (Math.hypot(e.clientX - g.x, e.clientY - g.y) > 7) { if (!g.weit) { g.weit = true; c._vlTap = null; } if (g.m === 'maus') g.m = 'mark'; }
    if (g.m === 'mark') { s.at = null; vlMark(c, S, g.t, t); } else s.at = Math.min(t, vlGrenze(S));
  }
  vlNeu(c);
  return true;
}
function vlUp(c, e) {
  const P = c._vlP, S = c._vl;
  if (!P?.has(e.pointerId)) return false;
  P.delete(e.pointerId);
  clearTimeout(c._vlH);
  const g = c._vlG;
  if (g?.m === 'zwei' || g?.m === 'kneif') c._vlG = { m: 'fertig' };
  if (P.size) return true;
  c._vlG = null;
  if (!S) return true;
  const s = vlS(c, S.key);
  if (e.pointerType !== 'mouse' || g?.m === 'mark') s.at = null;
  if (s.mark) { // Markiertes gleich groß zeigen; ein Zucken zählt nicht
    const [a, b] = vlWin(s, S), [x, y] = s.mark, m = (x + y) / 2, h = Math.max(y - x, S.eng) / 2;
    if (y - x > (b - a) * 0.015) s.win = vlFenster(S, m - h, m + h);
    s.mark = null;
  }
  c.update(true); // erst jetzt feinere Werte für den Ausschnitt holen
  return true;
}
// Mausrad: vergrößern um die Stelle unter dem Zeiger, seitlich oder mit Umschalttaste verschieben
function vlWheel(c, e) {
  const S = c._vl;
  if (!S || !e.target.closest?.('[data-vl]')) return;
  e.preventDefault();
  const s = vlS(c, S.key), [a, b] = vlWin(s, S), t = vlT(c, S, e), q = e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY), d = (e.deltaX || e.deltaY) * (b - a) / 900, k = e.deltaY > 0 ? 1.2 : 1 / 1.2;
  s.win = q ? (s.win ? vlFenster(S, a + d, b + d) : null) : vlFenster(S, t - (t - a) * k, t + (b - t) * k);
  s.mark = null;
  c._vlRad = Date.now();
  clearTimeout(c._vlW); c._vlW = setTimeout(() => c.update(true), 400);
  vlNeu(c);
}
ACTIONS.vlall = (c) => { if (c.ui.vl) c.ui.vl.win = c.ui.vl.mark = null; c.update(true); };
ACTIONS.vlgeh = (c, n) => { const S = c._vl, s = S && vlS(c, S.key); if (!s?.win) return; const d = (s.win[1] - s.win[0]) * 0.6 * Number(n); s.win = vlFenster(S, s.win[0] + d, s.win[1] + d); c.update(true); };

// Einzelne Messwerte eines Sensors für einen kleinen Ausschnitt, gemittelt auf die Breite des Graphen
async function vlRoh(c, id, a, b, f) {
  const e = Math.min(b, Date.now()), r = await c._hass.callWS({ type: 'history/history_during_period', start_time: new Date(a).toISOString(), end_time: new Date(e).toISOString(), entity_ids: [id], minimal_response: true, no_attributes: true, significant_changes_only: false });
  const l = (r?.[id] || []).filter((x) => isNum(x.s)).map((x) => [Math.max(a, (x.lu ?? x.lc) * 1000), f(Number(x.s))]), br = Math.max(1, (b - a) / 500), m = new Map();
  for (const [t, v] of l) { const k = Math.floor((t - a) / br), o = m.get(k) || [0, 0, 0]; m.set(k, [o[0] + t, o[1] + v, o[2] + 1]); }
  const p = [...m.values()].map(([t, v, n]) => [t / n, v / n]);
  if (p.length) p.push([e, l.at(-1)[1]]);
  return p;
}
