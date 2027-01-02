# Holzwurm 🪵

Eine Web-App, mit der Kinder (etwa 6 bis 10 Jahre) zusammen mit einem Erwachsenen das Arbeiten mit Holz lernen. Hugo, der Holzwurm, führt durch die App.

## Was die App kann

- **Drei Bauprojekte** mit steigender Schwierigkeit: Holzboot, Insektenhotel, Nistkasten. Jedes hat eine Materialliste und Schritte mit Bild.
- **Werkzeug-Karten** für 15 Werkzeuge: Was ist das? So geht’s! Pass auf!
- **Sicherheits-Ampel** an jedem Schritt: grün „Das schaffst du allein“, gelb „Mit Hilfe“, rot „Das macht der Erwachsene“.
- **Start-Check** vor dem Bauen: Erwachsener da, Schutzbrille, Haare zusammen, feste Schuhe …
- **Vorlesen** mit der eingebauten Stimme des Geräts.
- **Materialliste zum Abhaken**, **Trocknungs-Uhr** für Leim und Öl, und der Bildschirm bleibt beim Bauen an.
- **Ohne Internet** benutzbar, sobald die App einmal geladen wurde.
- **Abzeichen** für fertige Projekte und geübte Werkzeuge.
- **Hinweise für Erwachsene**, eingeklappt unter jedem Schritt.
- **Profi-Werkstatt** für geübte Kinder ab etwa 10 Jahren: 15 Projekte vom Holzauto bis zum zerlegbaren Regal, mit Maschinen-Check und Karten für Kappsäge, Bohrmaschine, Stichsäge, Schwingschleifer, Kantenfräse und Gewindebuchse.

Der Fortschritt wird nur im Browser des Geräts gespeichert. Es gibt kein Konto, und nichts wird verschickt. Unter „Für Erwachsene“ lässt er sich als Datei sichern und auf einem anderen Gerät einspielen.

## Benutzen

Die App ist für das iPad gemacht und läuft auch auf Handy und PC. Auf dem iPad in Safari öffnen, dann Teilen → „Zum Home-Bildschirm“.

## Technik

Reines HTML, CSS und JavaScript ohne Build-Schritt. Alle Bilder sind selbst gezeichnete SVG-Grafiken in `js/art.js`.

Zum Ausprobieren auf dem PC einen kleinen Webserver im Projektordner starten (wegen der JavaScript-Module reicht Doppelklick auf `index.html` nicht):

```
python -m http.server 8123
```

Dann im Browser `http://localhost:8123` öffnen.

## Hinweis

Die Bauanleitungen folgen üblicher Praxis für Kinderprojekte. Sie ersetzen nicht das Urteil des Erwachsenen: Maße, Material und Werkzeug vor dem Bauen bitte selbst prüfen.

## Rechte und Lizenz

© 2026 pgfp4bthk8-maker. **Alle Rechte vorbehalten.**

Der Code von Holzwurm liegt öffentlich auf GitHub, damit die App über GitHub Pages kostenlos erreichbar ist. Das ist **keine Open-Source-Lizenz**. Ansehen und die App benutzen ist erlaubt. Kopieren, Verändern, Weitergeben oder Veröffentlichen – ganz oder in Teilen, auch als Grundlage für eine eigene App – nur mit schriftlicher Erlaubnis.

Die Bauanleitungen und Zeichnungen in der App sind selbst geschrieben.
