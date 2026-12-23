# CLAUDE.md – FCK: Football Club Kids

Privates, verspieltes Fußballspiel im Browser (ähnlich FIFA / EA FC) für Nicolas' Familie und Kinder. Komplett in **Vanilla-JavaScript**, **ohne Frameworks, ohne npm-Abhängigkeiten, ohne Server**. Alles läuft offline aus einer einzigen HTML-Datei.

Der Nutzer spricht Deutsch. **Antworten, UI-Texte und Commit-Nachrichten auf Deutsch**, Code-Bezeichner und Code-Kommentare auf Englisch (wie im bestehenden Code).

## Befehle

```bash
node build.js                 # baut dist/FCK.html (Einzeldatei), dist/artifact.html (Hosting-Fragment) und index.html (Dev-Variante)
npm test                      # alle Node-Tests (ohne Browser), ca. 1 Minute
node test/<name>.js           # einzelner Test, z. B. node test/pro_sim.js
python3 test/<name>.py [m]    # Browser-Tests (Playwright), "m" = Handy-Variante bei manchen
```

- Zum Spielen/Prüfen: `index.html` (lädt `js/` und `css/` einzeln, kein Build nötig) oder `dist/FCK.html` nach `node build.js`.
- **Nach jeder Änderung in `js/` oder `css/` gilt:** `node build.js` ausführen (dist/ ist nicht im Git), danach die passenden Tests.
- Browser-Tests brauchen `pip install playwright` und Chromium. Der Pfad zum Chromium steht in den Tests als `executable_path='/opt/pw-browsers/chromium'` – bei Bedarf anpassen oder das Argument weglassen (nach `playwright install chromium`). Für 3D-Tests in Umgebungen ohne GPU: `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`. Screenshots landen in `$TMPDIR/fck-shots/` (oder `FCK_SHOTS=<Ordner>`).
- Externe Netzwerkzugriffe (Google Fonts) schlagen in Tests absichtlich fehl (`ERR_FAILED` im Log ist normal und wird ignoriert).

## Architektur

- **Plain-JS-IIFEs auf dem globalen Objekt `FCK`** (`globalThis.FCK`). Kein Modulsystem. **Die Ladereihenfolge steht in `build.js` (`ORDER`)** – neue Dateien dort eintragen (die Dev-`index.html` wird daraus erzeugt, nicht von Hand ändern). CSS-Reihenfolge: Liste `CSS` in `build.js`.
- `js/worlddata.js` ist **generiert** (`node tools/merge_world.js` aus `data/world_*.json`), nicht von Hand ändern.
- three.js r128 liegt in `lib/` (3D-Ansicht). Die Einzeldatei bettet es ein, das Hosting-Fragment lädt es von cdnjs.
- Eigene Grafiken: Wappen, Trikots, Spieler werden **generiert** (`crest.js`, `squad.js`). Für alle ca. 1.420 Vereine der Welt gibt es **echte Vereinslogos** (`js/logodata.js`, 72-px-PNG mit 128 Farben, nur Weltvereine; Quelle: Tabellenrechner des Besitzers und football-logos.cc – dessen Lizenzhinweis erlaubt nicht-kommerzielle Fan-Projekte, Rechte bleiben bei den Vereinen; Zweitmannschaften führen das Wappen des Stammvereins) und **echte Spielernamen** für ca. 1.410 Vereine (`js/realsquads.js`; Stärken und Alter kommen aus Marktwerten, `js/realvals.js` = `FCK.REAL_VAL`, gleiche Reihenfolge wie die Namen, angewandt in `World.applyRealNames`; ohne Werte aus der Vereinsstärke; auch die Ultimate-Team-Karten ziehen ihre Namen daraus). Beides wurde bewusst vom Besitzer gewünscht (öffentliches Repo, nicht lizenziert – Rechte beim Besitzer). Alle übrigen Vereine/Spieler (eigene Vereine, Ultimate-Team-Gegner, Kader ohne Eintrag) bleiben erfunden. Keine Spielerfotos. Neue Zuordnungen per Namensabgleich (siehe `FCK.CLUB_LOGOS`/`FCK.REAL_SQ`, Schlüssel = Vereinsname in der Welt).

