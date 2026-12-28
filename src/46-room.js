// ---------------------------------------------------------------- Raum-Fenster (Tipp auf einen Raum der Startseite)
// Zeigt Licht, Heizung und Geräte eines Raums. Geräte kommen aus dem gleichnamigen Bereich in Home Assistant,
// dazu rooms[].devices; mit rooms[].hide lassen sich einzelne ausblenden.
const ROOM_DOMAINS = ['light', 'media_player', 'vacuum', 'cover', 'fan', 'lock', 'humidifier', 'camera', 'climate', 'switch'];

function areaOf(c, id) {
  const e = c._hass.entities?.[id];
  return e ? e.area_id || c._hass.devices?.[e.device_id]?.area_id || null : null;
}
function roomArea(c, r) {
  if (r.area) return r.area;
  const n = String(r.name || '').toLowerCase();
  const list = Object.values(c._hass.areas || {});
  const a = list.find((x) => x.name.toLowerCase() === n) || (n.length > 2 && list.find((x) => x.name.toLowerCase().startsWith(n)));
  return a ? a.area_id : null;
}

function roomParts(c, r) {
  const area = roomArea(c, r);
  const here = (id) => !!area && areaOf(c, id) === area;
  const hide = new Set(r.hide);
  const heat = climateCards(c).map((k, i) => ({ k, i })).filter(({ k }) => !hide.has(k.climate) && (k.climate === r.climate || here(k.climate)));
  const now = c.cfg.now.map((o, i) => ({ o, i })).filter(({ o }) => o.entity && !['todo', 'calendar', 'ventilation'].includes(o.type) && !hide.has(o.entity) && here(o.entity));
  const used = new Set([...hide, ...c.allLights().map((l) => l.entity), ...climateCards(c).map((k) => k.climate),
    ...c.cfg.now.map((o) => o.entity), ...r.devices.map((d) => d.entity)]);
  const auto = [];
  if (area) {
    const ids = Object.keys(c._hass.entities || {}).filter((id) => ROOM_DOMAINS.includes(id.split('.')[0]) && here(id) && c._hass.states[id]);
    // Hauptgerät je Gerät: Nebenschalter (z. B. Station des Saugroboters, Lautsprecher der Kamera) weglassen
    const main = {};
    for (const id of ids) (main[c._hass.entities[id].device_id] ||= new Set()).add(id.split('.')[0]);
    const vac = new Set(ids.filter((id) => id.startsWith('vacuum.')).map((id) => c._hass.entities[id].platform)); // die Station ist oft ein eigenes Gerät
    for (const id of ids) {
      const e = c._hass.entities[id], dom = id.split('.')[0], m = (e.device_id && main[e.device_id]) || new Set();
      if (used.has(id) || e.hidden || e.entity_category) continue;
      if (dom === 'switch' && ['vacuum', 'media_player', 'camera', 'climate'].some((d) => m.has(d))) continue;
      if (dom === 'switch' && vac.has(e.platform)) continue;
      if (dom === 'media_player' && m.has('camera')) continue;
      auto.push(id);
    }
    auto.sort((x, y) => ROOM_DOMAINS.indexOf(x.split('.')[0]) - ROOM_DOMAINS.indexOf(y.split('.')[0]) || x.localeCompare(y));
  }
  const isCam = (id) => (id || '').startsWith('camera.');
  const camCfg = (id) => c.cfg.cameras.items.find((x) => x.entity === id) || { entity: id };
  return {
    heat, now,
    lights: [...r.lights.filter((l) => !hide.has(l.entity)), ...auto.filter((id) => id.startsWith('light.')).map((entity) => ({ entity }))],
    devices: [...r.devices.filter((d) => !isCam(d.entity)), ...auto.filter((id) => !id.startsWith('light.') && !isCam(id)).map((entity) => ({ entity }))],
    cams: [...r.devices.filter((d) => isCam(d.entity)), ...auto.filter(isCam).map(camCfg)],
  };
}

