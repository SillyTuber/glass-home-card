// ---------------------------------------------------------------- Energie: Kulisse nach Jahreszeit und Wetter
// Landschaft, Licht und Luft auf der Energie-Seite; energy.season: false schaltet sie ab.
// Jahreszeit aus dem Datum (gleitender Übergang), Reif und Eis aus der Temperatur der weather-Entität.
const EnKulisse = (() => {
const START = [335, 60, 152, 244]; // Tag im Jahr: Winter, Frühling, Sommer, Herbst
const Z = { w: [1, 0, 0, 0], frost: 0, k: 1.7, an: false };
const hx = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mix = (l) => { const c = [0, 0, 0]; l.forEach((h, i) => hx(h).forEach((v, j) => (c[j] += v * Z.w[i]))); return c.map(Math.round); };
const css = (c, a = 1) => `rgba(${c.join()},${a})`;
let sd = 11; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;

function stand(cfg, temp, schnee) {
  const d = new Date(), t = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5);
  const s = START.map((b) => clamp(((((t - b + 182) % 365) + 365) % 365 - 182 + 10) / 20, 0, 1));
  Z.w = s.map((v, i) => v * (1 - s[(i + 1) % 4])); const n = Z.w.reduce((a, b) => a + b, 0) || 1; Z.w = Z.w.map((v) => v / n);
  Z.frost = Math.max(isNum(temp) ? clamp((3 - temp) / 6, 0, 1) : 0, schnee ? 0.5 : 0);
  Z.an = cfg.season !== false; Z.kreise = cfg.design === 'circles'; Z.k = Z.kreise ? 0.35 : 1.7; // hinter den Kreisen ruhiger
  return Z;
}
// Farben für Hügel und Rasen, Reif auf allem, worauf auch Schnee läge
function farben(vars) {
  const on = Z.an, v = (n, l) => vars(n, on ? css(mix(l)) : '');
  if (on) vars('--lawn', css(mix(['#93a99d', '#93cf8b', '#6fb274', '#a9b276'])));
  v('--h1a', ['#b4c8e0', '#a9cde0', '#a5c8e0', '#b9c1cf']); v('--h1b', ['#9db5d2', '#93bfc9', '#8bb6c8', '#aeb0b2']);
  v('--h2a', ['#8ea9c0', '#86baa6', '#74a98d', '#b0a78c']); v('--h2b', ['#7c98b0', '#74a994', '#629a7e', '#9c9878']);
  const q = (x) => String(Math.round(x * 20) / 20);
  vars('--rime', on ? q(Math.min(0.6, Z.frost * 0.28 * Z.k)) : '0'); vars('--ice', on ? q(clamp((Z.frost - 0.35) * 2, 0, 1)) : '0');
  Z.w.forEach((x, i) => vars('--js' + i, on ? q(i ? x : Z.frost) : '0'));
}
// Kleines am Boden: Reifgras, Blüten, Gras mit Blumen, Laub
const BODEN = (() => {
  const viel = (n, f) => Array.from({ length: n }, (_, i) => f(20 + ((i + rnd() * 0.9) / n) * 1240, rnd() * 7 - 1, i)).join('');
  const halm = (x, y, h, c) => { const n = (v) => v.toFixed(1); return `<path d="M${n(x - 1.6)} ${n(y)}q-.2-${n(h * 0.5)}-1.8-${n(h * 0.75)}M${n(x)} ${n(y)}q0-${n(h * 0.6)} .7-${n(h)}M${n(x + 1.8)} ${n(y)}q.2-${n(h * 0.4)} 1.9-${n(h * 0.65)}" stroke="${c}" stroke-width="1" stroke-linecap="round" fill="none"/>`; };
  const punkt = (x, y, r, c) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c}"/>`;
  return [viel(90, (x, y) => halm(x, y + 1, 4 + rnd() * 4, '#eaf4ff')),
    viel(54, (x, y, i) => halm(x, y + 2, 5, '#6fb56c') + punkt(x, y - 4, 1.9, ['#fff', '#ffd9e8', '#ffe68a'][i % 3])),
    viel(60, (x, y, i) => halm(x, y + 2, 5 + rnd() * 5, '#569a60') + (i % 4 ? '' : punkt(x, y - 6, 2, i % 8 ? '#fff3b8' : '#f58a78'))),
    viel(70, (x, y, i) => `<ellipse cx="${x.toFixed(1)}" cy="${(y + 1).toFixed(1)}" rx="3.6" ry="1.7" fill="${['#d98a45', '#c56a3c', '#e0b152', '#a9743f'][i % 4]}" transform="rotate(${Math.round(rnd() * 80 - 40)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`)];
})();
const boden = (g) => BODEN.map((s, i) => `<g transform="translate(0 ${g})" style="opacity:var(--js${i},0)">${s}</g>`).join('');
// Eiszapfen an einer Dachrinne (Maße des Hauses)
const zapfen = (x0, x1, y) => { let s = ''; for (let x = x0 + 8; x < x1 - 8; x += 13 + rnd() * 26) { const h = 9 + rnd() * 21; s += `M${x.toFixed(0)} ${y}h8l-4 ${h.toFixed(0)}z`; } return `<path class="eis" d="${s}"/>`; };
const EIS = zapfen(36, 392, 506) + zapfen(404, 1162, 428) + zapfen(482, 746, 192);

// Leichte Färbung des Tageslichts auf Haus und Landschaft (Rot, Grün, Blau)
const ton = () => (Z.an ? [0, 1, 2].map((c) => 1 + [[-0.07, -0.01, 0.05], [0, 0.02, 0], [0.04, 0.01, -0.05], [0.05, 0, -0.07]].reduce((n, s, i) => n + s[c] * Z.w[i], 0) * Z.k) : [1, 1, 1]);

