// ---------------------------------------------------------------- Energie: Himmel, Haus und Leitungen
// Zeichenwerk der Energie-Seite. Sonne aus sun.sun, Wetter aus der weather-Entität der Karte.
// Gezeichnet wird auf 1280×720 Entwurfspixeln (V = sichtbarer Ausschnitt). Gibt nur Bild und Fläche aus, keine Zustände.
const EN_COL = { solar: '#ffd447', battery: '#6fe3ee', imp: '#ffa793', exp: '#7fe0a8', car: '#cdb6ff', car2: '#ff9fd0', home: '#dfe8f8', water: '#3f86ff', gas: '#ff9a55' };
const EnScene = (() => {
const COL = EN_COL, C2 = COL.car2, V = { x: 0, y: 0, w: 1280, h: 720 };
const RAD = Math.PI / 180, mixN = (a, b, k) => a + (b - a) * k;
let LAT = 54;
const SUN = { rise: 5, set: 21.5, noon: 13.3, dec: 23.4 };
const elev = (h) => Math.asin(Math.sin(LAT * RAD) * Math.sin(SUN.dec * RAD) + Math.cos(LAT * RAD) * Math.cos(SUN.dec * RAD) * Math.cos(15 * (h - SUN.noon) * RAD)) / RAD;
const HOR = 440;
function sunPos(h) {
  const p = (h - SUN.rise) / (SUN.set - SUN.rise), top = 288 + 30 * clamp(elev(SUN.noon) / 60, 0, 1);
  return [60 + p * 1010, HOR - top * (p < 0 || p > 1 ? -Math.min(1, 2.5 * Math.min(Math.abs(p), Math.abs(p - 1))) * 0.5 : Math.sin(Math.PI * p) ** 0.45)];
}

// c Bewölkung, r Regen, s Schnee, f Nebel, g Hagel, b Gewitter, w Wind in km/h
const WX = {
  sunny: { n: 'Sonnig', i: 'sun', c: 0.04, w: 8 }, 'clear-night': { n: 'Klare Nacht', i: 'moon', c: 0, w: 5 },
  partlycloudy: { n: 'Teils bewölkt', i: 'cloud-sun', c: 0.45, w: 14 }, cloudy: { n: 'Bewölkt', i: 'cloud', c: 0.95, w: 12 },
  fog: { n: 'Nebel', i: 'cloud-fog', c: 0.7, f: 1, w: 3 }, rainy: { n: 'Regen', i: 'cloud-rain', c: 0.92, r: 0.45, w: 20 },
  pouring: { n: 'Starkregen', i: 'cloud-rain', c: 1, r: 1, w: 32 }, lightning: { n: 'Gewitter', i: 'cloud-bolt', c: 0.95, b: 1, w: 30 },
  'lightning-rainy': { n: 'Gewitter, Regen', i: 'cloud-bolt', c: 1, r: 0.8, b: 1, w: 38 }, hail: { n: 'Hagel', i: 'cloud-snow', c: 1, g: 1, w: 28 },
  snowy: { n: 'Schnee', i: 'cloud-snow', c: 0.9, s: 1, w: 10 }, 'snowy-rainy': { n: 'Schneeregen', i: 'cloud-snow', c: 0.95, s: 0.45, r: 0.35, w: 18 },
  windy: { n: 'Windig', i: 'wind', c: 0.25, w: 55 }, 'windy-variant': { n: 'Windig, Wolken', i: 'wind', c: 0.7, w: 55 },
  exceptional: { n: 'Unwetter', i: 'alert', c: 1, r: 1, b: 1, w: 80 },
};
const now = { c: 0.04, r: 0, s: 0, f: 0, g: 0, b: 0, w: 8, snow: 0 }, goal = { ...now };

// ---------- Himmel und Wetter: hinten Himmel, Sterne, Sonne, Mond, Wolken, Blitz – vorn Regen, Schnee, Hagel, Nebel, Laub, Rauch
const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), mixC = (a, b, k) => a.map((v, i) => mixN(v, b[i], k)), rgb = (c, a = 1) => `rgba(${c.map((v) => Math.round(v)).join(',')},${a})`;
const SKY = [[-14, '#060b19', '#0d1833', '#1b2c55'], [-7, '#0e1838', '#263663', '#54568c'], [-2, '#223c7a', '#6a70a8', '#e39a78'], [3, '#3f6cb8', '#8fa6cf', '#f6c793'], [10, '#4f83d3', '#82ace6', '#c3daf4'], [90, '#4a80d6', '#7fb0ec', '#bcd9f7']].map(([e, ...c]) => [e, ...c.map(hex)]);
const GREY = [[-14, '#090d18', '#121a2c', '#222b41'], [-2, '#2c3850', '#4a566f', '#77819a'], [8, '#6c7f9f', '#93a4bf', '#b9c5d7'], [90, '#7489ab', '#9bacc7', '#c2cddd']].map(([e, ...c]) => [e, ...c.map(hex)]);
const pick3 = (tab, e) => { let i = 0; while (i < tab.length - 2 && e > tab[i + 1][0]) i++; const k = clamp((e - tab[i][0]) / (tab[i + 1][0] - tab[i][0]), 0, 1); return [1, 2, 3].map((j) => mixC(tab[i][j], tab[i + 1][j], k)); };
const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
const STARS = Array.from({ length: 130 }, () => [rnd() * 1280, rnd() * 400, 0.5 + rnd() * 1.1, rnd() * 6]);
const CLOUDS = Array.from({ length: 13 }, (_, i) => ({ x: rnd() * 1500, y: 92 + ((i * 71) % 190), z: 0.5 + rnd() * 0.75, k: i % 4, at: i / 13 }));
const SHAPES = Array.from({ length: 4 }, () => { const l = [], n = 9; for (let i = 0; i < n; i++) { const u = i / (n - 1), a = Math.sin(Math.PI * u); l.push([50 + u * 260, 122 - a * 34 * (0.6 + rnd() * 0.8), 22 + a * 34 * (0.7 + rnd() * 0.5)]); } return l; });
let sprites = [], sprKey = '';
function cloudSprites(light, shade) {
  const key = rgb(light) + rgb(shade); if (key === sprKey) return; sprKey = key;
  sprites = SHAPES.map((l) => {
    const c = document.createElement('canvas'); c.width = 360; c.height = 180; const g = c.getContext('2d');
    for (const [x, y, r] of l) { const q = g.createRadialGradient(x, y, r * 0.25, x, y, r * 1.12); q.addColorStop(0, '#fff'); q.addColorStop(0.72, 'rgba(255,255,255,.86)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.beginPath(); g.arc(x, y, r * 1.12, 0, 7); g.fill(); }
    g.globalCompositeOperation = 'source-atop'; const q = g.createLinearGradient(0, 50, 0, 160); q.addColorStop(0, rgb(light)); q.addColorStop(1, rgb(shade)); g.fillStyle = q; g.fillRect(0, 0, 360, 180);
    return c;
  });
}
const soft = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.5, 'rgba(255,255,255,.45)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); return c; })();
const DROPS = Array.from({ length: 300 }, () => ({ x: rnd() * 1500, y: rnd() * 720, z: 0.55 + rnd() * 0.6 }));
const FLAKES = Array.from({ length: 220 }, () => ({ x: rnd() * 1280, y: rnd() * 720, z: 0.5 + rnd() * 1.1, p: rnd() * 6 }));
const HAIL = Array.from({ length: 90 }, () => ({ x: rnd() * 1400, y: rnd() * 720, v: 0, up: 0 }));
const LEAVES = Array.from({ length: 16 }, () => ({ x: rnd() * 1280, y: 260 + rnd() * 260, p: rnd() * 6, z: 0.7 + rnd() * 0.6 }));
const SPL = [], SMOKE = []; let bolt = null, boltT = 3, flash = 0;
const moonAge = () => (((Date.now() / 864e5 + 2440587.5 - 2451550.1) / 29.530588) % 1 + 1) % 1;

// offen: freier Himmel (Szene). Hinter den Kreisen nur Licht, keine Sonne, kein Mond und keine Bahn, die durch die Werte laufen
function drawBack(g, h, e, dt, ts, offen) {
  const a = pick3(SKY, e), b = pick3(GREY, e), k = clamp(now.c * 1.05 - 0.12, 0, 0.94) * (now.s > 0.3 ? 0.85 : 1), dk = 1 - 0.22 * Math.max(now.r, now.b, now.g), col = a.map((v, i) => mixC(v, b[i], k).map((x) => x * dk));
  const q = g.createLinearGradient(0, 0, 0, 500); q.addColorStop(0, rgb(col[0])); q.addColorStop(0.55, rgb(col[1])); q.addColorStop(1, rgb(col[2])); g.fillStyle = q; g.fillRect(-V.x, -V.y, V.w, V.h);
  EnKulisse.himmel(g, V, clamp((e + 8) / 16, 0, 1));
  const clear = 1 - clamp(now.c * 1.05, 0, 1), dark = clamp((-e - 3) / 8, 0, 1);
  if (dark * clear > 0.02) { g.fillStyle = '#fff'; for (const [x, y, r, p] of STARS) { g.globalAlpha = dark * clear * (0.55 + 0.4 * Math.sin(ts / 900 + p)); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.globalAlpha = 1; }
  // Mond mit echter Phase
  const nl = 24 - (SUN.set - SUN.rise), np = ((h - SUN.set + 24) % 24) / nl;
  if (offen && np > 0 && np < 1 && dark > 0) {
    const mx = 60 + np * 1010, my = 420 - Math.sin(Math.PI * np) ** 0.45 * 285, r = 23, ph = moonAge(), vis = dark * clamp((0.95 - now.c) * 2.2, 0, 1);
    g.globalAlpha = vis * 0.3; g.drawImage(soft, mx - 95, my - 95, 190, 190); g.globalAlpha = vis * 0.22; g.fillStyle = '#dfe8ff'; g.beginPath(); g.arc(mx, my, r, 0, 7); g.fill();
    g.globalAlpha = vis; g.fillStyle = '#f3f6ff'; g.beginPath(); const wax = ph < 0.5, w = Math.cos(2 * Math.PI * ph) * r;
    g.arc(mx, my, r, -Math.PI / 2, Math.PI / 2, !wax); g.ellipse(mx, my, Math.abs(w), r, 0, Math.PI / 2, -Math.PI / 2, wax ? w > 0 : w < 0); g.fill(); g.globalAlpha = 1;
  }
  // Tagesbogen und Sonne
  if (e > -4) {
    const [x, y] = sunPos(h), low = clamp(1 - e / 14, 0, 1), sc = mixC(hex('#fff1b8'), hex('#ffb066'), low), v = clamp(1.12 - now.c, 0.07, 1) * clamp(1 - now.f * 0.6, 0.2, 1);
    if (offen) { g.strokeStyle = 'rgba(255,255,255,.3)'; g.setLineDash([1, 9]); g.lineCap = 'round'; g.lineWidth = 2.2; g.beginPath(); for (let i = 0; i <= 60; i++) { const [px, py] = sunPos(SUN.rise + ((SUN.set - SUN.rise) * i) / 60); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); g.setLineDash([]); }
    const R = 210 + 18 * Math.sin(ts / 1700), gl = g.createRadialGradient(x, y, 0, x, y, R); gl.addColorStop(0, rgb(sc, 0.85 * v)); gl.addColorStop(0.22, rgb(sc, 0.36 * v)); gl.addColorStop(1, rgb(sc, 0)); g.fillStyle = gl; g.fillRect(x - R, y - R, 2 * R, 2 * R);
    if (offen && v > 0.5) { g.save(); g.translate(x, y); g.rotate(ts / 26000); const rg = g.createRadialGradient(0, 0, 40, 0, 0, 175); rg.addColorStop(0, rgb(sc, 0.5)); rg.addColorStop(1, rgb(sc, 0)); g.globalAlpha = (v - 0.5) * 0.8; g.fillStyle = rg; for (let i = 0; i < 12; i++) { g.rotate(Math.PI / 6); g.beginPath(); g.moveTo(-5, 44); g.lineTo(5, 44); g.lineTo(i % 2 ? 15 : 10, i % 2 ? 175 : 125); g.lineTo(i % 2 ? -15 : -10, i % 2 ? 175 : 125); g.fill(); } g.restore(); }
    if (offen) { g.globalAlpha = clamp(v * 1.4, 0.18, 1); g.fillStyle = rgb(mixC(hex('#ffe27a'), hex('#ff9d5c'), low)); g.beginPath(); g.arc(x, y, 31, 0, 7); g.fill(); g.fillStyle = rgb(sc, 0.8); g.beginPath(); g.arc(x - 3, y - 4, 23, 0, 7); g.fill(); g.globalAlpha = 1; }
  }
  // Wolken
  const day = clamp((e + 8) / 16, 0, 1), sto = Math.max(now.r * 0.8, now.b, now.g * 0.9), q5 = (c) => c.map((x) => Math.round(x / 6) * 6), dusk = clamp(1 - Math.abs(e - 1) / 7, 0, 1) * (1 - sto) * 0.6;
  cloudSprites(q5(mixC(mixC(mixC(hex('#3a4a72'), hex('#ffffff'), day), hex('#ffd0ae'), dusk), hex('#5d6a83'), sto * 0.62 * (0.4 + 0.6 * day))), q5(mixC(mixC(mixC(hex('#1f2b4a'), hex('#b8c9e4'), day), hex('#c98f97'), dusk), hex('#333e55'), sto * 0.75)));
  for (const c of CLOUDS) {
    c.x += dt * (3 + now.w * 0.75) * c.z; if (c.x > 1340) c.x = -430 * c.z;
    const al = clamp((now.c - c.at * 0.92) * 7, 0, 1); if (al <= 0) continue;
    const w = 330 * c.z * (0.9 + now.c * 0.45); g.globalAlpha = al * 0.93; g.drawImage(sprites[c.k], c.x, c.y - 60 * c.z, w, w * 0.5);
  }
  g.globalAlpha = 1;
  // Blitz
  if (now.b > 0.4) { boltT -= dt; if (boltT <= 0) { boltT = 2.5 + Math.random() * 4.5; let x = 120 + Math.random() * 1040, y = 150; const l = [[x, y]]; while (y < 440) { x += (Math.random() - 0.5) * 62; y += 20 + Math.random() * 26; l.push([x, y]); } const i = 3 + Math.floor(Math.random() * 4), [bx, by] = l[i], s = Math.random() < 0.5 ? -1 : 1; bolt = { l, f: [[bx, by], [bx + 32 * s, by + 34], [bx + 46 * s, by + 72]], a: 1 }; flash = 1; } }
  if (bolt) { g.globalAlpha = bolt.a; for (const [w, c] of [[11, 'rgba(180,205,255,.3)'], [3.4, '#fff']]) for (const l of [bolt.l, bolt.f]) { g.strokeStyle = c; g.lineWidth = l === bolt.f ? w * 0.6 : w; g.lineJoin = 'round'; g.beginPath(); l.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.stroke(); } g.globalAlpha = 1; bolt.a -= dt * 2.4; if (bolt.a <= 0) bolt = null; }
  flash = Math.max(0, flash - dt * 3);
}
function drawFront(g, e, dt, ts, sc) {
  g.clearRect(-V.x, -V.y, V.w, V.h);
  const lean = clamp(now.w / 90, 0, 0.9), day = clamp((e + 8) / 16, 0, 1), GY = sc.ground;
  EnWeihnacht.malen(g, V, now, day, dt, ts, GY, soft, !!sc.chimney);
  EnKulisse.luft(g, V, now, day, dt, ts, GY, soft);
  if (sc.chimney && sc.gas > 0) { if (Math.random() < dt * 5) SMOKE.push({ x: sc.chimney[0], y: sc.chimney[1], a: 0 }); }
  for (let i = SMOKE.length - 1; i >= 0; i--) { const p = SMOKE[i]; p.a += dt / 3.2; p.x += dt * (4 + now.w * 1.1); p.y -= dt * (26 - lean * 14); if (p.a >= 1) { SMOKE.splice(i, 1); continue; } const r = 7 + p.a * 24; g.globalAlpha = 0.42 * Math.sin(Math.PI * Math.min(1, p.a * 1.1 + 0.08)) * (0.45 + 0.55 * day); g.drawImage(soft, p.x - r, p.y - r, 2 * r, 2 * r); }
  if (now.f > 0.02) { g.fillStyle = rgb(mixC(hex('#6f7c98'), hex('#e9eff7'), day), 0.34 * now.f); g.fillRect(-V.x, -V.y, V.w, V.h); for (let i = 0; i < 9; i++) { const w = 760, x = ((i * 263 + ts * 0.012 * (1 + (i % 3) * 0.4)) % 2040) - 760; g.globalAlpha = 0.42 * now.f * (0.45 + 0.55 * day); g.drawImage(soft, x, 220 + (i % 4) * 78, w, 250); } }
  if (now.r > 0.02) {
    const n = DROPS.length * now.r; g.lineCap = 'round'; g.strokeStyle = rgb(mixC(hex('#a9c0ea'), hex('#f0f6ff'), day));
    for (let i = 0; i < n; i++) { const d = DROPS[i], v = 900 * d.z; d.y += v * dt; d.x += v * lean * 0.55 * dt; const end = GY + 6 + (i % 9) * 9; if (d.y > end) { if (SPL.length < 60 && i % 2) SPL.push([d.x, end, 0]); d.y = -30 - Math.random() * 60; d.x = Math.random() * 1500 - 220; } g.globalAlpha = 0.5 * d.z; g.lineWidth = 1.5 * d.z; g.beginPath(); g.moveTo(d.x, d.y); g.lineTo(d.x - 21 * d.z * lean * 0.55, d.y - 21 * d.z); g.stroke(); }
    }
  for (let i = SPL.length - 1; i >= 0; i--) { const s = SPL[i]; s[2] += dt * 4; if (s[2] >= 1) { SPL.splice(i, 1); continue; } g.globalAlpha = 0.6 * (1 - s[2]); g.strokeStyle = '#e8f1ff'; g.lineWidth = 1.1; g.beginPath(); g.ellipse(s[0], s[1], 7 * s[2], 2.6 * s[2], 0, 0, 7); g.stroke(); }
  if (now.s > 0.02) { g.fillStyle = '#fff'; const n = FLAKES.length * now.s; for (let i = 0; i < n; i++) { const f = FLAKES[i]; f.y += dt * 52 * f.z; f.x += dt * (Math.sin(ts / 900 + f.p) * 20 + now.w * 1.7 * f.z); if (f.y > GY + 20 + (i % 8) * 11) { f.y = -10; f.x = Math.random() * 1400 - 120; } if (f.x > 1300) f.x = -15; g.globalAlpha = 0.55 + 0.35 * Math.min(1, f.z); g.beginPath(); g.arc(f.x, f.y, 2.3 * f.z, 0, 7); g.fill(); } }
  if (now.g > 0.02) { g.fillStyle = '#f4f9ff'; const n = HAIL.length * now.g; for (let i = 0; i < n; i++) { const p = HAIL[i], end = GY + 4 + (i % 7) * 9; if (p.up) { p.v += 1500 * dt; p.y += p.v * dt; p.x += 45 * dt; if (p.v > 0 && p.y > end) { p.up = 0; p.y = -20 - Math.random() * 200; p.x = Math.random() * 1400 - 150; } } else { p.y += 880 * dt; p.x += 880 * lean * 0.4 * dt; if (p.y > end) { p.y = end; p.up = 1; p.v = -190 - Math.random() * 130; } } g.globalAlpha = 0.92; g.beginPath(); g.arc(p.x, p.y, 3, 0, 7); g.fill(); } }
  const wi = clamp((now.w - 35) / 25, 0, 1);
  if (wi > 0.02) {
    g.strokeStyle = '#fff'; g.lineCap = 'round'; for (let i = 0; i < 6; i++) { const x = ((ts * (0.42 + i * 0.05) + i * 420) % 1900) - 320, y = 150 + i * 58; g.globalAlpha = 0.28 * wi; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 70, y - 13, x + 120, y + 13, x + 190, y); g.bezierCurveTo(x + 214, y - 6, x + 212, y - 25, x + 197, y - 21); g.stroke(); }
    if (now.s < 0.2) for (const l of LEAVES) { l.x += dt * (150 + now.w * 3) * l.z; l.p += dt * 5; l.y += Math.sin(l.p) * 40 * dt; if (l.x > 1300) { l.x = -20; l.y = 260 + Math.random() * 260; } g.save(); g.translate(l.x, l.y); g.rotate(l.p); g.globalAlpha = 0.85 * wi; g.fillStyle = l.z > 1 ? '#e0a45c' : '#b9c06a'; g.beginPath(); g.ellipse(0, 0, 6 * l.z, 2.8 * l.z, 0, 0, 7); g.fill(); g.restore(); }
  }
  if (flash > 0) { g.globalAlpha = flash * 0.3; g.fillStyle = '#dfe9ff'; g.fillRect(-V.x, -V.y, V.w, V.h); }
  g.globalAlpha = 1;
}
// ---------- Leitungen: Tempo und Dicke der Stromleitungen stehen im echten Verhältnis zueinander, der größte Wert gibt den Takt vor.
// Gas und Wasser haben einen eigenen Maßstab, sonst bremst die Heizung den Strom aus: 3 m³/h und 12 l/min sind volles Tempo.
let bezug = 3000; // unter 3 kW wird nicht weiter hochgerechnet, sonst rasen nachts ein paar Watt
const gasW = (m) => ((m.ga || 0) / 3) * bezug, wasserW = (m) => ((m.wa || 0) / 12) * bezug;
const massstab = (m) => { bezug = Math.max(3000, ...[m.grid, m.s, m.batt, m.car, m.car2].map((v) => Math.abs(v || 0))); };
function pipe(d, color, w, max = 9) {
  const a = Math.abs(w || 0);
  if (a < 1) return `<path class="pt" d="${d}"/>`;
  // feine Stufen, damit die Bewegung nicht bei jeder kleinen Schwankung neu anfängt
  const x = Math.min(1, 2 ** (Math.round(Math.log2(a / bezug) * 4) / 4)), v = Math.max(5, 160 * x), s = ((1.8 + 9.2 * x) * max) / 8;
  return `<g class="${w < 0 ? 'rev' : ''}" style="--c:${color};--d:${(36 / v).toFixed(2)}s"><path class="pt" d="${d}"/><path class="pg" d="${d}" stroke-width="${(s * 2.5).toFixed(1)}"/><path class="pc" d="${d}" stroke-width="${s.toFixed(1)}"/><path class="pd" d="${d}" style="stroke-width:${(2.6 + 2.6 * x).toFixed(1)}"/></g>`;
}

// ---------- Teile der Szenen. Farben von Laub und Rasen folgen der Jahreszeit, --snow legt Schnee darauf
const R = (x, y, w, h, f, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${more}/>`;
const SDEF = `<defs><filter id="tone" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"/></filter>
  <linearGradient id="pl" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fbfcff"/><stop offset="1" stop-color="#d3deef"/></linearGradient>
  <linearGradient id="pl2" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e4ebf6"/><stop offset="1" stop-color="#bccbe2"/></linearGradient>
  <linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#b9dcf8"/><stop offset=".5" stop-color="#7eaede"/><stop offset="1" stop-color="#5c8cc8"/></linearGradient>
  <linearGradient id="warm" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffe9b0"/><stop offset="1" stop-color="#ffbf66"/></linearGradient>
  <linearGradient id="pvg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#4b82e6"/><stop offset=".5" stop-color="#20459c"/><stop offset="1" stop-color="#152d69"/></linearGradient>
  <linearGradient id="earth" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#35507f"/><stop offset=".45" stop-color="#22365f"/><stop offset="1" stop-color="#16244a"/></linearGradient>
  <linearGradient id="h1" x1="0" y1="0" x2="0" y2="1"><stop style="stop-color:var(--h1a,#a5c4e4)"/><stop offset="1" style="stop-color:var(--h1b,#8bb0d4)"/></linearGradient>
  <linearGradient id="h2" x1="0" y1="0" x2="0" y2="1"><stop style="stop-color:var(--h2a,#7fa9bd)"/><stop offset="1" style="stop-color:var(--h2b,#6d9baa)"/></linearGradient>
  <radialGradient id="glow"><stop stop-color="#ffd98a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
</defs>`;
const hills = (g) => `<path d="M0 ${g - 78}C130 ${g - 142} 250 ${g - 112} 400 ${g - 76}S720 ${g - 150} 900 ${g - 100} 1150 ${g - 142} 1280 ${g - 108}V${g}H0Z" fill="url(#h1)"/><path d="M0 ${g - 78}C130 ${g - 142} 250 ${g - 112} 400 ${g - 76}S720 ${g - 150} 900 ${g - 100} 1150 ${g - 142} 1280 ${g - 108}V${g}H0Z" class="snw"/>
  <path d="M0 ${g - 34}C200 ${g - 92} 380 ${g - 34} 600 ${g - 44}S1040 ${g - 92} 1280 ${g - 50}V${g}H0Z" fill="url(#h2)"/>${[20, 48, 70, 250, 276, 300, 940, 965, 1230, 1256].map((x, i) => `<path d="M${x} ${g - 42 - (i % 3) * 5}l-11 32h22z" fill="#4f8190"/>`).join('')}
  <path d="M0 ${g - 34}C200 ${g - 92} 380 ${g - 34} 600 ${g - 44}S1040 ${g - 92} 1280 ${g - 50}V${g}H0Z" class="snw"/><path d="M0 ${g - 9}C300 ${g - 20} 700 ${g - 4} 1280 ${g - 15}V${g + 2}H0Z" class="lawn"/><path d="M0 ${g - 9}C300 ${g - 20} 700 ${g - 4} 1280 ${g - 15}V${g + 2}H0Z" class="snw"/>`;
const mast = (x, g, h) => { const k = h / 170; return `<path d="M-10 ${g - h + 51 * k}Q${x * 0.35} ${g - h + 72 * k} ${x - 48 * k} ${g - h + 51 * k}M-10 ${g - h + 88 * k}Q${x * 0.4} ${g - h + 104 * k} ${x - 38 * k} ${g - h + 83 * k}" fill="none" stroke="#e8eefa" stroke-width="1.5" opacity=".8"/><g transform="translate(${x} ${g - h}) scale(${k})" fill="none" stroke="#eef3fc" stroke-width="${2.5 / k}" stroke-linejoin="round" stroke-linecap="round"><path d="M0 0-26 170M0 0 26 170M-48 42H48M-38 74H38M0 0-48 42M0 0 48 42M-10 42-38 74M10 42 38 74M-7 42 12 74M7 42-12 74M-11 74 17 114M11 74-17 114M-17 114 22 142M17 114-22 142M-22 142 26 170M22 142-26 170M-48 42v9M48 42v9M-38 74v9M38 74v9"/></g>`; };
const ev = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="100" cy="68" rx="100" ry="6" fill="#0d1a3a" opacity=".28"/>
  <path d="M7 55C1 42 8 33 27 29L56 24C76 9 95 3 118 3 145 3 160 11 174 25 189 28 196 34 196 46 196 54 193 58 186 58H16C11 58 9 58 7 55Z" fill="#f7f9fd"/><path d="M7 55C4 50 4 45 6 41H196C197 53 193 58 186 58H16C11 58 9 58 7 55Z" fill="#c6d3e8"/>
  <path d="M66 24C82 12 96 8 113 8V25Z" fill="url(#gl)"/><path d="M119 8C140 8 151 14 163 25H119Z" fill="url(#gl)"/><path d="M116 8V56M133 32h12" stroke="#a9b9d3" stroke-width="1.6"/>
  <path d="M10 35q8-4 18-4l-5 7H9Z" fill="#fff6d6"/><path d="M188 32q7 3 8 10h-9Z" fill="#f0705f"/>${[45, 160].map((c) => `<circle cx="${c}" cy="55" r="16" fill="#22304f"/><circle cx="${c}" cy="55" r="10" fill="#dbe4f3"/><path d="M${c} 46v18M${c - 9} 55h18M${c - 6} 49l12 12M${c + 6} 49l-12 12" stroke="#7d8ead" stroke-width="1.7"/>`).join('')}</g>`;
const pvGrid = (q, n, r) => { let s = ''; for (let i = 0; i < n; i++) for (let j = 0; j < r; j++) { const a = [q(i / n + 0.006, j / r + 0.03), q((i + 1) / n - 0.006, j / r + 0.03), q((i + 1) / n - 0.006, (j + 1) / r - 0.03), q(i / n + 0.006, (j + 1) / r - 0.03)]; s += `<polygon points="${a.map((p) => p.map((v) => v.toFixed(1)).join()).join(' ')}" fill="url(#pvg)" stroke="#bcd3f7" stroke-opacity=".75" stroke-width=".9"/>`; } return s; };
const lamp = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#glow)"/>`;
const ground = (g) => R(-800, g, 2880, 720 - g, 'url(#earth)') + R(-800, g, 2880, 9, 'var(--lawn)', 'opacity=".95"') + `<rect class="snw" x="-800" y="${g - 3}" width="2880" height="10" rx="4"/>` + [[80, 40], [240, 78], [330, 30], [700, 92], [1090, 36], [1190, 84], [980, 100]].map(([x, y]) => `<ellipse cx="${x}" cy="${g + y}" rx="${8 + (x % 9)}" ry="4.5" fill="#fff" opacity=".06"/>`).join('');

// ---------- Schlichte Häuser: große Flächen, keine Terrasse, keine Bäume
const berge = (g) => hills(g).replace(/<path d="M\d+ [\d.-]+l-11 32h22z" fill="#4f8190"\/>/g, '');
const fen = (x, y, w, h, c, f, t = 0) => R(x, y, w, h, f, `rx="3" stroke="${c}" stroke-width="4"`) + Array.from({ length: t }, (_, i) => R(x + (w * (i + 1)) / (t + 1) - 1.5, y, 3, h, c)).join('');
// Verhältnisse des Hauses: Wand und Terrassentür fast gleich hoch, Dach gut halb so hoch wie das Haus.
// Der linke Teil steht weiter vorne (Vorderkante 680, rechter Teil 658), dort läuft das Dach bis 500 herunter
const DK = '#33405f', M0 = 614, hb = (y) => 412 + (y - 80) * 0.373, dx = (u, y) => (M0 + u * hb(y)).toFixed(1), feldD = (a, b) => (u, v) => { const y = 116 + v * 216; return [M0 + (a + (b - a) * u) * hb(y), y]; };
const DACH = `M${dx(-1, 80)} 80H${dx(1, 80)}L${dx(1, 424)} 424H400V500H${dx(-1, 500)}Z`;
const ZIEGEL = [102, 126, 151, 177, 204, 232, 261, 291, 322, 354, 387, 421, 456, 491].map((y) => `M${dx(-1, y)} ${y}H${y > 424 ? 400 : dx(1, y)}`).join('') + Array.from({ length: 27 }, (_, i) => -0.963 + i * 0.0741).map((u) => { const e = M0 + u * hb(500) < 400 ? 500 : 424; return `M${dx(u, 80)} 80L${dx(u, e)} ${e}`; }).join('');
const bank = (x, y, w) => R(x - 7, y, w + 14, 8, '#eef2f9', 'rx="2"') + R(x - 5, y + 8, w + 10, 4, '#0d1a3a', 'opacity=".15"');
const SCH = [[138, 532, 188, 104], [472, 458, 116, 108], [768, 458, 244, 128], [690, 458, 78, 198], [522, 212, 82, 88], [624, 212, 82, 88]];
const EIG = { s: 0.4, cx: 599, base: 680, top: 76, hit: [0, 1152], sol: [1034, 224], px: 614, pill: 373, chim: [905, 36],
  li: [[231, 584, 75], [530, 512, 70], [850, 540, 105], [614, 256, 75]],
  xm: { ketten: [[36, 509, 400, 509], [404, 431, 1160, 431], [484, 195, 744, 195, 3]], bogen: [890, 578, 110], sterne: [[563, 254, 22], [665, 254, 22]] },
  win: (f) => SCH.map(([x, y, w, h]) => fen(x, y, w, h, DK, f)).join(''),
  body: (pv) => `<defs><linearGradient id="vor" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#0d1a3a" stop-opacity=".32"/><stop offset="1" stop-color="#0d1a3a" stop-opacity="0"/></linearGradient><linearGradient id="dch" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#46547a"/><stop offset="1" stop-color="#34415f"/></linearGradient></defs>
    ${R(884, 34, 42, 60, '#66718a')}${R(878, 28, 54, 10, '#4c5b7e', 'rx="3"')}<rect class="snw" x="878" y="20" width="54" height="11" rx="5"/>
    ${R(392, 415, 714, 243, 'url(#pl2)')}${R(392, 644, 714, 14, '#8b98b3')}${R(392, 424, 714, 20, '#0d1a3a', 'opacity=".2"')}${R(400, 434, 62, 224, 'url(#vor)')}${R(1088, 430, 8, 228, '#cfd8e8')}
    <path d="M382 490H400V660L382 680Z" fill="#9dabc6"/><path d="M382 664L400 646V660L382 680Z" fill="#6f7d9b"/>
    ${R(82, 490, 300, 190, 'url(#pl)')}${R(82, 664, 300, 16, '#8b98b3')}${R(82, 500, 300, 18, '#0d1a3a', 'opacity=".2"')}${R(92, 506, 8, 174, '#cfd8e8')}
    <path d="${DACH}" fill="url(#dch)"/><path d="${ZIEGEL}" stroke="#fff" stroke-opacity=".07" stroke-width="2.2" fill="none"/><path class="reif" d="${DACH}"/>${pv ? pvGrid(feldD(-0.9, -0.38), 4, 2) + pvGrid(feldD(0.38, 0.9), 4, 2) : ''}<path class="snw nur" d="${DACH}"/>
    ${R(196, 74, 836, 9, '#28334f', 'rx="4"')}${R(394, 420, 9, 84, '#dfe6f2')}${R(394, 418, 768, 11, '#dfe6f2', 'rx="4"')}${R(36, 496, 367, 11, '#dfe6f2', 'rx="4"')}
    <path d="M500 322H728L738 338H490Z" fill="#0d1a3a" opacity=".25"/>${R(504, 184, 220, 138, 'url(#pl)')}${R(504, 192, 220, 12, '#0d1a3a', 'opacity=".2"')}<path d="M516 128H712L740 184H488Z" fill="#55648a"/><path d="M509 142H719M502 156H726M495 170H733" stroke="#fff" stroke-opacity=".09" stroke-width="2.2"/><path class="snw" d="M516 128H712L740 184H488Z"/>${R(482, 182, 264, 11, '#dfe6f2', 'rx="4"')}
    ${EIG.win('url(#gl)')}${R(757, 556, 5, 26, '#eef2f9', 'rx="2"')}${bank(138, 640, 188)}${bank(472, 570, 116)}${R(772, 590, 247, 8, '#eef2f9', 'rx="2"')}${R(772, 598, 245, 4, '#0d1a3a', 'opacity=".15"')}${bank(522, 304, 184)}
    ${SCH.map(([x, y, w, h]) => { const b = Math.min(w, h * 1.3), k = b * 0.5; return `<path d="M${x + 9} ${y + h - 6}l${k}-${h - 12}h${b * 0.2}l-${k} ${h - 12}z" fill="#fff" opacity=".26"/>`; }).join('')}
    <path d="M680 658H778L784 670H674Z" fill="#c9d2e2"/>${EnKulisse.EIS}` };
// Das gewählte Haus (energy.house), das Landhaus ist der Standard
const HAEUSER = { landhaus: EIG, ...EnHaus({ R, fen, bank, pvGrid }) };
let H = EIG;
const haus = (k) => { H = Object.hasOwn(HAEUSER, k) ? HAEUSER[k] : EIG; };
const auto = (g) => `<g transform="translate(-930 ${g - 520})">${R(972, 398, 256, 11, '#33405f', 'rx="3"')}${R(982, 409, 7, 111, '#4c5b7e')}${R(1212, 409, 7, 111, '#4c5b7e')}<path class="snw" d="M972 399q8-10 40-7h180q30-3 36 7z"/>${ev(1004, 459, 0.9)}</g>`;
const ev2 = (x, y, k) => ev(x, y, k).split('#f7f9fd').join('#6f86b8').split('#c6d3e8').join('#50659a');
// Doppelcarport: Auto 1 hinten, Auto 2 vorne
const auto2 = (g) => `${R(982, g - 122, 290, 11, '#33405f', 'rx="3"')}${R(993, g - 111, 7, 111, '#4c5b7e')}${R(1253, g - 111, 7, 111, '#4c5b7e')}<path class="snw" d="M982 ${g - 121}q8-10 40-7h214q30-3 36 7z"/><g transform="translate(1172 0) scale(-1 1)">${ev(0, g - 66, 0.78)}</g><g transform="translate(1242 0) scale(-1 1)">${ev2(0, g - 49, 0.8)}</g>`;
const cabinet = (x, y, w, h, m) => { // Speicher mit Füllstand in Segmenten
  const n = 8, gh = (h - 34) / n, on = Math.round(((m.soc ?? 0) / 100) * n);
  return `${R(x - 1, y + h - 3, w + 2, 6, '#0d1a3a', 'opacity=".3" rx="3"')}${R(x, y, w, h, 'url(#pl)', 'rx="9" stroke="#b7c6de"')}${R(x + 9, y + 9, w - 18, h - 18, '#22365f', 'rx="6"')}` + Array.from({ length: n }, (_, i) => R(x + 13, y + h - 15 - (i + 1) * gh + 1.5, w - 26, gh - 3, i < on ? COL.battery : 'rgba(255,255,255,.12)', `rx="2" ${i < on && m.ch > 1 ? `class="cell" style="animation-delay:${i * 0.2}s"` : ''}`)).join('');
};
const wallbox = (x, y, w, col) => `${R(x, y, 24, 38, '#f4f7fc', 'rx="6" stroke="#b7c6de"')}<circle cx="${x + 12}" cy="${y + 13}" r="6" fill="none" stroke="${w > 1 ? col : '#9fb0cc'}" stroke-width="3"${w > 1 ? ' class="cell"' : ''}/>`;

// ---------- Szene: links alles, was von außen kommt (Strom, Wasser, Gas), rechts die eigene Technik.
// Mit zwei Autos rückt alles etwas zusammen, jede Wallbox bekommt ihre eigene Leitung.
const EIN = { grid: 402, water: 440, gas: 478, solar: 694, battery: 656, car: 618, car2: 580 }, MX = 96, BX = 818, SX = 780; // Leitung und Speicher dicht am Haus, davor bleibt bis zum Carport Platz für die Tonnen
const UP = 30; // Abstand der untersten Leitung zur Menüleiste
function lage(two) {
  const g = (two ? 496 : 502) - UP, tx = 542 - H.cx * H.s, ty = g - H.base * H.s;
  const D = two ? { grid: 519, water: 561, gas: 603, solar: 519, battery: 553, car: 590, car2: 627 } : { grid: 525, water: 567, gas: 609, solar: 525, battery: 567, car: 609 };
  for (const k in D) D[k] -= UP;
  return { g, D, X: (x) => tx + x * H.s, Y: (y) => ty + y * H.s, inH: `transform="translate(${tx} ${ty}) scale(${H.s})"` };
}
const szene = {
  body(m) {
    const { g, inH } = lage(m.cars.length > 1);
    return `<g transform="translate(${-V.x} 0) scale(${V.w / 1280} 1)">${berge(g)}</g>${mast(MX, g, 236)}<g ${inH}>${H.body(m.has.solar)}</g>${m.cars.length > 1 ? auto2(g) : m.cars.length ? `<g transform="translate(1283 0) scale(-1 1)">${m.cars[0] === 'car2' ? auto(g).replace('#f7f9fd', '#6f86b8').replace('#c6d3e8', '#50659a') : auto(g)}</g>` : ''}${ground(g)}${EnKulisse.boden(g)}`;
  },
  lights(m) {
    const { X, Y, inH } = lage(m.cars.length > 1);
    return `<g ${inH}>${H.win('url(#warm)')}</g>${H.li.map(([x, y, r]) => lamp(X(x), Y(y), r)).join('')}`;
  },
  dyn(m) {
    const two = m.cars.length > 1, { g, D, X, Y } = lage(two), a = X(H.sol[0]) - 8, b = Y(H.sol[1]) - 24;
    const an = (x, y0, k) => { const d = D[k], t = EIN[k], r = t > x ? 11 : -11; return `M${x} ${y0}V${d - 11}Q${x} ${d} ${x + r} ${d}H${t - r}Q${t} ${d} ${t} ${d - 11}V${g}`; };
    const rein = (k) => `M-400 ${D[k]}H${EIN[k] - 11}Q${EIN[k]} ${D[k]} ${EIN[k]} ${D[k] - 11}V${g}`;
    let s = pipe(an(MX, g, 'grid'), m.exp > 1 ? COL.exp : COL.imp, m.grid, 8);
    if (m.has.battery) s += cabinet(BX - 26, g - 92, 52, 92, m) + pipe(an(BX, g, 'battery'), COL.battery, m.batt, 8);
    m.cars.forEach((k, i) => {
      const w = m[k], c = COL[k], x = i ? 1256 : 997, kabel = i ? `M1256 ${g - 38}Q1252 ${g - 4} 1238 ${g - 18}` : `M997 ${g - 38}Q1011 ${g + 2} ${two ? 1019 : 1033} ${g - (two ? 34 : 26)}`;
      const line = two ? an(x, g - 36, k) : an(x, g - 36, 'car');
      s += wallbox(x - 12, g - 74, Math.abs(w), c) + (Math.abs(w) > 1 ? pipe(kabel, c, w, 4) : '') + pipe(line, c, -w, 8);
    });
    if (m.has.water) s += pipe(rein('water'), COL.water, wasserW(m), 8);
    if (m.has.gas) s += pipe(rein('gas'), COL.gas, gasW(m), 8);
    const d = D.solar, e = EIN.solar;
    if (m.has.solar) s += pipe(`M${a} ${b}H${SX - 11}Q${SX} ${b} ${SX} ${b + 11}V${d - 11}Q${SX} ${d} ${SX - 11} ${d}H${e + 11}Q${e} ${d} ${e} ${d - 11}V${g}`, COL.solar, m.s, 8);
    return s;
  },
  // Wo die Werte stehen und was antippbar ist
  orte(m) {
    const two = m.cars.length > 1, { g, D, X, Y } = lage(two), o = { grid: [250, D.grid] };
    for (const k of ['water', 'gas']) if (m.has[k]) o[k] = [250, D[k]];
    if (m.has.solar) o.solar = [SX, 330 - UP];
    if (m.has.battery) o.battery = [737, D.battery];
    m.cars.forEach((k) => { o[k] = [796, two ? D[k] : D.car]; });
    const hit = [['home', X(H.hit[0]), Y(H.top), H.hit[1] * H.s, (H.base - H.top) * H.s], ['grid', MX - 60, g - 236, 120, 236]];
    if (m.has.battery) hit.push(['battery', BX - 34, g - 120, 68, 120]);
    m.cars.forEach((k, i) => hit.push(i ? [k, 1100, g - 122, 172, 122] : [k, 985, g - 122, 256, 122]));
    return { o, hit, g, home: [X(H.px), Y(H.pill)], soc: [BX, g - 120] };
  },
};

// ---------- Bild im Detail-Fenster: Auto und Speicher mit Füllstand, Tropfen und Flamme füllen sich
function bild(k, m, ring, c) {
  const v = clamp(ring ?? 0, 0, 100);
  const fuell = (d, [x, y, w, h]) => { const hh = (h * v) / 100; return `<clipPath id="fc"><path d="${d}"/></clipPath><path d="${d}" fill="#fff" fill-opacity=".12"/><rect x="${x}" y="${y + h - hh}" width="${w}" height="${hh}" fill="${c}" clip-path="url(#fc)"/><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3"/>`; };
  const wagen = () => (k === 'car2' ? ev2 : ev)(20, 42, 1) + (ring === null ? '' : R(20, 128, 200, 16, '#fff', 'opacity=".16" rx="8"') + R(20, 128, 2 * v, 16, c, 'rx="8"') + R(179, 124, 2, 24, '#fff'));
  return `<svg viewBox="0 0 240 156">${{ car: wagen, car2: wagen, battery: () => cabinet(78, 2, 84, 148, m),
    water: () => fuell('M120 4C120 4 68 66 68 100a52 50 0 0 0 104 0C172 66 120 4 120 4Z', [60, 4, 120, 146]),
    gas: () => fuell('M124 2C130 40 172 58 172 102a52 48 0 0 1-104 0C68 78 84 66 90 46 98 58 104 62 108 62 118 46 114 22 124 2Z', [60, 2, 120, 148]),
    grid: () => mast(120, 150, 146).replace(/^<path[^>]*>/, ''),
    solar: () => `<circle cx="188" cy="30" r="20" fill="#ffd447" opacity="${m.s > 1 ? 1 : 0.25}"/>${pvGrid((u, t) => [112 + (u * 2 - 1) * (62 + t * 40), 52 + t * 88], 4, 3)}${R(108, 140, 8, 12, '#8b98b3')}`,
    home: () => `<g transform="translate(8 14) scale(.2)">${H.body(m.has.solar)}</g>` }[k]()}</svg>`;
}

// ---------- Laufwerk: hängt sich an die Seite, zeichnet Himmel und Wetter und hört auf, sobald die Seite weg ist
let card = null, box = null, el = {}, raf = 0, last = 0, m = null, sig = {}, temp = null;
const put = (n, html) => { if (sig[n] !== html) { sig[n] = html; el[n].innerHTML = html; } };
const vars = (n, v) => { if (sig[n] !== v) { sig[n] = v; box.style.setProperty(n, v); } };
const stunde = (d) => d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600;
function wetter() {
  const w = card.S(card.cfg.weather), a = w?.attributes || {}, x = WX[w?.state] || WX.cloudy;
  for (const k of 'crsfgbw') goal[k] = x[k] || 0;
  if (isNum(a.cloud_coverage)) goal.c = a.cloud_coverage / 100;
  if (isNum(a.wind_speed)) goal.w = Number(a.wind_speed) * ({ 'm/s': 3.6, mph: 1.61, kn: 1.85 }[a.wind_speed_unit] || 1);
  const d = new Date(), doy = (d - new Date(d.getFullYear(), 0, 0)) / 864e5, s = card.S('sun.sun')?.attributes || {}, mo = d.getMonth();
  LAT = card._hass.config?.latitude ?? 54;
  SUN.dec = -23.44 * Math.cos((2 * Math.PI * (doy + 10)) / 365);
  if (s.next_noon) SUN.noon = stunde(new Date(s.next_noon));
  if (s.next_rising) SUN.rise = stunde(new Date(s.next_rising));
  if (s.next_setting) SUN.set = stunde(new Date(s.next_setting));
  const j = mo < 2 || mo > 10 ? 0 : mo < 5 || mo > 8 ? 1 : 2;
  EnKulisse.stand(card.cfg.energy, a.temperature, goal.s > 0.4); EnKulisse.farben(vars);
  if (!EnKulisse.an()) vars('--lawn', ['#8fae9c', '#8cc79a', '#7cb98c'][j]);
}
function size() {
  const k = Math.min(card._sw / 1280, (card._sh + 80) / 720), key = [card._sw, card._sh, card._scale].join();
  if (sig.size === key) return false;
  sig.size = key;
  Object.assign(V, { w: card._sw / k, h: card._sh / k }); V.x = (V.w - 1280) / 2; V.y = V.h - 720;
  box.style.width = card._sw + 'px'; box.style.height = card._sh + 'px';
  el.svg.setAttribute('viewBox', `${-V.x} ${-V.y} ${V.w} ${V.h}`);
  const q = clamp(card._scale * k, 0.6, 1.1); // Himmel und Wetter sind weich, mehr Auflösung kostet nur Leistung
  for (const n of ['back', 'front']) { const cv = el[n]; cv.width = Math.round(V.w * q); cv.height = Math.round(V.h * q); cv.getContext('2d').setTransform(q, 0, 0, q, V.x * q, V.y * q); }
  return true;
}
function malen(dt, ts) {
  const h = stunde(new Date()), e = elev(h), sc = !!m && m.design === 'scene', g = lage(m.cars.length > 1);
  for (const k of 'crsfgbw') now[k] = mixN(now[k], goal[k], dt < 0 ? 1 : 1 - Math.exp(-dt * 1.6));
  now.snow = dt < 0 ? (goal.s > 0.5 ? 1 : 0) : clamp(now.snow + (goal.s > 0.5 ? dt / 6 : goal.s > 0 ? (now.snow < 0.45 ? dt / 8 : -dt / 8) : -dt / 3), 0, 1);
  const day = clamp((e + 7) / 14, 0, 1), qz = (v, n) => Math.round(v * n) / n, t = Math.max(0, dt);
  vars('--snow', qz(now.snow, 25));
  vars('--lit', qz(clamp(Math.max((5 - e) / 8, (now.b + now.r + now.f) * 0.3), 0, 1) * (h > 23.4 || h < 5.4 ? 0.4 : 1), 20));
  // Tageslicht auf Haus und Landschaft: nachts blau abgedunkelt, bei Wolken matter
  const dim = 1 - 0.16 * now.c - 0.1 * Math.max(now.b, now.r), gy = 0.3 * now.c;
  const tn = EnKulisse.ton(), f = [0.27, 0.36, 0.62].map((n, r) => { const v = mixN(n, 1, day) * dim * tn[r]; return [0.3, 0.55, 0.15].map((l, k) => qz(v * (gy * l + (r === k ? 1 - gy : 0)), 50)).join(' ') + ' 0 0'; }).join(' ') + ' 0 0 0 1 0';
  if (sig.tone !== f) { sig.tone = f; el.tone.setAttribute('values', f); }
  drawBack(el.back.getContext('2d'), h, e, t, ts, sc);
  drawFront(el.front.getContext('2d'), e, t, ts, { ground: sc ? g.g : 740, chimney: sc && [g.X(H.chim[0]), g.Y(H.chim[1])], gas: m.has.gas ? m.ga || 0 : 0 });
}
const still = () => card.cfg.energy.motion === false;
function step(ts) {
  if (!box?.isConnected || !m || still()) { raf = 0; if (!box?.isConnected) box = null; return; }
  raf = requestAnimationFrame(step);
  if (ts - last < 38) return;
  const dt = Math.min(0.1, (ts - last) / 1000); last = ts;
  malen(dt, ts);
}
return {
  WX, szene, haus, bild, mini: (k, pv) => `<svg viewBox="0 -80 1200 770">${HAEUSER[k].body(pv)}</svg>`, pipe, massstab, gasW, wasserW, cabinet, defs: () => SDEF,
  sun: SUN,
  offset: () => V,
  after(c, model) {
    const b = c._main.querySelector('.env');
    if (!b) return;
    card = c; m = model;
    const neu = b !== box;
    if (neu) {
      box = b; sig = {};
      b.innerHTML = `<canvas class="ecb"></canvas><svg class="esv">${SDEF}<g class="ebd" filter="url(#tone)"></g><g class="exv" filter="url(#tone)"></g><g class="eli"></g><g class="exf"></g><g class="edy"></g><g class="ebn"></g></svg><canvas class="ecf"></canvas>`;
      const f = (s) => b.querySelector(s);
      el = { back: f(".ecb"), front: f(".ecf"), svg: f('.esv'), body: f(".ebd"), lights: f(".eli"), xv: f(".exv"), xf: f(".exf"), dyn: f(".edy"), bins: f(".ebn"), tone: f('#tone feColorMatrix') };
    }
    const g = size();
    const sc = m.design === 'scene', xm = EnWeihnacht.bauen(xmCfg(c), sc, { ...lage(m.cars.length > 1), cars: m.cars.length, two: m.cars.length > 1, H });
    wetter();
    put('xv', xm.vorn); put('xf', xm.fenster);
    el.back.style.filter = sc ? '' : 'brightness(.8)';
    put('body', sc ? szene.body(m) : ''); put('lights', sc ? szene.lights(m) : ''); put('dyn', sc ? szene.dyn(m) : '');
    put('bins', sc ? EnTonnen.bauen(c, lage(m.cars.length > 1).g, !!(m.has.solar || m.has.battery)) : '');
    if (neu || g || still()) malen(-1, performance.now());
    b.classList.toggle('still', still());
    if (!raf && !still()) { last = performance.now(); raf = requestAnimationFrame(step); }
  },
};
})();
