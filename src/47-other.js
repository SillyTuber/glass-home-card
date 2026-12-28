// ---------------------------------------------------------------- Seite: Sonstiges
// Alle Einträge aus now mit place: other – je Gerät eine große Kachel
PAGES.other = {
  scroll: true,
  render(c) {
    return c.cfg.now.map((o, i) => (o.place === 'other' ? nowItem(c, o, i) : '')).join('') || '<div class="empty">Noch keine Geräte hinterlegt.</div>';
  },
};