// „Wohnz. Terrasse“ heißt im Wohnzimmer nur „Terrasse“
const heatName = (c, k, r) => {
  const n = k.name || c.label({ entity: k.climate }), m = /^(\S+?)\.? (.+)$/.exec(n);
  return m && m[1].length > 2 && r.name.toLowerCase().startsWith(m[1].toLowerCase()) ? m[2] : n;
};
function roomHeat(c, { k, i }, single, r) {
  const st = c.S(k.climate), a = st?.attributes || {};
  const pend = c.ui.target?.[k.climate];
  const target = pend ?? (isNum(a.temperature) ? Number(a.temperature) : null);
  const cur = roomTemp(c, k);
  const na = !st || st.state === 'unavailable', off = st?.state === 'off';
  return `<div class="tile hs"><b data-act="info:${k.climate}">${single ? 'Heizung' : esc(heatName(c, k, r))}${cur !== null ? `<em>${nf(cur, 1)}°</em>` : ''}${!off && isHeating(c, k) ? ic('flame', 'fl') : ''}</b>
    ${na ? '<span class="hx">Nicht erreichbar</span>' : off ? `<span class="hx">Aus</span><button class="pw" data-act="climpower:${i}:on">${ic('power')}</button>`
      : `<button class="rb" data-act="temp:${i}:-1">${ic('minus')}</button><span class="set${pend !== undefined ? ' pend' : ''}">${target !== null ? nf(target, 1) + '°' : '–'}</span><button class="rb" data-act="temp:${i}:1">${ic('plus')}</button>`}</div>`;
}

function roomCam(c, o) {
  const u = camUrl(c, o);
  const act = c.cfg.pages.some((p) => p.id === 'cameras') ? 'nav:cameras' : 'info:' + o.entity;
  return `<div class="tile rcam" data-act="${act}">${u ? `<img src="${esc(u)}" alt="">` : ''}<b>${esc(c.label(o))}</b></div>`;
}

function roomSheet(c) {
  const r = c.ui.room == null ? null : c.cfg.rooms[c.ui.room];
  if (!r) return '<div id="sheet"></div>';
  const p = roomParts(c, r);
  // auch Geräte beobachten, die nicht in der Konfiguration stehen
  for (const o of [...p.lights, ...p.devices, ...p.cams]) if (o.entity && !c._watch.includes(o.entity)) c._watch.push(o.entity);
  const t = roomTemp(c, r), hum = c.num(r.humidity), wins = openWindows(c, r);
  const lights = p.lights.length ? `<div class="lg">${p.lights.map((l) => lightTile(c, l)).join('')}</div>` : '';
  const side = p.heat.map((h) => roomHeat(c, h, p.heat.length === 1, r)).join('')
    + p.now.map(({ o, i }) => nowItem(c, o, i)).join('')
    + p.devices.map((o) => nowItem(c, o, -1)).join('')
    + (p.cams.length ? `<div class="rcams">${p.cams.map((o) => roomCam(c, o)).join('')}</div>` : '');
  const two = lights && side;
  return `<div id="sheet" class="open${c.ui.roomOut ? ' out' : ''}"><div class="dim" data-act="roomclose"></div>
    <section class="sheet${two ? '' : ' one'}">
      <div class="shh"><b>${esc(r.name)}</b>${t !== null ? `<span>${nf(t, 1)}°</span>` : ''}${hum !== null ? `<span>${ic('drop')}${nf(hum, 0)} %</span>` : ''}${wins.length ? `<span class="wo">${ic('window')}offen</span>` : ''}
        <button class="rb" data-act="roomclose">${ic('x')}</button></div>
      <div class="shb">${lights ? `<div class="shc scroll">${lights}</div>` : ''}${side ? `<div class="shc scroll">${side}</div>` : ''}${lights || side ? '' : '<div class="empty">Diesem Raum sind noch keine Geräte zugeordnet.</div>'}</div>
    </section></div>`;
}

ACTIONS.room = (c, i) => {
  if (!c.cfg.rooms[+i]) return;
  clearTimeout(c._roomT);
  c.ui.roomOut = false;
  c.ui.room = +i;
  c.update(true);
};
ACTIONS.roomclose = (c) => {
  if (c.ui.room == null || c.ui.roomOut) return;
  c.ui.roomOut = true;
  c.update(true);
  clearTimeout(c._roomT);
  c._roomT = setTimeout(() => { c.ui.room = null; c.ui.roomOut = false; c.update(true); }, 170);
};
