// ---------------------------------------------------------------- Karte
const STAGE_W = 1280;
const TOGGLE_DOMAINS = ['light', 'switch', 'fan', 'input_boolean', 'automation', 'humidifier', 'siren'];
const PLACEHOLDER = 'Platzhalter – hier ist noch kein Gerät hinterlegt';

// Home Assistant baut die Karte manchmal neu auf (nach dem Speichern auf irgendeinem Gerät, nach einem Verbindungsabbruch,
// beim Neuladen). Dann soll wieder dieselbe Seite an derselben Stelle stehen. Gemerkt wird je Gerät und Browser-Tab.
const KEEP = 'glass-home-page';
const keepLoad = () => { try { const o = JSON.parse(sessionStorage.getItem(KEEP)); return o?.path === location.pathname ? o : null; } catch (e) { return null; } };

class GlassHomeCard extends HTMLElement {
  constructor() {
    super();
    this._opt = {};   // vorab angezeigte Zustände, bis Home Assistant bestätigt
    this._demo = {};  // Vorschau-Zustände (demo: true)
    this.ui = {};     // flüchtiger Oberflächen-Zustand
    this.data = {};   // nachgeladene Daten (Kalender, Verlauf …)
    this._lr = 0;
    this._phase = 'enter';
  }

  setConfig(config) {
    if (!config || typeof config !== 'object') throw new Error('Konfiguration fehlt');
    this._raw = config;
    this.cfg = normalize(config);
    this._base = { idle_home: this.cfg.idle_home, theme: this.cfg.theme || {}, alarm_jump: this.cfg.groupalarm?.jump !== false, alarm_show: this.cfg.groupalarm?.show_minutes, alarm_light: this.cfg.groupalarm?.light, energy: this.cfg.energy, nav: this.cfg.nav, ...Object.fromEntries(ED_KEYS.map((k) => [k, config[k]])) };
    this._applySettings();
    if (this._todoSub) { this._todoSub.then((u) => u && u()).catch(() => {}); this._todoSub = null; }
    this._todoFail = false;
    delete this.data.todo;
    this._demo = {};
    const k = this._page ? null : keepLoad();
    // nur solange die Rückkehr zur Standardseite noch nicht fällig wäre
    if (k && Date.now() - k.t < (this.cfg.idle_home || 720) * 60000 && this.cfg.pages.some((p) => p.id === k.page)) {
      this._page = k.page;
      this._phase = '';
      this._keepT = k.t;
      this._keepTop = k.top;
      Object.assign(this.ui, k.ui);
    }
    if (!this.cfg.pages.some((p) => p.id === this._page)) this._page = this.cfg.pages[0].id;
    this._lux = null;
    if (this._root) { if (this._hass) this._syncTheme(false); this._applyTheme(); this.update(true); }
  }

  getCardSize() { return 12; }
  getGridOptions() { return { columns: 'full', rows: 'auto' }; }

  set hass(hass) {
    const prev = this._hass;
    this._hass = hass;
    if (!this._root) this._build();
    let changed = !prev;
    const now = Date.now();
    for (const id of Object.keys(this._opt)) {
      const o = this._opt[id];
      if (now - o.t > 5000 || hass.states[id]?.state === o.state) { delete this._opt[id]; changed = true; }
    }
    // nur neu zeichnen, wenn sich eine verwendete Entität geändert hat
    if (!changed) for (const id of this._watch) if (hass.states[id] !== prev.states[id]) { changed = true; break; }
    if (!changed) for (const id of PAGES[this._page]?.watch?.(this) || []) if (hass.states[id] !== prev.states[id]) { changed = true; break; }
    if (hass.connection && !this._fcSub) this._subscribeForecast();
    if (hass.connection?.subscribeEvents && !this._cfSub) this._subscribeConfig();
    if (hass.connection && !this._todoSub && !this._todoFail) this._subscribeTodo();
    if (changed) this.update();
    this._alarmCheck();
  }
  get hass() { return this._hass; }

  connectedCallback() {
    this._lastAct = this._keepT || Date.now(); // die Zeit bis zur Rückkehr läuft weiter
    this._keepT = 0;
    this._onResize = () => this._fit();
    window.addEventListener('resize', this._onResize);
    if (window.ResizeObserver) { this._ro = new ResizeObserver(() => this._fit()); this._ro.observe(this); }
    this._onFs = () => {
      if (!document.fullscreenElement && !this._wantKiosk()) this._unkiosk();
      [50, 300].forEach((t) => setTimeout(() => this._fit(), t));
    };
    document.addEventListener('fullscreenchange', this._onFs);
    this._clock = setInterval(() => {
      this._fit();
      this._navInd();
      const m = new Date().getMinutes();
      if (m !== this._min) { this._min = m; this.update(); }
      this._alarmCheck();
      this._idleCheck();
      PAGES[this._page]?.tick?.(this);
      nwAuto(this);
    }, 5000);
    gaLightResume(this);
    if (this._wantKiosk()) this._kiosk();
    [0, 300, 1000, 2500].forEach((t) => setTimeout(() => { this._fit(); this._navInd(); }, t));
    // neue Version der Karte erkennen (kurz nach dem Start, alle 2 Minuten und beim Zurückkehren zur Seite)
    this._verT = setTimeout(() => this._checkVersion(), 12000);
    this._verI = setInterval(() => this._checkVersion(), 120000);
    this._onVis = () => { if (!document.hidden) this._checkVersion(); };
    document.addEventListener('visibilitychange', this._onVis);
    if (this._hass?.connection && !this._fcSub) this._subscribeForecast();
    if (this._page === 'settings' && this._root) this.update(true); // der Editor startet erst, wenn die Karte zu sehen ist
  }

  _keep() {
    const { room, vacSel, vacPreset, setTab } = this.ui;
    try { sessionStorage.setItem(KEEP, JSON.stringify({ path: location.pathname, page: this._page, t: this._lastAct || Date.now(), top: this._top || 0, ui: { room, vacSel, vacPreset, setTab } })); } catch (e) { /* ohne Speicher: Startseite */ }
  }

  disconnectedCallback() {
    window.removeEventListener('resize', this._onResize);
    document.removeEventListener('fullscreenchange', this._onFs);
    this._ro?.disconnect();
    clearInterval(this._clock);
    clearInterval(this._gaI);
    this._gaL = null;
    clearTimeout(this._verT);
    clearInterval(this._verI);
    document.removeEventListener('visibilitychange', this._onVis);
    if (this._cfSub) { this._cfSub.then((u) => u && u()).catch(() => {}); this._cfSub = null; }
    if (this._fcSub) { this._fcSub.then((u) => u && u()).catch(() => {}); this._fcSub = null; }
    if (this._todoSub) { this._todoSub.then((u) => u && u()).catch(() => {}); this._todoSub = null; }
  }

