# Konfiguration

Das meiste geht am Dashboard über das Zahnrad. Hier stehen alle Felder für den YAML-Editor von Home Assistant.

## Räume, Lichter, Fenster

`rooms` steuert die Raum-Kacheln auf „Zuhause“, die Gruppen auf „Licht“ und (ohne `climate.cards`) die Karten auf „Klima“.

```yaml
rooms:
  - name: Wohnzimmer
    climate: climate.wohnzimmer            # Thermostat (optional)
    temperature: sensor.wohnzimmer_temp    # eigener Temperatursensor (optional)
    humidity: sensor.wohnzimmer_feuchte    # optional
    co2: sensor.wohnzimmer_co2             # optional
    valve: sensor.wohnzimmer_ventil        # Ventilöffnung in % (optional)
    windows: [binary_sensor.wohnzimmer_fenster]
    light_group: Wohnen                    # optional: Räume mit gleichem Namen teilen sich eine Licht-Gruppe
    outdoor: true                          # optional: Außenbereich (zählt nicht in den Klima-Bereich)
    lights:
      - entity: light.wohnzimmer_decke     # light.* oder switch.*
        name: Decke
        icon: spot
```

**Raum-Fenster:** Ein Tipp auf eine Raum-Kachel öffnet Licht, Heizung und Geräte des Raums. Die Geräte kommen
automatisch aus dem gleichnamigen Bereich in Home Assistant. Je Raum optional:

```yaml
    area: badezimmer                       # Bereich, falls er anders heißt als der Raum
    hide: [switch.steckdose]               # nicht im Fenster zeigen
    devices:                               # zusätzliche Geräte (Felder wie unter now)
      - entity: sensor.drucker_status
        name: Drucker
        icon: printer
        problems:
          - entity: sensor.drucker_schwarz
            below: 10                      # Meldung, wenn der Wert darunter liegt (sonst state: on)
            text: Schwarz fast leer
```

Ein neues Licht = eine neue Zeile unter `lights`. Farbige Lampen bekommen automatisch den Farbring
(Tippen darauf öffnet die Farbwahl), lange drücken öffnet die Details.

## Szenen

```yaml
scenes:
  - name: Chillmode
    icon: sparkles
    entity: scene.chillmode                # scene.*, script.*, button.* oder ein Schalter
  - name: Alles aus
    icon: power
    action: lights_off                     # schaltet alle Lichter aus rooms aus
    confirm: Nochmal tippen = alle Lichter aus   # Doppeltipp-Schutz
```

## Kopfzeile, Sicherheit, „Jetzt“

```yaml
weather: weather.home
calendar_tile: false                       # true = Kalender-Kachel auf „Zuhause“ (sonst nur im Planer)
weather_tile: true                         # Wetter-Kachel auf „Zuhause“; false = Wetter oben neben dem Datum
people: [person.max, person.erika]             # Anzeige oben rechts – Zeile weglassen = keine Anzeige
alerts:                                    # Hinweis-Chips oben rechts
  - entity: lock.haustuer
    state: unlocked
    text: Haustür aufgeschlossen
    icon: unlock
security:
  locks: [{ entity: lock.haustuer, name: Haustür }]
  alarm: alarm_control_panel.haus
  doors: [binary_sensor.terrassentuer]
  sensors:
    - entity: binary_sensor.wasser_keller
      text: Wasser im Keller!
      ok: Keller trocken
now:
  - entity: media_player.fernseher
    name: Fernseher
    icon: tv
  - type: ventilation                      # „Lüften empfohlen“ aus CO₂/Feuchte der Räume
    humidity_max: 60
    co2_max: 1200
  # place je Eintrag: home (Standard, Liste auf „Zuhause“) · other (Seite „Sonstiges“) · room (nur im Raum-Fenster)
  - type: calendar                         # nächster Termin eines Kalenders (mehrere am selben Tag stehen zusammen da)
    name: Müllabfuhr
    icon: trash
    calendar: Abfall
  - type: internet                         # Kachel mit Download/Upload live, Tippen zeigt den Verlauf
    download: sensor.router_download
    upload: sensor.router_upload
    max: 1000                              # Mbit/s der Leitung = voller Balken
    place: other
  - type: todo
    entity: todo.einkaufsliste
    name: Einkaufsliste
  - entity: sensor.kaffeemaschine_status   # Gerät mit getrennten Tasten für An und Aus: ein Schalter drückt die passende
    name: Kaffeemaschine
    icon: coffee
    on: button.kaffeemaschine_einschalten
    off: button.kaffeemaschine_standby
    off_states: [standby]                  # diese Zustände gelten als „aus“
    on_timeout: 60                         # meldet das Gerät zwischendurch nichts („unknown“), gilt die letzte Meldung weiter – „An“ höchstens so viele Minuten
    # status: false                        # Zeile mit dem Zustand weglassen (Meldungen aus problems erscheinen trotzdem)
    # split: true                          # zwei Tasten „An | Aus“ nebeneinander statt eines Schalters
    states: { ready: Bereit, standby: Standby }       # eigene Texte für Zustände
    # secondary: sensor.restzeit           # zweiter Wert hinter dem Zustand; ein Zeitpunkt wird zu „noch 42 Min“
    problems:
      - { entity: binary_sensor.kaffeemaschine_wassertank_leer, text: Wassertank leer }
calendars:
  - entity: calendar.familie
    name: Familie
    color: "#ff5d5d"
```