### Modulübersicht (`js/`)

| Bereich | Dateien |
|---|---|
| Kern / Hilfen | `util.js` (Mathe, RNG `U.makeRng`, Storage `U.store`, Präfix `fck.`), `data.js` (Teams, Formationen, Taktiken, Presets, Standard-Einstellungen), `main.js` (Start, Einstellungen `FCK.settings`, Spielschleife), `ui.js` (DOM-Helfer `FCK.h`, `FCK.UI`, Start-/Home-/Einstellungs-/Hilfe-Bildschirme) |
| Spiel-Engine | `sim.js` (Physik, Ball, Spieler), `rules.js` (Spielfluss, Fouls, Abseits, Tore, Wechsel, Elfmeter), `ai.js` (CPU-Verhalten, Torwart), `input.js` (Tastatur, Gamepad, Touch), `render.js` (2D-Canvas), `render3d.js` (3D, three.js), `audio.js`, `commentary.js`, `stats.js` (Highlights, Replays, Spielstände) |
| Welt & Karriere | `world.js`, `season.js` (Ligen, Pokale, CL/EL/ECL, Saisonwechsel), `career.js`, `careerui.js`, `importer.js` (CSV-Kader) |
| Modi | `tutorial.js` (Kurzanleitung beim ersten Start, `FCK.Tutorial.show()`, Hilfe-Bildschirm), `manager.js`/`market.js`/`youth.js`/`mgrseason.js`/`mgrui.js` (Managermodus), `face.js`/`faceui.js` (Gesicht-Designer: `FCK.Face`, `UI.lookEditor`; neue `look`-Felder sind optional, `Face.norm` setzt Defaults), `pro.js`/`proui.js`/`abilities.js` (Profikarriere, 30 Fähigkeiten, 31 Einzelwerte `p.d` hinter den 6 Hauptwerten `p.a`; immer `Pro.fix`/`Pro.sync` nutzen), `intro3d.js` (Einlaufszenen vor dem Spiel, eigene three.js-Szene, per `navigator.webdriver` in Tests aus; Einstellung `intro3d`), `cards.js`/`cardsui.js` (Ultimate Team, früher „Karten-Modus“; Spezialstile `Cards.SK`, `card.sk`; 3D-Pack-Animation `packfx.js` mit three.js), `tourney*.js` (WM/EM), `ntcareer*.js` (Nationaltrainer-Karriere, speichert in `fck.ntc`), `flags.js` (gezeichnete Flaggen, `FCK.Flag`; Flaggen-Emoji in Texten werden von `h()` zu Bildern), `comp*.js` (Einzelwettbewerbe), `duel*.js` (Duell per Code), `editor*.js` (eigene Vereine) |
| Auswahl/Setup | `setup.js` (Freundschaftsspiel), `clubpick.js` (EA-FC-Vereinsauswahl `FCK.ClubSelector` / `FCK.clubPicker`), `lineupui.js`, `matchui.js` (HUD, Banner, Ergebnis), `padnav.js` (Controller-Navigation für alle Menüs) |
| Daten | `natdata.js` (Nationalteams), `names.js` + `i18n_names.js` (Namenspools/-gruppen), `worlddata.js` (generiert) |
| Texte | `i18n*.js` – Deutsch und Englisch |

### Wichtige Konventionen