  // Liegt in Home Assistant ein anderer Stand der Karte als der gerade laufende, lädt die Seite einmal neu.
  // Abschalten mit auto_reload: false.
  async _checkVersion() {
    if (this.cfg?.auto_reload === false || !this._hass?.callWS || this._reloading || this.ui.todoAdd) return;
    try {
      const builds = [];
      let datei = null; // als Datei eingebunden (Marktplatz): dort ändert sich mit jeder Version die Adresse
      for (const r of await this._hass.callWS({ type: 'lovelace/resources' })) {
        const i = String(r.url).indexOf('base64,');
        if (i < 0) { if (/\/glass-home-card(-[\w.]+)?\.js/.test(r.url)) datei = r.url; continue; }
        const m = /Glass Home build:([0-9a-f]+)/.exec(atob(r.url.slice(i + 7, i + 7 + 160)));
        if (m) builds.push(m[1]);
      }
      if (!builds.length && datei) { if (!GlassHomeCard.datei) GlassHomeCard.datei = datei; else if (GlassHomeCard.datei !== datei) builds.push(datei); }
      if (!builds.length || builds.includes(BUILD)) return;
      // höchstens ein Versuch je Stand, damit nie eine Neulade-Schleife entsteht
      if (sessionStorage.getItem('glass-home-reload') === builds[0]) return;
      sessionStorage.setItem('glass-home-reload', builds[0]);
      this._reloading = true;
      this.toast('Neue Version – wird geladen');
      setTimeout(() => location.reload(), 1600);
    } catch (e) { /* ohne Leserecht oder in der Vorschau: einfach nichts tun */ }
  }

  // ---------- Aufbau
  _build() {
    if (!document.querySelector('link[data-glass-home-font]')) {
      const l = document.createElement('link');
      l.rel = 'stylesheet';
      l.dataset.glassHomeFont = '';
      l.href = 'https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600&display=swap';
      document.head.appendChild(l);
    }
    this._root = this.attachShadow({ mode: 'open' });
    this._root.innerHTML = `<style>${CSS}</style><div id="stage"><div class="amb"></div><header></header><main></main><nav></nav><div id="sheet"></div><div id="toast"></div>
      <svg width="0" height="0" style="position:absolute"><defs><linearGradient id="gh-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd8ff" stop-opacity=".55"/><stop offset="1" stop-color="#bcd8ff" stop-opacity="0"/></linearGradient></defs></svg></div>`;
    this._stage = this._root.getElementById('stage');
    this._header = this._stage.querySelector('header');
    this._main = this._stage.querySelector('main');
    this._nav = this._stage.querySelector('nav');
    this._sheet = this._root.getElementById('sheet');
    this._toastEl = this._root.getElementById('toast');
    this._tpl = document.createElement('template');
    const st = this._stage;
    st.addEventListener('click', (e) => this._click(e));
    st.addEventListener('pointerdown', (e) => this._down(e));
    st.addEventListener('pointermove', (e) => this._move(e));
    ['pointerup', 'pointercancel'].forEach((t) => st.addEventListener(t, (e) => this._up(e, t === 'pointercancel')));
    st.addEventListener('scroll', (e) => {
      if (e.target !== this._main) return;
      this._top = this._main.scrollTop;
      clearTimeout(this._keepS);
      this._keepS = setTimeout(() => this._keep(), 200);
    }, { capture: true, passive: true });
    st.addEventListener('wheel', (e) => { vlWheel(this, e); nwzWheel(this, e); }, { passive: false });
    st.addEventListener('contextmenu', (e) => e.preventDefault());
    st.addEventListener('keydown', (e) => {
      this._lastAct = Date.now();
      if (e.key === 'Escape') { if (this.ui.enPop || this.ui.enCfg) ACTIONS.enzu(this); else if (this.ui.netPop != null) ACTIONS.netzu(this); else if (this.ui.nwLog) ACTIONS.nwlog(this); else ACTIONS.roomclose(this); }
      if (!e.target.matches?.('.tin')) return;
      e.stopPropagation();
      if (e.target.matches('.enin')) { if (e.key === 'Enter') e.target.blur(); return; }
      if (e.key === 'Enter') ACTIONS.todoadd(this);
      else if (e.key === 'Escape') ACTIONS.todoclose(this);
    });
    // Eingabefelder: data-inp bei jedem Zeichen, data-chg nach dem Verlassen
    for (const [ev, k] of [['input', 'inp'], ['change', 'chg']]) st.addEventListener(ev, (e) => { const n = e.target.dataset?.[k]; if (n) { this._lastAct = Date.now(); ACTIONS[n]?.(this, '', e.target); } });
    this._syncTheme(false);
    this._applyTheme();
    this._fit();
    if (window.ResizeObserver) new ResizeObserver(() => this._navInd()).observe(this._nav);
    document.fonts?.addEventListener?.('loadingdone', () => this._navInd());
    clearTimeout(this._pt);
    this._pt = setTimeout(() => { this._phase = ''; this.update(true); }, 1400);
  }

  _applyTheme() {
    const t = this.cfg?.theme || {};
    const bg = this._dark ? t.background_dark : t.background;
    if (bg) this._stage.style.background = bg; else this._stage.style.removeProperty('background');
    const amb = this._stage.querySelector('.amb');
    amb.style.display = this.cfg?.ambient === false ? 'none' : '';
    amb.classList.toggle('move', this.cfg?.ambient === 'motion');
  }