## Planer und Einkaufsliste

```yaml
planer:
  days: 30                       # so viele Tage zeigt die Terminliste
  todo: todo.einkaufsliste       # To-do-Liste, z. B. die Bring!-Liste aus der Bring!-Integration
  todo_name: Einkaufsliste
  todo_done: 8                   # so viele „Zuletzt gekauft“-Einträge zum Wieder-Antippen (0 = keine)
```

Antippen hakt einen Artikel ab (bei Bring! wandert er zu „Zuletzt gekauft“), nochmal antippen holt ihn
zurück. „Hinzufügen“ öffnet ein Eingabefeld. Änderungen aus der Bring!-App erscheinen von selbst.

## Energie

Zwei Ansichten, umschaltbar über das Zahnrad: **Szene** (Haus mit echtem Sonnenstand und Wetter, Werte auf den Leitungen) und
**Kreise**. Gezeigt wird nur, was zugeordnet ist. Antippen öffnet ein Fenster mit Jetzt, Heute, Kosten und Verlauf (heute, 7 und
30 Tage aus der Langzeitstatistik); beim Haus stehen dort auch die Räume.

Der Verlauf lässt sich anfassen: Ein Finger (oder die Maus darüber) zeigt Wert und Uhrzeit. Zwei Finger, kurz halten und ziehen
oder Ziehen mit der Maus markiert einen Bereich, der beim Loslassen groß wird und seinen Verbrauch samt Kosten zeigt. Im
Ausschnitt zoomen und schieben zwei Finger wie auf einer Karte, am PC das Mausrad. Zurück geht es durch Herauszoomen, doppeltes
Antippen oder „Zurücksetzen“.

Zugeordnet wird über das Zahnrad unter „Übersicht“: Netz, Solar, Speicher, Haus, Auto 1, Auto 2, Wasser und Gas haben je
eigene Entitäten und bis auf das Netz einen Namen (dort steht immer Bezug, Einspeisung oder Netz). Das zweite Auto erscheint, sobald ihm etwas zugeordnet ist. Alle Sensoren mit `device_class: power`
werden von selbst gefunden und zählen ohne weitere Angabe je nach Name, sonst zum Haus. Gespeichert werden nur Abweichungen:

