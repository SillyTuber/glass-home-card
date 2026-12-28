// ---------------------------------------------------------------- Seite: Kameras
function camUrl(c, o) {
  if (o.image) return c.url(o.image);
  const s = c.S(o.entity);
  if (!s || s.demo || s.state === 'unavailable') return o.demo_image || null;
  const dom = o.entity.split('.')[0];
  const u = dom === 'camera' && s.attributes.access_token ? `/api/camera_proxy/${o.entity}?token=${s.attributes.access_token}` : s.attributes.entity_picture;
  if (!u) return null;
  const bucket = Math.floor(Date.now() / (Math.max(2, c.cfg.cameras.refresh) * 1000));
  return c.url(u) + (u.includes('?') ? '&' : '?') + '_t=' + bucket;
}

// Live-Bild: true/auto = echter Stream von Home Assistant (WebRTC/HLS), sonst MJPEG; 'mjpeg' erzwingt MJPEG; false = nur Standbilder
function camLive(c, o) {
  const m = o.live ?? c.cfg.cameras.live ?? true;
  const s = c._hass.states[o.entity];
  if (!m || o.image || !s || s.state === 'unavailable' || !(o.entity || '').startsWith('camera.')) return null;
  return m === 'mjpeg' ? 'mjpeg' : 'stream';
}
// Baustein „ha-camera-stream“ von Home Assistant nachladen (steckt in der Bild-Karte)
let camStreamReady = null;
function camStreamEl(c, entity) {
  if (customElements.get('ha-camera-stream')) return Promise.resolve(true);
  if (!camStreamReady) {
    camStreamReady = (async () => {
      try {
        const h = await window.loadCardHelpers?.();
        if (!h) return false;
        h.createCardElement({ type: 'picture-entity', entity, camera_view: 'live', show_name: false, show_state: false });
        await Promise.race([customElements.whenDefined('ha-camera-stream'), new Promise((r) => setTimeout(r, 8000))]);
      } catch (e) { /* dann eben MJPEG */ }
      return !!customElements.get('ha-camera-stream');
    })();
    camStreamReady.then((ok) => { if (!ok) setTimeout(() => { camStreamReady = null; }, 60000); });
  }
  return camStreamReady;
}
// Sucht ein Element auch in verschachtelten Schatten-Bäumen (das Video sitzt tief im HA-Baustein)
function deepFind(root, sel, depth = 0) {
  if (!root || depth > 5) return null;
  const hit = root.querySelector(sel);
  if (hit) return hit;
  for (const n of root.querySelectorAll('*')) if (n.shadowRoot) { const r = deepFind(n.shadowRoot, sel, depth + 1); if (r) return r; }
  return null;
}
// Video bzw. Bild des HA-Bausteins auf die ganze Kachel ziehen (wie object-fit: cover)
function camFill(media, host) {
  if (media._ghFill) return;
  media._ghFill = true;
  media.style.cssText += ';width:100%;height:100%;max-height:none;object-fit:cover;display:block;background:none';
  for (let n = media; n && n !== host;) {
    n = n.parentNode instanceof ShadowRoot ? n.parentNode.host : n.parentNode;
    if (n && n !== host && n.style) n.style.cssText += ';display:block;width:100%;height:100%;max-height:none';
  }
}
function camVisible(c, el) {
  const tile = el.parentElement, m = c._main;
  const top = tile.offsetTop - m.scrollTop;
  return top < m.clientHeight + 60 && top + tile.offsetHeight > -60;
}
// Pflegt das Live-Bild einer Kachel; liefert true, solange wirklich Bilder laufen
function camStream(c, el, i, o) {
  const mode = camLive(c, o);
  const clear = () => { if (el.firstChild) el.textContent = ''; el._kind = null; delete el.dataset.on; };
  if (!mode || !camVisible(c, el)) { clear(); return false; }
  const s = c._hass.states[o.entity];
  let kind = mode;
  if (kind === 'stream' && !el._noStream && !customElements.get('ha-camera-stream')) {
    if (camStreamReady === null || !el._asked) { el._asked = true; camStreamEl(c, o.entity).then((ok) => { if (!ok) el._noStream = true; c.update(); }); }
    return false;
  }
  if (el._noStream) kind = 'mjpeg';
  if (kind === 'stream') {
    if (el._kind !== 'stream') {
      clear();
      const v = document.createElement('ha-camera-stream');
      v.muted = true; v.controls = false; v.fitMode = 'cover';
      el.appendChild(v);
      el._kind = 'stream'; el._t0 = Date.now();
    }
    const v = el.firstChild;
    if (v.hass !== c._hass) v.hass = c._hass;
    if (v.stateObj !== s) v.stateObj = s;
    const media = deepFind(v.shadowRoot, 'video') || deepFind(v.shadowRoot, 'img');
    let ok = false;
    if (media) {
      camFill(media, v);
      ok = media.tagName === 'VIDEO' ? media.readyState >= 2 && !media.paused : media.naturalWidth > 0;
      if (media.tagName === 'VIDEO' && media.paused && media.readyState >= 2) { media.muted = true; media.play?.().catch(() => {}); }
    }
    if (ok) { el.dataset.on = '1'; el._t0 = Date.now(); }
    else if (Date.now() - el._t0 > 25000) { el._noStream = true; clear(); c.update(); } // kommt kein Stream zustande: MJPEG
    return ok;
  }
  // MJPEG: läuft in jedem Browser, auch in der Vorschau
  if (el._kind === 'fail') { if (Date.now() - el._t0 < 60000) return false; el._kind = null; }
  if (el._kind !== 'mjpeg') {
    clear();
    if (!s.attributes.access_token) return false;
    const img = new Image();
    img.alt = '';
    img.onload = () => { img._ok = true; el.dataset.on = '1'; c.update(); };
    img.onerror = () => { el.textContent = ''; delete el.dataset.on; el._kind = 'fail'; el._t0 = Date.now(); c.update(); };
    img.src = c.url(`/api/camera_proxy_stream/${o.entity}?token=${s.attributes.access_token}`);
    el.appendChild(img);
    el._kind = 'mjpeg';
  }
  return !!el.firstChild?._ok;
}

