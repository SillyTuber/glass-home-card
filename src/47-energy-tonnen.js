// ---------------------------------------------------------------- Energie: Mülltonnen neben dem Haus
// energy.bins: { on, days, blink, blink_hour, blink_off, blink_off_hour, calendar, types: [{ id, name, color, shape, words }], assign: { Termin: id } }. Termine kommen aus den Kalendern der Karte.
// Ab `days` Tage vorher leuchtet die Tonne in ihrer Farbe und wird sanft größer und kleiner, am Abholtag (oder `blink` Tage vorher, ab `blink_hour` Uhr) blinkt sie, die übrigen stehen durchscheinend daneben. Antippen zeigt die Termine.
// Mit `blink_off` ist am Abholtag ab `blink_off_hour` Uhr Schluss: die Tonne gilt als geleert und steht bis zum nächsten Termin wieder blass da.
const BIN_STD = { on: true, days: 3, blink: 0, blink_hour: 0, blink_off: false, blink_off_hour: 10 }; // blink: -1 = nie
const BIN_TYPES = [
  { id: 'bio', name: 'Bio', color: '#8a5a36', shape: 'tonne', words: ['bio'] },
  { id: 'rest', name: 'Restmüll', color: '#3a404c', shape: 'tonne', words: ['rest'] },
  { id: 'papier', name: 'Papier', color: '#2f6fd0', shape: 'tonne', words: ['papier', 'pappe'] },
  { id: 'gelb', name: 'Gelber Sack', color: '#f4cf3a', shape: 'sack', words: ['gelb', 'wertstoff'] },
];
const BIN_COLORS = ['#8a5a36', '#3a404c', '#2f6fd0', '#f4cf3a', '#3f9b57', '#c9463d', '#e88a2e', '#8b93a3', '#7a55c7'];
const binTypes = (bins) => (Array.isArray(bins?.types) ? bins.types : BIN_TYPES);
const binCfg = (c) => ({ ...BIN_STD, ...(c.cfg.energy.bins || {}) });
// Welche Tonne ein Kalendereintrag meint: feste Zuordnung zuerst ('' = keine), sonst das erste passende Suchwort. fest: false = nur Suchwörter
function binOf(bins, title, fest = true) {
  const l = binTypes(bins), t = String(title || '').trim(), z = fest && Object.hasOwn(bins?.assign || {}, t) ? bins.assign[t] : null;
  if (z === '') return null;
  return l.find((x) => z && x.id === z) || l.find((x) => arr(x.words).some((w) => w && t.toLowerCase().includes(String(w).toLowerCase()))) || null;
}
const EnTonnen = (() => {
// k Körper, d Deckel, l Kante, h dasselbe leuchtend, s Schein. Für andere Farben wird der Satz berechnet
const SATZ = {
  '#8a5a36': { k: '#8a5a36', d: '#6f4526', l: '#b07c50', s: '#ff9d4d', h: ['#d9803a', '#b8642a', '#ffc48e'] },
  '#3a404c': { k: '#3a404c', d: '#262b35', l: '#667085', s: '#e4ebfa', h: ['#59627a', '#434b60', '#eef3ff'] },
  '#2f6fd0': { k: '#2f6fd0', d: '#2357a8', l: '#6a9df0', s: '#4c97ff', h: ['#3f8dff', '#2a70e6', '#b9d6ff'] },
  '#f4cf3a': { k: '#f4cf3a', d: '#d9b021', l: '#fff0a0', s: '#ffdf3d', h: ['#ffe04a', '#eebd17', '#fffbd6'] },
};
const mix = (a, b, t) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
function farben(x) {
  const c = /^#[0-9a-f]{6}$/i.test(x.color || '') ? x.color.toLowerCase() : '#8b93a3';
  return (SATZ[c] ||= { k: c, d: mix(c, '#000000', 0.24), l: mix(c, '#ffffff', 0.35), s: mix(c, '#ffffff', 0.25), h: [mix(c, '#ffffff', 0.18), mix(c, '#000000', 0.06), mix(c, '#ffffff', 0.68)] });
}
const HAUS = { x: 776, dx: 33, s: 1 }, CARPORT = { x: 871, dx: 29.5, s: 0.94 }; // ohne Solar und Speicher stehen sie direkt am Haus
// mehr als vier Tonnen rücken zusammen, damit die Reihe gleich breit bleibt
const platz = (technik, n) => { const p = technik ? CARPORT : HAUS, z = n > 4 ? 3 / (n - 1) : 1; return { x: p.x, dx: p.dx * z, s: p.s * Math.max(0.6, z ** 0.6) }; };

// Kommende Abholtage je Tonne, der nächste zuerst. Eigener Abruf über 60 Tage, damit auch die Termine danach da sind
function termine(c, cfg) {
  const t0 = +dayStart(), o = {};
  for (const e of c.load('tonnen', 36e5, () => c.fetchEvents(60)) || c.events()) {
    if (cfg.calendar && e.cal !== cfg.calendar) continue;
    const d = dayStart(e.s), x = binOf(cfg, e.title), a = x && binTypes(cfg).indexOf(x);
    if (x && +d >= t0 && !(o[a] ||= []).some((x) => +x === +d)) o[a].push(d);
  }
  for (const a in o) o[a].sort((p, q) => p - q);
  return o;
}
// Fußpunkt 0/0, 28 breit und 46 hoch
function tonne(x, hell) {
  const A = farben(x), [k, d, l] = hell ? A.h : [A.k, A.d, A.l];
  if (x.shape === 'sack') return `<path d="M-13-1C-18-10-15-24-5-30L-3-33H3L5-30C15-24 18-10 13-1Q0 2-13-1Z" fill="${k}"/><path d="M-3-33Q-9-38-7-42-3-40 0-37 3-41 7-42 8-37 3-33Z" fill="${k}"/><path d="M-4-32.5H4" stroke="${d}" stroke-width="2.4" stroke-linecap="round"/><path d="M-3-29Q-7-20-6-10M4-28Q8-19 6-7" stroke="${d}" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M-9.5-20Q-12-13-10.5-7" stroke="${l}" stroke-width="2" fill="none" stroke-linecap="round"/><path class="snw nur" d="M-8-28Q-4-33 0-32.5 5-32 8-27 3-30 0-29-4-28-8-28Z"/>`;
  return `<circle cx="9.5" cy="-3.5" r="4" fill="#1b2130"/><circle cx="9.5" cy="-3.5" r="1.5" fill="#7d889d"/><path d="M-13-38H13L10.5-1.5Q10.4 0 9 0H-9Q-10.4 0-10.5-1.5Z" fill="${k}"/><path d="M-9.5-34L-8-4" stroke="${l}" stroke-width="2" stroke-linecap="round" opacity=".75"/><path d="M-3.5-33V-6M3.5-33V-6" stroke="${d}" stroke-width="1.4" stroke-linecap="round" opacity=".7"/><path d="M-15-38Q-14-45-8-45.5H9Q14-45 15-38Z" fill="${d}"/><path d="M-11-42.5Q-9-43.7-6-43.7H7" stroke="${l}" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".8"/>${R(-15.5, -39.5, 31, 3, d, 'rx="1.5"')}<rect class="snw nur" x="-12" y="-47.5" width="24" height="3.5" rx="1.7"/>`;
}
const R = (x, y, w, h, f, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
// heute: sie blinkt, davor wird sie nur sanft größer und kleiner
const stueck = (t, i, x, y, s, an, heute) => `<g${heute ? ' class="bnh"' : ''} transform="translate(${x} ${y}) scale(${s})">${an && !heute ? `<ellipse class="bns" cy="-22" rx="40" ry="46" fill="url(#bn-${i})"/>` : ''}<ellipse cy="1" rx="17" ry="2.6" fill="#0b1530" opacity=".3"/>${an
  ? `${heute ? `<g class="bnd">${tonne(t)}</g>` : ''}<g class="bnp">${tonne(t, true)}</g>` : `<g opacity=".32" filter="url(#tone)">${tonne(t)}</g>`}</g>`;

const defs = (l) => `<defs>${l.map((x, i) => { const { s } = farben(x); return `<radialGradient id="bn-${i}"><stop offset="0" stop-color="${s}" stop-opacity=".85"/><stop offset=".45" stop-color="${s}" stop-opacity=".38"/><stop offset="1" stop-color="${s}" stop-opacity="0"/></radialGradient>`; }).join('')}</defs>`;
const blinkt = (cfg, d) => { const n = Number(cfg.blink), t = new Date(d); if (n < 0) return false; t.setDate(t.getDate() - n); t.setHours(Number(cfg.blink_hour) || 0); return Date.now() >= +t; };
const geleert = (cfg, d) => { if (!cfg.blink_off) return false; const t = new Date(d); t.setHours(Number(cfg.blink_off_hour) || 0); return Date.now() >= +t; };
const nah = (cfg, d) => !geleert(cfg, d) && (dayDiff(d) <= cfg.days || blinkt(cfg, d));
// der Termin, auf den die Tonne gerade wartet
const dran = (cfg, l) => l?.find((d) => !geleert(cfg, d));
const daVon = (o) => Object.keys(o).map(Number);
// g Bodenhöhe, technik: Solar oder Speicher vorhanden
function bauen(c, g, technik) {
  const cfg = binCfg(c); if (!cfg.on) return '';
  const o = termine(c, cfg), da = daVon(o); if (!da.length) return ''; // kein Abfallkalender
  const l = binTypes(cfg), P = platz(technik, l.length), an = (a) => { const d = dran(cfg, o[a]); return !!d && nah(cfg, d); };
  const teil = (v) => l.map((x, a) => a).filter((a) => an(a) === v).map((a) => stueck(l[a], a, P.x + a * P.dx, g, P.s, v, v && blinkt(cfg, dran(cfg, o[a])))).join('');
  return defs(l) + teil(false) + teil(true);
}
// Antippfläche über der ganzen Reihe: [links, oben, breit, hoch]
function flaeche(c, g, technik) {
  const cfg = binCfg(c); if (!cfg.on || !daVon(termine(c, cfg)).length) return null;
  const n = binTypes(cfg).length, P = platz(technik, n); return [P.x - 18, g - 62, (n - 1) * P.dx + 36, 74];
}
const wann = (d) => { const n = dayDiff(d); return n === 0 ? 'Heute' : n === 1 ? 'Morgen' : `in ${n} Tagen`; };
// Fenster: je Tonne der nächste Termin und der danach, die nächste Abholung zuerst
function fenster(c) {
  const cfg = binCfg(c), T = binTypes(cfg), o = termine(c, cfg), l = daVon(o).sort((p, q) => o[p][0] - o[q][0]); if (!l.length) return null;
  const erste = l.filter((a) => +o[a][0] === +o[l[0]][0]), tag = (d, x) => d.toLocaleDateString(DE, x);
  return enWrap(c, `<div class="enph"><div class="ebi">${ic('trash')}</div><div class="eti"><b>Müllabfuhr</b><span>${wann(o[l[0]][0])}: ${erste.map((a) => esc(T[a].name || 'Tonne')).join(', ')}</span></div><button class="rb" data-act="enzu">${ic('x')}</button></div>
    <div class="etn${c.cfg.energy.motion === false ? ' still' : ''}">${l.map((a) => { const [d, danach] = o[a]; return `<div class="${nah(cfg, d) ? 'an' : ''}" style="--t:${farben(T[a]).s}"><svg viewBox="-20 -50 40 54">${tonne(T[a], true)}</svg><span>${esc(T[a].name || 'Tonne')}</span><b>${wann(d)}</b><strong>${tag(d, { weekday: 'long' })}<br>${tag(d, { day: 'numeric', month: 'long' })}</strong><i>${danach ? 'danach ' + tag(danach, { weekday: 'short', day: 'numeric', month: 'numeric' }) : '&nbsp;'}</i></div>`; }).join('')}</div>`, farben(T[l[0]]).s);
}
return { bauen, flaeche, fenster, bild: (x) => `<svg viewBox="-20 -50 40 54">${tonne(x)}</svg>` };
})();