```yaml
energy:
  design: scene                            # scene = Szene, circles = Kreise
  graph: leiste                            # Verlauf: schlicht, leiste (mit Übersicht darunter) oder gross (ganze Breite, gestern dahinter)
  house: landhaus                          # Haus in der Szene: landhaus, einfamilienhaus, klassisch, modern oder stadthaus
  motion: true                             # false = Himmel und Wetter stehen still (schont schwache Tablets)
  season: true                             # Landschaft und Licht folgen Jahreszeit und Temperatur (Reif unter 3°), false = aus
  xmas: { on: true, from: 12-01, to: 01-06 } # Weihnachtsdesign, Zeitraum als Monat-Tag, jedes Jahr wieder
  bins:                                    # Mülltonnen am Haus, Antippen zeigt die Termine
    on: true
    days: 3                                # leuchten ab so vielen Tagen vorher
    blink: 0                               # blinken ab so vielen Tagen vorher, 0 = Abholtag, -1 = nie
    blink_hour: 0                          # Uhrzeit dafür, z. B. blink: 1 und blink_hour: 18 = am Vorabend
    blink_off: true                        # am Abholtag wieder abschalten, die Tonne steht dann blass da (Standard: false)
    blink_off_hour: 10                     # ab dieser Uhrzeit
    calendar: Abfall                       # nur dieser Kalender (Name), optional
    types:                                 # eigene Tonnen, sonst Bio, Restmüll, Papier, Gelber Sack
      - { id: bio, name: Bio, color: "#8a5a36", shape: tonne, words: [bio] }   # shape: tonne oder sack; words = Suchwörter im Termin
    assign: { Schwarze Tonne: rest }       # Termin fest einer Tonne (id) zuordnen, "" = keiner
  price: 32.47                             # Strompreis in ct/kWh (0 = aus)
  feed_in: 8                               # Einspeisevergütung in ct/kWh
  water_price: 4.5                         # € je m³
  gas_price: 1.2                           # € je m³
  per: hour                                # laufende Kosten pro Stunde (hour) oder pro Minute (minute)
  group: rooms                             # Haus-Fenster: rooms = je Raum, devices = jedes Gerät einzeln
  slots:                                   # Name und Zusatzwerte je Platz, alles optional
    grid: { energy: sensor.zaehler_bezug, energy_out: sensor.zaehler_einspeisung }
    solar: { energy: sensor.solar_ertrag }
    battery: { name: Akku, soc: sensor.akku_ladestand, cap: 10 }          # cap = Größe in kWh; energy = Entladen, energy_out = Laden
    car: { name: Limousine, soc: sensor.auto_ladestand, range: sensor.auto_reichweite, cap: 60 }
    car2: { name: Kombi, soc: sensor.kombi_ladestand, cap: 77 }
    water: { energy: sensor.wasserzaehler, flow: sensor.wasser_durchfluss }  # flow fehlt? Dann aus dem Zählerstand berechnet
    gas: { energy: sensor.gaszaehler }
  devices:
    - entity: sensor.stromzaehler_leistung
      role: grid                           # device, heat (Haus) · car, car2 · solar, battery, grid
      # dir: in                            # Sensor misst nur eine Richtung: in = Bezug/Entladen, out = Einspeisung/Laden
      # invert: true                       # Vorzeichen drehen (normal: + = Strom kommt ins Haus)
      # name: Zähler                       # eigener Name
    - { entity: sensor.steckdose_leistung, hide: true }
```

Netz, je nachdem was der Zähler liefert (gilt für jeden Lesekopf, z. B. bitShake/Tasmota, Shelly, ESPHome):

| Der Zähler liefert | Zuordnen |
| --- | --- |
| eine Leistung, bei Einspeisung negativ | „Leistung jetzt“, Richtung „+ Bezug / − Einspeisung“ |
| dasselbe mit umgekehrtem Vorzeichen | zusätzlich „Umdrehen“ |
| zwei Leistungen, je Richtung eine | beide bei „Leistung jetzt“, einmal „Nur Bezug“, einmal „Nur Einspeisung“ |
| fortlaufende Zählerstände (1.8.0 und 2.8.0) | „Zähler Bezug“ und „Zähler Einspeisung“ |

Tageswerte muss der Zähler nicht liefern, sie werden aus den Zählerständen berechnet. Meldet ein Lesekopf nach einem Neustart
kurz 0, wird der Sprung zurück auf den vollen Zählerstand nicht als Verbrauch gezählt. Führt Home Assistant für einen Zähler
keine Statistik (keine `state_class`), liest die Karte seine Stände aus dem Verlauf: Stand um Mitternacht bis jetzt. Ältere Tage
gibt es dann nur, solange Home Assistant den Verlauf aufbewahrt (üblich sind 10 Tage).

## Klima