- **UI bauen:** `FCK.h(tag, props, ...kinder)`; `props.style` darf CSS-Custom-Properties (`'--hue': 200`) enthalten. Bausteine in `FCK.UI`: `btn`, `chips(options, value, cb, cls)`, `section`, `modal`, `toast`, `crestImg`, `show(name, args, replace)` / `back()`. Bildschirme sind `FCK.Screens[name]` (Funktionen `screen_<name>` in `ui.js` bzw. die jeweiligen `*ui.js`).
- **Texte:** Immer `FCK.T('key', {vars})`. **Jeder Schlüssel muss in `de` und `en` existieren**. Neue Texte in einer passenden `i18n_*.js` per `Object.assign(FCK.I18N.de, {...})` / `.en` ergänzen. `node test/i18n_check.js` meldet fehlende Schlüssel (`missing 0` muss stehen; die Liste „unused“ ist unkritisch, dynamisch zusammengesetzte Schlüssel erscheinen dort).
- **Einstellungen:** `FCK.settings` (+ `FCK.saveSettings()`, `FCK.onSettings`, `applyProfile`); Speicher in `localStorage` mit Präfix `fck.`. Alles in try/catch (Storage kann fehlen).
- **Design-Stile:** `body[data-ui="mix|f22|f24|f27"]` (Einstellung `uiStyle`, Standard `mix`). Alle Farben/Formen kommen aus CSS-Variablen in `css/fifa.css` (`--accent`, `--cut`, `--btn-r`, …). Neue UI nutzt diese Tokens, keine festen Farben. Schnittecken per `clip-path` (Fokusring daher per inset-Box-Shadow). Großbuchstaben-Transformation macht aus „ß“ ein „SS“ (bekannt).
- **Zwei Spieler-/Gerätearten überall mitdenken:** Maus/Tastatur, **Touch (Handy, Breite ≤ 560 px)** und **Gamepad** (`padnav.js` navigiert räumlich; neue interaktive Elemente müssen fokussierbar sein, z. B. echte `button`s). Neue Layouts auf Handybreite (390 px) prüfen, kein horizontales Scrollen.
- **Kids-Profil** (`settings.profile === 'kids'`): wirkt über `applyProfile` in `main.js` (kindgerechtere Voreinstellungen); bei neuen Mechaniken prüfen, ob das Profil sie beeinflussen soll.
- **Zufall deterministisch halten:** Welt/Karriere nutzen geseedete RNGs (`U.makeRng(seed)`), damit Spielstände reproduzierbar sind. Kein `Math.random()` in Simulationslogik, die gespeichert wird.
- **Spielstände:** `Career.pack()`/`unpack()` serialisieren in JSON (Autosave + 5 Slots + Textexport). Neue Karrierefelder müssen dort mitlaufen und mit alten Spielständen kompatibel sein (Default setzen, wenn Feld fehlt).

### Neue Saison: Kader und Werte aktualisieren
`node tools/list_clubs.js > clubs.json`, dann `for k in 0 1 2; do python3 tools/tm_values.py $k 3 clubs.json & done; wait` (Transfermarkt, ca. 1 Stunde, mit Pause zwischen den Anfragen) und `python3 tools/build_realvals.py tm2res_0.json tm2res_1.json tm2res_2.json` (schreibt `js/realvals.js`; Vereine mit < 50 % Namenstreffer werden verworfen). Neue Namen müssen zusätzlich in `js/realsquads.js` stehen. Vereinsstärken (`rating`) und Ligen stehen in `data/world_N.json` (siehe unten). Danach `node build.js` und `npm test`.

### Welt-Daten erweitern
Neues Land/Liga: `data/world_N.json` (Format wie die vorhandenen, Beispiel `data/EXAMPLE.json`; Felder u. a. `cc`, `names`, `uefa`, `cup`, Ligen mit Vereinen inkl. Rating, Stadion, Farben), prüfen mit `node test/validate_world.js data/world_N.json`, dann `node tools/merge_world.js`, `node build.js`, `node test/world_sim.js 5`. Namensgruppe des Landes in `js/names.js` (`COUNTRY_NAMES`) eintragen. Vereinsnamen/Ligen sind eine **Näherung an die Saison 2026/27**, Stärken sind eigene Schätzungen. **Regel:** In der Welt bleiben nur Ligen, in denen jeder Verein ein echtes Logo in `js/logodata.js` hat (Stand: Dez. 2026; Länder/Ligen mit Lücken wurden entfernt). Neue Ligen nur aufnehmen, wenn alle Logos vorhanden sind.

## Tests (was prüft was)

