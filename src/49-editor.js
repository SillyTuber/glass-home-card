// ---------------------------------------------------------------- Editor: die ganze Konfiguration ohne YAML pflegen
// Steckt in den Einstellungen des Dashboards (je Reiter ein Bereich) und im Bearbeiten-Fenster von Home Assistant (alle Bereiche).
// Was es zu pflegen gibt, steht unten in ED_SECTIONS; Felder, die dort fehlen, bleiben in der Konfiguration unangetastet.
// Pfade: "rooms/0/lights/1/name". Geändert wird immer eine Kopie, gemeldet mit config-changed.
const ED_ICONS = Object.keys(ICONS).filter((k) => !['dots', 'gear', 'left', 'right', 'up', 'down', 'x', 'check', 'plus', 'minus', 'dock', 'zone', 'filter'].includes(k));
// Welche Entitäten zur Wahl stehen: Art und bevorzugte Geräteklasse. Mit einem Suchwort erscheinen auch die ohne passende Klasse
const ED_KINDS = {
  climate: [/^climate\./], temperature: [/^sensor\./, ['temperature']], humidity: [/^sensor\./, ['humidity']], co2: [/^sensor\./, ['carbon_dioxide']], battery: [/^sensor\./, ['battery']],
  light: [/^(light|switch|input_boolean)\./], cover: [/^cover\./], camera: [/^(camera|image)\./], image: [/^(image|camera)\./], vacuum: [/^vacuum\./], weather: [/^weather\./], calendar: [/^calendar\./], todo: [/^todo\./], person: [/^(person|device_tracker)\./],
  lux: [/^sensor\./, ['illuminance']], opening: [/^binary_sensor\./, ['window', 'door', 'opening', 'garage_door']], binary: [/^binary_sensor\./], sensor: [/^sensor\./], state: [/^(binary_sensor|sensor|input_boolean|switch|lock|cover)\./], rate: [/^sensor\./, ['data_rate']],
  press: [/^(button|input_button|script|scene|switch|input_boolean)\./], toggle: [/^(input_boolean|switch|automation)\./], select: [/^(select|input_select)\./], tracker: [/^device_tracker\./], lock: [/^lock\./], alarm: [/^alarm_control_panel\./], switch: [/^(switch|input_boolean)\./], any: [/./],
};
const ED_NAMED = { violet: '#7c70ec', tan: '#c4aa8a', blue: '#5c80ec', sand: '#d6ccba', red: '#e86e5a', greenb: '#4ab886' };
const ED_HEX = ['#ff5d5d', '#ffb24d', '#ffe04a', '#8fe3b0', '#5cc8ff', '#7c9cff', '#c9a3ff', '#ff9fd0'];

// ---------- Feldarten
const F = {
  ent: (k, n, d, x) => ({ t: 'ent', k, n, d, ...x }), text: (k, n, ph, x) => ({ t: 'text', k, n, ph, ...x }), nr: (k, n, ph) => ({ t: 'text', k, n, ph, as: 'nr' }),
  words: (k, n, ph) => ({ t: 'text', k, n, ph, as: 'words' }), nrs: (k, n, ph) => ({ t: 'text', k, n, ph, as: 'nrs' }),
  num: (k, n, std, step, lo, hi, u = '') => ({ t: 'num', k, n, std, step, lo, hi, u }), sw: (k, n, std = false, sub = '') => ({ t: 'sw', k, n, std, sub }),
  opt: (k, n, o, std) => ({ t: 'opt', k, n, o, std }), icon: (std) => ({ t: 'icon', k: 'icon', n: 'Symbol', std }), color: (hex) => ({ t: 'color', k: 'color', n: 'Farbe', hex }), multi: (k, n, o) => ({ t: 'multi', k, n, o }),
  time: (k, n) => ({ t: 'time', k, n }), map: (k, n) => ({ t: 'map', k, n }), pages: () => ({ t: 'pages', k: 'pages' }), area: () => ({ t: 'area', k: 'area', n: 'Bereich' }),
  // Liste: n = ein Eintrag, i = Felder eines Eintrags, add = Entitätsart | 'leer' | 'area' | [[Name, Vorgabe], …]
  list: (k, n, add, i, x) => ({ t: 'list', k, n, add, i, ...x }), ents: (k, n, d) => ({ t: 'ents', k, n, d }),
};
const edName = F.text('name', 'Name');
const edProblem = () => [['', F.text('text', 'Meldung'), F.ent('entity', 'Gerät', 'state')], ['Wann melden', F.text('state', 'Bei Zustand', 'on'), F.nr('below', 'Unter dem Wert'), F.words('ok', 'Außer bei', 'none, ok')]];
const edKlima = [F.ent('climate', 'Thermostat', 'climate'), F.ent('temperature', 'Temperatur', 'temperature'), F.ent('humidity', 'Luftfeuchtigkeit', 'humidity'), F.ent('co2', 'CO₂', 'co2'), F.ent('valve', 'Ventil', 'sensor')];
const edLight = () => [['', edName, F.ent('entity', 'Gerät', 'light'), F.icon('lamp')]];
const ED_PLACE = [['home', 'Übersicht'], ['other', 'Sonstiges'], ['room', 'Nur im Raum']];
const edDevice = (place) => (o, c) => {
  const wo = place ? [F.opt('place', 'Zeigen auf', ED_PLACE, 'home')] : [];
  if (o.type === 'internet') return [['', edName, F.icon('globe'), ...wo], ['Messwerte', F.ent('download', 'Download', 'rate'), F.ent('upload', 'Upload', 'rate'), F.num('max', 'Leitung', 1000, 50, 50, 10000, ' Mbit/s')]];
  if (o.type === 'ventilation') return [['', edName, F.icon('wind'), ...wo], ['Hinweis ab', F.num('humidity_max', 'Feuchte', 60, 1, 30, 90, ' %'), F.num('co2_max', 'CO₂', 1200, 50, 600, 3000, ' ppm')]];
  if (o.type === 'calendar') return [['', edName, F.icon('calendar'), F.opt('calendar', 'Kalender', arr(c.calendars).map(ent).map((k) => [k.name || k.entity, k.name || k.entity])), ...wo]];
  if (o.type === 'todo') return [['', edName, F.ent('entity', 'Liste', 'todo'), F.icon('cart'), ...wo]];
  return [['', edName, F.ent('entity', 'Gerät', 'any'), F.icon('info'), ...wo], ['Anzeige', F.sw('status', 'Zustand anzeigen', true), F.ent('secondary', 'Zweiter Wert', 'sensor'), F.map('states', 'Eigene Texte')],
    ['Ein- und ausschalten', F.num('on_timeout', 'Ohne Meldung aus nach', 60, 5, 5, 600, ' min'), F.ent('on', 'Taste „An“', 'press'), F.ent('off', 'Taste „Aus“', 'press'), F.words('off_states', 'Gilt als aus', 'standby, off'), F.sw('split', 'Zwei Tasten statt Schalter')], ['Meldungen', F.list('problems', 'Meldung', 'state', edProblem)]];
};
const ED_NOW = [['Gerät', { place: 'other' }], ['Internet', { type: 'internet', name: 'Internet', place: 'other' }], ['Nächster Termin', { type: 'calendar', icon: 'calendar', place: 'other' }], ['Einkaufsliste', { type: 'todo', place: 'other' }], ['Lüften empfohlen', { type: 'ventilation', place: 'other' }]];
const edPart = (d, i) => () => [['', edName, F.ent('entity', 'Gerät', d), ...(i ? [F.icon(i)] : [])]];
const edVacModes = (c, h) => arr(h?.states[c.vacuum?.mode_entity]?.attributes.options).map((o) => [o, o]);

