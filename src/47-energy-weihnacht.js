// ---------------------------------------------------------------- Energie: Weihnachtsdesign mit Zeitraum
// energy.xmas: { on, from: 'MM-TT', to: 'MM-TT' }. Der Zeitraum darf über den Jahreswechsel gehen.
// Festes (Baum, Geschenke, Fensterschmuck) ist SVG, alles Leuchtende und Bewegte kommt auf die vordere Zeichenfläche.
const XM_STD = { on: true, from: '12-01', to: '01-06' };
const xmCfg = (c) => ({ ...XM_STD, ...(c.cfg.energy.xmas || {}) });
const EnWeihnacht = (() => {
const heute = (x) => { if (x.on === false) return false; const d = new Date(), t = String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); return x.from <= x.to ? t >= x.from && t <= x.to : t >= x.from || t <= x.to; };
let D = false, L = [], key = '', sd = 5;
const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
const WARM = ['#ffdf9a'];
const lampe = {};
const schein = (c) => (lampe[c] ||= (() => { const v = document.createElement('canvas'); v.width = v.height = 48; const g = v.getContext('2d'), q = g.createRadialGradient(24, 24, 0, 24, 24, 24); q.addColorStop(0, '#fffdf2'); q.addColorStop(0.13, '#fffdf2'); q.addColorStop(0.2, c); q.addColorStop(0.34, c + '70'); q.addColorStop(1, c + '00'); g.fillStyle = q; g.fillRect(0, 0, 48, 48); return v; })());
// Lichterkette zwischen zwei Punkten, hängt je Haken leicht durch
function kette(x0, y0, x1, y1, farben, haken = 26, ab = 8.5, tief = 4) {
  const l = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.round(l / ab)), b = Math.max(1, Math.round(l / haken));
  for (let i = 0; i <= n; i++) { const u = i / n; L.push([x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + tief * Math.abs(Math.sin(Math.PI * b * u)), farben[i % farben.length], rnd() * 6.3, 1]); }
}
const licht = (x, y, c, s = 1) => L.push([x, y, c, rnd() * 6.3, s]);

// ---------- Festes
const tanne = (x, y, h) => { // Fußpunkt x/y, Höhe h
  const k = h / 130, stufe = (o, b, u) => `<path d="M0 ${o}C${b * 0.25} ${o + (u - o) * 0.55} ${b * 0.6} ${u - 8} ${b} ${u}Q${b * 0.5} ${u + 7} 0 ${u + 5}T${-b} ${u}C${-b * 0.6} ${u - 8} ${-b * 0.25} ${o + (u - o) * 0.55} 0 ${o}Z"`;
  const T = [[-62, 46, -14], [-88, 37, -44], [-111, 28, -72], [-130, 18, -99]];
  return `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="1" rx="44" ry="4" fill="#0d1a3a" opacity=".25"/><path d="M-6-14h12V0h-12z" fill="#7a5a48"/>${T.map(([o, b, u], i) => stufe(o, b, u) + ` fill="${['#2f6f58', '#357a60', '#3b8468', '#428e70'][i]}"/>` + stufe(o, b, u) + ' class="reif"/>').join('')}
    ${[[-26, -21, 0], [6, -17, 1], [27, -23, 2], [-12, -38, 2], [17, -47, 0], [-23, -51, 1], [3, -63, 0], [-12, -78, 2], [14, -79, 1], [-3, -98, 0]].map(([a, b, f]) => `<circle cx="${a}" cy="${b}" r="3.6" fill="${['#e2574f', '#f2c25a', '#e9eef8'][f]}"/><circle cx="${a - 1.1}" cy="${b - 1.2}" r="1" fill="#fff" opacity=".8"/>`).join('')}</g>`;
};
const paket = (x, y, w, h, c, b) => `<g transform="translate(${x} ${y - h})"><rect width="${w}" height="${h}" rx="1.5" fill="${c}"/><rect x="${w / 2 - 1.5}" width="3" height="${h}" fill="${b}"/><path d="M${w / 2} 0q-7-7-7-2t7 2q7-7 7-2t-7 2z" fill="${b}"/></g>`;
// Schwibbogen im Fenster: Mitte, Unterkante, Breite (Maße des Hauses)
const bogen = (x, y, b) => `<g transform="translate(${x} ${y})"><path d="M${-b / 2} 0a${b / 2} ${b * 0.42} 0 0 1 ${b} 0" fill="none" stroke="#8a5a3c" stroke-width="5"/><path d="M${-b / 2 - 5} 0h${b + 10}" stroke="#8a5a3c" stroke-width="7" stroke-linecap="round"/><path d="M${-b * 0.2} 0v-14l-7 5 7-12 7 12-7-5M${b * 0.2} 0v-14l-7 5 7-12 7 12-7-5M0 0v-20" stroke="#8a5a3c" stroke-width="3" fill="none" stroke-linejoin="round"/></g>`;
const zacken = (x, y, r, f) => `<path d="M${Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 8, q = i % 2 ? r * 0.42 : r * (i % 4 ? 0.8 : 1); return `${(x + Math.sin(a) * q).toFixed(1)} ${(y - Math.cos(a) * q).toFixed(1)}`; }).join('L')}Z" fill="${f}"/>`;