```yaml
climate:
  main: climate.heizung                    # zentrale Heizung (optional)
  boost_temperature: 25                    # Boost setzt vorübergehend diese Solltemperatur, nochmal tippen stellt zurück
  step: 0.5
  mode_labels: { heat: Automatik }         # optional: andere Beschriftung der Betriebsart
  cards:                                   # optional – sonst alle Räume mit Thermostat
    - name: Bad
      climate: climate.bad
      temperature: sensor.bad_temp
      humidity: sensor.bad_feuchte
  info:                                    # Zeilen in der Karte „Heizung“
    - entity: sensor.aussentemperatur
      name: Außentemperatur
      icon: thermometer
      color: blue                          # violet, tan, blue, sand, red, greenb
      text: am Haus gemessen
```

## Rollos

```yaml
covers:
  master: input_boolean.rollo_automatik    # Schalter „Zeitautomatik“
  items:
    - entity: cover.wohnzimmer
      name: Wohnzimmer
    - entity: cover.terrassentuer
      name: Terrassentür
      door: binary_sensor.terrassentuer    # „Tür offen“ – Schließen braucht dann einen zweiten Tipp
      manual: true                         # Hinweis „nur von Hand“
  timeline:                                # Zeitleiste „Heute“
    - { time: "06:45", label: Weckzeit }
    - { time: sunrise, label: Auf }        # sunrise, sunset, Uhrzeit oder eine Zeit-Entität
    - { from: "08:46", to: "15:25", label: Solarschutz ruht }
  automations:                             # Zeilen mit Schalter
    - entity: automation.rollos_morgens
      name: Sonnenaufgang
      icon: sunrise
      color: tan
      time: sunrise
      text: "heute {time} · alle auf"
  skip:
    label: Heute Abend auslassen
    items:
      - { entity: input_boolean.rollo_skip_wohnzimmer, name: Wohnzimmer }
```

Bedienung: Fenster antippen = auf/zu (bzw. Stopp während der Fahrt), im Fenster nach unten/oben ziehen =
Position einstellen. Die Rollo-Automatik selbst (Automationen, Helfer) musst du in Home Assistant anlegen –
das Dashboard zeigt und schaltet sie nur.

## Kameras

```yaml
cameras:
  live: true                               # Live-Bild in den Kacheln (Standard). false = nur Standbilder, mjpeg = einfacher Bilderstrom
  refresh: 10                              # Sekunden zwischen zwei Standbildern (solange kein Live-Bild läuft)
  columns: 3                               # immer so viele gleich große Kacheln nebeneinander; zwei Zeilen füllen den
                                           # Bildschirm, mehr Kameras erreicht man durch Wischen (visible_rows: 2)
  # Stattdessen, wenn die Kacheln unterschiedlich groß sein sollen (dann columns weglassen):
  # top: 2                                 # Anzahl großer Kacheln oben
  # rows: [2, 3]                           # genauer: Kameras pro Zeile, von oben nach unten (ersetzt top)
  # heights: [3, 2]                        # Höhe der Zeilen im Verhältnis; ohne Angabe sind alle Zeilen gleich hoch
  items:
    - entity: camera.haustuer              # camera.* oder image.*
      name: Haustür
      motion: binary_sensor.haustuer_bewegung   # bei Bewegung oder Person wird das Schild „LIVE“ rot
      person: binary_sensor.haustuer_person
      # sub: Eingang                       # eigener Text unter dem Namen (sonst steht dort nichts)
      # width: 2                           # Breite im Verhältnis zu den Nachbarn in derselben Zeile (Standard 1)
      battery: sensor.haustuer_akku
      # live: false                        # diese eine Kamera nur als Standbild
```

Das Live-Bild kommt direkt von Home Assistant (derselbe Stream wie im Kamera-Dialog, ohne Ton). Es läuft nur für
Kacheln, die gerade zu sehen sind, und endet beim Verlassen der Seite. Bis der Stream steht, zeigt die Kachel das
letzte Standbild; kommt keiner zustande, wechselt sie von selbst auf den einfachen Bilderstrom bzw. Standbilder.

Beispiele für die Aufteilung bei fünf Kameras:

| Wunsch | Einstellung |
| --- | --- |
| alle gleich groß (3 oben, 2 unten) | `rows: [3, 2]` |
| eine große oben, vier kleine darunter | `rows: [1, 4]` und `heights: [2, 1]` |
| drei Zeilen | `rows: [2, 2, 1]` |
| eine Kamera doppelt so breit wie ihre Nachbarn | bei dieser Kamera `width: 2` |

Kameras, die in `rows` (oder `top`) nicht mehr unterkommen, werden gleichmäßig auf weitere Zeilen verteilt – höchstens
`per_row` pro Zeile (Standard 4). Keine Zeile wird niedriger als `min_height` (Standard 140); passen nicht alle auf den
Bildschirm, lässt sich die Seite nach unten wischen. So funktionieren auch 20 Kameras ohne weitere Einstellung.

Tippen öffnet das Live-Bild von Home Assistant.

## Saugroboter

```yaml
vacuum:
  entity: vacuum.roboter
  map: image.roboter_map_0
  segment_clean: roborock                  # roborock, dreame oder { service: …, key: segments }
  mode_entity: select.roboter_reinigungsmodus
  modes:
    - { name: Saugen + Wischen, option: vac_and_mop }
    - { name: Nur saugen, option: vacuum }
  rooms:
    - { id: 3, name: Wohnzimmer, x: 41, y: 31, minutes: 18, area: 30 }   # x/y = Position der Marke auf der Karte in %
  presets:
    - { name: Alles, rooms: all }
    - { name: "Wohnzimmer · Küche", rooms: [3, 2] }
    - { name: Weihnachtsbaum, entity: button.wohnzimmer_roboter_weihnachtsbaum, sub: Programm }
  problems:
    - { entity: binary_sensor.dock_frischwasser, text: Frischwasser nachfüllen }
  maintenance:
    - { entity: sensor.roboter_verbleibende_filterzeit, name: Filter, max: 150 }
```

`minutes` und `area` sind Schätzwerte für die Zeile „≈ m² · ~min · fertig gegen …“ – bitte an deine Räume anpassen.

**Knöpfe der Station** (unter den Pflege-Balken) und **Fehlermeldungen**:

```yaml
  dock_actions:                            # Schalter starten/stoppen den Vorgang, Knöpfe und Skripte werden ausgelöst
    - { entity: switch.dock_staubentleerung, name: Staub leeren, icon: trash, active: "Leert …" }
    - { entity: switch.dock_mopptrocknung, name: Mopp trocknen, icon: wind, active: Trocknet, remaining: sensor.dock_restzeit_trocknung }
  problems:
    - { entity: sensor.roboter_fehler, ok: [none] }          # jeder andere Zustand gilt als Störung, der Text wird übersetzt
    - { entity: binary_sensor.dock_frischwasser, text: Frischwasser nachfüllen }   # meldet bei „on“
```

Bei einer Störung färbt sich die Status-Kachel, die Meldung steht dort, im Schild bei „Station und Pflege“ und
auf der Startseite unter „Jetzt“.

**Saugleistung:** Oben rechts in der Kachel „Putzen“ stehen die Stufen, die der Roboter anbietet (Leise, Normal,
Turbo, Max, Max+). Antippen stellt sie sofort ein. Eigene Auswahl: `fan_speeds: [quiet, balanced, max]` oder
mit Namen `fan_speeds: [{ option: quiet, name: Nacht }]`; `fan_speeds: false` blendet die Auswahl aus.

**Zonenreinigung** (Roborock): `zone: true` unter `vacuum` zeigt auf der Karte den Knopf „Zone“. Danach einen
Bereich mit dem Finger aufziehen und „Zone reinigen“ tippen; das gewählte Programm (z. B. „Nur saugen“) gilt
auch dafür. Die Karte misst sich selbst ein: Sie sucht das Roboter-Symbol im Kartenbild und fragt die Position
des Roboters ab – dafür muss er in der Station stehen. Feineinstellungen, falls nötig:

```yaml
  zone:
    max_repeats: 2          # der Knopf „1 × reinigen“ schaltet bis zu so vielen Durchgängen
    min_size: 0.3           # kleinste Kantenlänge in Metern
    mm_per_pixel: 12.5      # Maßstab des Kartenbilds (Roborock in Home Assistant: 12,5)
    # calibration: { image: [893, 756], robot: [26100, 25543] }   # feste Einmessung statt der automatischen
```