// ---------- Bereiche: [Überschrift, Feld, Feld, …]
const ED_SECTIONS = {
  general: { n: 'Allgemein', g: (c) => [['Seiten', F.pages()], ['Kopfzeile', F.ent('weather', 'Wetter', 'weather'), F.sw('demo', 'Platzhalter anzeigen', false, 'Beispielgeräte, die es noch nicht gibt'), F.opt('ambient', 'Hintergrund', [[false, 'Schlicht'], [true, 'Wolken'], ['motion', 'Bewegt']], true)],
    ['Hell und dunkel', F.ent('theme/sensor', 'Helligkeitssensor', 'lux'), ...(c.theme?.sensor ? [F.num('theme/dark_below', 'Dunkel unter', 10, 1, 0, 500, ' lx'), F.num('theme/light_above', 'Hell über', 20, 1, 1, 1000, ' lx')] : []), F.text('theme/background', 'Hintergrund hell', 'CSS, z. B. #5a8fd8'), F.text('theme/background_dark', 'Hintergrund dunkel', 'CSS, z. B. #0b1024')],
    ['Hinweise oben rechts', F.list('alerts', 'Hinweis', 'state', () => [['', F.text('text', 'Text'), F.ent('entity', 'Gerät', 'state'), F.text('state', 'Bei Zustand', 'on'), F.icon('alert')]])], ['Personen oben rechts', F.list('people', 'Person', 'person', edPart('person'))],
    ['Technik', F.opt('kiosk', 'Vollbild', [['auto', 'Mit ?kiosk'], [true, 'Immer'], [false, 'Nie']], 'auto'), F.sw('auto_reload', 'Neue Version selbst laden', true), F.opt('scaling', 'Skalierung', [[undefined, 'Normal'], ['transform', 'Für alte Browser']])]] },
  bins: { n: 'Mülltonnen', g: (c, h) => [['', F.sw('energy/bins/on', 'Am Haus zeigen', true), F.num('energy/bins/days', 'Leuchtet vorher', 3, 1, 0, 14, ' Tage'), F.opt('energy/bins/blink', 'Blinkt ab', [[0, 'Abholtag'], [1, '1 Tag vorher'], [2, '2 Tage'], [3, '3 Tage'], [-1, 'Nie']], 0), ...(Number(c.energy?.bins?.blink ?? 0) >= 0 ? [F.num('energy/bins/blink_hour', 'Uhrzeit dafür', 0, 1, 0, 23, ' Uhr')] : []), F.sw('energy/bins/blink_off', 'Am Abholtag abschalten', false), ...(c.energy?.bins?.blink_off ? [F.num('energy/bins/blink_off_hour', 'Abschalten ab', 10, 1, 0, 23, ' Uhr')] : []), F.opt('energy/bins/calendar', 'Kalender', [[undefined, 'Alle'], ...arr(c.calendars).map(ent).map((k) => k.name || h?.states[k.entity]?.attributes.friendly_name || k.entity).map((n) => [n, n])])],
    ['Tonnen', F.list('energy/bins/types', 'Tonne', 'leer', () => [['', edName, F.opt('shape', 'Form', [['tonne', 'Tonne'], ['sack', 'Sack']], 'tonne'), F.color(BIN_COLORS), F.words('words', 'Suchwörter', 'z. B. Bio, Grün')]], { neu: () => ({ id: `t${Date.now().toString(36)}`, name: '', color: '#3f9b57', shape: 'tonne' }), bild: (o) => EnTonnen.bild(o) })],
    ['Welcher Termin gehört wozu?', { t: 'assign', k: 'energy/bins/assign' }]] },
  home: { n: 'Übersicht', g: () => [['Kacheln', F.sw('weather_tile', 'Wetter', true), F.sw('calendar_tile', 'Kalender')],
    ['Szenen', F.list('scenes', 'Szene', [['Szene oder Skript', {}], ['Alle Lichter aus', { name: 'Alles aus', icon: 'power', action: 'lights_off' }]], (o) => [['', edName, ...(o.action ? [] : [F.ent('entity', 'Auslöser', 'press')]), F.icon('sparkles'), F.text('confirm', 'Nachfrage', 'ohne Nachfrage')]])],
    ['Sicherheit', F.ent('security/alarm', 'Alarmanlage', 'alarm'), F.list('security/locks', 'Schloss', 'lock', edPart('lock'))], ['Türen', F.list('security/doors', 'Tür', 'opening', edPart('opening'))], ['Fenster', F.list('security/windows', 'Fenster', 'opening', edPart('opening'))],
    ['Melder', F.list('security/sensors', 'Melder', 'binary', () => [['', F.ent('entity', 'Gerät', 'binary'), F.text('text', 'Text bei Meldung'), F.text('ok', 'Text sonst')]])]] },
  rooms: { n: 'Räume', g: () => [['', F.list('rooms', 'Raum', 'area', () => [['', edName, F.area(), F.text('light_group', 'Lichtgruppe', 'wie der Raum')], ['Lichter', F.list('lights', 'Licht', 'light', edLight, { std: 'lamp' })], ['Klima', ...edKlima, F.sw('outdoor', 'Außenbereich', false, 'Zählt nicht zum Raumklima')], ['Fenster', F.ents('windows', 'Fenster', 'opening')],
    ['Weitere Geräte', F.list('devices', 'Gerät', 'any', edDevice(false))], ['Im Raum ausblenden', F.ents('hide', 'Gerät', 'any')]])]] },
  climate: { n: 'Heizung', g: () => [['', F.ent('climate/main', 'Heizungsanlage', 'climate'), F.text('climate/title', 'Titel', 'Heizung'), F.num('climate/boost_temperature', 'Boost', 25, 0.5, 5, 30, '°'), F.num('climate/step', 'Schritt bei + und −', 0.5, 0.1, 0.1, 2, '°')],
    ['Heizkörper', F.list('climate/cards', 'Heizkörper', 'area', () => [['', edName, ...edKlima], ['Fenster', F.ents('windows', 'Fenster', 'opening')]], { own: true })],
    ['Angaben zur Heizung', F.list('climate/info', 'Angabe', 'state', () => [['', edName, F.ent('entity', 'Gerät', 'state'), F.text('text', 'Zusatz'), F.icon('info'), F.color()], ['Eigene Texte', F.map('states')]])], ['Namen der Betriebsarten', F.map('climate/mode_labels')]] },
  covers: { n: 'Rollos', g: () => [['Rollos', F.list('covers/items', 'Rollo', 'cover', () => [['', edName, F.ent('entity', 'Rollo', 'cover'), F.ent('door', 'Türkontakt', 'opening'), F.ent('window', 'Fensterkontakt', 'opening'), F.sw('manual', 'Nur von Hand', false, 'Zeigt einen Hinweis')]])],
    ['Automatik', F.ent('covers/master', 'Schalter', 'toggle'), F.text('covers/master_name', 'Name', 'Automatik'), F.list('covers/automations', 'Automation', 'toggle', () => [['', edName, F.ent('entity', 'Automation', 'toggle'), F.text('text', 'Zusatz', 'heute {time} · alle auf'), F.time('time', 'Zeit für {time}'), F.icon('clock'), F.color()]])],
    ['Zeitleiste', F.num('covers/timeline_start', 'Beginn', 5, 1, 0, 12, ' Uhr'), F.num('covers/timeline_end', 'Ende', 22, 1, 13, 24, ' Uhr'), F.list('covers/timeline', 'Zeitpunkt', [['Zeitpunkt', { time: '07:00' }], ['Zeitraum', { from: '09:00', to: '15:00' }]], (o) => [['', F.text('label', 'Name'), ...(o.from !== undefined || o.to !== undefined ? [F.time('from', 'Von'), F.time('to', 'Bis')] : [F.time('time', 'Zeit')])]])],
    ['Auslassen', F.text('covers/skip/label', 'Überschrift', 'Heute Abend auslassen'), F.list('covers/skip/items', 'Schalter', 'switch', edPart('switch'))]] },
  cameras: { n: 'Kameras', g: () => [['Kameras', F.list('cameras/items', 'Kamera', 'camera', () => [['', edName, F.ent('entity', 'Kamera', 'camera'), F.text('sub', 'Zusatz'), F.sw('live', 'Live-Bild', true)], ['Anzeigen auf dem Bild', F.ent('motion', 'Bewegung', 'binary'), F.ent('person', 'Person', 'binary'), F.ent('battery', 'Akku', 'battery')], ['Größe', F.num('width', 'Breite', 1, 1, 1, 4, '×')]])],
    ['Darstellung', F.opt('cameras/live', 'Bild', [[true, 'Live'], ['mjpeg', 'Einfach'], [false, 'Standbild']], true), F.num('cameras/refresh', 'Standbild alle', 10, 1, 2, 120, ' s'), F.opt('cameras/columns', 'Nebeneinander', [[undefined, 'Automatisch'], [1, '1'], [2, '2'], [3, '3'], [4, '4']])],
    ['Eigene Aufteilung', F.nrs('cameras/rows', 'Kameras je Zeile', 'z. B. 1, 4'), F.nrs('cameras/heights', 'Höhe der Zeilen', 'z. B. 2, 1'), F.num('cameras/visible_rows', 'Zeilen auf dem Bildschirm', 2, 1, 1, 4), F.num('cameras/per_row', 'Höchstens je Zeile', 4, 1, 1, 8), F.num('cameras/min_height', 'Mindesthöhe', 140, 10, 80, 600, ' px')]] },
  vacuum: { n: 'Saugroboter', g: (c, h) => [['', F.ent('vacuum/entity', 'Saugroboter', 'vacuum'), F.text('vacuum/brand', 'Name'), F.text('vacuum/model', 'Modell'), F.ent('vacuum/map', 'Karte', 'image'), F.ent('vacuum/battery', 'Akku', 'battery'), F.ent('vacuum/status', 'Status', 'sensor'), F.ent('vacuum/last_clean', 'Letzte Reinigung', 'sensor')],
    ['Räume auf der Karte', F.list('vacuum/rooms', 'Raum', 'leer', () => [['', edName, F.nr('id', 'Nummer beim Roboter')], ['Lage auf der Karte', F.num('x', 'Von links', 50, 0.5, 0, 100, ' %'), F.num('y', 'Von oben', 50, 0.5, 0, 100, ' %')], ['Schätzwerte', F.num('minutes', 'Dauer', 10, 1, 1, 180, ' min'), F.num('area', 'Fläche', 10, 1, 1, 300, ' m²')]]), F.opt('vacuum/segment_clean', 'Raumreinigung', [['roborock', 'Roborock'], ['dreame', 'Dreame'], [typeof c.vacuum?.segment_clean === 'object' ? c.vacuum.segment_clean : { service: '', key: 'segments' }, 'Eigener Dienst']], 'roborock'), ...(typeof c.vacuum?.segment_clean === 'object' ? [F.text('vacuum/segment_clean/service', 'Dienst', 'z. B. vacuum.send_command'), F.text('vacuum/segment_clean/key', 'Feld für die Räume', 'segments')] : []), F.sw('vacuum/map_trim', 'Kartenrand abschneiden', true)],
    ['Zonen', F.sw('vacuum/zone', 'Zonen aufziehen', false, 'Nur Roborock'), ...(c.vacuum?.zone ? [F.num('vacuum/zone/max_repeats', 'Durchgänge höchstens', 2, 1, 1, 3), F.num('vacuum/zone/min_size', 'Kleinste Kante', 0.3, 0.1, 0.1, 2, ' m'), F.num('vacuum/zone/mm_per_pixel', 'Maßstab der Karte', 12.5, 0.5, 1, 100, ' mm')] : [])],
    ['Saugstärke', F.multi('vacuum/fan_speeds', 'Stufen', arr(h?.states[c.vacuum?.entity]?.attributes.fan_speed_list).map((o) => [o, FAN_TEXT[o] || o]))],
    ['Programme', F.ent('vacuum/mode_entity', 'Reinigungsmodus', 'select'), F.list('vacuum/modes', 'Modus', 'leer', () => [['', edName, edVacModes(c, h).length ? F.opt('option', 'Einstellung', edVacModes(c, h)) : F.text('option', 'Einstellung')]])],
    ['Schnellwahl', F.list('vacuum/presets', 'Programm', [['Taste oder Skript', {}], ['Bestimmte Räume', { rooms: [] }], ['Alle Räume', { name: 'Alles', rooms: 'all' }]], (o) => [['', edName, F.text('sub', 'Zusatz'), ...(o.rooms === undefined ? [F.ent('entity', 'Auslöser', 'press')] : o.rooms === 'all' ? [] : [F.nrs('rooms', 'Nummern der Räume', 'z. B. 3, 2')])]])],
    ['Knöpfe der Station', F.list('vacuum/dock_actions', 'Knopf', 'press', () => [['', edName, F.ent('entity', 'Schalter oder Taste', 'press'), F.icon('play'), F.text('active', 'Text beim Laufen'), F.ent('remaining', 'Restzeit', 'sensor')]])],
    ['Pflege', F.list('vacuum/maintenance', 'Teil', 'sensor', () => [['', edName, F.ent('entity', 'Restzeit', 'sensor'), F.num('max', 'Neu hält es', 100, 10, 10, 1000, ' h'), F.icon('brush')]])], ['Meldungen', F.list('vacuum/problems', 'Meldung', 'state', edProblem)]] },
  planer: { n: 'Planer', g: () => [['Kalender', F.list('calendars', 'Kalender', 'calendar', () => [['', edName, F.ent('entity', 'Kalender', 'calendar'), F.color(true)]]), F.num('planer/days', 'Tage in der Liste', 14, 1, 1, 90)],
    ['Einkaufsliste', F.ent('planer/todo', 'Liste', 'todo'), F.text('planer/todo_name', 'Name'), F.num('planer/todo_done', 'Zuletzt gekauft', 8, 1, 0, 30), F.text('planer/todo_done_name', 'Überschrift dazu', 'Zuletzt gekauft')]] },
  network: { n: 'Netzwerk', g: (c) => { const q = c.network?.plan || 'vacuum', gr = (c.network?.view || 'plan') === 'plan' || c.network?.switch; return [['Anzeige', F.opt('network/view', 'Design', Object.entries(NW_VIEWS), 'plan'), F.sw('network/switch', 'Auf der Seite umschalten', false), F.opt('network/links', 'Verbindungen', [[undefined, 'Genutzte'], ['all', 'Alle']]), F.sw('network/names', 'Namen', true), F.sw('network/values', 'Empfang in dBm', true)],
    ...(gr ? [['Grundriss', F.opt('network/plan', 'Woher', [['vacuum', 'Saugroboter'], ['rooms', 'Selbst zeichnen'], ['image', 'Eigenes Bild']], 'vacuum'), ...(q === 'vacuum' ? [F.ent('network/map', 'Karte', 'image', { std: c.vacuum?.map })] : q === 'image' ? [F.text('network/image', 'Adresse des Bildes', '/local/grundriss.png')] : []), ...(q === 'rooms' ? [] : [F.opt('network/tint', 'Farben', [[undefined, 'Schlicht'], ['color', 'Wie im Bild']])])],
    ...(q === 'rooms' ? [['Räume', F.list('network/rooms', 'Raum', 'area', () => [['', edName, F.area()]], { auto: 'Aus deinen Räumen' })]] : [])] : []),
    ['Empfang', F.num('network/good', 'Gut ab', -75, 1, -95, -40, ' dBm'), F.num('network/weak', 'Schwach unter', -85, 1, -100, -50, ' dBm'), F.text('network/gateway', 'Name der Zentrale', 'Zentrale')],
    ['Messen', F.sw('network/auto', 'Automatisch neu messen', false, 'Im Takt der Uhr, bei 60 min zur vollen Stunde'), ...(c.network?.auto ? [F.num('network/auto_minutes', 'Alle', 60, 5, 5, 240, ' min')] : [])]]; } },
  other: { n: 'Sonstiges', g: () => [['', F.list('now', 'Kachel', ED_NOW, edDevice(true))]] },
  groupalarm: { n: 'Groupalarm', g: () => [['Einsatz', ...[['active', 'Alarm aktiv', 'binary'], ['keyword', 'Stichwort'], ['message', 'Meldung'], ['address', 'Adresse'], ['distance', 'Entfernung'], ['priority', 'Priorität'], ['time', 'Alarmzeit'], ['units', 'Einheiten'], ['location', 'Einsatzort', 'tracker']].map(([k, n, d]) => F.ent('groupalarm/' + k, n, d || 'sensor'))],
    ['Rückmeldung', ...[['accepted', 'Zusagen'], ['declined', 'Absagen'], ['open', 'Offen'], ['feedback', 'Meine Rückmeldung'], ['accept', 'Taste „Zusagen“', 'press'], ['decline', 'Taste „Absagen“', 'press'], ['available', 'Verfügbar', 'switch']].map(([k, n, d]) => F.ent('groupalarm/' + k, n, d || 'sensor'))], ['Mehr', F.ent('groupalarm/calendar', 'Termine', 'calendar'), F.num('groupalarm/map_zoom', 'Kartenzoom', 16, 1, 6, 18), F.text('groupalarm/map_tiles', 'Andere Karte', 'https://…/{z}/{x}/{y}.png'), F.text('groupalarm/map_credit', 'Quellenangabe', '© basemap.de / BKG')]] },
};
const ED_KEYS = ['pages', 'default_page', 'weather', 'demo', 'ambient', 'alerts', 'people', 'weather_tile', 'calendar_tile', 'scenes', 'security', 'rooms', 'climate', 'covers', 'cameras', 'vacuum', 'calendars', 'planer', 'network', 'now', 'groupalarm', 'energy', 'kiosk', 'auto_reload', 'scaling'];
const edNorm = (config) => { const c = structuredClone(config); for (const k of ['covers', 'cameras']) if (Array.isArray(c[k])) c[k] = { items: c[k] }; return c; };
// gleicher Inhalt, egal in welcher Reihenfolge die Felder stehen
const ED_BINS = 'energy/bins/types';
const edPlain = (o) => JSON.stringify(o, (k, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map((x) => [x, v[x]])) : v));
const edSame = (a, b) => edPlain(a) === edPlain(b);
const edGet = (c, p) => p.split('/').reduce((o, k) => (o === null || o === undefined || typeof o !== 'object' ? undefined : o[k]), c);
// setzt einen Wert, legt fehlende Stufen an und macht aus „light.x“ bei Bedarf { entity: light.x }; undefined entfernt das Feld
function edSet(c, p, v) {
  const ks = p.split('/'), last = ks.pop();
  let o = c;
  ks.forEach((k, i) => { const nx = ks[i + 1] ?? last; if (typeof o[k] === 'string' && o[k]) o[k] = /^\d+$/.test(nx) ? [o[k]] : { entity: o[k] }; else if (o[k] === null || typeof o[k] !== 'object') { if (v === undefined) o[k] = undefined; else o[k] = /^\d+$/.test(nx) ? [] : {}; } if (o[k] === undefined) { delete o[k]; o = {}; } else o = o[k]; });
  if (v === undefined) delete o[last]; else o[last] = v;
}
const ED_CSS = `
:host{display:block;font-size:15px;line-height:1.35;color:var(--primary-text-color,#1c2333);--l:var(--divider-color,#dfe3ea);--p:var(--primary-color,#2f6fd0);--t:var(--ged-text,var(--p));--k:var(--ged-on,#fff);--s:var(--secondary-text-color,#667085);--b:var(--secondary-background-color,#f2f4f8)}
*{box-sizing:border-box}button,input{font:inherit;color:inherit}button{cursor:pointer;border:0;background:none;padding:0}
.ic{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;flex:none;display:block}.ic.f{fill:currentColor}
button:focus-visible,input:focus-visible{outline:2px solid var(--p);outline-offset:1px}
.top{display:flex;align-items:center;gap:8px;margin-bottom:14px;min-height:44px}
.top .add{padding:0 2px;flex:1}.top h4{margin:0 2px;flex:1}
.top h3{font-size:18px;font-weight:500;margin:0;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.seg{display:flex;flex:1;background:var(--b);border-radius:12px;padding:3px}.seg button{flex:1;height:38px;border-radius:10px;color:var(--s)}.seg .on{background:var(--card-background-color,#fff);color:inherit;font-weight:500;box-shadow:0 1px 3px #0002}
.ib{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;color:var(--s);flex:none}.ib:hover:not(:disabled){background:var(--b);color:inherit}.ib:disabled{opacity:.25;cursor:default}
.sm{width:34px}.undo{padding:0 12px;height:40px;border-radius:12px;color:var(--t)}.undo:disabled{opacity:.35;cursor:default}
.box{border:1px solid var(--l);border-radius:14px;overflow:hidden;margin-bottom:12px}
.row{display:flex;align-items:center;gap:4px;min-height:56px;padding:4px 6px 4px 14px}.row+.row{border-top:1px solid var(--l)}
.nt{flex:1;min-width:0;text-align:left;display:block;padding:4px 0}.nt b,.nt span{display:block;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nt span{font-size:13px;font-weight:400;color:var(--s)}
.nt.leer span{opacity:.8}.nt.aus{opacity:.5}
h4{font-size:14px;font-weight:500;color:var(--s);margin:18px 2px 8px}
.in{width:100%;height:44px;border:1px solid var(--l);border-radius:12px;padding:0 14px;background:var(--card-background-color,#fff)}
.sym{width:40px;height:40px;border-radius:12px;background:var(--b);display:grid;place-items:center;flex:none;margin:0 10px 0 -4px}
.add{display:flex;align-items:center;gap:10px;width:100%;min-height:48px;padding:0 14px;color:var(--t);font-weight:500}.row+.add{border-top:1px solid var(--l)}
.sw{width:48px;height:28px;border-radius:14px;background:var(--l);position:relative;margin-right:8px;flex:none}.sw::after{content:'';position:absolute;left:3px;top:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:transform .15s}.sw.on{background:var(--ged-sw,var(--p))}.sw.on::after{transform:translateX(20px)}
.sym2{display:flex;flex-wrap:wrap;gap:6px;padding:8px 12px 12px}.sym2 button{width:40px;height:40px;border-radius:10px;display:grid;place-items:center;color:var(--s)}.sym2 button:hover{background:var(--b)}.sym2 .on{background:var(--p);color:var(--k)}
.pk{border:1px solid var(--l);border-radius:14px;margin-top:10px;max-height:min(58vh,520px);overflow:auto}.pk button{display:flex;width:100%;align-items:center;gap:10px;min-height:54px;padding:4px 14px}.pk button+button{border-top:1px solid var(--l)}.pk button:hover{background:var(--b)}.pk em{font-style:normal;color:var(--s);font-size:13px;flex:none}.pk p{padding:18px;margin:0;color:var(--s)}
.pk .on{color:var(--t);background:var(--b)}
.val{display:flex;align-items:center;gap:2px}.val b{min-width:52px;text-align:center;font-weight:500}
.del{color:var(--error-color,#c5372c);padding:0 14px;height:44px;border-radius:12px;display:flex;align-items:center;gap:8px}.del:hover{background:var(--b)}
.row.f{padding-right:12px;gap:14px;flex-wrap:wrap}.row.f>b{font-weight:500;flex:0 1 36%;min-width:110px}.row.f>.in{flex:1;width:auto;min-width:150px;height:42px}
.chips{display:flex;align-items:center;flex-wrap:wrap;gap:6px;flex:1;justify-content:flex-end;padding:6px 0}.chips button{min-height:38px;padding:0 14px;border-radius:19px;background:var(--b)}.chips .on{background:var(--p);color:var(--k)}
.chips .co{width:34px;min-height:34px;padding:0;border-radius:50%;border:3px solid transparent;background-clip:padding-box}.chips .co.on{border-color:currentColor;color:inherit}.bl svg{width:26px;height:30px}.bl .snw{display:none}.row.as{gap:8px}.row.as>b{flex:0 1 21%}.chips .pt{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:7px;vertical-align:-1px;box-shadow:0 0 0 1px #fff8}.chips input[type=color]{width:42px;height:38px;padding:2px;border:1px solid var(--l);border-radius:12px;background:none;cursor:pointer}
.sym.k{width:34px;height:34px;margin:0 10px 0 0;border-radius:10px}.pair{gap:8px}.pair .in{height:42px;min-width:0}
input[type=time]{color-scheme:inherit}.in[type=time]{max-width:130px}
`;