function camTile(c, o, i) {
  const s = c.S(o.entity);
  const dom = (o.entity || '').split('.')[0];
  const off = !s || s.state === 'unavailable';
  // Unter dem Namen steht nur etwas, wenn in der Konfiguration ein eigener Text (sub) hinterlegt ist
  const sub = o.sub || '', icon = o.sub_icon || 'camera';
  const person = c.S(o.person);
  const motionNow = arr(o.motion).some((id) => c.S(id)?.state === 'on');
  const bat = c.num(o.battery);
  const moving = person?.state === 'on' || motionNow;
  // „LIVE“ nur, solange wirklich frische Bilder ankommen: das letzte Bild wurde vor Kurzem erfolgreich geladen
  const okAt = c.ui.camOk?.[i] || 0;
  const live = dom === 'camera' && !off && !o.image && Date.now() - okAt < Math.max(2, c.cfg.cameras.refresh) * 2500 + 5000;
  const badge = off && s ? `<div class="cb warn">${ic('eye-off')}</div>` : bat !== null ? `<div class="cb${bat < 20 ? ' warn' : ''}">${ic('battery')}</div>` : o.private && c.on(o.private) ? `<div class="cb">${ic('eye-off')}</div>` : '';
  return `<div class="cam tap" ${c.in()} data-act="info:${o.entity}">
    <div class="ph">${ic('camera')}</div>
    <div class="imgs" data-cam="${i}" data-js data-opaque></div><div class="vid" data-vid="${i}" data-js data-opaque></div>
    ${live ? `<div class="live${moving ? ' mv' : ''}"><i></i>LIVE</div>` : ''}${badge}
    <div class="ci"><b>${esc(c.label(o))}</b>${sub ? `<span>${ic(icon)}${esc(sub)}</span>` : ''}</div>
    <div class="play">${ic('play')}</div>
  </div>`;
}

PAGES.cameras = {
  scroll: true, // passen nicht alle Zeilen auf den Bildschirm, lässt sich die Seite nach unten wischen
  render(c) {
    const items = c.cfg.cameras.items;
    if (!items.length) return '<div class="empty">Noch keine Kameras. Hinzufügen: Einstellungen → Kameras.</div>';
    // Aufteilung: rows = Kameras pro Zeile (von oben), heights = Höhe der Zeilen im Verhältnis,
    // width je Kamera = Breite im Verhältnis zu den Nachbarn in ihrer Zeile. Ohne rows gilt top (große Kacheln oben).
    const cc = c.cfg.cameras;
    // Einfachste Variante: columns = immer so viele gleich große Kacheln nebeneinander. Zwei Zeilen füllen den
    // Bildschirm (visible_rows), weitere Zeilen erreicht man durch Wischen; eine unvollständige Zeile bleibt links.
    const colN = Math.floor(Number(cc.columns));
    if (colN > 0) {
      const vis = clamp(Math.floor(Number(cc.visible_rows)) || 2, 1, 4);
      const grid = [];
      for (let k0 = 0; k0 < items.length; k0 += colN) {
        grid.push(`<div class="crow" style="flex:0 0 calc((100% - ${(vis - 1) * 14}px) / ${vis});grid-template-columns:repeat(${colN},minmax(0,1fr))">${items.slice(k0, k0 + colN).map((o, x) => camTile(c, o, k0 + x)).join('')}</div>`);
      }
      return grid.join('');
    }
    let rows = arr(cc.rows).map((x) => Math.floor(Number(x))).filter((x) => x > 0);
    let heights = arr(cc.heights).map(Number);
    if (!rows.length) {
      const top = clamp(cc.top ?? (items.length <= 3 ? items.length : 2), 1, items.length);
      rows = [top];
      if (!heights.length) heights = [1.55, 1];
    }
    // Was in rows nicht vorkommt, wird gleichmäßig auf weitere Zeilen mit höchstens per_row Kameras verteilt
    const used = rows.reduce((a, b) => a + b, 0);
    const rest = items.length - used;
    if (rest > 0) {
      const per = clamp(Math.floor(Number(cc.per_row)) || 4, 1, 8);
      const n = Math.ceil(rest / per);
      for (let r = 0; r < n; r++) rows.push(Math.floor(rest / n) + (r < rest % n ? 1 : 0));
    }
    const hOf = (ri) => (heights[ri] > 0 ? heights[ri] : heights.length && ri >= heights.length && heights[heights.length - 1] > 0 ? heights[heights.length - 1] : 1);
    const hMin = Math.min(...rows.map((_, ri) => hOf(ri)));
    const minPx = clamp(Number(cc.min_height) || 140, 80, 600); // niedriger wird keine Zeile – dann scrollt die Seite
    const out = [];
    let k = 0;
    rows.forEach((cnt, ri) => {
      const part = items.slice(k, k + cnt);
      if (!part.length) return;
      const cols = part.map((o) => `${Number(o.width) > 0 ? Number(o.width) : 1}fr`).join(' ');
      out.push(`<div class="crow" style="flex:${hOf(ri)} 0 0px;min-height:${Math.round(minPx * hOf(ri) / hMin)}px;grid-template-columns:${cols}">${part.map((o, x) => camTile(c, o, k + x)).join('')}</div>`);
      k += part.length;
    });
    return out.join('');
  },
  // Bilder nachladen und weich überblenden
  after(c) {
    const items = c.cfg.cameras.items;
    const win = Math.max(2, c.cfg.cameras.refresh) * 2500 + 5000;
    const playing = {};
    // Live-Bilder: nur für sichtbare Kacheln, beim Wischen nachziehen
    if (!c._main._camScroll) {
      c._main._camScroll = true;
      c._main.addEventListener('scroll', () => { clearTimeout(c._camST); c._camST = setTimeout(() => c.update(), 180); }, { passive: true });
    }
    c._root.querySelectorAll('.vid[data-vid]').forEach((el) => {
      const i = +el.dataset.vid;
      if (!items[i] || !camStream(c, el, i, items[i])) return;
      playing[i] = true;
      const ok = (c.ui.camOk ||= {});
      const was = Date.now() - (ok[i] || 0) < win;
      ok[i] = Date.now();
      if (!was) c.update();
    });
    c._root.querySelectorAll('.imgs[data-cam]').forEach((el) => {
      const o = items[+el.dataset.cam];
      if (playing[+el.dataset.cam] && el.firstChild) return; // läuft das Live-Bild, braucht es keine neuen Standbilder
      const url = o && camUrl(c, o);
      if (!url || el._want === url) return;
      el._want = url;
      const img = new Image();
      img.alt = '';
      const i = +el.dataset.cam;
      img.onerror = () => { if (c.ui.camOk?.[i]) { c.ui.camOk[i] = 0; c.update(); } };
      img.onload = () => {
        if (el._want !== url) return;
        (c.ui.camOk ||= {})[i] = Date.now();
        c.update();
        el.appendChild(img);
        requestAnimationFrame(() => requestAnimationFrame(() => img.classList.add('show')));
        setTimeout(() => { while (el.firstChild && el.firstChild !== img) el.firstChild.remove(); }, 900);
      };
      img.src = url;
    });
  },
  tick(c) { c.update(); },
};

