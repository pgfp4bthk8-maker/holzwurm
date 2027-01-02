# CLAUDE.md – Übergabe für Claude Code

**Holzwurm**: Web-App, mit der Kinder (ca. 6–10) zusammen mit einem Erwachsenen das Arbeiten mit Holz lernen. Maskottchen: Hugo, der Holzwurm.
Der abgestimmte Plan steht in **`docs/plan-holzwurm.md`** (Rückfragen-Interview vom 05.12.2026).
**Persönliches** (Namen, Pfade, Konten, Links) steht in **`CLAUDE.local.md`** – git-ignoriert, nur auf dem PC des Nutzers.

## Harte Regeln

1. **Keine privaten Daten im Repository.** Das Repo soll öffentlich werden (GitHub Pages). Keine Personennamen, Mail-Adressen, Konten, lokale Pfade oder privaten Links in Code, Kommentaren, Doku oder Commit-Nachrichten. Vor jedem Commit den Diff prüfen.
2. **Kein Build-Schritt.** Reines HTML/CSS/JavaScript mit ES-Modulen, keine Frameworks, keine CDN-Abhängigkeiten. Node auf dem PC ist Version 6, nicht dafür voraussetzen.
3. **Keine fremden Bilder.** Alle Grafiken sind selbst gezeichnete SVGs in `js/art.js` (Urheberrecht, öffentliches Repo).
4. **Sicherheit vor Bequemlichkeit.** Jeder Schritt hat eine Ampel (`gruen`/`gelb`/`rot`). Akkubohrer nie grün, Sägen und Bohren mit Hinweis auf Schutzbrille. Inhalte, die Kinder betreffen, sachlich richtig halten; im Zweifel nachfragen.
5. **Alte Fortschrittsstände müssen lesbar bleiben.** Neue Felder in `js/store.js` nur ergänzen und so auslesen, dass sie fehlen dürfen. Schritte werden über ihre `id` abgehakt, nicht über die Position: IDs vorhandener Schritte nicht ändern.
6. **Bei jeder neuen Version:** `APP_VERSION` in `js/app.js` **und `CACHE` in `sw.js`** auf dieselbe Nummer hochzählen (sonst bekommen die Geräte die neue Version nicht), neue Dateien in `FILES` in `sw.js` eintragen, `CHANGELOG.md` ergänzen (deutsch, für Nutzer verständlich), Git-Tag `vX.Y.Z`. Commit, Tag und Push nur, wenn der Nutzer es sagt.

## Architektur

| Datei | Inhalt |
|---|---|
| `index.html` | Einstieg, Kopfleiste `#head`, Inhalt `#app`, lädt `js/app.js` als Modul |
| `css/app.css` | Warmes Holz-Design, Farben als CSS-Variablen, große Knöpfe (min. 52–68 px). Unter 760 px einspaltig |
| `js/app.js` | Hash-Router (`#/`, `#/projekte`, `#/profi`, `#/projekt/:id`, `#/projekt/:id/:n`, `#/projekt/:id/fertig`, `#/werkzeuge`, `#/werkzeug/:id?von=…`, `#/abzeichen`, `#/erwachsene`), alle Ansichten, Abzeichen-Fenster, Klick-Verteilung über `data-*`-Attribute |
| `js/data.js` | Reine Inhalte: `AMPEL`, `CHECK_ITEMS`, `MACHINE_CHECK_ITEMS`, `TOOLS` (Maschinen mit `pro: true`), `PROJECTS` (mit `steps: { id, title, ampel, tools, art, text, adult }`, optional `wait: { min, kind: 'leim' oder 'oel' }` für die Trocknungs-Uhr), `BADGES`. In `material` gehören Zeilen mit „•“ zur Zeile darüber |
| `js/store.js` | Fortschritt in `localStorage` (Schlüssel `holzwurm`): abgehakte Schritte, Abzeichen mit Datum, Start-Check pro Projekt und Tag, seit 0.5.0 auch `last` (zuletzt gebaut), `mat` (Materialliste, nach Zeilentext) und `timers` (Endzeiten). Sicherung: `exportData()`, `readBackup()` (prüft), `mergeBackup()` (führt zusammen, überschreibt nie). Vergibt Abzeichen in `setDone()`/`setChecked()` |
| `js/art.js` | SVG-Grafiken: `art(id)` für Szenen (200 × 140) und Hugo (120 × 120), `toolArt(id)` für Werkzeuge (100 × 100). Bausteine wie `board()`, `measure()`, `tool()` zum Wiederverwenden |
| `js/timer.js` | Ton und Anzeige der Trocknungs-Uhr; der Takt (`tick()`) und die Leiste `.timerpill` stehen in `js/app.js` |
| `js/wake.js` | Bildschirm in den Bauschritten anlassen (Screen Wake Lock) |
| `sw.js` | Service Worker: liefert die App-Dateien aus dem Speicher, auch offline. Nur unter https angemeldet, also nicht beim lokalen Test. Update nur als Ganzes über `CACHE` |
| `js/speak.js` | Vorlesen über die Web Speech API, deutsche Stimme, Knopf schaltet zwischen Vorlesen und Stopp |
| `tools/galerie.html` | Entwickler-Hilfe: zeigt alle Grafiken auf einer Seite, mit `?ab=<id>` nur die ab dieser Grafik |
| `tools/icon.html`, `tools/make-icons.sh` | Erzeugen die App-Symbole in `icons/` aus Hugo (Edge `--headless=old`, Pillow) |