// ---------- Ersteinrichtung aus dem, was Home Assistant schon kennt
const edKind = (h, d, id, loose) => { const [re, cls] = ED_KINDS[d]; return re.test(id) && (loose || !cls || cls.includes(h.states[id]?.attributes.device_class)); };
const edUsable = (h) => Object.keys(h.states).filter((id) => { const e = h.entities?.[id]; return !(e?.hidden || e?.entity_category); });
function edSibling(h, id, d) { // passende Entität am selben Gerät
  const E = h.entities || {}, dev = E[id]?.device_id;
  return dev ? Object.keys(E).find((x) => E[x].device_id === dev && h.states[x] && edKind(h, d, x)) : undefined;
}
// Raum oder Heizkörper aus einem Bereich
function edFromArea(h, area, rooms) {
  const o = { name: h.areas[area].name }, ids = edUsable(h).filter((id) => areaOf({ _hass: h }, id) === area);
  if (rooms) o.area = area;
  for (const d of ['climate', 'temperature', 'humidity']) { const x = (d !== 'climate' && o.climate && edSibling(h, o.climate, d)) || ids.find((id) => edKind(h, d, id)); if (x) o[d] = x; }
  if (rooms) o.lights = ids.filter((id) => id.startsWith('light.')).map((entity) => ({ entity }));
  if (rooms && /garten|terrasse|balkon|außen|aussen|hof|einfahrt/i.test(o.name)) o.outdoor = true;
  return o;
}
// Vorschlag für eine neue Karte: was es nicht gibt, wird ausgeblendet und lässt sich später einschalten
function edSetup(h) {
  const ids = edUsable(h), all = (re) => ids.filter((id) => re.test(id)), items = (re) => all(re).map((entity) => ({ entity }));
  const c = { rooms: Object.keys(h.areas || {}).map((a) => edFromArea(h, a, true)).filter((r) => r.lights.length || r.climate).sort((a, b) => a.name.localeCompare(b.name, 'de')) };
  const covers = items(/^cover\./), cams = items(/^camera\./), cals = items(/^calendar\./), [weather] = all(/^weather\./), [todo] = all(/^todo\./), [robot] = all(/^vacuum\./);
  c.energy = { house: 'klassisch' };
  if (weather) c.weather = weather;
  if (covers.length) c.covers = { items: covers };
  if (cams.length) c.cameras = { items: cams };
  if (cals.length) c.calendars = cals;
  if (todo) c.planer = { todo };
  if (robot) { const map = edSibling(h, robot, 'image'), battery = edSibling(h, robot, 'battery'); c.vacuum = { entity: robot, ...(map ? { map } : {}), ...(battery ? { battery } : {}) }; }
  if (robot === undefined) c.network = { plan: 'rooms' };
  const matter = nwDevs({ _hass: h }).length > 0;
  const no = { climate: !c.rooms.some((r) => r.climate), covers: !covers.length, cameras: !cams.length, vacuum: !robot, planer: !weather && !cals.length && !todo };
  if (matter || Object.values(no).some(Boolean)) c.pages = [...pageList({}), ...(matter ? [{ id: 'network' }] : [])].map((p) => (no[p.id] ? { ...p, hidden: true } : Object.keys(p).length === 1 ? p.id : p));
  return c;
}