// ---------------------------------------------------------------- Seite: Saugroboter
const BOT_SVG = (run) => `<svg class="bot${run ? ' run' : ''}" viewBox="0 0 64 64"><circle cx="32" cy="32" r="29" fill="#f4f6fa" stroke="#c9d2e2" stroke-width="1.5"/>
  <path d="M9 22a26 26 0 0 1 46 0" fill="none" stroke="#aab6cc" stroke-width="2.2" stroke-linecap="round"/><circle cx="32" cy="31" r="11" fill="#e4e9f2" stroke="#bcc7d9" stroke-width="1.5"/>
  <circle cx="32" cy="31" r="4.5" fill="#2c3550"/><rect x="26" y="49" width="12" height="3.2" rx="1.6" fill="#6fd39a"/></svg>`;
ICONS['play-o'] = ICONS.play; // Umriss-Variante für den Start-Knopf
const CARE_ICONS = ['filter', 'brush', 'star', 'eye'];
const VAC_STATE = { docked: 'In der Station', cleaning: 'Reinigt gerade', returning: 'Fährt zur Station', paused: 'Pausiert', idle: 'Bereit', error: 'Fehler', unavailable: 'Nicht erreichbar', unknown: 'Unbekannt' };
const VAC_DETAIL = {
  charging: 'lädt', charging_complete: 'voll geladen', fully_charged: 'voll geladen', cleaning: 'saugt', segment_cleaning: 'reinigt Räume', zoned_cleaning: 'reinigt Zone', spot_cleaning: 'Punktreinigung',
  returning_home: 'fährt zurück', docking: 'dockt an', paused: 'pausiert', idle: 'bereit', washing_the_mop: 'wäscht den Mopp', emptying_the_bin: 'leert den Staubbehälter',
  going_to_wash_the_mop: 'fährt zum Moppwaschen', air_drying_stopping: 'trocknet', mopping: 'wischt', error: 'Fehler', charger_disconnected: 'Station ohne Strom', starting: 'startet',
};

// Saugleistung: bekannte Stufen mit deutschem Namen; Sonderwerte (off, custom, smart_mode …) bleiben außen vor
const FAN_TEXT = { quiet: 'Leise', silent: 'Leise', low: 'Leise', gentle: 'Sanft', balanced: 'Normal', standard: 'Normal', medium: 'Mittel', high: 'Stark', strong: 'Stark', turbo: 'Turbo', max: 'Max', max_plus: 'Max+' };
function fanSpeeds(c) {
  const v = c.cfg.vacuum;
  if (v.fan_speeds === false) return [];
  if (arr(v.fan_speeds).length) return arr(v.fan_speeds).map((f) => (typeof f === 'string' ? { option: f, name: FAN_TEXT[f] || f } : f));
  const s = c.S(v.entity);
  const list = s?.demo ? ['quiet', 'balanced', 'turbo', 'max'] : arr(s?.attributes.fan_speed_list);
  return list.filter((f) => FAN_TEXT[f]).map((f) => ({ option: f, name: FAN_TEXT[f] }));
}

// Fehlermeldungen von Roboter und Station (Roborock) auf Deutsch; Unbekanntes wird lesbar gemacht
const VAC_ERROR = {
  water_empty: 'Frischwasser leer', waste_water_tank_full: 'Schmutzwasser voll', no_dustbin_or_filter: 'Staubbehälter oder Filter fehlt', no_dustbin: 'Staubbehälter fehlt',
  duct_blockage: 'Absaugkanal verstopft', auto_empty_dock_fan_error: 'Absaugung der Station gestört', auto_empty_dock_voltage_error: 'Spannungsfehler der Station',
  maintenance_brush_jammed: 'Reinigungsbürste der Station blockiert', dirty_tank_latch_open: 'Schmutzwassertank nicht verriegelt', cleaning_tank_full_or_blocked: 'Reinigungstank voll oder blockiert',
  lidar_blocked: 'Laser-Sensor blockiert', bumper_stuck: 'Stoßfänger klemmt', wheels_suspended: 'Räder hängen in der Luft', cliff_sensor_error: 'Absturzsensor verschmutzt',
  main_brush_jammed: 'Hauptbürste blockiert', side_brush_jammed: 'Seitenbürste blockiert', side_brush_error: 'Seitenbürste gestört', wheels_jammed: 'Räder blockiert', robot_trapped: 'Roboter steckt fest',
  strainer_error: 'Filter prüfen', filter_blocked: 'Filter verstopft', low_battery: 'Akku zu schwach', charging_error: 'Ladefehler', battery_error: 'Akkufehler', wall_sensor_dirty: 'Wandsensor verschmutzt',
  robot_tilted: 'Roboter steht schief', fan_error: 'Gebläse gestört', dock: 'Station gestört', dock_locator_error: 'Station nicht gefunden', return_to_dock_fail: 'Findet nicht zur Station zurück',
  nogo_zone_detected: 'Sperrzone erkannt', invisible_wall_detected: 'Virtuelle Wand erkannt', cannot_cross_carpet: 'Kommt nicht über den Teppich', robot_on_carpet: 'Steht auf Teppich',
  optical_flow_sensor_dirt: 'Bodensensor verschmutzt', vertical_bumper_pressed: 'Oberer Stoßfänger gedrückt', vibrarise_jammed: 'Wischmodul blockiert', internal_error: 'Interner Fehler',
};
// Aktuelle Probleme als Texte. Einträge in vacuum.problems: { entity, text } meldet bei „on“ (oder state: …),
// { entity, ok: [none] } meldet jeden anderen Zustand und übersetzt ihn.
function vacProblems(c) {
  const v = c.cfg.vacuum, out = [];
  for (const p of arr(v.problems).map(ent)) {
    const st = c.S(p.entity)?.state;
    if (st === undefined || st === 'unavailable' || st === 'unknown') continue;
    if (p.ok) { if (!arr(p.ok).map(String).includes(st)) out.push(p.text || VAC_ERROR[st] || st.replace(/_/g, ' ')); }
    else if (arr(p.state ?? 'on').map(String).includes(st)) out.push(p.text || c.label(p));
  }
  if (!out.length && c.S(v.entity)?.state === 'error') out.push('Fehler am Roboter');
  return [...new Set(out)];
}