// ---------- Licht und Luft
const FUNKEL = Array.from({ length: 46 }, () => [rnd() * 1280, 130 + rnd() * 350, rnd() * 6.3, 0.7 + rnd() * 0.9]);
const FLUG = Array.from({ length: 16 }, () => ({ x: rnd() * 1280, y: 90 + rnd() * 380, p: rnd() * 6.3, z: 0.7 + rnd() * 0.6 }));
function himmel(g, V, day) {
  if (!Z.an) return;
  const c = css(mix(['#bfe0ff', '#ffe3ec', '#fff0b8', '#ffc27a'])).replace(',1)', ''), a = [0.2, 0.17, 0.2, 0.22].reduce((n, x, i) => n + x * Z.w[i], 0) * Z.k * (0.25 + 0.75 * day);
  const q = g.createLinearGradient(0, 60, 0, 470); q.addColorStop(0, c + ',0)'); q.addColorStop(1, `${c},${Math.min(0.6, a * 1.7)})`); g.fillStyle = q; g.fillRect(-V.x, -V.y, V.w, V.h);
}
function luft(g, V, now, day, dt, ts, GY, soft) {
  if (!Z.an) return;
  const dry = clamp(1 - Math.max(now.r, now.s, now.g, now.b) * 2, 0, 1), [wi, fr, so, he] = Z.w;
  // Bodendunst: im Winter und Herbst, bei Frost dichter
  const du = Math.min(0.5, (0.12 * wi + 0.17 * he + 0.14 * Z.frost) * Z.k) * (0.4 + 0.6 * day) * (1 - now.f);
  if (du > 0.01 && !Z.kreise) { g.save(); g.beginPath(); g.rect(-V.x, -V.y, V.w, V.y + GY + 8); g.clip(); for (let i = 0; i < 5; i++) { g.globalAlpha = du; g.drawImage(soft, ((i * 430 + ts * 0.006 * (1 + (i % 2) * 0.5)) % 2150) - 800, GY - 85 + (i % 3) * 14, 800, 150); } g.restore(); }
  if (dry <= 0) { g.globalAlpha = 1; return; }
  if (Z.frost > 0.1) { g.fillStyle = '#fff'; for (const [x, y, p, z] of FUNKEL) { const a = Math.max(0, Math.sin(ts / 700 + p * 5)) ** 6; if (a < 0.03) continue; const r = 3.4 * z; g.globalAlpha = Math.min(1, a * Z.frost * dry * 0.75 * Z.k); g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r * 0.22, y); g.lineTo(x, y + r); g.lineTo(x - r * 0.22, y); g.moveTo(x - r, y); g.lineTo(x, y + r * 0.22); g.lineTo(x + r, y); g.lineTo(x, y - r * 0.22); g.fill(); } }
  FLUG.forEach((p, i) => { // Blütenblätter, Pollen oder Glühwürmchen, Laub
    p.p += dt * 1.3; p.x += dt * (9 + now.w * 1.1) * p.z; p.y += dt * (so > 0.5 ? Math.sin(p.p) * 9 : 15 * p.z + Math.sin(p.p) * 14);
    if (p.x > 1300) { p.x = -20; p.y = 60 + Math.random() * 380; } if (p.y > GY + 4) { p.y = 40 + Math.random() * 120; p.x = Math.random() * 1280; }
    if (so > 0.1) {
      const nacht = 1 - day; if (nacht > 0.6) { const y = GY - 8 - ((p.y * 0.37) % 105), a = Math.max(0, Math.sin(ts / 1100 + p.p + i)) ** 2 * so * dry * 0.9; g.globalAlpha = a * 0.5; g.drawImage(soft, p.x - 9, y - 9, 18, 18); g.globalAlpha = a; g.fillStyle = '#eaff8c'; g.beginPath(); g.arc(p.x, y, 1.8, 0, 7); g.fill(); }
      else { g.globalAlpha = 0.5 * so * day * dry; g.fillStyle = '#fff8d8'; g.beginPath(); g.arc(p.x, p.y, 1.5 * p.z, 0, 7); g.fill(); }
    }
    if (fr > 0.1 && i < 12) { g.save(); g.translate(p.x, p.y); g.rotate(p.p); g.scale(1, 0.55 + 0.4 * Math.sin(p.p * 1.7)); g.globalAlpha = 0.8 * fr * dry * (0.4 + 0.6 * day); g.fillStyle = i % 3 ? '#ffd3e2' : '#fff'; g.beginPath(); g.ellipse(0, 0, 4 * p.z, 2.6 * p.z, 0, 0, 7); g.fill(); g.restore(); }
    if (he > 0.1 && i < 9) { g.globalAlpha = 0.85 * he * dry * (0.4 + 0.6 * day); blatt(g, p.x, p.y, p.p, 11 * p.z, ['#dd8f46', '#c96c3c', '#e2b455'][i % 3]); }
  });
  g.globalAlpha = 1;
}
function blatt(g, x, y, r, l, c, rippe = true) {
  g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = c; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * 0.45, -l * 0.42, l, 0); g.quadraticCurveTo(l * 0.45, l * 0.42, 0, 0); g.fill();
  if (rippe) { g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = l * 0.035; g.beginPath(); g.moveTo(0, 0); g.lineTo(l * 0.88, 0); g.stroke(); } g.restore();
}
return { stand, farben, boden, EIS, zapfen, ton, himmel, luft, an: () => Z.an };
})();