class GlassHomeEditor extends HTMLElement {
  constructor() {
    super();
    this._c = null;
    this._undo = [];
    this._v = { tab: null, stack: [], pick: null, sym: null, q: '' }; // stack: geöffnete Einträge [{ p: Pfad, f: Listenfeld }]
    this.attachShadow({ mode: 'open' }).innerHTML = `<style>${ED_CSS}</style><div id="e"></div>`;
    this._e = this.shadowRoot.getElementById('e');
    this._e.addEventListener('click', (ev) => { const b = ev.target.closest('[data-a]'); if (b && !b.disabled) { const [a, ...r] = b.dataset.a.split('|'); this['_' + a](...r); } });
    this._e.addEventListener('input', (ev) => this._type(ev.target));
    this._e.addEventListener('change', (ev) => this._key(ev.target));
  }

  setConfig(config) {
    const c = edNorm(config);
    if (this._c && edSame(c, this._c)) return; // eigene Änderung kommt zurück
    if (this._c) this._undo.length = 0;
    this._c = c;
    this._last = null;
    this._trim(); this._draw();
  }
  // In den Einstellungen des Dashboards: nur ein Bereich, die Reiter stehen dort schon oben
  only(tab) { if (this._only === tab) return; this._only = tab; Object.assign(this._v, { tab, stack: [], pick: null, sym: null }); this._draw(); }
  set hass(h) { const first = !this._h; this._h = h; if (first) this._draw(); }

