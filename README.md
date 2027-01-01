# Glass Home

Ein Dashboard im Glas-Look für Wandtablets mit Home Assistant. Eine einzige Karte mit allen Seiten: Zuhause mit
Energie-Ansicht, Planer, Licht, Klima, Rollos, Kameras, Saugroboter, Netzwerk und Groupalarm. Eingerichtet wird alles am Dashboard
selbst, ohne YAML. Die Oberfläche ist auf Deutsch und für Querformat gemacht (z. B. 1920 × 1080).

Je nach Version von Home Assistant können die Bezeichnungen unten leicht abweichen.

## 1. Karte installieren

Voraussetzung ist HACS bzw. der Marktplatz in Home Assistant.

1. Marktplatz öffnen → Menü mit den drei Punkten oben rechts → **Benutzerdefinierte Repositories**.
2. Diese Adresse eintragen, als Typ **Dashboard** wählen und hinzufügen:

   ```text
   https://github.com/SillyTuber/glass-home-card
   ```

3. **Glass Home** öffnen und **Herunterladen**.
4. Die Seite im Browser mit **Strg + F5** neu laden. Am Tablet und in der App: einmal schließen und neu öffnen.

<details>
<summary>Ohne HACS</summary>

1. `dist/glass-home-card.js` aus diesem Repository nach `/config/www/` kopieren.
2. Einstellungen → Dashboards → drei Punkte → **Ressourcen** → **Ressource hinzufügen**.
3. Als Adresse `/local/glass-home-card.js` eintragen, als Typ **JavaScript-Modul** wählen.

</details>

## 2. Dashboard anlegen

1. **Einstellungen → Dashboards → Dashboard hinzufügen**.
2. Das neue, leere Dashboard wählen, einen Namen vergeben, **Erstellen**.
3. Das Dashboard in der Liste öffnen.

## 3. Ansicht auf Vollbild stellen

1. Oben rechts auf den **Stift**.
2. Oben neben dem Namen der Ansicht auf den **kleinen Stift**.
3. Als **Ansichtstyp** „Panel (eine Karte)“ wählen, **Speichern**.

## 4. Karte einsetzen

1. **Karte hinzufügen**.
2. Nach **Glass Home** suchen und die Karte anklicken.
3. **Speichern**, dann oben rechts **Fertig**.

Die Karte schlägt dabei Räume, Lichter, Heizkörper, Rollos, Kameras, Kalender und Saugroboter vor. Grundlage sind die
Bereiche in Home Assistant: Je besser die Geräte dort zugeordnet sind, desto weniger bleibt zu tun.

## 5. Einrichten

Zahnrad bzw. „Einstellungen“ rechts in der Leiste: Jeder Bereich hat einen eigenen Tab. Änderungen speichern sich selbst und gelten auf allen
Geräten. „Rückgängig“ nimmt sie zurück. Ändern können nur Benutzer mit Verwalterrechten.

**Mülltonnen** haben einen eigenen Tab: Name, Farbe und Form je Tonne, ab wann sie leuchten und blinken, ab wann am Abholtag Schluss ist, und zu welcher Tonne jeder
Termin aus dem Kalender gehört. Den Müllkalender zuerst im Tab „Planer“ hinzufügen.

- **Seiten ausblenden:** Allgemein → Seiten. Der Tab verschwindet mit, die eingetragenen Geräte bleiben gespeichert.
- **Startseite:** die oberste sichtbare Seite.
- **Haus:** Tab „Startseite“ → Haus. Zur Wahl stehen Landhaus, Einfamilienhaus, Klassisch, Modern und Stadthaus.
- **Netzwerk:** zeigt, wie Matter-Geräte über Thread verbunden sind. Ist aus, bis man die Seite einschaltet. Braucht Verwalterrechte.
- **Groupalarm:** ist aus, bis man die Seite einschaltet.

Alle Felder, auch die seltenen, stehen in [docs/konfiguration.md](docs/konfiguration.md).

## Wandtablet

Die Adresse des Dashboards mit `?kiosk` am Ende aufrufen, dann sind Kopf- und Seitenleiste von Home Assistant ausgeblendet.
Lange auf die Uhr drücken schaltet das um.

## Aktualisieren

Neue Versionen erscheinen im Marktplatz. Nach dem Aktualisieren die Seite neu laden. Die Einstellungen bleiben erhalten.

## Wenn etwas nicht klappt

| Problem | Lösung |
| --- | --- |
| Glass Home fehlt in der Kartenauswahl | Mit Strg + F5 neu laden. Hilft das nicht, unten in der Auswahl **Manuell** wählen und `type: custom:glass-home-card` eintragen. Die Karte startet dann leer. |
| „Custom element doesn't exist“ | Unter Einstellungen → Dashboards → drei Punkte → Ressourcen prüfen, ob `glass-home-card.js` dort steht, dann neu laden. |
| Karte ist schmal oder klein | Der Ansichtstyp ist nicht „Panel (eine Karte)“, siehe Schritt 3. |
| Ein Raum hat keine Lichter | Lampen an einem Schaltaktor sind in Home Assistant Schalter und werden nicht vorgeschlagen: Einstellungen → Räume → Raum öffnen → **Licht hinzufügen**. |
| Eine Seite fehlt | Einstellungen → Allgemein → Seiten: dort einschalten. |
| Einstellungen lassen sich nicht ändern | Das geht nur mit einem Benutzer mit Verwalterrechten. |

## Gut zu wissen

- Die Schrift kommt von Google Fonts, die Karte bei Groupalarm von basemap.de. Beides braucht Internet am Tablet.
- Die Rückmelde-Tasten bei Groupalarm senden sofort eine echte Rückmeldung.

## Selbst bauen

`src/` ändern, dann `node tools/build.mjs`. Das erzeugt `dist/glass-home-card.js`.

## Lizenz

[MIT](LICENSE)