// p: { g, X, Y, inH, cars, two } – liefert Festes vor dem Haus und Fensterschmuck
function bauen(cfg, szene, p) {
  D = heute(cfg);
  if (!D || !szene) { key = ''; L = []; return { vorn: '', fenster: '' }; }
  const { g, X, Y, inH, cars, two } = p, k = g + '/' + cars, neu = k !== key; key = k;
  if (neu) {
    L = []; sd = 5; const f = WARM;
    kette(X(36), Y(509), X(400), Y(509), f); kette(X(404), Y(431), X(1160), Y(431), f); kette(X(484), Y(195), X(744), Y(195), f, 26, 8.5, 3);
    if (cars) kette(two ? 984 : 987, g - 110, two ? 1270 : 1240, g - 110, f, 32, 9.5, 5);
    for (let r = 0; r < 5; r++) { const y = g - 22 - r * 23, b = 38 - r * 7.5, n = 6 - r; for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) : 0.5; licht(240 + (u * 2 - 1) * b * 0.82, y + Math.sin(u * Math.PI) * 5 - u * 4, WARM[0]); } }
    licht(240, g - 134, '#ffd35c', 3.4);
    for (const [x, y, b] of [[890, 578, 110]]) for (let i = 0; i < 7; i++) { const a = Math.PI * (i / 6); licht(X(x - Math.cos(a) * b * 0.5), Y(y - Math.sin(a) * b * 0.42 - 9), '#ffcf7a', 0.62); }
    licht(X(563), Y(254), '#ffd98a', 1.5); licht(X(665), Y(254), '#ffd98a', 1.5);
  }
  return {
    vorn: tanne(240, g, 132) + paket(196, g + 1, 19, 14, '#d8574f', '#f6dfae') + paket(268, g + 1, 15, 19, '#5d86c9', '#fff') + paket(285, g + 1, 18, 11, '#e6b455', '#d8574f'),
    fenster: `<g ${inH}>${bogen(890, 578, 110)}${zacken(563, 254, 22, '#fff1c9')}${zacken(665, 254, 22, '#fff1c9')}</g>`,
  };
}