  // ---------- Daten
  // ohne eigene Liste gelten die vier üblichen Tonnen; erst beim Ändern kommen sie in die Konfiguration
  _get(p) { return edGet(!this._c.energy?.bins?.types && p.startsWith(ED_BINS) ? { energy: { bins: { types: BIN_TYPES } } } : this._c, p); }
  _top() { return this._v.stack.at(-1); }
  _abs(k) { const t = this._top(); return t ? `${t.p}/${k}` : k; }
  _groups() { const t = this._top(); return t ? t.f.i(ent(this._get(t.p)), this._c) : ED_SECTIONS[this._v.tab].g(this._c, this._h); }
  _field(k) { for (const [, ...l] of this._groups()) for (const f of l) if (f.k === k) return f; return null; }
  _trim() { const s = this._v.stack; while (s.length && this._get(s.at(-1).p) === undefined) s.pop(); Object.assign(this._v, { pick: null, sym: null }); }
  // key: Tippen im selben Feld zählt als ein Schritt
  _change(fn, key) {
    const next = structuredClone(this._c), leer = !edGet(next, ED_BINS), bins = next.energy?.bins;
    if (leer && this._v.tab === 'bins') edSet(next, ED_BINS, structuredClone(BIN_TYPES));
    fn(next);
    if (leer && JSON.stringify(edGet(next, ED_BINS)) === JSON.stringify(BIN_TYPES)) { delete next.energy.bins.types; if (!bins && !Object.keys(next.energy.bins).length) delete next.energy.bins; if (!this._c.energy && !Object.keys(next.energy).length) delete next.energy; }
    if (JSON.stringify(next) === JSON.stringify(this._c)) return;
    if (!key || this._last !== key) { this._undo.push(this._c); if (this._undo.length > 50) this._undo.shift(); }
    this._last = key || null;
    this._c = next;
    this._send();
  }
  _set(k, v) { this._change((c) => edSet(c, this._abs(k), v)); this._draw(); }
  _rw(c, k) { const p = this._abs(k), l = arr(edGet(c, p)); edSet(c, p, l); return l; } // Liste zum Ändern
  _send() { this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: structuredClone(this._c) }, bubbles: true, composed: true })); }
  _st(id) { return this._h?.states[id]; }
  _label(id) { return this._st(id)?.attributes.friendly_name || id || ''; }
  _areaOf(id) { return areaOf({ _hass: this._h }, id); }
  _areaName(id) { return this._h?.areas?.[this._areaOf(id)]?.name || ''; }
  _ok(d, id, loose) { return edKind(this._h, d, id, loose); }
  _now(id) {
    const s = this._st(id); if (!s) return '';
    if (id.startsWith('climate.')) return isNum(s.attributes.current_temperature) ? `${nf(s.attributes.current_temperature)} °C` : '';
    if (/^(button|scene|image|calendar|camera|input_button)\./.test(id)) return '';
    return isNum(s.state) ? `${nf(s.state, Number(s.state) % 1 ? 1 : 0)} ${s.attributes.unit_of_measurement || ''}` : { on: 'an', off: 'aus', unavailable: 'nicht erreichbar', unknown: '–' }[s.state] || (s.state.length > 24 ? '' : s.state);
  }
  _sibling(id, d) { return edSibling(this._h, id, d); }

  // ---------- Aktionen
  _tab(t) { Object.assign(this._v, { tab: t || null, stack: [], pick: null, sym: null }); this._draw(); }
  _open(k, i) { const f = this._field(k); this._v.stack.push({ p: `${this._abs(k)}/${i}`, f }); Object.assign(this._v, { pick: null, sym: null }); this._draw(); }
  _back() { const v = this._v; if (v.pick) v.pick = null; else if (v.stack.length) v.stack.pop(); else v.tab = null; v.sym = null; this._draw(); }
  _revert() { if (!this._undo.length) return; this._c = this._undo.pop(); this._last = null; this._trim(); this._send(); this._draw(); }
  _move(k, i, d) { i = Number(i); d = Number(d); this._change((c) => { const l = this._rw(c, k); if (l[i + d] !== undefined) [l[i], l[i + d]] = [l[i + d], l[i]]; }); this._draw(); }
  _del(k, i) { this._change((c) => { this._rw(c, k).splice(Number(i), 1); }); this._draw(); }
  _remove() { // geöffneten Eintrag entfernen
    const p = this._top().p, i = p.lastIndexOf('/');
    this._change((c) => { edGet(c, p.slice(0, i)).splice(Number(p.slice(i + 1)), 1); });
    this._v.stack.pop(); this._v.sym = null; this._draw();
  }
  _toggle(k) { const f = this._field(k), on = this._get(this._abs(k)) ?? f.std; this._set(k, !on === f.std ? undefined : !on); }
  _step(k, d) { const f = this._field(k), v = Number(this._get(this._abs(k)) ?? f.std), n = clamp(Math.round((v + Number(d) * f.step) * 100) / 100, f.lo, f.hi); this._set(k, n); }
  _opt(k, i) { const f = this._field(k), v = f.o[i][0]; this._set(k, v); }
  _multi(k, i) { // alle an = nichts eintragen, alle aus = false
    const f = this._field(k), v = this._get(this._abs(k)), l = arr(v), id = (x) => x?.option ?? x, an = new Set(v === false ? [] : l.length ? l.map(id) : f.o.map(([x]) => x)), w = f.o[i][0];
    if (an.has(w)) an.delete(w); else an.add(w);
    this._set(k, !an.size ? false : an.size === f.o.length && !l.some((x) => typeof x === 'object') ? undefined : f.o.filter(([x]) => an.has(x)).map(([x]) => l.find((y) => id(y) === x) ?? x));
  }
  _assign(i, id) {
    const t = this._titles()[i], b = this._c.energy?.bins, std = binOf(b, t, false)?.id ?? '', z = { ...(b?.assign || {}) };
    if (id === std) delete z[t]; else z[t] = id;
    this._set('energy/bins/assign', Object.keys(z).length ? z : undefined);
  }
  // Titel der kommenden Termine, einmal je Kalenderauswahl geladen
  _titles() {
    const b = this._c.energy?.bins, cals = arr(this._c.calendars).map(ent).filter((k) => this._st(k.entity) && (!b?.calendar || b.calendar === (k.name || this._label(k.entity)))), key = cals.map((k) => k.entity).join();
    if (this._evK !== key) {
      this._evK = key; this._ev = null;
      const von = dayStart(), bis = new Date(+von + 120 * 864e5);
      Promise.all(cals.map((k) => this._h.callApi('GET', `calendars/${k.entity}?start=${encodeURIComponent(von.toISOString())}&end=${encodeURIComponent(bis.toISOString())}`).catch(() => []))).then((r) => { if (this._evK !== key) return; this._ev = [...new Set(r.flat().map((e) => String(e.summary || '').trim()).filter(Boolean))]; if (this._v.tab === 'bins' && !this._v.stack.length) this._draw(); });
    }
    if (!this._ev) return null;
    const l = [...new Set([...this._ev, ...Object.keys(b?.assign || {})])];
    return l.sort((x, y) => !binOf(b, x) - !binOf(b, y) || x.localeCompare(y, 'de'));
  }
  _val(k, v) { this._v.sym = null; this._set(k, v || undefined); }
  _sym(k) { this._v.sym = this._v.sym === k ? null : k; this._draw(); }
  _pairadd(k) { this._change((c) => { const p = this._abs(k); edSet(c, p, { ...(edGet(c, p) || {}), '': '' }); }); this._draw(); const l = this._e.querySelectorAll(`[data-pk="${k}"]`); l[l.length - 1]?.focus(); }
  _pairdel(k, i) { this._change((c) => { const p = this._abs(k), l = Object.entries(edGet(c, p)); l.splice(i, 1); edSet(c, p, l.length ? Object.fromEntries(l) : undefined); }); this._draw(); }
  // Seiten: erst beim Ändern entsteht eine eigene Liste. Ausgeblendete behalten darin Platz und Namen (hidden: true)
  _pages() {
    const l = pageList(this._c);
    if (!this._c.groupalarm) l.forEach((p, i) => { if (p.id === 'groupalarm') l[i] = { ...p, hidden: true }; });
    return [...l, ...Object.keys(PAGE_META).filter((id) => id !== 'settings' && !l.some((p) => p.id === id)).map((id) => ({ id, ...(id === 'home' ? { name: 'Übersicht' } : {}), hidden: true }))];
  }
  _start(l) { const on = l.filter((p) => !p.hidden); return (on.find((p) => p.id === this._c.default_page) || on[0])?.id; }
  _pgset(l, ga) {
    const erste = this._pages().find((p) => !p.hidden)?.id, neu = l.find((p) => !p.hidden).id;
    this._change((c) => {
      if (ga && !c.groupalarm) c.groupalarm = {}; // zum ersten Mal eingeschaltet: die Geräte kommen im eigenen Tab dazu
      if (neu !== erste) delete c.default_page; // die oberste Seite ist die Startseite
      c.pages = l.map((p) => (Object.keys(p).length === 1 ? p.id : p));
    });
    this._draw();
  }
  _pgmove(i, d) { const l = this._pages(); i = Number(i); d = Number(d); [l[i], l[i + d]] = [l[i + d], l[i]]; this._pgset(l); }
  _pgsw(id) {
    const l = this._pages().map((p) => { if (p.id !== id) return p; const { hidden, ...o } = p; return hidden ? o : { ...o, hidden: true }; });
    if (l.some((p) => !p.hidden && p.id !== 'groupalarm')) this._pgset(l, id === 'groupalarm'); // eine Seite muss bleiben
  }
  _own() { // eigene Klima-Karten aus den Räumen anlegen, um sie getrennt zu ordnen
    this._change((c) => edSet(c, 'climate/cards', arr(c.rooms).filter((r) => r.climate).map(({ name, climate, temperature, humidity, co2, valve, windows }) => JSON.parse(JSON.stringify({ name, climate, temperature, humidity, co2, valve, windows })))));
    this._draw();
  }
  _nwown() { const r = nwRooms({ ui: {}, _hass: this._h, cfg: { network: {}, rooms: arr(this._c.rooms) } }); this._set('network/rooms', r.map((x) => JSON.parse(JSON.stringify(x)))); }
  _pick(k) { Object.assign(this._v, { pick: k, q: '', sym: null }); this._draw(); this._e.querySelector('[data-t=q]')?.focus(); }
  _add(k) { const f = this._field(k); if (f.add === 'leer') this._new(k, f.neu?.() || {}); else this._pick(k); }
  _new(k, o) { this._change((c) => { this._rw(c, k).push(o); }); const i = arr(this._get(this._abs(k))).length - 1; this._open(k, i); this._e.querySelector('[data-t]')?.focus(); }
  _variant(i) { const k = this._v.pick; this._new(k, structuredClone(this._field(k).add[i][1])); }
  _choose(id) {
    const k = this._v.pick, f = this._field(k);
    this._v.pick = null;
    this._change((c) => {
      if (f.t === 'ents') { this._rw(c, k).push(id); return; }
      if (f.t === 'list') { this._rw(c, k).push({ entity: id }); return; }
      edSet(c, this._abs(k), id || undefined);
      if (id && k === 'climate') { delete edGet(c, this._top().p).entity; for (const d of ['temperature', 'humidity']) if (!edGet(c, this._abs(d))) { const x = this._sibling(id, d); if (x) edSet(c, this._abs(d), x); } }
      if (!id && k === 'climate') edSet(c, this._abs('entity'), undefined);
    });
    this._draw();
  }
  // Neuer Raum oder Heizkörper: aus einem Bereich von Home Assistant vorausgefüllt oder leer
  _area(area) {
    const k = this._v.pick;
    if (this._field(k).t === 'area') { this._v.pick = null; this._set(k, area || undefined); return; }
    const o = k === 'network/rooms' ? { name: this._h?.areas?.[area]?.name || '', ...(area ? { area } : {}), x: 38, y: 38, w: 24, h: 24 } : this._h?.areas?.[area] ? edFromArea(this._h, area, k === 'rooms') : { name: '' };
    this._new(k, o);
  }
  _type(el) {
    const [t, k, i] = (el.dataset.t || '').split('|'), v = el.value;
    if (t === 'q') { this._v.q = v; this._e.querySelector('.pk').innerHTML = this._hits(); return; }
    if (t !== 'f' && t !== 'pv') return;
    const p = this._abs(k), key = `${p}|${i ?? ''}`, neu = this._last !== key;
    this._change((c) => {
      if (t === 'pv') { const l = Object.entries(edGet(c, p)); l[i][1] = v; edSet(c, p, Object.fromEntries(l)); return; }
      const as = this._field(k).as, w = v.split(',').map((x) => x.trim()).filter(Boolean);
      // Der Raum findet seine Geräte über den gleichnamigen Bereich. Beim Umbenennen wird der Bereich deshalb festgehalten (nur der Name vor dem Tippen zählt)
      if (neu && k === 'name' && /^rooms\/\d+$/.test(this._top()?.p)) { const r = edGet(c, this._top().p), a = !r.area && roomArea({ _hass: this._h }, r); if (a) r.area = a; }
      edSet(c, p, !v.trim() ? undefined : as === 'nr' ? (isNum(v.replace(',', '.')) ? Number(v.replace(',', '.')) : v) : as === 'words' ? w : as === 'nrs' ? w.map((x) => (isNum(x) ? Number(x) : x)) : v);
    }, key);
    const u = this._e.querySelector('.undo'); if (u) u.disabled = !this._undo.length;
    const h = this._top() && this._e.querySelector('h3'); if (h) h.textContent = this._title(this._get(this._top().p));
  }
  _key(el) { // Zustand in „Eigene Texte“: erst nach dem Verlassen des Feldes, halbe Wörter könnten andere Einträge treffen
    if (el.type === 'color') { this._draw(); return; }
    const k = el.dataset.pk; if (k === undefined) return;
    this._change((c) => { const p = this._abs(k), l = Object.entries(edGet(c, p)), n = el.value.trim(); if (!l.some(([x], j) => x === n && j !== Number(el.dataset.i))) l[el.dataset.i][0] = n; edSet(c, p, Object.fromEntries(l)); });
    if (this._get(this._abs(k))[el.value.trim()] === undefined) this._draw();
  }

  // ---------- Darstellung
  _draw() {
    if (!this._c || !this._h) return;
    const v = this._v, wo = [v.tab, v.stack.at(-1)?.p, v.pick].join();
    if (this._wo !== undefined && this._wo !== wo) this.dispatchEvent(new CustomEvent('ed-top'));
    this._wo = wo;
    if (v.pick) { this._e.innerHTML = this._picker(); return; }
    if (!v.tab) { this._e.innerHTML = `<div class="top"><h3>Dashboard</h3>${this._undoBtn()}</div><div class="box">${this._tabs().map((k) => `<div class="row"><button class="nt" data-a="tab|${k}"><b>${ED_SECTIONS[k].n}</b></button><button class="ib sm" data-a="tab|${k}" aria-label="Öffnen">${ic('right')}</button></div>`).join('')}</div>`; return; }
    const t = this._top(), g = this._groups().filter((x) => x.length > 1);
    const zu = t || !this._only ? `<button class="ib" data-a="back" aria-label="Zurück">${ic('left')}</button><h3>${esc(t ? this._title(this._get(t.p)) : ED_SECTIONS[v.tab].n)}</h3>` : `<h4>${g[0][0]}</h4>`;
    this._e.innerHTML = `<div class="top">${zu}${this._undoBtn()}</div>${g.map(([n, ...l], i) => `${n && (i || t || !this._only) ? `<h4>${n}</h4>` : ''}<div class="box">${l.map((f) => this[`_r_${f.t}`](f, this._get(this._abs(f.k)))).join('')}</div>`).join('')}${t ? `<button class="del" data-a="remove">${ic('trash')}${t.f.n} entfernen</button>` : ''}`;
  }
  _tabs() { return Object.keys(ED_SECTIONS).filter((k) => pageShown(this._c, k) && (k !== 'groupalarm' || this._c.groupalarm)); }
  _title(x) { const o = ent(x); return o.name || o.text || o.label || (o.entity || o.climate ? this._label(o.entity || o.climate) : '') || { internet: 'Internet', calendar: 'Nächster Termin', todo: 'Einkaufsliste', ventilation: 'Lüften empfohlen' }[o.type] || 'Ohne Namen'; }
  _undoBtn() { return `<button class="undo" data-a="revert"${this._undo.length ? '' : ' disabled'}>Rückgängig</button>`; }
  _arrows(a, i, n) { return `<button class="ib sm" data-a="${a}|${i}|-1" aria-label="Nach oben"${i ? '' : ' disabled'}>${ic('up')}</button><button class="ib sm" data-a="${a}|${i}|1" aria-label="Nach unten"${i < n - 1 ? '' : ' disabled'}>${ic('down')}</button>`; }
  _who(id) { return this._st(id) ? this._label(id) : /platzhalter/.test(id) ? 'Platzhalter' : `${id} – gibt es nicht`; }
  _switch(a, on, n) { return `<button class="sw${on ? ' on' : ''}" data-a="${a}" role="switch" aria-checked="${!!on}" aria-label="${esc(n)}"></button>`; }
  _r_ent(f, id) {
    if (f.k === 'climate' && !id) id = this._get(this._abs('entity'));
    if (!id) id = f.std;
    return `<div class="row"><button class="nt${id ? '' : ' leer'}" data-a="pick|${f.k}"><b>${f.n}</b><span>${id ? esc(this._who(id)) : 'Auswählen'}</span></button><button class="ib sm" data-a="pick|${f.k}" aria-label="${esc(f.n)} auswählen">${ic('right')}</button></div>`;
  }
  _r_area(f, id) {
    const o = ent(this._get(this._top().p)), a = roomArea({ _hass: this._h }, o);
    return `<div class="row"><button class="nt" data-a="pick|area"><b>${f.n}</b><span>${esc(this._h.areas?.[a]?.name || 'Auswählen')}</span></button><button class="ib sm" data-a="pick|area" aria-label="Bereich auswählen">${ic('right')}</button></div>`;
  }
  _r_text(f, v) { const e = f.k === 'name' && this._top() ? ent(this._get(this._top().p)) : {}; return `<label class="row f"><b>${f.n}</b><input class="in" data-t="f|${f.k}" value="${esc(Array.isArray(v) ? v.join(', ') : v ?? '')}" placeholder="${esc(f.ph || (e.entity ? this._label(e.entity) : ''))}"></label>`; }
  _r_num(f, v) { const n = Number(v ?? f.std), d = f.step % 1 ? 1 : 0; return `<div class="row"><div class="nt"><b>${f.n}</b></div><div class="val"><button class="ib sm" data-a="step|${f.k}|-1" aria-label="Weniger">${ic('minus')}</button><b>${nf(n, n % 1 ? Math.max(1, d) : d)}${f.u}</b><button class="ib sm" data-a="step|${f.k}|1" aria-label="Mehr">${ic('plus')}</button></div></div>`; }
  _r_sw(f, v) { return `<div class="row"><div class="nt"><b>${f.n}</b>${f.sub ? `<span>${f.sub}</span>` : ''}</div>${this._switch(`toggle|${f.k}`, v ?? f.std, f.n)}</div>`; }
  _r_opt(f, v) { return `<div class="row f"><b>${f.n}</b><div class="chips">${f.o.map(([x, n], i) => `<button class="${(v ?? f.std) === x ? 'on' : ''}" data-a="opt|${f.k}|${i}">${esc(n)}</button>`).join('')}</div></div>`; }
  _r_multi(f, v) { const l = arr(v), an = (x) => v !== false && (!l.length || l.some((y) => (y?.option ?? y) === x)); return `<div class="row f"><b>${f.n}</b><div class="chips">${f.o.map(([x, n], i) => `<button class="${an(x) ? 'on' : ''}" data-a="multi|${f.k}|${i}">${esc(n)}</button>`).join('') || '<span>Der Saugroboter meldet keine Stufen</span>'}</div></div>`; }
  _r_assign() {
    const l = this._titles(), b = this._c.energy?.bins, T = binTypes(b);
    if (!l?.length) return `<div class="row"><div class="nt leer"><span>${l ? 'Keine Termine gefunden. Kalender hinzufügen: Reiter Planer.' : 'Termine laden …'}</span></div></div>`;
    return l.map((t, i) => { const x = binOf(b, t); return `<div class="row f as"><b>${esc(t)}</b><div class="chips">${[...T, { id: '', name: 'Keine' }].map((y) => `<button class="${(x?.id ?? '') === y.id ? 'on' : ''}" data-a="assign|${i}|${esc(y.id)}">${y.color ? `<i class="pt" style="background:${esc(y.color)}"></i>` : ''}${esc(y.name || 'Ohne Namen')}</button>`).join('')}</div></div>`; }).join('');
  }
  _r_color(f, v) { return `<div class="row f"><b>${f.n}</b><div class="chips">${(f.hex ? [...new Set([...(Array.isArray(f.hex) ? f.hex : ED_HEX), ...(v ? [v] : [])])].map((x) => [x, x]) : Object.entries(ED_NAMED)).map(([x, c]) => `<button class="co${x === v ? ' on' : ''}" style="background-color:${esc(c)}" data-a="val|${f.k}|${esc(x)}" aria-label="Farbe ${esc(x)}"></button>`).join('')}${f.hex ? `<input type="color" data-t="f|${f.k}" value="${/^#[0-9a-f]{6}$/i.test(v || '') ? v : '#8b93a3'}" aria-label="Eigene Farbe">` : ''}</div></div>`; }
  _r_icon(f, v) {
    const cur = v || f.std;
    return `<div class="row"><button class="nt" data-a="sym|${f.k}"><b>${f.n}</b></button><button class="sym k" data-a="sym|${f.k}" aria-label="Symbol ändern">${ic(cur)}</button></div>${this._v.sym === f.k ? `<div class="sym2">${ED_ICONS.map((s) => `<button class="${s === cur ? 'on' : ''}" data-a="val|${f.k}|${s}" aria-label="${s}">${ic(s)}</button>`).join('')}</div><label class="row f"><b>Material-Symbol</b><input class="in" data-t="f|${f.k}" value="${esc(String(v || '').includes(':') ? v : '')}" placeholder="mdi:fridge"></label>` : ''}`;
  }
  _r_time(f, v) {
    const sun = v === 'sunrise' || v === 'sunset', uhr = !v || /^\d{1,2}:\d{2}$/.test(v);
    return `<div class="row f"><b>${f.n}</b><div class="chips">${sun ? `<button data-a="val|${f.k}|07:00">Uhrzeit</button>` : `<input class="in"${uhr ? ' type="time"' : ''} data-t="f|${f.k}" value="${esc(uhr && v ? v.padStart(5, '0') : v || '')}" aria-label="${esc(f.n)}">`}<button class="${v === 'sunrise' ? 'on' : ''}" data-a="val|${f.k}|sunrise">Sonnenaufgang</button><button class="${v === 'sunset' ? 'on' : ''}" data-a="val|${f.k}|sunset">Sonnenuntergang</button></div></div>`;
  }
  _r_map(f, v) {
    const e = this._top() && this._st(ent(this._get(this._top().p)).entity);
    return `${Object.entries(v || {}).map(([k, x], i) => `<div class="row pair"><input class="in" data-pk="${f.k}" data-i="${i}" value="${esc(k)}" placeholder="${esc(e?.state || 'Zustand')}" aria-label="Zustand"><input class="in" data-t="pv|${f.k}|${i}" value="${esc(x)}" placeholder="Text" aria-label="Text"><button class="ib sm" data-a="pairdel|${f.k}|${i}" aria-label="Entfernen">${ic('trash')}</button></div>`).join('')}${v && '' in v ? '' : `<div class="row"><button class="add" style="padding:0" data-a="pairadd|${f.k}">${ic('plus')}${f.n ? 'Eigener Text' : 'Text'} für einen Zustand</button></div>`}`;
  }
  _r_ents(f, v) { return `${arr(v).map((x, i) => { const id = ent(x).entity; return `<div class="row"><div class="nt"><b>${esc(this._who(id))}</b></div><button class="ib sm" data-a="del|${f.k}|${i}" aria-label="Entfernen">${ic('trash')}</button></div>`; }).join('')}<div class="row"><button class="add" style="padding:0" data-a="pick|${f.k}">${ic('plus')}${f.n} hinzufügen</button></div>`; }
  _r_pages() {
    const l = this._pages(), start = this._start(l);
    return l.map((p, i) => (`<div class="row"><div class="nt${p.hidden ? ' aus' : ''}"><b>${esc(p.name || PAGE_META[p.id].name)}</b>${p.id === start ? '<span>Startseite</span>' : ''}</div>${this._arrows('pgmove', i, l.length)}${this._switch(`pgsw|${p.id}`, !p.hidden, `${p.name || PAGE_META[p.id].name} anzeigen`)}</div>`)).join('');
  }
  _r_list(f, v) {
    const l = arr(v), sub = (o) => {
      if (f.k === 'rooms') return [arr(o.lights).length ? `${arr(o.lights).length} ${plural(arr(o.lights).length, 'Licht', 'Lichter')}` : '', o.climate ? 'Heizung' : ''].filter(Boolean).join(' · ') || 'Noch leer';
      if (f.bild) return arr(o.words).join(', ');
      const id = o.entity || o.climate; return id ? (this._st(id) ? (o.name || o.text ? this._label(id) : '') : this._who(id)) : o.time || (o.from ? `${o.from} – ${o.to || ''}` : '');
    }, zeit = (s) => String(s).replace('sunrise', 'Sonnenaufgang').replace('sunset', 'Sonnenuntergang');
    if (f.own && !l.length) return `<div class="row"><div class="nt"><b>Wie unter „Räume“</b><span>Alle Räume mit Thermostat</span></div></div><div class="row"><button class="add" style="padding:0" data-a="own">Eigene Liste anlegen</button></div>`;
    if (f.auto && !l.length) return `<div class="row"><div class="nt"><b>${f.auto}</b><span>Ziehen auf der Seite Netzwerk mit „Anordnen“</span></div></div><div class="row"><button class="add" style="padding:0" data-a="nwown">Eigene Liste anlegen</button></div>`;
    return `${l.map((x, i) => { const o = ent(x), s = sub(o); return `<div class="row">${f.bild ? `<span class="sym k bl">${f.bild(o)}</span>` : o.icon || f.std ? `<span class="sym k">${ic(o.icon || f.std)}</span>` : ''}<button class="nt" data-a="open|${f.k}|${i}"><b>${esc(this._title(o))}</b>${s ? `<span>${esc(zeit(s))}</span>` : ''}</button>${this._arrows(`move|${f.k}`, i, l.length)}<button class="ib sm" data-a="open|${f.k}|${i}" aria-label="Bearbeiten">${ic('right')}</button></div>`; }).join('')}<div class="row"><button class="add" style="padding:0" data-a="add|${f.k}">${ic('plus')}${f.n} hinzufügen</button></div>`;
  }
  _picker() {
    const f = this._field(this._v.pick), such = !Array.isArray(f.add);
    return `<div class="top"><button class="ib" data-a="back" aria-label="Zurück">${ic('left')}</button><h3>${f.add === 'area' ? 'Aus Home Assistant übernehmen' : f.n}</h3></div>${such ? `<input class="in" data-t="q" value="${esc(this._v.q)}" placeholder="Suchen" aria-label="Suchen">` : ''}<div class="pk">${this._hits()}</div>`;
  }
  _hits() {
    const k = this._v.pick, f = this._field(k), p = this._abs(k), words = this._v.q.toLowerCase().split(/\s+/).filter(Boolean), hit = (s) => words.every((w) => s.toLowerCase().includes(w));
    if (Array.isArray(f.add)) return f.add.map(([n], i) => `<button data-a="variant|${i}"><span class="nt"><b>${n}</b></span></button>`).join('');
    if (f.t === 'area' || f.add === 'area') {
      // schon angelegte Räume weglassen; ein Bereich kann aber mehrere Heizkörper haben
      const used = k === 'rooms' ? arr(this._c.rooms).map((r) => roomArea({ _hass: this._h }, r)) : [];
      const l = Object.values(this._h.areas || {}).filter((a) => hit(a.name) && !used.includes(a.area_id)).sort((a, b) => a.name.localeCompare(b.name, 'de'));
      return `<button data-a="area|">${ic(f.t === 'area' ? 'x' : 'plus')}<span class="nt"><b>${f.t === 'area' ? 'Wie der Raumname' : 'Leer anfangen'}</b></span></button>${l.map((a) => `<button data-a="area|${esc(a.area_id)}"><span class="nt"><b>${esc(a.name)}</b></span></button>`).join('')}`;
    }
    const many = f.t !== 'ent', d = many ? f.d || f.add : f.d, val = this._get(p) ?? (k === 'climate' ? this._get(this._abs('entity')) : undefined), cur = many ? arr(val).map((x) => ent(x).entity) : [val];
    const r = this._v.stack.length ? ent(this._get(this._v.stack[0].p)) : null, here = r && /^(rooms|climate\/cards)\//.test(this._v.stack[0].p) ? roomArea({ _hass: this._h }, r) : null;
    const alle = words.length > 0 || !Object.keys(this._h.states).some((id) => this._ok(d, id)); // gibt es nichts mit passender Klasse, stehen alle dieser Art da
    const l = Object.keys(this._h.states).filter((id) => { const e = this._h.entities?.[id]; return this._ok(d, id, alle) && !e?.hidden && !(many && cur.includes(id)) && (d !== 'light' || !e?.entity_category); })
      .map((id) => ({ id, n: this._label(id), a: this._areaName(id) })).filter((x) => hit(`${x.n} ${x.id} ${x.a}`))
      .map((x) => ({ ...x, r: cur.includes(x.id) ? 0 : (here && this._areaOf(x.id) === here ? 1 : 2) + (this._ok(d, x.id) ? 0 : 3) + (d === 'light' && !x.id.startsWith('light.') ? 1 : 0) }))
      .sort((a, b) => a.r - b.r || a.n.localeCompare(b.n, 'de'));
    const none = !many && cur[0] && !words.length ? `<button data-a="choose|">${ic('x')}<span class="nt"><b>Nichts zuordnen</b></span></button>` : '';
    return none + (l.slice(0, 100).map((x) => `<button class="${x.r === 0 ? 'on' : ''}" data-a="choose|${esc(x.id)}"><span class="nt"><b>${esc(x.n)}</b><span>${esc([x.a, x.id].filter(Boolean).join(' · '))}</span></span><em>${esc(this._now(x.id))}</em></button>`).join('') || '<p>Nichts Passendes gefunden</p>');
  }
}
if (!customElements.get('glass-home-card-editor')) customElements.define('glass-home-card-editor', GlassHomeEditor);
GlassHomeCard.getStubConfig = (hass) => (hass?.states ? edSetup(hass) : { rooms: [] });
GlassHomeCard.getConfigElement = () => document.createElement('glass-home-card-editor');