function vacSelRooms(c) {
  const sel = c.ui.vacSel || [];
  return c.cfg.vacuum.rooms.filter((r) => sel.includes(String(r.id)));
}
function presetIds(c, p) {
  if (p.rooms === 'all') return c.cfg.vacuum.rooms.map((r) => String(r.id));
  return arr(p.rooms).map(String);
}

PAGES.vacuum = {
  render(c) {
    const v = c.cfg.vacuum;
    if (!v.entity) return '<div class="empty">Noch kein Saugroboter. Auswählen: Einstellungen → Saugroboter.</div>';
    const s = c.S(v.entity);
    const st = s?.state || 'unknown';
    const sel = (c.ui.vacSel ||= []);
    const active = ['cleaning', 'returning', 'paused'].includes(st);

    // Karte
    const mapS = c.S(v.map);
    let mapUrl = v.map_image ? c.url(v.map_image) : mapS && !mapS.demo && mapS.attributes.entity_picture ? c.url(mapS.attributes.entity_picture) : null;
    if (mapUrl && mapS && !/[?&]state=/.test(mapUrl)) mapUrl += (mapUrl.includes('?') ? '&' : '?') + '_v=' + encodeURIComponent(mapS.state);
    const pill = (r, placed) => `<button class="rp${sel.includes(String(r.id)) ? ' sel' : ''}" data-act="vacroom:${esc(r.id)}"${placed ? ` style="left:${r.x}%;top:${r.y}%"` : ''}><i></i>${esc(r.name)}</button>`;
    const placed = v.rooms.filter((r) => mapUrl && isNum(r.x) && isNum(r.y));
    // Zonenreinigung: Rechteck auf der Karte aufziehen
    const zc = zoneCfg(c);
    if (active || !zc || !mapUrl) c.ui.zone = null;
    const zone = c.ui.zone;
    const zr = zone?.rect;
    const zsize = zr ? zoneSize(c, zr) : null;
    const legend = !zone ? v.legend || 'Räume antippen, um sie auszuwählen'
      : zone.cal === 'busy' ? 'Karte wird eingemessen …'
      : zone.cal === 'fail' ? zone.msg
      : zr ? 'Neu aufziehen ersetzt den Bereich' : 'Bereich mit dem Finger aufziehen';
    const loose = v.rooms.filter((r) => !placed.includes(r));
    const map = `<div class="tile map" ${c.in()}>
      <div class="mh"><b>Karte</b><span>${esc(legend)}</span>${zc && mapUrl && !active ? `<button class="zb${zone ? ' on' : ''}" data-act="vaczone">${ic(zone ? 'x' : 'zone')}${zone ? 'Zone beenden' : 'Zone'}</button>` : ''}${sel.length ? `<button class="dk" data-act="vacclear">${ic('x')}Auswahl aufheben</button>` : ''}</div>
      <div class="mapw${zone ? ' zoning' : ''}">${mapUrl ? `<div class="mapi" data-js><img src="${esc(mapUrl)}" alt="">${placed.map((r) => pill(r, true)).join('')}${zr ? `<div class="zr" style="left:${(zr.x0 * 100).toFixed(2)}%;top:${(zr.y0 * 100).toFixed(2)}%;width:${((zr.x1 - zr.x0) * 100).toFixed(2)}%;height:${((zr.y1 - zr.y0) * 100).toFixed(2)}%">${zsize ? `<span>${nf(zsize.w, 1)} × ${nf(zsize.h, 1)} m</span>` : ''}</div>` : ''}</div>` : `<div class="ph" style="opacity:.25">${ic('vacuum')}</div>`}</div>
      ${loose.length ? `<div class="rpl">${loose.map((r) => pill(r, false)).join('')}</div>` : ''}
    </div>`;

    // Status
    const bat = c.num(v.battery) ?? (isNum(s?.attributes.battery_level) ? Number(s.attributes.battery_level) : null);
    const detailS = c.S(v.status);
    const parts = [];
    let det = detailS && VAC_DETAIL[detailS.state];
    if (det === 'lädt' && bat !== null && bat >= 100) det = 'voll geladen';
    if (det && det !== (VAC_STATE[st] || '').toLowerCase()) parts.push(det);
    else if (st === 'docked' && bat !== null) parts.push(bat >= 100 ? 'voll geladen' : 'lädt');
    const last = c.S(v.last_clean);
    if (last && !isNaN(new Date(last.state))) parts.push('zuletzt ' + when(last.state));
    const probs = vacProblems(c);
    const status = `<div class="tile vst${probs.length ? ' alert' : ''}" ${c.in()} data-act="info:${v.entity}">
      ${v.image ? `<img class="bot" src="${esc(c.url(v.image))}" alt="">` : BOT_SVG(st === 'cleaning')}
      <div style="min-width:0"><div class="vb">${esc(v.brand || s?.attributes.friendly_name || 'Saugroboter')}${v.model ? `<small>${esc(v.model)}</small>` : ''}</div>
        <div class="vs">${esc(!s ? 'Platzhalter' : VAC_STATE[st] || st)}</div><div class="vd">${probs.length ? `${ic('alert')}<span>${esc(probs.join(' · '))}</span>` : esc(parts.join(' · '))}</div></div>
      ${bat !== null ? `<div class="bat"><b>${nf(bat, 0)} %</b><span>Akku</span></div>` : ''}
    </div>`;

    // Putzen
    const presets = v.presets.map((p, i) => {
      const ids = presetIds(c, p);
      const rs = v.rooms.filter((r) => ids.includes(String(r.id)));
      const min = p.minutes ?? rs.reduce((a, r) => a + (r.minutes || 0), 0);
      const sub = [p.due ? `<em>${ic('sparkles')}fällig</em>` : '', p.sub ? esc(p.sub) : min ? `~${min} min` : p.entity ? 'Programm' : ''].filter(Boolean).join(' · ');
      return `<div class="pr${c.ui.vacPreset === i ? ' sel' : ''}" data-act="vacpreset:${i}"><b>${esc(p.name || rs.map((r) => r.name).join(' · '))}</b><span>${sub}</span></div>`;
    }).join('');
    const rs = vacSelRooms(c);
    const preset = v.presets[c.ui.vacPreset];
    let est;
    if (preset && (preset.entity || preset.action)) est = `Programm: ${preset.name}${preset.minutes ? ` · ~${preset.minutes} min` : ''}`;
    else if (rs.length) {
      const area = rs.reduce((a, r) => a + (r.area || 0), 0), min = rs.reduce((a, r) => a + (r.minutes || 0), 0);
      est = [area ? `≈ ${nf(area, 0)} m²` : `${rs.length} ${plural(rs.length, 'Raum', 'Räume')}`, min ? `~${min} min` : '', min ? `fertig gegen ${hm(Date.now() + min * 6e4)}` : '',
        min && bat !== null ? `−${Math.min(99, Math.round(min * (v.battery_per_minute ?? 1.15)))} % Akku` : ''].filter(Boolean).join(' · ');
    } else est = active ? (det || VAC_STATE[st]) : 'Nichts ausgewählt · „Starten“ reinigt alles';
    let estHtml = `<div class="est">${esc(est)}</div>`;
    if (zone) {
      const mpm = zc.minutes_per_m2 ?? 1.5;
      const zt = zsize ? [`Zone ${nf(zsize.w, 1)} × ${nf(zsize.h, 1)} m`, `≈ ${nf(zsize.w * zsize.h, 1)} m²`, `~${Math.max(1, Math.round(zsize.w * zsize.h * mpm * (zone.reps || 1)))} min`].join(' · ') : 'Zone: Bereich auf der Karte aufziehen';
      estHtml = `<div class="est zl"><span>${esc(zt)}</span><button class="zx" data-act="vaczonereps">${zone.reps || 1} × reinigen</button></div>`;
    }
    const modes = v.modes;
    const modeS = c.S(v.mode_entity);
    let mi = c.ui.vacMode ?? modes.findIndex((m) => m.option === modeS?.state);
    if (mi < 0) mi = 0;
    const seg = modes.length ? `<div class="seg"><div class="si" style="left:calc(4px + ${mi} * (100% - 8px) / ${modes.length});width:calc((100% - 8px) / ${modes.length})"></div>${modes.map((m, i) =>
      `<button data-act="vacmode:${i}">${esc(m.name)}</button>`).join('')}</div>` : '';
    const go = active
      ? `<button class="start" data-act="vac:${st === 'paused' ? 'resume' : 'pause'}">${ic(st === 'paused' ? 'play' : 'pause')}${st === 'paused' ? 'Weiter' : 'Pause'}</button><button class="start sec" data-act="vac:dock">${ic('dock')}Zur Station</button>`
      : `${seg}<button class="start${zone && !zr ? ' off' : ''}" data-act="vac:start">${ic('play-o')}${zone ? 'Zone reinigen' : 'Starten'}</button>`;
    const fans = fanSpeeds(c);
    const fi = fans.findIndex((f) => f.option === (c.ui.vacFan ?? (active ? null : c.ui.vacWant) ?? s?.attributes.fan_speed));
    const fan = fans.length ? `<div class="fan">${ic('wind')}<div class="fs"><div class="si" style="left:${3 + Math.max(0, fi) * 56}px;opacity:${fi < 0 ? 0 : 1}"></div>${fans.map((f) =>
      `<button data-act="vacfan:${esc(f.option)}">${esc(f.name)}</button>`).join('')}</div></div>` : '';
    const clean = `<div class="tile cln" ${c.in()}>
      <div class="cap">Putzen${v.presets_hint ? `<small>${esc(v.presets_hint)}</small>` : ''}${fan}</div>
      ${presets ? `<div class="prs${v.presets.length <= 3 ? ' one' : ''}">${presets}</div>` : ''}
      ${estHtml}
      <div class="go">${go}</div>
    </div>`;

    // Station und Pflege
    let low = 0;
    const bars = v.maintenance.map((m, mi) => {
      const val = c.num(m.entity);
      const pct = val === null ? null : clamp(m.max ? (val / m.max) * 100 : val, 0, 100);
      const isLow = pct !== null && pct < (m.warn ?? 10);
      if (isLow) low++;
      const unit = c.S(m.entity)?.attributes.unit_of_measurement;
      const sub = val === null ? ' · Platzhalter' : m.max ? ` · ${nf(val, 0)} ${m.unit || unit || 'h'}` : '';
      return `<div class="bar${isLow ? ' low' : ''}" data-act="info:${m.entity}"><b>${ic(m.icon || CARE_ICONS[mi % 4])}${pct !== null ? nf(pct, 0) + ' %' : '–'}</b><i><u style="width:${pct ?? 0}%"></u></i><span>${esc(c.label(m) + sub)}</span></div>`;
    }).join('');
    // Knöpfe der Station (Staub leeren, Mopp waschen, Mopp trocknen)
    const dacts = arr(v.dock_actions).map(ent).map((a, i) => {
      const as = c.S(a.entity);
      const on = as?.state === 'on';
      const rem = on && a.remaining ? c.num(a.remaining) : null;
      const remText = rem ? ' · ' + (rem >= 1 ? nf(rem, 1) + ' h' : Math.max(1, Math.round(rem * 60)) + ' min') : '';
      return `<button class="dact${on ? ' on' : ''}${!as || as.state === 'unavailable' ? ' na' : ''}" data-act="vacdock:${i}" data-hold="info:${a.entity}">${ic(on ? 'stop' : a.icon || 'play')}<span>${esc((on ? a.active || c.label(a) : c.label(a)) + remText)}</span></button>`;
    }).join('');
    const warn = probs.length || low;
    const care = v.maintenance.length || dacts ? `<div class="tile care" ${c.in()}>
      <div class="cap">Station und Pflege<span class="pill ${warn ? 'warnp' : 'ok'}" style="letter-spacing:0;text-transform:none">${ic(warn ? 'alert' : 'check')}${esc(probs.length ? probs[0] + (probs.length > 1 ? ` · +${probs.length - 1}` : '') : low ? `${low} × Pflege fällig` : 'Alles bereit')}</span></div>
      ${bars ? `<div class="bars">${bars}</div>` : ''}
      ${dacts ? `<div class="dacts">${dacts}</div>` : ''}
      ${v.note ? `<div class="cnote">${esc(v.note)}</div>` : ''}
    </div>` : '';

    return `<div class="col">${map}</div><div class="col">${status}${clean}${care}</div>`;
  },
  // Kartenbild einpassen, damit die Raum-Marken exakt auf dem Bild sitzen
  after(c) {
    const box = c._root.querySelector('.mapi');
    if (!box) return;
    const img = box.querySelector('img');
    const wrap = box.parentElement;
    const fit = () => {
      const nw = img.naturalWidth, nh = img.naturalHeight;
      if (!nw) return;
      if (c.ui.mapKey !== img.src) { c.ui.mapKey = img.src; c.ui.mapBox = c.cfg.vacuum.map_trim === false ? null : trimBox(img); }
      if (c.ui.mapNat?.w !== nw || c.ui.mapNat?.h !== nh) { c.ui.mapNat = { w: nw, h: nh }; if (c.ui.zone?.rect) setTimeout(() => c.update(true)); }
      const b = c.ui.mapBox || { x0: 0, y0: 0, x1: 1, y1: 1 };
      const W = wrap.clientWidth, H = wrap.clientHeight;
      const bw = (b.x1 - b.x0) * nw, bh = (b.y1 - b.y0) * nh;
      const s = Math.min(W / bw, H / bh);
      box.style.width = nw * s + 'px';
      box.style.height = nh * s + 'px';
      box.style.left = (W - bw * s) / 2 - b.x0 * nw * s + 'px';
      box.style.top = (H - bh * s) / 2 - b.y0 * nh * s + 'px';
    };
    if (img.complete) fit(); else img.onload = fit;
  },
};