// ---------- Schlitten: zieht ab und zu über den Himmel
function rentier(g, t) {
  const s = Math.sin(t) * 4; g.beginPath(); g.ellipse(0, 0, 9, 4, -0.08, 0, 7); g.fill();
  g.lineWidth = 2; g.beginPath(); g.moveTo(6, 2); g.lineTo(11 + s, 9); g.moveTo(4, 2); g.lineTo(7 - s, 10); g.moveTo(-6, 2); g.lineTo(-11 - s, 9); g.moveTo(-5, 2); g.lineTo(-7 + s, 10); g.stroke();
  g.lineWidth = 3.4; g.beginPath(); g.moveTo(7, -1); g.lineTo(12, -8); g.stroke(); g.beginPath(); g.ellipse(14.5, -8.5, 4, 2.2, 0.35, 0, 7); g.fill();
  g.lineWidth = 1.2; g.beginPath(); g.moveTo(12, -10); g.quadraticCurveTo(8, -14, 10, -18); g.moveTo(10, -14); g.lineTo(6.5, -16); g.moveTo(12.5, -10); g.quadraticCurveTo(12, -15, 15, -18); g.moveTo(12.6, -14); g.lineTo(16.5, -14.5); g.moveTo(-8.5, -2); g.lineTo(-11, -4); g.stroke();
}
function schlitten(g, V, night, ts, soft) {
  const t = ((ts + 60000) % 90000) / 17000; if (t > 1) return;
  const wo = (u) => [-V.x - 150 + u * (V.w + 330), 178 - Math.sin(u * Math.PI) * 62], [x, y] = wo(t), [x2, y2] = wo(t + 0.01), c = night > 0.5 ? '#f3e2ba' : '#33436e';
  for (let i = 1; i < 26; i++) { const [a, b] = wo(t - i * 0.0055); g.globalAlpha = (1 - i / 26) * 0.75 * (0.4 + 0.6 * Math.abs(Math.sin(ts / 260 + i * 1.9))); const r = 2.2 + (i % 3); g.drawImage(soft, a - 24 - r, b + 5 + Math.sin(i * 2.4) * 5 - r, 2 * r, 2 * r); }
  g.save(); g.translate(x, y); g.rotate(Math.atan2(y2 - y, x2 - x)); g.globalAlpha = 0.92; g.fillStyle = g.strokeStyle = c; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(-22, -10); g.quadraticCurveTo(-20, 3, -10, 4); g.lineTo(10, 4); g.quadraticCurveTo(18, 3, 18, -6); g.quadraticCurveTo(12, -1, 6, -3); g.lineTo(-10, -4); g.quadraticCurveTo(-17, -5, -22, -10); g.fill();
  g.lineWidth = 1.7; g.beginPath(); g.moveTo(-18, 10); g.lineTo(16, 10); g.quadraticCurveTo(24, 9, 23, 3); g.moveTo(-9, 4); g.lineTo(-11, 10); g.moveTo(8, 4); g.lineTo(10, 10); g.stroke();
  g.beginPath(); g.arc(-11, -9, 7.5, 0, 7); g.fill(); g.beginPath(); g.ellipse(2, -8, 5.4, 6.5, 0, 0, 7); g.fill(); g.beginPath(); g.arc(3, -17, 3.6, 0, 7); g.fill(); g.beginPath(); g.moveTo(-0.5, -18.5); g.quadraticCurveTo(-1, -26, -7, -22); g.quadraticCurveTo(-2, -23, 6.5, -18.5); g.fill();
  g.lineWidth = 0.9; g.beginPath(); g.moveTo(7, -9); g.quadraticCurveTo(50, -4, 112, -3); g.stroke();
  for (let i = 0; i < 3; i++) { g.save(); g.translate(46 + i * 32, Math.sin(ts / 260 + i) * 1.6); rentier(g, ts / 130 + i * 1.3); g.restore(); }
  g.restore();
  g.globalAlpha = 0.95; g.drawImage(schein('#ff7a6a'), x + 128 - 6, y - 15, 12, 12);
}
function malen(g, V, now, day, dt, ts, GY, soft, szene) {
  if (!D) return;
  const night = 1 - day;
  if (szene && now.b < 0.3) schlitten(g, V, night, ts, soft);
  for (const [x, y, c, p, s] of L) { const f = 0.82 + 0.18 * Math.sin(ts / 900 + p), r = (6.2 + 3.4 * night) * s; g.globalAlpha = (0.72 + 0.28 * night) * f; g.drawImage(schein(c), x - r, y - r, 2 * r, 2 * r); }
  g.globalAlpha = 1;
}
return { bauen, malen };
})();