  // ---------- Einstellungen (Seite mit dem Zahnrad)
  // Es gibt nur einen gemeinsamen Stand in Home Assistant. _st: geänderte Werte, die gerade erst gespeichert werden.
  _settings() {
    if (!this._st) { this._st = {}; try { localStorage.removeItem('glass-home-settings'); } catch (e) { /* Rest früherer Versionen */ } }
    return this._st;
  }
  _applySettings() {
    const s = this._settings(), b = this._base;
    this.cfg.idle_home = s.idle_home ?? b.idle_home;
    const t = { ...b.theme };
    for (const k of THEME_KEYS) if (s[k] !== undefined) { if (s[k] === null) delete t[k]; else t[k] = s[k]; }
    this.cfg.theme = t;
    this.cfg.energy = s.energy ?? b.energy;
    this.cfg.nav = s.nav ?? b.nav;
    // alles, was der Editor pflegt
    const e = this.editable(), raw = { ...this._raw };
    for (const k of ED_KEYS) if (k in e) raw[k] = e[k]; else delete raw[k];
    const n = normalize(raw);
    for (const k of ED_KEYS) this.cfg[k] = n[k];
    this._watch = [...collectEntities({ ...raw, energy: null }), 'sun.sun'];
    if (this.cfg.groupalarm) Object.assign(this.cfg.groupalarm, { jump: s.alarm_jump ?? b.alarm_jump, show_minutes: s.alarm_show ?? b.alarm_show ?? 5, light: s.alarm_light ?? b.alarm_light ?? this.cfg.groupalarm.light });
  }
  // Was der Editor in den Einstellungen pflegt, so wie es in der Konfiguration steht
  editable() {
    const s = this._settings(), o = {};
    for (const k of ED_KEYS) { const v = k in s ? s[k] : this._base[k]; if (v !== undefined && v !== null) o[k] = v; }
    // Springen, Dauer und Lichter des Groupalarms haben eigene Schalter
    if (o.groupalarm) { const { jump, show_minutes, light, ...rest } = o.groupalarm; o.groupalarm = rest; }
    const t = {};
    for (const k of ED_THEME) if (this.cfg.theme?.[k] !== undefined) t[k] = this.cfg.theme[k];
    if (Object.keys(t).length) o.theme = t;
    return edNorm(o);
  }
  // Änderungen aus dem Editor übernehmen und Abos und Zwischenspeicher erneuern, die daran hängen
  edited(n) {
    const o = this.editable(), ks = ED_KEYS.filter((k) => JSON.stringify(n[k]) !== JSON.stringify(o[k]));
    for (const k of ks) this.setSetting(k, n[k] ?? null);
    const th = ED_THEME.filter((k) => JSON.stringify(n.theme?.[k]) !== JSON.stringify(o.theme?.[k]));
    for (const k of th) this.setSetting(k, n.theme?.[k] ?? null);
    if (th.length) this._lux = null;
    const off = (k) => { this[k]?.then((u) => u && u()).catch(() => {}); this[k] = null; };
    if (ks.includes('weather')) { off('_fcSub'); delete this.data.forecast; }
    if (ks.includes('planer')) { off('_todoSub'); this._todoFail = false; delete this.data.todo; }
    for (const k of Object.keys(this.data)) if (/^(hist|histc|events|tonnen|coverlog|todo:.*)$/.test(k)) delete this.data[k];
    if (ks.includes('ambient') || th.length) this._applyTheme();
    if (ks.includes('demo')) this._demo = {};
  }
  setSetting(key, value) {
    if (this._hass.user && !this._hass.user.is_admin) { this.toast('Ändern geht nur mit einem Verwalter-Konto', 3600); return; }
    this._settings()[key] = value;
    this._applySettings();
    clearTimeout(this._saveT);
    this._saveT = setTimeout(() => this._saveSettings(), 1500);
  }
  // Schreibt die geänderten Werte in die Dashboard-Konfiguration – so gelten sie auf allen Geräten
  async _saveSettings() {
    const s = { ...this._settings() };
    if (!Object.keys(s).length) return;
    try {
      const seg = location.pathname.split('/')[1];
      const url_path = !seg || seg === 'lovelace' ? null : seg;
      const conf = await this._hass.callWS({ type: 'lovelace/config', url_path, force: false });
      const cards = findOwnCards(conf);
      if (!cards.length) throw new Error('Karte nicht gefunden');
      for (const card of cards) {
        if (s.idle_home !== undefined) card.idle_home = s.idle_home;
        const t = { ...(card.theme || {}) };
        for (const k of THEME_KEYS) if (s[k] !== undefined) { if (s[k] === null) delete t[k]; else t[k] = s[k]; }
        if (Object.keys(t).length) card.theme = t; else delete card.theme;
        if (s.energy !== undefined) card.energy = s.energy;
        if (s.nav !== undefined) card.nav = s.nav;
        for (const k of ED_KEYS) if (k in s) {
          if (s[k] === null) delete card[k];
          else if (k === 'groupalarm') { const own = {}; for (const x of ['jump', 'show_minutes', 'light']) if (card.groupalarm?.[x] !== undefined) own[x] = card.groupalarm[x]; card.groupalarm = { ...s.groupalarm, ...own }; }
          else card[k] = s[k];
        }
        if (s.alarm_jump !== undefined && card.groupalarm) card.groupalarm = { ...card.groupalarm, jump: s.alarm_jump };
        if (s.alarm_show !== undefined && card.groupalarm) card.groupalarm = { ...card.groupalarm, show_minutes: s.alarm_show };
        if (s.alarm_light !== undefined && card.groupalarm) card.groupalarm = { ...card.groupalarm, light: s.alarm_light };
      }
      this._keep();
      await this._hass.callWS({ type: 'lovelace/config/save', url_path, config: conf });
      // gespeichert: was sich inzwischen nicht wieder geändert hat, steht jetzt in der Konfiguration
      const cur = this._settings();
      for (const k of Object.keys(s)) if (cur[k] === s[k]) { delete cur[k]; if (k === 'idle_home' || k === 'energy' || k === 'nav' || ED_KEYS.includes(k) || k.startsWith('alarm_')) this._base[k] = s[k]; else { this._base.theme = { ...this._base.theme, [k]: s[k] }; if (s[k] === null) delete this._base.theme[k]; } }
    } catch (e) {
      console.warn('[glass-home] speichern', e);
      this._st = {}; // zurück auf den gemeinsamen Stand
      this._applySettings();
      this.toast('Nicht gespeichert – bitte nochmal versuchen', 3600);
      this.update(true);
    }
  }

  // Ändert ein anderes Gerät die Einstellungen, gelten sie hier sofort – ohne Neuladen
  _subscribeConfig() {
    this._cfSub = this._hass.connection.subscribeEvents(async (ev) => {
      const seg = location.pathname.split('/')[1];
      const url_path = !seg || seg === 'lovelace' ? null : seg;
      if ((ev.data?.url_path ?? null) !== url_path) return;
      try {
        const cards = findOwnCards(await this._hass.callWS({ type: 'lovelace/config', url_path, force: false }));
        if (this.isConnected && cards.length === 1 && JSON.stringify(cards[0]) !== JSON.stringify(this._raw)) this.setConfig(cards[0]);
      } catch (e) { /* beim nächsten Laden */ }
    }, 'lovelace_updated');
    this._cfSub.catch(() => {});
  }