// Durchsichtigen Rand der Karte ermitteln, damit der Grundriss die Fläche füllt (Anteile 0–1).
function trimBox(img) {
  try {
    const w = Math.min(240, img.naturalWidth), h = Math.max(1, Math.round((w * img.naturalHeight) / img.naturalWidth));
    const cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    const ctx = cv.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, w, h);
    const d = ctx.getImageData(0, 0, w, h).data;
    let x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 24) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < 0 || (x0 === 0 && y0 === 0 && x1 === w - 1 && y1 === h - 1)) return null;
    const px = (x1 - x0) * 0.06 + 2, py = (y1 - y0) * 0.06 + 2;
    return { x0: Math.max(0, x0 - px) / w, y0: Math.max(0, y0 - py) / h, x1: Math.min(w, x1 + 1 + px) / w, y1: Math.min(h, y1 + 1 + py) / h };
  } catch (e) { return null; }
}

// ---------------------------------------------------------------- Zonenreinigung
// Einstellungen (vacuum.zone: true genügt bei Roborock)
function zoneCfg(c) {
  const z = c.cfg.vacuum.zone;
  if (!z) return null;
  return { service: 'roborock.set_vacuum_zoned_cleaning', position_service: 'roborock.get_vacuum_current_position', mm_per_pixel: 12.5, ...(typeof z === 'object' ? z : {}) };
}
// Größe eines Rechtecks (Anteile des Kartenbilds) in Metern
function zoneSize(c, r) {
  const n = c.ui.mapNat, k = zoneCfg(c)?.mm_per_pixel;
  if (!n || !k) return null;
  return { w: ((r.x1 - r.x0) * n.w * k) / 1000, h: ((r.y1 - r.y0) * n.h * k) / 1000 };
}
// Roboter-Symbol im Kartenbild finden: die einzige rein weiße, runde Fläche. Ergebnis in Bildpunkten des Originalbilds.
function findRobot(img) {
  try {
    const w = img.naturalWidth, h = img.naturalHeight;
    const cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    const ctx = cv.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, w, h).data;
    let n = 0, sx = 0, sy = 0, x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i += 4) {
      if (d[i] > 250 && d[i + 1] > 250 && d[i + 2] > 250 && d[i + 3] > 250) { n++; sx += x; sy += y; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    }
    if (!n) return null;
    const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
    // nur eine kompakte, runde Fläche zählt – sonst lieber nicht einmessen als falsch
    if (bw < 12 || bw > 140 || bw / bh < 0.8 || bw / bh > 1.25 || n / (bw * bh) < 0.55) return null;
    return { x: sx / n, y: sy / n };
  } catch (e) { return null; }
}
// Karte einmessen: wo das Roboter-Symbol im Bild sitzt + welche Position der Roboter dazu meldet.
// Daraus ergibt sich für jeden Bildpunkt die Roboter-Koordinate (Maßstab: mm_per_pixel, y zeigt im Bild nach oben).
async function zoneCalibrate(c) {
  const v = c.cfg.vacuum, zc = zoneCfg(c), nat = c.ui.mapNat;
  const key = 'glass-home-zonecal:' + v.entity;
  const fail = (msg) => ({ error: msg });
  if (!nat) return fail('Karte ist noch nicht geladen');
  if (zc.calibration?.image && zc.calibration?.robot) return { w: nat.w, h: nat.h, ix: +zc.calibration.image[0], iy: +zc.calibration.image[1], rx: +zc.calibration.robot[0], ry: +zc.calibration.robot[1] };
  if (c.isDemo(v.entity)) return { w: nat.w, h: nat.h, ix: nat.w / 2, iy: nat.h / 2, rx: 25500, ry: 25500, demo: true };
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { /* egal */ }
  if (saved && (saved.w !== nat.w || saved.h !== nat.h)) saved = null;
  if (c.S(v.entity)?.state !== 'docked') return saved || fail('Zum Einmessen muss der Roboter einmal in der Station stehen');
  const img = c._root.querySelector('.mapi img');
  const bot = img && findRobot(img);
  if (!bot) return saved || fail('Roboter auf der Karte nicht gefunden – Zone nicht möglich');
  try {
    const [d, sv] = zc.position_service.split('.');
    const r = await c._hass.callService(d, sv, { entity_id: v.entity }, undefined, false, true);
    const p = r?.response?.[v.entity] ?? r?.response;
    if (!isNum(p?.x) || !isNum(p?.y)) throw new Error('keine Position');
    const cal = { w: nat.w, h: nat.h, ix: bot.x, iy: bot.y, rx: Number(p.x), ry: Number(p.y), t: Date.now() };
    try { localStorage.setItem(key, JSON.stringify(cal)); } catch (e) { /* egal */ }
    return cal;
  } catch (e) { return saved || fail('Roboter-Position nicht lesbar – Zone nicht möglich'); }
}
// Rechteck (Anteile des Kartenbilds) → Roboter-Koordinaten in Millimetern
function zoneCoords(c, r, cal) {
  const k = zoneCfg(c).mm_per_pixel;
  const X = (f) => Math.round(cal.rx + (f * cal.w - cal.ix) * k);
  const Y = (f) => Math.round(cal.ry - (f * cal.h - cal.iy) * k);
  return { x1: X(r.x0), y1: Y(r.y1), x2: X(r.x1), y2: Y(r.y0) };
}
ACTIONS.vaczone = async (c) => {
  if (c.ui.zone) { c.ui.zone = null; c.update(true); return; }
  const zone = (c.ui.zone = { rect: null, reps: 1, cal: 'busy' });
  c.ui.vacSel = []; c.ui.vacPreset = null;
  c.update(true);
  const cal = await zoneCalibrate(c);
  if (c.ui.zone !== zone) return;
  if (cal.error) { zone.cal = 'fail'; zone.msg = cal.error; } else { zone.cal = 'ok'; zone.data = cal; }
  c.update(true);
};
ACTIONS.vaczonereps = (c) => {
  const z = c.ui.zone;
  if (!z) return;
  const max = zoneCfg(c).max_repeats ?? 2;
  z.reps = (z.reps || 1) >= max ? 1 : (z.reps || 1) + 1;
  c.update(true);
};
// Ziehen auf der Karte (aufgerufen von der Zeigersteuerung der Karte): a/b = Anteile des Kartenbilds
function zoneDrag(c, a, b, done) {
  const z = c.ui.zone;
  if (!z) return;
  const r = { x0: Math.min(a.x, b.x), y0: Math.min(a.y, b.y), x1: Math.max(a.x, b.x), y1: Math.max(a.y, b.y) };
  if (done) {
    const s = zoneSize(c, r);
    const min = zoneCfg(c).min_size ?? 0.3;
    if (s && (s.w < min || s.h < min)) { z.rect = null; c.toast('Zone zu klein – größer aufziehen'); c.update(true); return; }
  }
  z.rect = r;
  c.update(true);
}