Node (schnell, ohne Browser; alle in `npm test`): `world_sim` (Mehrjahressimulation), `comp_sim`, `mgr_sim`/`mgr_edge` (Manager), `cards_sim`, `own_sim` (eigene Vereine), `pro_sim` + `pro_req` (Profikarriere, Wechselwunsch), `tourney_sim`, `ab_test` (Fähigkeiten), `names_test`, `i18n_check`. `smoke_ui.js` (Browser-Rauchtest mit Node-Playwright, läuft als eigener CI-Job `smoke`: Bildschirme auf Desktop- und Handybreite, je ein 2D- und 3D-Spiel; nicht in `npm test`, weil Playwright keine Projekt-Abhängigkeit ist). Weitere Hilfsskripte: `pass_stat.js`/`pass_human.js` (Passgenauigkeit), `lock_test.js`, `setpieces.js`, `stress.js`.

Browser/Playwright (langsam, jeweils einzeln starten; ganze Reihe dauert > 1 Stunde): `browser0..20.py` (Menüs, Modi, Karriere), `touch1..3.py` (Touch, emuliert), `tpad_*.py` (Gamepad-Navigation), `t3d_*.py` (3D-Ansicht, Software-WebGL), `cps_shots.py` (Vereinsauswahl), `style_shots.py <tag> [mix|f22|f24|f27]` (Screenshots der Design-Stile), `pro_req_ui.py [m]` (Wechselwunsch Profikarriere).
Nach Änderungen an Home/Menüs: `tpad_menus.py` und `browser*.py`, die `.mitem` anklicken; nach Änderungen am Spielfeld/HUD: `style_shots.py` ansehen.

**Vorgehen bei Änderungen:** kleinen, gezielten Test ergänzen (Node-Simulation, wenn es Logik ist; Playwright + Screenshot bei UI), `npm test`, danach die betroffenen Browser-Tests. UI-Änderungen immer auf Desktop **und** Handybreite und in mehreren Design-Stilen ansehen.

## Bekannte Einschränkungen / Hinweise

- Echte Touch-Bedienung und echte Controller wurden nur **emuliert** getestet, nicht auf Geräten.
- „FC 27“-Stil ist eine Schätzung; die Design-Stile sind eigene Interpretationen, keine Kopien (keine Logos/Lizenzen).
- Saudi-Arabien: 2. Liga ist näherungsweise; Namen für `sa` zu 50 % „arabisch“ (Gruppe `ar`).
- Profikarriere: Vereinswechsel über Saisonende-Angebote **und** über „Verein wechseln“ im Laufbahn-Tab (max. 2 Wünsche pro Saison, Annahme abhängig von Niveau, Form, Kaderplatz).
- `README.md` beschreibt alle Funktionen für Spieler (Deutsch); bei neuen Features dort einen Absatz ergänzen.
- Das Spiel soll **kinderfreundlich und offline** bleiben: keine Konten, keine Werbung, keine personenbezogenen Tracker, keine externen Dienste außer den optionalen Google Fonts und dem anonymen Besuchszähler GoatCounter (`fck.goatcounter.com`, nur in `dist/FCK.html`, ohne Cookies, in der Hilfe abschaltbar über `localStorage.skipgc`). Einzige Ausnahme: der „♥ Spenden“-Button auf dem Hauptmenü und ein Erinnerungs-Pop-up alle 15 Minuten, nur im Hauptmenü, nie im Spiel (`js/donateui.js`: PayPal.me, Wunsch per `mailto:`; „Später“ und „Nicht mehr anzeigen“ vorhanden, Eltern-Hinweis steht im Dialog).

## Git / GitHub

- Hauptzweig `main`, kleine Commits mit deutscher Beschreibung (z. B. „Profikarriere: Wechselwunsch im Laufbahn-Tab“).
- `dist/`, ZIPs und Screenshots gehören **nicht** ins Repository.
- CI (`.github/workflows/ci.yml`) baut und führt `node test/run_all.js` aus. `pages.yml` veröffentlicht `dist/FCK.html` bei jedem Push auf `main` über GitHub Pages (Repo `winf-hsos/football-club-kids`, öffentlich; Pages-Quelle „GitHub Actions“). Jeder Push auf `main` ist damit sofort live.