## Netzwerk

Zeigt das Thread-Netz der Matter-Geräte: welches Gerät an welchem hängt und wie gut der Empfang ist. Die Seite ist aus,
bis man sie unter Allgemein → Seiten einschaltet, und braucht einen Benutzer mit Verwalterrechten.

```yaml
network:
  view: plan                               # plan (Grundriss), radar, tree (Baum) oder rooms (Räume)
  switch: false                            # true: Design auch auf der Seite umschaltbar
  links: all                               # alle Verbindungen; ohne Angabe nur die genutzten
  plan: vacuum                             # Grundriss: vacuum (Karte des Saugroboters), rooms (selbst gezeichnet) oder image
  map: image.roboter_karte                 # ohne Angabe die Karte aus vacuum
  image: /local/grundriss.png              # bei plan: image
  good: -75                                # ab diesem Empfang in dBm grün
  weak: -85                                # darunter rot
  gateway: Zentrale                        # Name des Thread-Routers am Netzwerk
  auto: false                              # true: von selbst neu messen, solange ein Dashboard läuft
  auto_minutes: 60                         # Abstand in Minuten (ab 5), im Takt der Uhr: 60 = zur vollen Stunde
```

Räume und Geräte werden mit „Anordnen“ auf der Seite verschoben. Die Werte sind der letzte Stand, den Home Assistant
gelesen hat, die Uhrzeit steht rechts oben. Der runde Pfeil fragt die Geräte am Strom neu ab.

Grundriss, Radar und Baum lassen sich vergrößern: mit zwei Fingern, dem Mausrad oder doppeltem Antippen einer freien Stelle.
Verschoben wird mit einem Finger, „Zurücksetzen“ zeigt wieder alles. Das geht auch beim Anordnen.

Die Geräteliste sortiert nach Empfang, Name oder Raum, nochmal antippen dreht die Richtung. „Protokoll“ zeigt, wann Geräte in
den letzten 10 Tagen nicht erreichbar waren, bei einem ausgewählten Gerät nur dessen Abbrüche. Es kommt aus dem Verlauf von Home
Assistant und reicht höchstens so weit zurück, wie dieser aufbewahrt wird.

## Groupalarm

Die Seite erscheint nur, wenn es den Abschnitt `groupalarm` gibt (Integration „Groupalarm Connect“).

```yaml
groupalarm:
  jump: true                               # bei einem neuen Alarm auf diese Seite springen (auch über das Zahnrad)
  show_minutes: 5                          # danach zurück zur Startseite; Berühren startet die Zeit neu, 0 = bis zum Ende des Einsatzes
  active: binary_sensor.…_alarm_aktiv
  keyword: sensor.…_stichwort
  message: sensor.…_meldung
  address: sensor.…_adresse
  distance: sensor.…_entfernung
  priority: sensor.…_prioritat
  time: sensor.…_alarmzeit
  units: sensor.…_alarmierte_einheiten
  accepted: sensor.…_zusagen
  declined: sensor.…_absagen
  open: sensor.…_offen
  feedback: sensor.…_meine_ruckmeldung
  accept: button.…_alarm_zusagen          # senden sofort eine echte Rückmeldung, ohne Nachfrage
  decline: button.…_alarm_absagen
  location: device_tracker.…_einsatzort
  available: switch.…_ich_bin_verfugbar   # optional, sichtbar solange kein Einsatz läuft
  calendar: calendar.…_termine            # optional, nächster Termin
  light:                                   # „Lichter aus“: alle Lichter aus rooms aus, nur dieses geht an
    entity: switch.vorflur                 # auch mehrere: [switch.vorflur, switch.flur]
    seconds: 30                            # danach geht es aus; 0 = bleibt an
    # keep: [switch.garten]                # diese Lichter bleiben unverändert – alles auch über das Zahnrad einstellbar
                                           # light: false blendet den Knopf aus
  # map_zoom: 16                           # 6 bis 18
  # map_tiles: https://…/{z}/{x}/{y}.png   # andere Karte, Quellenangabe dazu in map_credit
```

## Hell und dunkel