ACTIONS.vacroom = (c, id) => {
  const sel = (c.ui.vacSel ||= []);
  const i = sel.indexOf(id);
  if (i < 0) sel.push(id); else sel.splice(i, 1);
  const key = [...sel].sort().join(',');
  const m = c.cfg.vacuum.presets.findIndex((p) => !p.entity && !p.action && presetIds(c, p).sort().join(',') === key);
  c.ui.vacPreset = m >= 0 && sel.length ? m : null;
  c.update(true);
};
ACTIONS.vacclear = (c) => { c.ui.vacSel = []; c.ui.vacPreset = null; c.update(true); };
ACTIONS.vacpreset = (c, i) => {
  const p = c.cfg.vacuum.presets[+i];
  if (!p) return;
  c.ui.zone = null;
  if (c.ui.vacPreset === +i) { c.ui.vacPreset = null; c.ui.vacSel = []; }
  else { c.ui.vacPreset = +i; c.ui.vacSel = p.entity || p.action ? [] : presetIds(c, p); }
  c.update(true);
};
ACTIONS.vacmode = (c, i) => { c.ui.vacMode = +i; c.update(true); };
// Knopf der Station: Schalter starten/stoppen den Vorgang, alles andere wird einfach ausgelöst
ACTIONS.vacdock = (c, i) => {
  const a = arr(c.cfg.vacuum.dock_actions).map(ent)[+i];
  if (!a) return;
  const s = c.S(a.entity);
  if (!s) { c.toast(PLACEHOLDER); return; }
  if (s.state === 'unavailable') { c.toast('Station ist gerade nicht erreichbar'); return; }
  if (TOGGLE_DOMAINS.includes(a.entity.split('.')[0])) {
    const on = s.state === 'on';
    c.toggle(a.entity);
    c.toast(`${c.label(a)} ${on ? 'gestoppt' : 'gestartet'}`);
  } else { c.run(a); c.toast(`${c.label(a)} gestartet`); }
};
// Saugleistung sofort am Roboter einstellen (geht auch während einer Reinigung)
ACTIONS.vacfan = (c, option) => {
  const v = c.cfg.vacuum;
  const s = c.S(v.entity);
  if (!s) { c.toast(PLACEHOLDER); return; }
  if (s.state === 'unavailable') { c.toast('Saugroboter ist gerade nicht erreichbar'); return; }
  const f = fanSpeeds(c).find((x) => x.option === option);
  c.ui.vacWant = option; // gilt auch noch nach dem Start, siehe keepFan
  clearInterval(c._fanKeep);
  c.ui.vacFan = option; // sofort anzeigen, bis der Roboter die Stufe bestätigt
  clearTimeout(c._fanT);
  if (!s.demo) {
    c.call('vacuum', 'set_fan_speed', { entity_id: v.entity, fan_speed: option });
    c._fanT = setTimeout(() => { c.ui.vacFan = null; c.update(); }, 8000);
  }
  c.toast(`Saugleistung: ${f?.name || option}`);
  c.update(true);
};

