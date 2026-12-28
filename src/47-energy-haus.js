// ---------------------------------------------------------------- Energie: weitere Hausdesigns
// energy.house: landhaus (steht in der Szene, Standard) | einfamilienhaus | klassisch | modern | stadthaus
// Maße wie beim Landhaus: Boden bei y 680, Maßstab 0,4. Zwischen x 260 und 980 muss Wand stehen, dort kommen die Leitungen an.
// w Fenster, li Lichtschein [x, y, r], hit [x, Breite] antippbar, pill Ort des Hauswerts, sol Beginn der Solarleitung (20/60 daneben), chim Rauch,
// xm Weihnachten: Ketten [x0, y0, x1, y1, Durchhang], bogen [x, y, Breite], sterne [x, y, r]
const HAUS_NAMEN = { landhaus: 'Landhaus', einfamilienhaus: 'Einfamilienhaus', klassisch: 'Klassisch', modern: 'Modern', stadthaus: 'Stadthaus' };
const EnHaus = ({ R, fen, bank, pvGrid }) => {
const grad = (id, a, b, quer) => `<linearGradient id="${id}" x1="0" y1="0" x2="${quer ? 1 : 0}" y2="${quer ? 0 : 1}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const schatten = (x, y, w, h, o = 0.2) => R(x, y, w, h, '#0d1a3a', `opacity="${o}"`);
const glanz = (l) => l.map(([x, y, w, h]) => { const b = Math.min(w, h * 1.3), k = b * 0.5; return `<path d="M${x + 9} ${y + h - 6}l${k}-${h - 12}h${b * 0.2}l-${k} ${h - 12}z" fill="#fff" opacity=".26"/>`; }).join('');
const H = (o) => ({ s: 0.4, cx: 599, base: 680, px: 600, ...o });

// ---------- Einfamilienhaus: weißer Putz, schlichtes Satteldach mit Dachfenstern, Terrassentür
const FA = [[190, 508, 130, 96, 1], [390, 508, 90, 96], [738, 508, 270, 150, 2]], FD = [[212, 214, 74, 100], [392, 214, 74, 100]];
const FR = 'M124 130H1076L1112 436H88Z', fx = (u, y) => 600 + u * (476 + ((y - 130) / 306) * 36);
const einfamilienhaus = H({ top: 126, hit: [84, 1032], pill: 432, sol: [1032, 246], chim: [545, 66],
  li: [[255, 556, 75], [435, 556, 65], [873, 580, 90], [249, 264, 50], [429, 264, 50]],
  xm: { ketten: [[90, 446, 1110, 446]], bogen: [255, 596, 90], sterne: [[435, 552, 24], [783, 560, 24]] },
  win: (f) => FA.map(([x, y, w, h, t]) => fen(x, y, w, h, '#59616f', f, t)).join('') + FD.map(([x, y, w, h]) => fen(x, y, w, h, '#3a3432', f)).join(''),
  body: (pv) => `<defs>${grad('efw', '#fefefd', '#dcdfe4')}${grad('efd', '#80604f', '#5d4336')}${grad('efh', '#c08a5a', '#99663d')}</defs>
    ${R(524, 70, 42, 74, '#7a5344')}${R(518, 64, 54, 10, '#4b362c', 'rx="3"')}<rect class="snw" x="518" y="56" width="54" height="11" rx="5"/>
    ${R(130, 420, 940, 260, 'url(#efw)')}${R(130, 658, 940, 22, '#8d929c')}${schatten(130, 440, 940, 18)}
    <path d="${FR}" fill="url(#efd)"/><path d="${Array.from({ length: 12 }, (_, i) => 153 + i * 23.5).map((y) => `M${fx(-1, y).toFixed(0)} ${y}H${fx(1, y).toFixed(0)}`).join('')}${Array.from({ length: 29 }, (_, i) => -0.933 + i * 0.0667).map((u) => `M${fx(u, 130).toFixed(0)} 130L${fx(u, 436).toFixed(0)} 436`).join('')}" stroke="#fff" stroke-opacity=".08" stroke-width="2.2" fill="none"/><path class="reif" d="${FR}"/>
    ${pv ? pvGrid((u, v) => { const y = 168 + v * 172; return [fx(0.06 + u * 0.84, y), y]; }, 6, 2) : ''}<path class="snw nur" d="${FR}"/>
    <path d="M124 130L88 436M1076 130L1112 436" stroke="#f4f5f7" stroke-width="8"/>${R(118, 124, 964, 10, '#4b362c', 'rx="4"')}${R(80, 432, 1040, 11, '#f4f5f7', 'rx="4"')}${R(1050, 443, 8, 215, '#c3c8d1')}
    ${einfamilienhaus.win('url(#gl)')}${bank(190, 608, 130)}${bank(390, 608, 90)}
    ${R(538, 500, 146, 158, 'url(#efh)')}<path d="M650 500V658M662 500V658M674 500V658" stroke="#5e3a1f" stroke-opacity=".38" stroke-width="2.4"/>${R(546, 508, 94, 150, '#3d4756')}${R(560, 524, 18, 118, 'url(#gl)', 'rx="2"')}${R(624, 560, 6, 48, '#e7ecf5', 'rx="3"')}
    ${R(522, 488, 178, 11, '#3d4756', 'rx="2"')}<rect class="snw" x="522" y="480" width="178" height="10" rx="4"/>${schatten(538, 499, 146, 8)}
    <path d="M530 658H692L702 680H520Z" fill="#c9cdd5"/><path d="M724 658H1022L1036 680H710Z" fill="#c2a27e"/><path d="M718 668H1029" stroke="#8b6c4b" stroke-width="2.4"/>
    ${glanz([...FA, ...FD])}${EnKulisse.zapfen(88, 1112, 443)}` });

// ---------- Klassisch: Putz, rotes Ziegeldach, Giebel in der Mitte, Fensterläden
const KL = [172, 330, 770, 928].flatMap((x) => [[x, 332, 90, 88, 1], [x, 524, 90, 96, 1]]);
const KG = [[520, 330, 68, 88], [612, 330, 68, 88]];
const kx = (u, y) => 600 + u * (390 + ((y - 70) / 240) * 130), kf = (a, b) => (u, v) => { const y = 112 + v * 156; return [kx(a + (b - a) * u, y), y]; };
const KD = 'M210 70H990L1120 310H80Z';
const klassisch = H({ top: 66, hit: [80, 1040], pill: 470, sol: [1006, 245], chim: [835, 14],
  li: [[296, 376, 65], [296, 572, 75], [600, 374, 70], [894, 376, 65], [894, 572, 75]],
  xm: { ketten: [[84, 320, 474, 320], [726, 320, 1116, 320], [474, 312, 600, 158, 2], [600, 158, 726, 312, 2]], bogen: [973, 612, 62], sterne: [[554, 372, 21], [646, 372, 21]] },
  win: (f) => [...KL, ...KG].map(([x, y, w, h, t]) => fen(x, y, w, h, '#fffdf8', f, t)).join('') + `<circle cx="600" cy="244" r="20" fill="${f}" stroke="#fffdf8" stroke-width="5"/>`,
  body: (pv) => `<defs>${grad('klw', '#fdf6e6', '#e6d6b8')}${grad('kld', '#c4614a', '#93402f')}</defs>
    ${R(812, 18, 46, 74, '#a5533f')}${R(806, 12, 58, 10, '#7f3b2c', 'rx="3"')}<rect class="snw" x="806" y="4" width="58" height="11" rx="5"/>
    ${R(130, 300, 940, 380, 'url(#klw)')}${R(130, 656, 940, 24, '#a99c88')}${schatten(130, 314, 940, 20)}
    <path d="${KD}" fill="url(#kld)"/><path d="${[94, 118, 142, 166, 190, 214, 238, 262, 286].map((y) => `M${kx(-1, y).toFixed(0)} ${y}H${kx(1, y).toFixed(0)}`).join('')}${Array.from({ length: 23 }, (_, i) => -0.92 + i * 0.0836).map((u) => `M${kx(u, 70).toFixed(0)} 70L${kx(u, 310).toFixed(0)} 310`).join('')}" stroke="#4d1c12" stroke-opacity=".2" stroke-width="2.2" fill="none"/><path class="reif" d="${KD}"/>
    ${pv ? pvGrid(kf(-0.88, -0.36), 3, 2) + pvGrid(kf(0.36, 0.88), 3, 2) : ''}<path class="snw nur" d="${KD}"/>
    ${R(202, 64, 796, 10, '#7f3b2c', 'rx="4"')}${R(74, 306, 1052, 11, '#fffdf8', 'rx="4"')}
    <path d="M470 326L600 166 730 326Z" fill="#4d1c12" opacity=".28"/><path d="M490 456V304L600 170 710 304V456Z" fill="url(#klw)"/><path d="M490 334V304L600 170 710 304V334L600 200Z" fill="#0d1a3a" opacity=".14"/>
    <path d="M600 148L738 316 722 328 600 178 478 328 462 316Z" fill="#a34a37"/><path class="snw" d="M600 144L738 312 726 318 600 164 474 318 462 312Z"/>
    ${klassisch.win('url(#gl)')}${KL.map(([x, y, w, h]) => [x - 30, x + w + 4].map((a) => R(a, y - 2, 26, h + 4, '#4f7f78', 'rx="2"') + `<path d="${Array.from({ length: 7 }, (_, i) => `M${a + 5} ${y + 10 + i * ((h - 18) / 6)}h16`).join('')}" stroke="#2f5650" stroke-width="2.4"/>`).join('') + R(x - 5, y + h + 3, w + 10, 7, '#fffdf8', 'rx="2"')).join('')}${bank(520, 421, 160)}
    ${R(542, 522, 116, 136, '#fffdf8', 'rx="3"')}${R(551, 531, 98, 127, '#3f6f69')}${R(566, 545, 68, 40, 'url(#gl)', 'rx="3"')}${R(566, 598, 68, 46, '#356059', 'rx="3"')}<circle cx="640" cy="594" r="4" fill="#f1d58a"/><path d="M532 656H668L678 680H522Z" fill="#cfc6b6"/><path d="M527 668H673" stroke="#a99c88" stroke-width="3"/>
    ${glanz([...KL, ...KG])}${EnKulisse.zapfen(80, 462, 317)}${EnKulisse.zapfen(738, 1120, 317)}` });

// ---------- Modern: zwei versetzte Kuben, Flachdach, Holz und viel Glas
const MO = [[366, 270, 230, 118, 2], [908, 270, 140, 118, 1], [452, 500, 380, 158, 3], [168, 520, 200, 76, 1]];
const modern = H({ top: 160, hit: [96, 1014], pill: 446, sol: [1022, 246], chim: [340, 152],
  li: [[481, 330, 85], [978, 330, 70], [642, 560, 85], [268, 558, 62]],
  xm: { ketten: [[306, 240, 1104, 240], [100, 448, 296, 448]], bogen: [268, 586, 100], sterne: [[424, 326, 24], [538, 326, 24]] },
  win: (f) => MO.map(([x, y, w, h, t]) => fen(x, y, w, h, '#2b3447', f, t)).join(''),
  body: (pv) => `<defs>${grad('mow', '#fbfcff', '#d6dfec')}${grad('moa', '#56627a', '#3d475c')}${grad('moh', '#c08a5a', '#99663d')}</defs>
    ${R(332, 160, 17, 66, '#a9b4c6')}${R(326, 154, 29, 9, '#7f8ba1', 'rx="3"')}<rect class="snw" x="326" y="147" width="29" height="9" rx="4"/>
    ${pv ? Array.from({ length: 6 }, (_, i) => { const x = 392 + i * 106; return `<path d="M${x + 12} 206V224M${x + 82} 206V224" stroke="#7f8ba1" stroke-width="4"/>` + pvGrid((u, v) => [x + u * 94 + (1 - v) * 7, 164 + v * 46], 2, 1); }).join('') + '<path class="snw nur" d="M396 160H1026V169H396Z"/>' : ''}
    ${R(110, 440, 890, 240, 'url(#moa)')}${R(110, 660, 890, 20, '#2b3447')}${schatten(300, 440, 700, 34, 0.32)}
    ${R(300, 226, 800, 214, 'url(#mow)')}${R(300, 226, 10, 214, '#fff')}${R(626, 256, 252, 184, 'url(#moh)')}<path d="${Array.from({ length: 13 }, (_, i) => `M${645 + i * 18} 256V440`).join('')}" stroke="#5e3a1f" stroke-opacity=".38" stroke-width="2.6"/>
    ${R(292, 222, 816, 14, '#2b3447', 'rx="3"')}<rect class="snw" x="292" y="213" width="816" height="12" rx="5"/>${R(300, 432, 800, 10, '#b3c0d4')}
    ${R(100, 436, 200, 10, '#2b3447', 'rx="2"')}<rect class="snw" x="100" y="428" width="200" height="10" rx="4"/>${R(112, 374, 184, 60, '#a9d2f5', 'opacity=".42"')}<path d="M110 374H298M112 374V438M204 374V438" stroke="#2b3447" stroke-width="5"/>
    ${R(1080, 440, 9, 240, '#2b3447')}${modern.win('url(#gl)')}
    ${R(872, 496, 100, 164, '#2b3447')}${R(880, 504, 84, 156, 'url(#moh)')}${R(892, 518, 14, 128, 'url(#gl)', 'rx="2"')}${R(944, 562, 6, 48, '#e7ecf5', 'rx="3"')}
    <path d="M438 660H984L996 680H426Z" fill="#c9d2e2"/>${glanz(MO)}${EnKulisse.zapfen(310, 1100, 236)}${EnKulisse.zapfen(104, 290, 446)}` });

// ---------- Stadthaus: Klinker, drei Etagen, Mansarddach mit Gauben
const SX = [270, 420, 570, 720, 870], SF = SX.flatMap((x) => [[x, 214, 90, 104, 1], [x, 368, 90, 104, 1]]), SE = [[270, 536, 240, 96, 2], [720, 536, 240, 96, 2]], SG = [345, 615, 885].map((x) => [x - 32, 62, 64, 72]);
const SD = 'M276 26H954L1000 164H230Z';
const stadthaus = H({ top: -20, hit: [225, 780], px: 615, pill: 170, sol: [930, 66], chim: [327, -56],
  li: [[390, 266, 85], [840, 266, 85], [615, 420, 85], [390, 582, 90], [840, 582, 90], [615, 100, 60]],
  xm: { ketten: [[228, 180, 1002, 180], [244, 512, 986, 512]], bogen: [390, 624, 110], sterne: [[345, 98, 19], [885, 98, 19]] },
  win: (f) => [...SF, ...SE].map(([x, y, w, h, t]) => fen(x, y, w, h, '#f7f3ea', f, t)).join('') + SG.map(([x, y, w, h]) => fen(x, y, w, h, '#f7f3ea', f, 1)).join('')
    + [420, 720].flatMap((x) => [214, 368].map((y) => `<path d="M${x - 8} ${y + 62}h106M${x - 8} ${y + 106}h106${Array.from({ length: 9 }, (_, i) => `M${x - 7 + i * 13} ${y + 62}v44`).join('')}" stroke="#28334f" stroke-width="3.4" fill="none"/>`)).join(''),
  body: (pv) => `<defs>${grad('stk', '#c27058', '#9c4f3d')}${grad('sts', '#f3eee3', '#d3cab9')}${grad('std', '#566382', '#3b4763')}</defs>
    ${R(302, -50, 50, 90, '#a5583f')}${R(295, -56, 64, 11, '#7d3f2d', 'rx="3"')}<rect class="snw" x="295" y="-64" width="64" height="11" rx="5"/>
    ${pv ? pvGrid((u, v) => [400 + u * 510 + (1 - v) * 10, -20 + v * 42], 7, 1) + '<path d="M420 20V30M650 20V30M890 20V30" stroke="#7f8ba1" stroke-width="5"/><path class="snw nur" d="M410-24H920V-15H410Z"/>' : ''}
    ${R(240, 160, 750, 360, 'url(#stk)')}<path d="${Array.from({ length: 21 }, (_, i) => `M240 ${184 + i * 16}H990`).join('')}" stroke="#f3d9c8" stroke-opacity=".17" stroke-width="2"/><path d="${Array.from({ length: 21 }, (_, i) => Array.from({ length: 19 }, (_, j) => `M${254 + j * 40 + (i % 2) * 20} ${184 + i * 16}v-16`).join('')).join('')}" stroke="#f3d9c8" stroke-opacity=".12" stroke-width="2"/>
    ${R(240, 512, 750, 168, 'url(#sts)')}${R(240, 656, 750, 24, '#8d8779')}${R(232, 506, 766, 13, '#f7f3ea', 'rx="3"')}${schatten(240, 519, 750, 8, 0.15)}${R(236, 342, 758, 8, '#e9dccb')}
    <path d="${SD}" fill="url(#std)"/><path d="M269 49H962M261 72H969M253 95H977M246 118H985M238 141H992" stroke="#fff" stroke-opacity=".09" stroke-width="2.2"/><path class="snw" d="${SD}"/>${R(268, 20, 694, 10, '#28334f', 'rx="4"')}
    ${SG.map(([x, y, w, h]) => R(x - 11, y - 8, w + 22, h + 24, '#e9e2d3') + `<path d="M${x - 20} ${y - 6}Q${x + w / 2} ${y - 46} ${x + w + 20} ${y - 6}Z" fill="#3b4763"/><path class="snw" d="M${x - 20} ${y - 6}Q${x + w / 2} ${y - 46} ${x + w + 20} ${y - 6}Q${x + w / 2} ${y - 28} ${x - 20} ${y - 6}Z"/>`).join('')}
    ${R(224, 158, 782, 18, '#f7f3ea', 'rx="3"')}${schatten(240, 176, 750, 14)}
    ${SF.map(([x, y, w, h]) => R(x - 9, y - 16, w + 18, 14, '#efe6d6', 'rx="2"') + R(x - 9, y + h + 2, w + 18, 9, '#f7f3ea', 'rx="2"')).join('')}${stadthaus.win('url(#gl)')}
    <path d="M558 658V566Q558 530 615 530T672 566V658Z" fill="#f7f3ea"/><path d="M570 658V570Q570 542 615 542T660 570V658Z" fill="#2f4f5e"/><path d="M578 580V573Q580 551 611 550V580ZM652 580V573Q650 551 619 550V580Z" fill="url(#gl)"/><path d="M615 584V658" stroke="#1d3540" stroke-width="3"/><circle cx="607" cy="618" r="3.5" fill="#f1d58a"/><circle cx="623" cy="618" r="3.5" fill="#f1d58a"/><path d="M550 658H680L690 680H540Z" fill="#c4bdae"/>
    ${bank(270, 635, 240)}${bank(720, 635, 240)}${glanz([...SF, ...SE])}${EnKulisse.zapfen(228, 1002, 176)}` });
return { einfamilienhaus, klassisch, modern, stadthaus };
};
