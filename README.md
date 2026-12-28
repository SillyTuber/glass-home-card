# Glass Home

Ein Dashboard im Glas-Look für Wandtablets mit Home Assistant. Eine einzige Karte mit allen Seiten: Zuhause mit
Energie-Ansicht, Planer, Licht, Klima, Rollos, Kameras, Saugroboter und Groupalarm. Eingerichtet wird alles am Dashboard
selbst, ohne YAML. Die Oberfläche ist auf Deutsch und für Querformat gemacht (z. B. 1920 × 1080).

## Installieren

Voraussetzung ist HACS bzw. der Marktplatz in Home Assistant.

1. Dieses Repository als benutzerdefiniertes Repository vom Typ **Dashboard** hinzufügen.
2. **Glass Home** herunterladen und die Seite im Browser neu laden.

Ohne HACS: `dist/glass-home-card.js` nach `/config/www/` kopieren und unter Einstellungen → Dashboards → ⋮ → Ressourcen
`/local/glass-home-card.js` als JavaScript-Modul eintragen.

## Dashboard anlegen

1. Einstellungen → Dashboards → neues Dashboard, leer beginnen.
2. Die Ansicht bearbeiten und als Typ **Panel (eine Karte)** wählen.
3. Karte hinzufügen → **Glass Home**.

Die Karte schlägt beim Hinzufügen Räume, Lichter, Heizkörper, Rollos, Kameras, Kalender und Saugroboter vor. Grundlage sind
die Bereiche in Home Assistant: Je besser die Geräte dort zugeordnet sind, desto weniger bleibt zu tun.

## Einrichten

Zahnrad rechts in der Leiste: Jeder Bereich hat einen eigenen Tab. Änderungen speichern sich selbst und gelten auf allen
Geräten. „Rückgängig“ nimmt sie zurück. Ändern können nur Benutzer mit Verwalterrechten.

- **Seiten ausblenden:** Allgemein → Seiten. Der Tab verschwindet mit, die eingetragenen Geräte bleiben gespeichert.
- **Startseite:** die oberste sichtbare Seite.
- **Groupalarm:** ist aus, bis man die Seite einschaltet.

Alle Felder, auch die seltenen, stehen in [docs/konfiguration.md](docs/konfiguration.md).

## Wandtablet

Die Adresse des Dashboards mit `?kiosk` am Ende aufrufen, dann sind Kopf- und Seitenleiste von Home Assistant ausgeblendet.
Lange auf die Uhr drücken schaltet das um.

## Gut zu wissen

- Die Schrift kommt von Google Fonts, die Karte bei Groupalarm von basemap.de. Beides braucht Internet am Tablet.
- Die Rückmelde-Tasten bei Groupalarm senden sofort eine echte Rückmeldung.

## Selbst bauen

`src/` ändern, dann `node tools/build.mjs`. Das erzeugt `dist/glass-home-card.js`.

## Lizenz

[MIT](LICENSE)