// Der Roboter merkt sich die Saugleistung je Modus: Beim Moduswechsel und beim Start kommt sonst die alte zurück.
// Deshalb nach dem Start eine Minute lang nachsehen und die gewählte Stufe bei Bedarf wieder einstellen.
function keepFan(c, want) {
  clearInterval(c._fanKeep);
  if (!want) return;
  const v = c.cfg.vacuum;
  const end = Date.now() + 60000;
  let tries = 0, wait = 0, ok = 0; // ok: Stufe sitzt seit ein paar Sekunden, dann nicht mehr eingreifen
  c._fanKeep = setInterval(() => {
    const s = c.S(v.entity);
    if (Date.now() > end || tries >= 3 || !s) { clearInterval(c._fanKeep); return; }
    if (s.state !== 'cleaning') return;
    if (s.attributes.fan_speed === want) { if (++ok >= 4) clearInterval(c._fanKeep); return; }
    if (Date.now() < wait) return;
    ok = 0;
    tries++; wait = Date.now() + 6000;
    c.call('vacuum', 'set_fan_speed', { entity_id: v.entity, fan_speed: want });
  }, 2000);
}

ACTIONS.vac = async (c, what) => {
  const v = c.cfg.vacuum;
  const s = c.S(v.entity);
  if (!s) { c.toast(PLACEHOLDER); return; }
  if (s.state === 'unavailable') { c.toast('Saugroboter ist gerade nicht erreichbar'); return; }
  if (what === 'pause') { c.call('vacuum', 'pause', { entity_id: v.entity }); c.toast('Pausiert'); return; }
  if (what === 'resume') { c.call('vacuum', 'start', { entity_id: v.entity }); c.toast('Weiter geht’s'); return; }
  if (what === 'dock') { c.call('vacuum', 'return_to_base', { entity_id: v.entity }); c.toast('Fährt zurück zur Station'); return; }
  // Start
  const zone = c.ui.zone;
  if (zone) {
    if (!zone.rect) { c.toast('Erst einen Bereich auf der Karte aufziehen'); return; }
    if (zone.cal !== 'ok') { c.toast(zone.cal === 'busy' ? 'Karte wird noch eingemessen …' : zone.msg); return; }
  }
  // Es gilt die Stufe, die gerade angezeigt wird. Programme bringen ihre eigene mit.
  const prog = !zone && v.presets[c.ui.vacPreset];
  const shown = c.ui.vacWant ?? s.attributes.fan_speed;
  const want = !(prog && (prog.entity || prog.action)) && fanSpeeds(c).some((f) => f.option === shown) ? shown : null;
  const mode = v.modes[c.ui.vacMode ?? -1];
  if (mode?.option && v.mode_entity && c.S(v.mode_entity) && c.S(v.mode_entity).state !== mode.option) {
    await c.call(v.mode_entity.split('.')[0], 'select_option', { entity_id: v.mode_entity, option: mode.option });
  }
  const preset = v.presets[c.ui.vacPreset];
  if (zone) {
    const zc = zoneCfg(c);
    const [d, sv] = zc.service.split('.');
    const size = zoneSize(c, zone.rect);
    // Home Assistant zählt „repeats“ als zusätzliche Durchgänge: 0 = einmal reinigen
    c.call(d, sv, { entity_id: v.entity, ...zoneCoords(c, zone.rect, zone.data), repeats: (zone.reps || 1) - (zc.repeats_from_zero === false ? 0 : 1) });
    c.toast(`Zonenreinigung gestartet${size ? ` · ${nf(size.w, 1)} × ${nf(size.h, 1)} m` : ''}`);
    c.ui.zone = null;
  } else if (preset && (preset.entity || preset.action)) { c.run(preset); c.toast(`${preset.name} gestartet`); }
  else {
    const rooms = vacSelRooms(c);
    const ids = rooms.map((r) => (isNum(r.id) ? Number(r.id) : r.id));
    const sc = v.segment_clean || 'roborock';
    if (!ids.length) c.call('vacuum', 'start', { entity_id: v.entity });
    else if (sc === 'roborock') c.call('vacuum', 'send_command', { entity_id: v.entity, command: 'app_segment_clean', params: [{ segments: ids, repeat: 1 }] });
    else if (sc === 'dreame') c.call('dreame_vacuum', 'vacuum_clean_segment', { entity_id: v.entity, segments: ids });
    else if (typeof sc === 'object' && sc.service) {
      const [d, sv] = sc.service.split('.');
      c.call(d, sv, { entity_id: v.entity, ...(sc.data || {}), [sc.key || 'segments']: ids });
    } else c.call('vacuum', 'start', { entity_id: v.entity });
    c.toast(ids.length ? `Reinigung gestartet · ${rooms.map((r) => r.name).join(', ')}` : 'Reinigung gestartet · ganze Wohnung');
  }
  if (!s.demo) keepFan(c, want);
  c.ui.vacWant = null;
  c.ui.vacSel = []; c.ui.vacPreset = null;
  c.update(true);
};

// ---------------------------------------------------------------- Anmeldung
if (!customElements.get('glass-home-card')) customElements.define('glass-home-card', GlassHomeCard);
window.customCards = window.customCards || [];
if (!window.customCards.some((x) => x.type === 'glass-home-card')) {
  window.customCards.push({ type: 'glass-home-card', name: 'Glass Home', description: 'Wandtablet-Dashboard im Glas-Design, richtet sich aus deinen Bereichen selbst ein', preview: false });
}