Oben rechts sitzt der Schalter Sonne/Mond. Tippen wechselt das Design; die Wahl gilt bis zum nächsten Wechsel der
Automatik. Lange drücken stellt sofort wieder auf Automatik. Die Wahl merkt sich jedes Gerät für sich.

```yaml
theme:
  mode: auto               # auto (Standard), light oder dark (dann ohne Automatik)
  light_from: "08:00"      # ab hier hell – auch sunrise oder eine Zeit-Entität
  light_until: "18:00"     # ab hier dunkel – auch sunset
  # sensor: sensor.tablet_helligkeit   # Helligkeitssensor in Lux: hat Vorrang vor der Uhrzeit
  # dark_below: 10         # dunkel unter so vielen Lux
  # light_above: 20        # hell über so vielen Lux (dazwischen bleibt es, wie es ist)
  # toggle: false          # Schalter ausblenden
  # background: …          # eigener Hintergrund (CSS) für hell, background_dark für dunkel
```

Ohne den Abschnitt gilt: Automatik, 08:00–18:00 hell, sonst dunkel.

## Einstellungen am Dashboard (Zahnrad)

Ganz rechts in der Leiste sitzt ein Zahnrad mit einem Tab je Bereich (Mülltonnen, Räume, Heizung, Rollos, Kameras, Saugroboter, Planer, Sonstiges …).
Dazu lassen sich dort einstellen: Design (Automatik / Hell / Dunkel),
die beiden Uhrzeiten, ob der Schalter oben rechts erscheint, nach wie vielen Minuten das Dashboard zur Startseite
zurückspringt, und alles zu Groupalarm: ob die Seite bei einem Alarm aufgeht, wie lange sie stehen bleibt und welche
Lichter der Knopf „Lichter aus“ an- bzw. ausschaltet (nochmal auf dieselbe Seite tippen = Licht bleibt, wie es ist).

Die Werte stehen in dieser Dashboard-Konfiguration (`idle_home`, `theme`, `energy`, `nav` und alle Bereiche aus den Tabs) und gelten **auf allen Geräten**;
offene Geräte übernehmen sie sofort. Ändern kann sie nur ein Benutzer mit Verwalterrechten. `settings: false` blendet
das Zahnrad aus.

## Sonstiges

```yaml
demo: true            # Platzhalter als Vorschau darstellen
kiosk: auto           # auto = nur mit ?kiosk in der Adresse, true = immer, false = nie
# { id: covers, hidden: true } in pages blendet eine Seite samt Tab in den Einstellungen aus, ihre Geräte bleiben eingetragen
pages: [home, planer, lights, energy]   # eigene Auswahl und Reihenfolge. Ohne Angabe ist Energie als „Zuhause“ die Startseite und
                      # die Seite „home“ (Übersicht und Räume) entfällt; mit home in der Liste kommt sie zurück
nav:                  # Leiste unten, auch über das Zahnrad einstellbar
  style: short        # standard | icons = nur Symbole | short = wenige Seiten + „Mehr“ | labels = Name unter dem Symbol
  main: [lights, climate, covers, vacuum]   # nur bei short: diese Seiten stehen fest in der Leiste
ambient: motion       # Hintergrund-Wolken bewegen sich langsam (Standard: ruhig – zeichnet die Schrift am schärfsten)
scaling: transform    # nur falls ein alter Browser mit dem Zoomen Probleme hat
idle_home: 5          # nach so vielen Minuten ohne Berührung zurück zur Startseite (0 = nie)
default_page: energy  # Startseite; ihr Knopf ist in der Navigation hervorgehoben (Standard: die erste Seite)
auto_reload: false    # Seite nicht von selbst neu laden, wenn eine neue Version der Karte eingespielt wurde
```

Eigene Symbole: `home, calendar, bulb, thermometer, blinds, camera, vacuum, power, moon, sofa, sparkles, lock, unlock,
drop, flame, play, cart, wind, clock, sunrise, sunset, sun, cloud, tv, lamp, strip, spot, window, door, walk, battery,
tablet, euro, washer, trash, coffee, plug, user, shield, printer, alert, list, bed, tree, filter, brush, star, eye,
radiator, water, bell, info, siren, bolt, car, solar, pylon`. Alternativ jedes Material-Symbol, z. B. `mdi:fridge`.