  // ---------- Hell / Dunkel
  // Automatik: nach Helligkeitssensor (theme.sensor), sonst nach Uhrzeit. null = keine Automatik (mode: light / dark).
  _themeAuto() {
    const t = this.cfg.theme || {};
    if ((t.mode ?? 'auto') !== 'auto') return null;
    const lux = t.sensor && this._hass.states[t.sensor] ? this.num(t.sensor) : null;
    if (lux !== null) {
      const below = Number(t.dark_below ?? 10), above = Number(t.light_above ?? below * 2);
      if (lux < below) this._lux = 'dark'; else if (lux > above) this._lux = 'light';
      if (this._lux) return this._lux; // dazwischen bleibt es, wie es ist – sonst flackert es in der Dämmerung
    }
    const a = clockOf(this, t.light_from ?? '08:00'), b = clockOf(this, t.light_until ?? '18:00');
    if (a === null || b === null) return 'light';
    const d = new Date(), n = d.getHours() * 60 + d.getMinutes();
    return (a <= b ? n >= a && n < b : n >= a || n < b) ? 'light' : 'dark';
  }
  // Was gerade gelten soll: die Wahl am Schalter (bis zum nächsten Wechsel der Automatik), sonst die Automatik
  _themeWant() {
    const t = this.cfg.theme || {};
    const auto = this._themeAuto();
    if (this._thO === undefined) { try { this._thO = JSON.parse(localStorage.getItem('glass-home-theme') || 'null'); } catch (e) { this._thO = null; } }
    if (this._thO && auto && this._thO.a !== auto) this._themeStore(null);
    const o = this._thO;
    if (o && (o.m === 'dark' || o.m === 'light') && t.toggle !== false) return o.m;
    return auto || (t.mode === 'dark' ? 'dark' : 'light');
  }
  _themeStore(o) {
    this._thO = o;
    try { if (o) localStorage.setItem('glass-home-theme', JSON.stringify(o)); else localStorage.removeItem('glass-home-theme'); } catch (e) { /* egal */ }
  }
  _syncTheme(animate) {
    const dark = this._themeWant() === 'dark';
    if (dark === this._dark) return;
    const first = this._dark === undefined;
    this._dark = dark;
    const apply = () => { this._stage.classList.toggle('dark', this._dark); this.style.background = this._dark ? '#0a1020' : ''; this._applyTheme(); };
    if (this._wipe) return; // läuft gerade ein Wechsel, übernimmt er am Ende den neuesten Stand
    if (first || !animate || !this._stage.animate) { apply(); return; }
    // Wechsel: die neue Farbe breitet sich kreisförmig vom Schalter aus, danach bauen sich die Kacheln neu auf
    const btn = this._header.querySelector('.thm');
    let x = this._sw - 60, y = 46;
    if (btn) { x = btn.offsetWidth / 2; y = btn.offsetHeight / 2; for (let n = btn; n && n !== this._stage; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; } }
    const r = Math.ceil(Math.hypot(Math.max(x, this._sw - x), Math.max(y, this._sh - y))) + 8;
    const w = (this._wipe = document.createElement('div'));
    w.className = 'wipe' + (dark ? ' dark' : '');
    const bg = dark ? this.cfg.theme?.background_dark : this.cfg.theme?.background;
    if (bg) w.style.background = bg;
    this._stage.appendChild(w);
    const done = () => { w.remove(); if (this._wipe === w) this._wipe = null; };
    w.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${r}px at ${x}px ${y}px)` }], { duration: 640, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'forwards' }).finished.then(() => {
      apply();
      if (!this._going) {
        this._phase = 'enter';
        this._render();
        clearTimeout(this._pt);
        this._pt = setTimeout(() => { this._phase = ''; this.update(true); }, 1300);
      }
      return w.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: 'ease', fill: 'forwards' }).finished;
    }).then(done, done);
  }

  // Füllt die verfügbare Fläche: 1280 Entwurfspixel in der Breite, die Höhe ergibt sich aus dem Bildschirm.
  _fit() {
    if (!this._stage) return;
    const rect = this.getBoundingClientRect();
    const h = Math.max(300, window.innerHeight - Math.max(0, rect.top));
    if (this.style.height !== h + 'px') this.style.height = h + 'px';
    const w = Math.max(300, Math.min(rect.width || window.innerWidth, window.innerWidth - Math.max(0, rect.left)));
    let s = w / STAGE_W;
    if (h / s < 640) s = h / 640; // sehr breite Bildschirme: an der Höhe ausrichten
    const sw = w / s, sh = h / s;
    if (this._sw === sw && this._sh === sh && this._scale === s) return;
    this._sw = sw; this._sh = sh; this._scale = s;
    this._stage.style.width = sw + 'px';
    this._stage.style.height = sh + 'px';
    this._stage.classList.toggle('short', sh < 760); // 16:9-Bildschirme: etwas engere Abstände
    // „zoom“ zeichnet Schrift und Linien in der Zielgröße (scharf); nur wo es fehlt, wird skaliert
    if (this._zoomOk === undefined) this._zoomOk = !!window.CSS?.supports?.('zoom', '1.5') && this.cfg?.scaling !== 'transform';
    if (this._zoomOk) { this._stage.style.zoom = s; this._stage.style.transform = 'none'; }
    else { this._stage.style.zoom = ''; this._stage.style.transform = `scale(${s})`; }
    this._navInd();
    if (this._page === 'energy') this.update();
  }

  // ---------- Zustände
  S(id) {
    if (!id || !this._hass) return undefined;
    const real = this._hass.states[id];
    if (real) {
      const o = this._opt[id];
      return o ? { ...real, state: o.state, attributes: { ...real.attributes, ...(o.attributes || {}) } } : real;
    }
    if (this.cfg.demo) return this._demo[id] || (this._demo[id] = demoState(id, this.cfg));
    return undefined;
  }
  isDemo(id) { return !!this.cfg.demo && !this._hass.states[id]; }
  on(id) { return this.S(id)?.state === 'on'; }
  num(id) { const s = this.S(id); return s && isNum(s.state) ? Number(s.state) : null; }
  label(o) { return o.name || this.S(o.entity)?.attributes.friendly_name || o.entity || ''; }
  url(path) { return path && path.startsWith('/') && this._hass.hassUrl ? this._hass.hassUrl(path) : path; }
  allLights() {
    const seen = new Set(); const out = [];
    for (const r of this.cfg.rooms) for (const l of r.lights) if (l.entity && !seen.has(l.entity)) { seen.add(l.entity); out.push(l); }
    return out;
  }
  in(extra) { return `data-in style="--i:${this._in++}${extra ? ';' + extra : ''}"`; }

  // ---------- Dienste
  call(domain, service, data = {}, target) {
    const ids = arr(data.entity_id ?? target?.entity_id);
    if (ids.length) {
      const demo = ids.filter((i) => this.isDemo(i));
      const real = ids.filter((i) => this._hass.states[i]);
      if (demo.length) this._demoCall(service, data, demo);
      if (!real.length) return Promise.resolve();
      if (data.entity_id !== undefined) data = { ...data, entity_id: real.length === 1 ? real[0] : real };
      else target = { ...target, entity_id: real };
    }
    return Promise.resolve(this._hass.callService(domain, service, data, target)).catch((e) => {
      this.toast('Fehler: ' + (e?.message || e));
    });
  }

  _demoCall(service, data, ids) {
    for (const id of ids) {
      const d = this.S(id);
      if (!d) continue;
      const dom = id.split('.')[0];
      if (dom === 'cover') { this._demoCover(d, service, data); continue; }
      if (service === 'turn_on' && TOGGLE_DOMAINS.includes(dom)) d.state = 'on';
      else if (service === 'turn_off') d.state = 'off';
      else if (service === 'toggle') d.state = d.state === 'on' ? 'off' : 'on';
      else if (service === 'set_temperature') d.attributes.temperature = data.temperature;
      else if (service === 'set_hvac_mode') d.state = data.hvac_mode;
      else if (service === 'lock') d.state = 'locked';
      else if (service === 'unlock') d.state = 'unlocked';
      else if (dom === 'vacuum') {
        if (service === 'start' || service === 'send_command') d.state = 'cleaning';
        else if (service === 'pause') d.state = 'paused';
        else if (service === 'return_to_base') { d.state = 'returning'; setTimeout(() => { d.state = 'docked'; this.update(); }, 4000); }
      }
      d.last_changed = new Date().toISOString();
    }
    this.update(true);
  }

  _demoCover(d, service, data) {
    clearInterval(d._t);
    const cur = Number(d.attributes.current_position ?? 100);
    if (service === 'stop_cover') { d.state = cur > 0 ? 'open' : 'closed'; d.last_changed = new Date().toISOString(); return; }
    const to = service === 'open_cover' ? 100 : service === 'close_cover' ? 0 : clamp(Number(data.position ?? cur), 0, 100);
    if (to === cur) return;
    d.state = to > cur ? 'opening' : 'closing';
    d.attributes.target_position = to;
    d._t = setInterval(() => {
      const p = Number(d.attributes.current_position);
      const n = to > p ? Math.min(to, p + 6) : Math.max(to, p - 6);
      d.attributes.current_position = n;
      if (n === to) { clearInterval(d._t); d.state = n > 0 ? 'open' : 'closed'; d.last_changed = new Date().toISOString(); }
      this.update();
    }, 320);
  }

  toggle(id) {
    const s = this.S(id);
    if (!s) { this.toast(PLACEHOLDER); return; }
    if (s.state === 'unavailable') { this.toast('Gerät ist gerade nicht erreichbar'); return; }
    const dom = id.split('.')[0];
    const on = s.state === 'on';
    if (!this.isDemo(id)) this._opt[id] = { state: on ? 'off' : 'on', t: Date.now() };
    this.call(TOGGLE_DOMAINS.includes(dom) ? dom : 'homeassistant', on ? 'turn_off' : 'turn_on', { entity_id: id });
    this.update(true);
  }

  // Schaltet eine Liste von Lichtern/Schaltern aus (nach Domäne gebündelt).
  turnOff(entities) {
    const by = {};
    for (const id of entities) {
      if (this.S(id)?.state !== 'on') continue;
      (by[id.split('.')[0]] ||= []).push(id);
      if (!this.isDemo(id)) this._opt[id] = { state: 'off', t: Date.now() };
    }
    let n = 0;
    for (const [dom, ids] of Object.entries(by)) {
      n += ids.length;
      this.call(TOGGLE_DOMAINS.includes(dom) ? dom : 'homeassistant', 'turn_off', { entity_id: ids });
    }
    this.update(true);
    return n;
  }

  // Führt einen frei konfigurierten Eintrag aus: entity (Szene, Skript, Knopf …) oder action {service, data, target}.
  run(o) {
    const a = o.action && typeof o.action === 'object' ? o.action : null;
    if (a?.service) { const [d, s] = a.service.split('.'); return this.call(d, s, a.data || {}, a.target); }
    const id = o.entity;
    if (!id) return Promise.resolve();
    if (!this.S(id)) { this.toast(PLACEHOLDER); return Promise.resolve(false); }
    const dom = id.split('.')[0];
    if (dom === 'scene') return this.call('scene', 'turn_on', { entity_id: id });
    if (dom === 'script') return this.call('script', 'turn_on', { entity_id: id });
    if (dom === 'button' || dom === 'input_button') return this.call(dom, 'press', { entity_id: id });
    if (dom === 'automation') return this.call('automation', 'trigger', { entity_id: id });
    this.toggle(id);
    return Promise.resolve();
  }

  moreInfo(id) {
    if (!id) return;
    if (!this._hass.states[id]) { this.toast(PLACEHOLDER); return; }
    this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true }));
  }

  haptic(kind = 'light') {
    this.dispatchEvent(new CustomEvent('haptic', { detail: kind, bubbles: true, composed: true }));
  }

  toast(msg, ms = 2600) {
    this._toastEl.textContent = msg;
    this._toastEl.classList.add('show');
    clearTimeout(this._tt);
    this._tt = setTimeout(() => this._toastEl.classList.remove('show'), ms);
  }

  // Doppeltipp-Schutz: erster Tipp „scharf“, zweiter Tipp innerhalb von 4,5 s führt aus.
  arm(key, msg) {
    if (this.ui.armed === key && Date.now() - this.ui.armedAt < 4500) {
      this.ui.armed = null;
      clearTimeout(this._at);
      return true;
    }
    this.ui.armed = key;
    this.ui.armedAt = Date.now();
    this.toast(msg, 4300);
    clearTimeout(this._at);
    this._at = setTimeout(() => { if (this.ui.armed === key) { this.ui.armed = null; this.update(true); } }, 4500);
    this.update(true);
    return false;
  }

  // ---------- nachgeladene Daten
  load(key, ttl, fn) {
    const d = this.data[key];
    const now = Date.now();
    if (d && (d.loading || now - d.t < ttl)) return d.v;
    this.data[key] = { v: d?.v, t: now, loading: true };
    Promise.resolve().then(fn).then(
      (v) => { this.data[key] = { v, t: Date.now() }; this.update(); },
      (e) => { console.warn('[glass-home]', key, e); this.data[key] = { v: d?.v, t: Date.now(), err: true }; this.update(); },
    );
    return d?.v;
  }

  async fetchEvents(days) {
    const start = dayStart();
    const end = new Date(+start + days * 864e5);
    const out = [];
    await Promise.all(this.cfg.calendars.map(async (cal) => {
      if (!cal.entity) return;
      if (!this._hass.states[cal.entity]) {
        if (this.cfg.demo) for (const e of arr(cal.demo_events)) {
          const s = new Date(+start + (e.in_days || 0) * 864e5);
          if (e.time) { const [h, m] = e.time.split(':'); s.setHours(+h, +m); }
          out.push({ s, e: new Date(+s + (e.time ? 36e5 : 864e5)), allDay: !e.time, title: e.title, cal: cal.name, color: cal.color });
        }
        return;
      }
      const list = await this._hass.callApi('GET', `calendars/${cal.entity}?start=${encodeURIComponent(start.toISOString())}&end=${encodeURIComponent(end.toISOString())}`);
      for (const e of list || []) {
        const allDay = !!e.start.date;
        const s = new Date(allDay ? e.start.date + 'T00:00:00' : e.start.dateTime);
        const en = new Date(allDay ? e.end.date + 'T00:00:00' : e.end.dateTime);
        out.push({ s, e: en, allDay, title: e.summary, cal: cal.name || this.S(cal.entity)?.attributes.friendly_name, color: cal.color });
      }
    }));
    out.sort((a, b) => a.s - b.s);
    return out;
  }
  events() { return this.load('events', 600e3, () => this.fetchEvents(this.cfg.planer.days)) || []; }

  // Letzter echter Zustand einer Entität, die zwischendurch „unknown“ meldet (z. B. Kaffeemaschine,
  // die nur ein paar Minuten lang sendet): { s: Zustand, t: Zeitpunkt } oder null. Nur Lesezugriff auf den Verlauf.
  lastKnown(id) {
    const lk = (this._lk ||= {});
    const s = this._hass?.states[id];
    if (s && !['unknown', 'unavailable'].includes(s.state)) { lk[id] = { s: s.state, t: Date.parse(s.last_changed) || Date.now() }; return lk[id]; }
    if (lk[id] === undefined && s && this._hass.callWS) {
      lk[id] = null;
      this._hass.callWS({
        type: 'history/history_during_period', start_time: new Date(Date.now() - 7 * 864e5).toISOString(),
        entity_ids: [id], minimal_response: true, no_attributes: true, significant_changes_only: false,
      }).then((r) => {
        const p = (r[id] || []).filter((x) => !['unknown', 'unavailable', ''].includes(x.s)).pop();
        if (p && !lk[id]) { lk[id] = { s: p.s, t: (p.lc ?? p.lu) * 1000 }; this.update(true); }
      }).catch(() => {});
    }
    return lk[id] || null;
  }

  // Verlauf der letzten Stunden: { entity: [{t, v}] }. attr: Attributname statt Zustand (z. B. current_temperature).
  async fetchHistory(ids, hours, attr) {
    const real = ids.filter((i) => this._hass.states[i]);
    const out = {};
    if (real.length) {
      const r = await this._hass.callWS({
        type: 'history/history_during_period', start_time: new Date(Date.now() - hours * 36e5).toISOString(),
        entity_ids: real, minimal_response: !attr, no_attributes: !attr, significant_changes_only: false,
      });
      for (const id of real) {
        out[id] = (r[id] || []).map((p) => ({ t: (p.lu ?? p.lc) * 1000, v: Number(attr ? p.a?.[attr] : p.s) })).filter((p) => isFinite(p.v) && p.t);
      }
    }
    if (this.cfg.demo) for (const id of ids) if (!out[id]) {
      const h = hash(id); const base = Number(this.S(id)?.state) || this.S(id)?.attributes.current_temperature || 20;
      const wave = (i) => Math.sin((i + (h % 20)) / 7) * 0.6 + Math.sin(i / 2.3 + h) * 0.1;
      out[id] = Array.from({ length: 49 }, (_, i) => ({ t: Date.now() - (48 - i) * hours * 75e3, v: Number(base) + (wave(i) - wave(48)) * Math.min(1, (48 - i) / 6) }));
    }
    return out;
  }

  // Einkaufsliste live mitlesen (To-do-Liste, z. B. Bring!)
  _subscribeTodo() {
    const id = this.cfg?.planer?.todo;
    if (!id || !this._hass.states[id] || !this._hass.connection?.subscribeMessage) return;
    const sub = this._hass.connection.subscribeMessage(
      (m) => { this.data.todo = { v: m.items || [], t: Date.now() }; this.update(); },
      { type: 'todo/item/subscribe', entity_id: id },
    );
    this._todoSub = sub;
    sub.catch(() => { if (this._todoSub === sub) { this._todoSub = null; this._todoFail = true; this.update(); } });
  }

  _subscribeForecast() {
    const id = this.cfg?.weather;
    if (id && this.cfg.demo && !this._hass.states[id] && !this.data.forecast) {
      const cond = ['cloudy', 'rainy', 'partlycloudy', 'sunny', 'snowy', 'cloudy'];
      this.data.forecast = { t: Date.now(), v: cond.map((c, i) => ({ datetime: new Date(+dayStart() + i * 864e5).toISOString(), condition: c, temperature: 3 + ((i * 7) % 5), templow: -2 + ((i * 3) % 4), precipitation: c === 'rainy' ? 2.4 : 0 })) };
    }
    if (!id || !this._hass.states[id] || !this._hass.connection?.subscribeMessage) return;
    this._fcSub = this._hass.connection.subscribeMessage(
      (m) => { this.data.forecast = { v: m.forecast || [], t: Date.now() }; this.update(); },
      { type: 'weather/subscribe_forecast', forecast_type: 'daily', entity_id: id },
    );
    this._fcSub.catch(() => {});
  }

  // ---------- Zeichnen
  update(now) {
    if (!this._root || !this._hass || !this.cfg) return;
    if (now) { clearTimeout(this._ut); this._ut = 0; this._render(); return; }
    if (this._ut) return;
    const wait = Math.max(16, 250 - (performance.now() - this._lr));
    this._ut = setTimeout(() => { this._ut = 0; this._render(); }, wait);
  }

  _set(el, html) {
    this._tpl.innerHTML = html.replace(/>\s+</g, '><').trim();
    morph(el, this._tpl.content.firstChild);
  }

  _render() {
    this._lr = performance.now();
    this._min = new Date().getMinutes();
    this._syncTheme(true);
    this._set(this._header, this._headerHtml());
    if (this.cfg.nav.style !== 'standard') this._set(this._nav, navHtml(this));
    else this._set(this._nav, `<nav><div class="ind" data-js></div>${this.cfg.pages.map((p) =>
      `<button class="n-${p.id}${p.id === 'groupalarm' && gaActive(this) ? ' alarm' : ''}${p.id === this._page ? ' on' : ''}${p.id === this._homeId() && this.cfg.pages.length > 1 ? ' dflt' : ''}${p.iconOnly ? ' ico' : ''}" data-act="nav:${p.id}">${ic(p.icon)}${p.iconOnly ? '' : `<span>${esc(p.name)}</span>`}</button>`).join('')}</nav>`);
    this._nav.style.display = this.cfg.pages.length > 1 ? '' : 'none';
    const p = PAGES[this._page];
    this._in = 0;
    let html;
    try { html = p.render(this); } catch (e) { console.error('[glass-home]', e); html = `<div class="empty">Fehler auf dieser Seite: ${esc(e.message)}</div>`; }
    const cls = `page page-${this._page}${p.scroll ? ' scroll' : ''}${this._phase ? ' ' + this._phase : ''}`;
    const style = p.style ? ` style="${p.style(this)}"` : '';
    const mainHtml = `<main class="${cls}"${style}>${html}</main>`;
    if (this._shown !== this._page) { // Seitenwechsel: komplett neu aufbauen
      this._tpl.innerHTML = mainHtml.replace(/>\s+</g, '><').trim();
      const fresh = this._tpl.content.firstChild;
      this._main.replaceWith(fresh);
      this._main = fresh;
      this._shown = this._page;
    } else this._set(this._main, mainHtml);
    this._set(this._sheet, enSheet(this) || netSheet(this) || nwSheet(this) || roomSheet(this));
    this._counts();
    this._navInd();
    try { p.after?.(this); } catch (e) { console.error('[glass-home]', e); }
    if (this._keepTop && this._main.scrollHeight > this._main.clientHeight) { this._main.scrollTop = this._keepTop; this._keepTop = 0; }
  }

  _headerHtml() {
    const now = new Date();
    const w = this.S(this.cfg.weather);
    // das Wetter steht als Kachel auf der Startseite; oben nur, wenn die Kachel abgeschaltet ist
    const wx = w && this.cfg.weather_tile === false && this._page !== 'energy' ? WEATHER[w.state] || [w.state, 'cloud'] : null;
    const t = w?.attributes.temperature;
    const chips = [];
    for (const a of this.cfg.alerts) {
      const s = this.S(a.entity);
      if (!s) continue;
      const states = arr(a.state ?? 'on').map(String);
      if (!states.includes(s.state)) continue;
      chips.push(`<div class="chip warn tap" data-act="info:${a.entity}">${ic(a.icon || 'alert')}<span>${esc(a.text || this.label(a))}</span></div>`);
    }
    if (this.cfg.people.length) {
      const ppl = this.cfg.people.map((p) => {
        const s = this.S(p.entity);
        const name = (p.name || s?.attributes.friendly_name || p.entity || '?').trim();
        return { name: name.split(' ')[0], home: s?.state === 'home', known: !!s && !['unknown', 'unavailable'].includes(s.state), pic: p.picture ?? s?.attributes.entity_picture };
      });
      const home = ppl.filter((p) => p.home);
      const txt = !ppl.some((p) => p.known) ? 'Standort unbekannt'
        : home.length === 0 ? 'Niemand zu Hause'
        : home.length === ppl.length && ppl.length > 1 ? 'Alle zu Hause'
        : home.map((p) => p.name).join(' & ') + ' zu Hause';
      chips.push(`<div class="chip ppl"><div class="avs">${ppl.map((p) =>
        `<div class="av${p.home ? '' : ' away'}"${p.pic ? ` style="background-image:url('${esc(this.url(p.pic))}')"` : ''}>${p.pic ? '' : esc(p.name[0] || '?')}</div>`).join('')}</div><span>${esc(txt)}</span></div>`);
    }
    return `<header>
      <div class="clock" data-hold="kiosk">${hm(now)}</div>
      <div class="dw">
        <div class="date" data-act="nav:planer"><b>${now.toLocaleDateString(DE, { weekday: 'long' })}</b><span>${now.toLocaleDateString(DE, { day: 'numeric', month: 'long' })}</span></div>
        ${wx ? `<div class="wx" data-act="info:${this.cfg.weather}">${ic(wx[1], 'wi')}<span>${isNum(t) ? nf(t, 0) + '° · ' : ''}${esc(wx[0])}</span>${ic('right', 'chev')}</div>` : ''}
      </div>
      ${PAGES[this._page]?.head?.(this) || ''}
      <div class="chips">${chips.join('')}${this.cfg.theme?.toggle === false ? '' : `<button class="thm${this._dark ? ' dk' : ''}" data-act="theme" data-hold="themeauto"><i></i>${ic('sun')}${ic('moon')}</button>`}</div>
    </header>`;
  }

  _navInd() {
    const ind = this._nav?.querySelector('.ind');
    const btn = this._nav?.querySelector('button.on');
    if (!ind || !btn) return;
    ind.style.left = btn.offsetLeft + 'px';
    ind.style.width = btn.offsetWidth + 'px';
  }

  // Zahlen weich hoch-/runterzählen (data-count="…")
  _counts() {
    this._root.querySelectorAll('[data-count]').forEach((el) => {
      const to = Number(el.dataset.count);
      if (el._cv === undefined) { el._cv = to; el.textContent = to; return; }
      if (el._cv === to || el._tw) return;
      const from = el._cv; const t0 = performance.now();
      const step = (t) => {
        const goal = Number(el.dataset.count);
        const k = Math.min(1, (t - t0) / 480);
        el._cv = Math.round(from + (goal - from) * k);
        el.textContent = el._cv;
        if (k < 1) el._tw = requestAnimationFrame(step); else el._tw = 0;
      };
      el._tw = requestAnimationFrame(step);
    });
  }

  // Standardseite: dorthin springt die Karte nach einer Weile ohne Berührung zurück
  _homeId() {
    const d = this.cfg.default_page;
    return this.cfg.pages.some((p) => p.id === d) ? d : this.cfg.pages[0].id;
  }
  // Neuer Einsatz: einmal je Alarm auf die Groupalarm-Seite springen (abschaltbar über das Zahnrad)
  _alarmCheck() {
    if (!this._root || !this.cfg || !this._hass || !gaActive(this)) return;
    const key = gaKey(this);
    if (key === this._gaKey || this._going) return;
    this._gaKey = key;
    if (this.cfg.groupalarm.jump === false) return;
    this._gaShow = Date.now(); // ab hier zählt die Anzeigedauer
    if (this._page === 'groupalarm') return;
    Object.assign(this.ui, { todoAdd: false, drag: null });
    this.go('groupalarm');
  }
  _idleCheck() {
    // nach dem Sprung durch einen Alarm gilt die eigene Anzeigedauer (0 = bis der Einsatz beendet ist)
    if (this._gaShow && !this._going) {
      const show = Number(this.cfg.groupalarm?.show_minutes ?? 5) || 0;
      if (this._page !== 'groupalarm' || (!show && !gaActive(this))) this._gaShow = 0;
      else {
        if (show && Date.now() - Math.max(this._gaShow, this._lastAct || 0) >= show * 60000) { this._gaShow = 0; this.go(this._homeId()); }
        return;
      }
    }
    const min = this.cfg.idle_home ?? 5;
    if (min && this.ui.room != null && Date.now() - (this._lastAct || 0) >= min * 60000) ACTIONS.roomclose(this);
    if (min && this.ui.netPop != null && Date.now() - (this._lastAct || 0) >= min * 60000) ACTIONS.netzu(this);
    if (min && (this.ui.enPop || this.ui.enCfg) && Date.now() - (this._lastAct || 0) >= min * 60000) ACTIONS.enzu(this);
    if (!min || this._page === this._homeId() || this._going) return;
    if (Date.now() - (this._lastAct || 0) < min * 60000) return;
    Object.assign(this.ui, { zone: null, vacSel: [], vacPreset: null, vacWant: null, todoAdd: false, drag: null });
    this.go(this._homeId());
  }

  go(id) {
    if (id === this._page || this._going || !PAGES[id] || !this.cfg.pages.some((p) => p.id === id)) return;
    this._going = true;
    this.ui.room = null;
    Object.assign(this.ui, { enPop: null, enCfg: null, enField: null, netPop: null, nwEdit: null, nwSel: null, nwZm: null, nwLog: false });
    if (!this._lastAct) this._lastAct = Date.now();
    this._phase = 'leave';
    this.ui.navMore = false;
    this.ui.armed = null;
    this._render();
    setTimeout(() => {
      this._page = id;
      this._phase = 'enter';
      this._going = false;
      this._render();
      this._main.scrollTop = this._top = 0;
      this._keep();
      clearTimeout(this._pt);
      this._pt = setTimeout(() => { this._phase = ''; this.update(true); }, 1300);
    }, 150);
  }

  // ---------- Eingaben
  _click(e) {
    if (this._held) { this._held = false; return; }
    const el = e.target.closest?.('[data-act]');
    if (!el || !this._stage.contains(el)) return;
    const i = el.dataset.act.indexOf(':');
    const name = i < 0 ? el.dataset.act : el.dataset.act.slice(0, i);
    const arg = i < 0 ? '' : el.dataset.act.slice(i + 1);
    const fn = ACTIONS[name];
    if (!fn) return;
    this.haptic();
    fn(this, arg, el, e);
    if (!this._going) this._keep();
  }

  _down(e) {
    this._lastAct = Date.now();
    this._held = false;
    clearTimeout(this._holdT);
    if (vlDown(this, e) || nwzDown(this, e)) return;
    const win = e.target.closest?.('.win[data-cover]');
    if (win) this._drag = { id: win.dataset.cover, y: e.clientY, el: win, on: false };
    const zw = e.target.closest?.('.mapw.zoning');
    const zi = zw?.querySelector('.mapi');
    if (zi) this._drag = { zone: true, x: e.clientX, y: e.clientY, el: zw, a: this._frac(zi, e), on: false };
    if (e.target.closest?.('.gmt')) this._drag = { map: true, x: e.clientX, y: e.clientY, el: e.target.closest('.gmt'), on: false };
    const nw = nwGrab(this, e);
    if (nw) this._drag = nw;
    const hold = e.target.closest?.('[data-hold]');
    if (hold) {
      this._holdT = setTimeout(() => {
        if (this._drag?.on) return;
        this._held = true;
        this.haptic('medium');
        const i = hold.dataset.hold.indexOf(':');
        const name = i < 0 ? hold.dataset.hold : hold.dataset.hold.slice(0, i);
        ACTIONS[name]?.(this, i < 0 ? '' : hold.dataset.hold.slice(i + 1), hold, e);
      }, 520);
    }
  }

  _move(e) {
    if (vlMove(this, e) || nwzMove(this, e)) return;
    const d = this._drag;
    if (!d) return;
    if (d.map) {
      if (!d.on && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 5) return;
      if (!d.on) { d.on = true; try { d.el.setPointerCapture(e.pointerId); } catch (_) { /* egal */ } }
      gaPan(this, (e.clientX - d.x) / this._scale, (e.clientY - d.y) / this._scale);
      d.x = e.clientX; d.y = e.clientY;
      return;
    }
    if (d.nw) {
      if (!d.on && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 4) return;
      if (!d.on) { d.on = true; try { d.el.setPointerCapture(e.pointerId); } catch (_) { /* egal */ } }
      nwDrag(this, d, e);
      return;
    }
    if (d.zone) {
      if (!d.on && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 7) return;
      if (!d.on) { d.on = true; clearTimeout(this._holdT); try { d.el.setPointerCapture(e.pointerId); } catch (_) { /* egal */ } }
      const zi = d.el.querySelector('.mapi');
      if (zi) { d.b = this._frac(zi, e); zoneDrag(this, d.a, d.b, false); }
      return;
    }
    if (!d.on && Math.abs(e.clientY - d.y) < 9) return;
    if (!d.on) { d.on = true; clearTimeout(this._holdT); try { d.el.setPointerCapture(e.pointerId); } catch (_) { /* egal */ } }
    // Lage des Fensters im Bildschirm – unabhängig davon, wie der Browser Zoom verrechnet
    let top = 0;
    for (let n = d.el; n && n !== this._stage; n = n.offsetParent) top += n.offsetTop;
    const y0 = this.getBoundingClientRect().top + top * this._scale;
    const closed = Math.round(clamp((e.clientY - y0) / (d.el.offsetHeight * this._scale), 0, 1) * 20) * 5;
    if (this.ui.drag?.closed !== closed) { this.ui.drag = { id: d.id, closed }; this.update(true); }
  }

  // Lage eines Zeigers innerhalb eines Elements als Anteil 0–1 (unabhängig davon, wie der Browser Zoom verrechnet)
  _frac(el, e) {
    let left = 0, top = 0;
    for (let n = el; n && n !== this._stage; n = n.offsetParent) { left += n.offsetLeft; top += n.offsetTop; }
    const host = this.getBoundingClientRect();
    return {
      x: clamp((e.clientX - host.left - left * this._scale) / (el.offsetWidth * this._scale), 0, 1),
      y: clamp((e.clientY - host.top - top * this._scale) / (el.offsetHeight * this._scale), 0, 1),
    };
  }

  _up(e, cancel) {
    if (vlUp(this, e) || nwzUp(this, e)) return;
    clearTimeout(this._holdT);
    const d = this._drag;
    this._drag = null;
    if (d?.map) return;
    if (d?.nw) { if (d.on) nwDrop(this, d, cancel); return; }
    if (d?.on && d.zone) {
      this._held = true;
      setTimeout(() => { this._held = false; }, 60);
      if (cancel) { if (this.ui.zone) this.ui.zone.rect = null; this.update(true); }
      else if (d.b) zoneDrag(this, d.a, d.b, true);
      return;
    }
    if (d?.on) {
      this._held = true; // den folgenden Klick verschlucken
      setTimeout(() => { this._held = false; }, 60);
      const drag = this.ui.drag;
      this.ui.drag = null;
      if (!cancel && drag) ACTIONS.coverpos?.(this, drag.id + ':' + (100 - drag.closed));
      this.update(true);
    }
  }

  // ---------- Vollbild (Kopf- und Seitenleiste von Home Assistant ausblenden)
  _wantKiosk() {
    const k = this.cfg?.kiosk;
    if (k === true) return true;
    if (k === false) return false;
    return new URLSearchParams(location.search).has('kiosk');
  }
  _haRoots() {
    const mainRoot = document.querySelector('home-assistant')?.shadowRoot?.querySelector('home-assistant-main')?.shadowRoot;
    const huiRoot = mainRoot?.querySelector('partial-panel-resolver')?.querySelector('ha-panel-lovelace')?.shadowRoot?.querySelector('hui-root')?.shadowRoot;
    return { mainRoot, huiRoot };
  }
  _kiosk(tries = 0) {
    const { mainRoot, huiRoot } = this._haRoots();
    if (!mainRoot || !huiRoot) { if (tries < 40) setTimeout(() => this._kiosk(tries + 1), 250); return; }
    if (!mainRoot.querySelector('style[data-glass-home]')) {
      const s = document.createElement('style');
      s.dataset.glassHome = '';
      s.textContent = ':host{--ha-sidebar-width:0px!important;--ha-top-app-bar-width:100%!important;--mdc-drawer-width:0px!important;--mdc-top-app-bar-width:100%!important}ha-sidebar{display:none!important}';
      mainRoot.appendChild(s);
      const drawer = mainRoot.querySelector('ha-drawer');
      drawer?.style.setProperty('--mdc-drawer-width', '0px');
      drawer?.style.setProperty('--ha-sidebar-width', '0px');
      const dr = drawer?.shadowRoot;
      if (dr && !dr.querySelector('style[data-glass-home]')) {
        const d = document.createElement('style');
        d.dataset.glassHome = '';
        d.textContent = '.sidebar-shell,.mdc-drawer{display:none!important}.app-content,.mdc-drawer-app-content{padding-inline-start:0!important;padding-left:0!important;margin-left:0!important;width:100%!important}';
        dr.appendChild(d);
      }
    }
    if (!huiRoot.querySelector('style[data-glass-home]')) {
      const s = document.createElement('style');
      s.dataset.glassHome = '';
      s.textContent = '.header,app-header,.toolbar{display:none!important}#view,hui-view{padding-top:0!important;min-height:100vh!important}:host{--header-height:0px!important}';
      huiRoot.appendChild(s);
    }
    this._kioskOn = true;
    [50, 300, 1000].forEach((t) => setTimeout(() => this._fit(), t));
  }
  _unkiosk() {
    const { mainRoot, huiRoot } = this._haRoots();
    mainRoot?.querySelector('style[data-glass-home]')?.remove();
    const drawer = mainRoot?.querySelector('ha-drawer');
    drawer?.style.removeProperty('--mdc-drawer-width');
    drawer?.style.removeProperty('--ha-sidebar-width');
    drawer?.shadowRoot?.querySelector('style[data-glass-home]')?.remove();
    huiRoot?.querySelector('style[data-glass-home]')?.remove();
    this._kioskOn = false;
    [50, 300].forEach((t) => setTimeout(() => this._fit(), t));
  }
}

// ---------- allgemeine Aktionen
ACTIONS.nav = (c, id) => { if (id === c._page && c.ui.navMore) ACTIONS.navmore(c); c.go(id); };
ACTIONS.navmore = (c) => { c.ui.navMore = !c.ui.navMore; c.update(true); };

// Die drei ruhigeren Leisten: Startseite abgesetzt links, Einstellungen abgesetzt rechts
function navHtml(c) {
  const { style, main } = c.cfg.nav, all = c.cfg.pages, home = c._homeId();
  const alarm = (p) => p.id === 'groupalarm' && gaActive(c);
  const btn = (p, name) => `<button class="n-${p.id}${alarm(p) ? ' alarm' : ''}${p.id === c._page ? ' on' : ''}${p.id === home ? ' dflt' : ''}${p.iconOnly ? ' ico' : ''}" aria-label="${esc(p.name)}" data-act="nav:${p.id}">${ic(p.icon)}${name ? `<span>${esc(p.name)}</span>` : ''}</button>`;
  const first = all.filter((p) => p.id === home), set = all.filter((p) => p.iconOnly && p.id !== home), mid = all.filter((p) => p.id !== home && !p.iconOnly);
  const wrap = (html) => `<nav class="nv-${style}"><div class="ind" data-js></div>${html}</nav>`;
  if (style === 'labels') return wrap([...first, ...mid, ...set].map((p) => btn(p, true)).join(''));
  if (style === 'icons') return wrap([...first, ...mid, ...set].map((p) => btn(p, p.id === c._page)).join(''));
  // Kurz: der Rest steht unter „Mehr“; bei einem Einsatz rückt der Groupalarm von selbst in die Leiste
  const fix = mid.filter((p) => main.includes(p.id) || alarm(p)), rest = mid.filter((p) => !fix.includes(p));
  const cur = rest.find((p) => p.id === c._page), open = c.ui.navMore && rest.length;
  const more = rest.length ? `<button class="more${cur ? ' on' : ''}" data-act="navmore">${ic(cur ? cur.icon : 'dots')}<span>${esc(cur ? cur.name : 'Mehr')}</span></button>` : '';
  const menu = open ? `<div class="nvd" data-act="navmore"></div><div class="nvm">${rest.map((p) => `<button class="${p.id === c._page ? 'cur' : ''}" data-act="nav:${p.id}">${ic(p.icon)}<span>${esc(p.name)}</span></button>`).join('')}</div>` : '';
  return wrap([...first, ...fix].map((p) => btn(p, true)).join('') + more + set.map((p) => btn(p, false)).join('') + menu);
}
ACTIONS.info = (c, id) => c.moreInfo(id);
ACTIONS.toggle = (c, id) => c.toggle(id);
// Schalter oben rechts: tippen = hell/dunkel, lange drücken = zurück zur Automatik
ACTIONS.theme = (c) => {
  const want = c._dark ? 'light' : 'dark';
  const auto = c._themeAuto();
  c._themeStore(auto === want ? null : { m: want, a: auto });
  c.update(true);
};
ACTIONS.themeauto = (c) => {
  const auto = c._themeAuto();
  if (!auto) { c.toast('Keine Automatik eingerichtet'); return; }
  c._themeStore(null);
  c.toast('Automatik');
  c.update(true);
};
ACTIONS.kiosk = (c) => {
  if (c._kioskOn) { c._unkiosk(); if (document.fullscreenElement) document.exitFullscreen?.(); c.toast('Vollbild beendet'); }
  else { c._kiosk(); c.toast('Vollbild – Uhr lange drücken zum Beenden'); }
};
