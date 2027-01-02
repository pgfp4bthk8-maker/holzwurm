# Plan: Holzwurm, die Holzwerkstatt-App für Kinder

Abgestimmt im Rückfragen-Interview am 05.12.2026.

**Ziel:** Ein Kind (ca. 6–10 Jahre) baut zusammen mit einem Erwachsenen kleine Holzprojekte Schritt für Schritt nach und lernt dabei die Werkzeuge kennen. Hugo, der Holzwurm, führt durch die App.

## Entscheidungen

- **Zielgruppe:** Kind mit Erwachsenem. Die Texte sprechen das Kind an, Hinweise für Erwachsene sind extra gekennzeichnet.
- **Aufbau:** Bauprojekte mit Materialliste und Schritten. Werkzeuge in Schritten lassen sich antippen und öffnen eine Werkzeug-Karte (Was ist das? Wie halte ich es? Worauf achte ich?).
- **Projekte in Version 1:** Holzboot (leicht), Insektenhotel (mittel), Nistkasten (anspruchsvoll)
- **Werkzeug-Karten:** Zollstock & Bleistift, Winkel, Schraubzwinge, Feinsäge, Schleifpapier mit Schleifklotz, Handbohrer, Akkubohrer, Hammer & Nägel, Holzleim
- **Sicherheit:** Ampel an jedem Schritt (grün „Das schaffst du allein“, gelb „Mit Hilfe“, rot „Das macht der Erwachsene“), dazu ein Start-Check zum Abhaken vor jedem Projekt (einmal pro Tag).
- **Vorlesen:** 🔊-Knopf an Schritten und Werkzeug-Karten, nutzt die eingebaute Stimme des Geräts.
- **Fortschritt:** Schritte abhaken, Abzeichen für fertige Projekte und geübte Werkzeuge. Gespeichert nur im Browser (localStorage), ohne Konto und ohne Namen.
- **Gerät:** iPad als Web-App vom Home-Bildschirm, große Knöpfe, gut lesbar aus etwas Abstand. Läuft auch auf Handy und PC.
- **Aussehen:** warm und holzig, heller Papier-Hintergrund, Braun- und Grüntöne, runde Schrift.
- **Bilder:** einfache, selbst gezeichnete Grafiken (SVG) im einheitlichen Stil, Hugo inklusive.
- **Technik:** reines HTML/CSS/JavaScript ohne Build-Schritt, Veröffentlichung über GitHub Pages.

## Bewusst später oder gar nicht

- Offline-Modus (Service Worker): nachgerüstet in Version 0.5.0
- Eigene Fotos
- Weitere Projekte, z. B. Fadenbild
- Konten, mehrere Kinder, Cloud-Speicher
- Sicherung des Fortschritts (Export/Import)

## Offene Punkte und Annahmen

- Wenn die Browserdaten gelöscht werden, sind die Abzeichen weg. Für Version 1 in Kauf genommen.
- Die Bauanleitungen folgen üblicher Praxis für Kinderprojekte. Maße und Sicherheitshinweise vor dem ersten echten Bauen von einem Erwachsenen prüfen lassen.

## Schritte

1. Projektgerüst anlegen
2. App-Grundgerüst: Startseite mit Hugo, Projektliste, Werkzeug-Karten, Abzeichen-Seite
3. Inhalte: Holzboot als Vorlage, danach Insektenhotel und Nistkasten
4. Ampel, Start-Check, Vorlesen und Abzeichen
5. Im Browser in iPad-Größe testen, Version 0.1.0 im CHANGELOG