## Abläufe

- **Profi-Werkstatt:** Projekte und Werkzeuge mit `pro: true`. Sie stehen unter `#/profi` statt `#/projekte`, ihr Start-Check enthält zusätzlich `MACHINE_CHECK_ITEMS`. Kappsäge, Kantenfräse und Forstnerbohrer sind immer rot.
- **Start-Check:** Pro Projekt und Tag. Ohne Check leitet ein Schritt-Aufruf zur Projektseite um (`ui.flash`).
- **Abzeichen:** `sicher` beim ersten Start-Check, `maschinen` beim ersten Check eines Profi-Projekts, `p-<projekt>` wenn alle Schritte erledigt sind, `t-<werkzeug>` beim ersten erledigten grünen oder gelben Schritt mit diesem Werkzeug (rote Schritte zählen nicht, da arbeitet der Erwachsene).
- **Neues Projekt:** in `PROJECTS` eintragen (Profi-Projekt mit `pro: true`), Abzeichen `p-<id>` in `BADGES` ergänzen, Feld `yours` („dein …“) für die Fertig-Seite setzen, nötige Grafiken in `SCENE` in `js/art.js` zeichnen und in `tools/galerie.html` prüfen.

## Testen

Den Service Worker lokal nur gezielt von Hand registrieren und danach wieder abmelden und den Cache `holzwurm-…` löschen, sonst testet man den alten Stand.

Vorschau-Server: `.claude/launch.json` (Name `holzwurm`, Port 8123). Ansichten in Tablet- (768 × 1024) und Handy-Größe (375 × 812) prüfen.

## Veröffentlichen (Ablauf für den Nutzer)

**Seit 13.12.2026 ist `main` geschützt** (GitHub-Ruleset „main schützen“, ohne Ausnahme): Ein direktes `git push` auf `main` wird abgewiesen. Jede Änderung läuft über einen eigenen Branch und einen Pull Request; der Tag kommt erst nach dem Übernehmen auf den Commit in `main` (beim Übernehmen mit `--rebase` ändert sich die Commit-Kennung). Ein Befehl pro Zeile, `0.x.y` durch die neue Versionsnummer ersetzen.

```
cd ~/Projekte/holzwurm
git switch -c version-0.x.y
git add .
git commit -m "Version 0.x.y: Kurze Beschreibung"
git push -u origin version-0.x.y
gh pr create --fill
gh pr merge --rebase --delete-branch
git switch main
git pull
git tag v0.x.y
git push origin v0.x.y
```

Vor `git add .` prüfen, dass `CLAUDE.local.md` in `.gitignore` steht. GitHub Pages aktualisiert sich danach automatisch nach 1–2 Minuten.

## Nachtschicht (seit 13.12.2026)

Eine geplante Cloud-Sitzung arbeitet nachts reihum an dieser und vier weiteren Apps. Anweisung und Plan: `docs/nachtschicht.md` und `docs/plan-nachtschicht.md` im Repo `soultape-stage`. Sie legt Vorschläge als Issues an (Etiketten `nachtschicht` + `fehler`/`bedienung`/`idee`) und baut nur Issues mit dem Etikett `bauen` – auf einem eigenen Branch `nacht/…` mit Pull Request. Übernehmen und Tag setzen nur nach Freigabe des Nutzers. Abgelehnte Vorschläge werden als „not planned“ geschlossen und nicht wieder vorgeschlagen.

**Bewusst zurückgestellt – nicht vorschlagen:**
- (noch nichts)
