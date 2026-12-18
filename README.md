# BG:EE Charakter- und Spielstand-Editor

**▶ Editor öffnen: [philk-tech.github.io/BGEE-Edit](https://philk-tech.github.io/BGEE-Edit/)**

Die App läuft auf GitHub Pages. Jeder Merge nach `main` wird vom Workflow `.github/workflows/veroeffentlichen.yml` geprüft, gebaut und veröffentlicht.

Aktuelle Version steht in `package.json` (Änderungen in CHANGELOG.md). Browser-Editor für Baldur's Gate: Enhanced Edition und Baldur's Gate II: Enhanced Edition, auch für die klassischen Spielstände. Er läuft komplett im Browser, nichts wird hochgeladen. Gebaut wird eine Seite (`dist/index.html`) mit den Figurenbildern in `dist/sprites/`, die auf GitHub Pages und als Home-Bildschirm-App auf dem iPad läuft. Die Oberfläche ist deutsch und für Tablet und Handy gedacht.

Der Editor liest und schreibt Spielstände (`BALDUR.GAM` im Ordner, als ZIP oder als iCloud-Spielstand) und einzelne `.chr`-Dateien. Die Dateistruktur stammt aus EEKeeper (InfChr.h, InfCreature.h, InfGame.h) und ist nach TypeScript portiert.

## Was er kann

- Gruppe: Gold, Ruf, Ort, Mitglieder, Gruppenübersicht mit Rüstungsklasse und Trefferpunkten
- Charakter: Attribute, Stufe und Erfahrung, Klasse, Rasse, Kit, Gesinnung, Waffenfertigkeiten, Widerstände
- Inventar: Ausrüstung liegt auf der Figur, darunter Schnellplätze und Rucksack. Gegenstände suchen, hinzufügen, verschieben, Menge und Ladungen setzen
- Gegenstände: deutsche und englische Namen, Beschreibung mit Boni und Effekten, Hinweis, wenn Klasse, Rasse oder Gesinnung den Gegenstand nicht erlauben oder es ihn im Spiel nicht gibt
- Zauber: Zauberbuch, Memorierung, Plätze, Zauberfähigkeiten
- Figur: drehbare Figur aus hinterlegten Bildern, Körper plus Ebenen für Rüstung, Schild, Waffe und Helm
- Spielvariablen: alle globalen Variablen des Spielstands suchen und ändern
- Effekte: Effekte auf dem Charakter ansehen und einzelne entfernen (nicht die von getragenen Gegenständen oder Skripten)
- Änderungsprotokoll, Rückgängig und Speichern als Spielstand oder Charakterdatei

## Datenquellen

Die Gegenstands- und Zauberwerte stammen aus den Spieldateien (KEY, BIF, TLK, ITM, SPL) von BG:EE und BG2:EE. Sie wurden einmal mit `tools/` ausgelesen und liegen als Tabellen im Quelltext. Nach dem Bauen braucht der Editor keine Spieldateien mehr.

- `src/item-db-data.ts`, `src/item-db.ts`, `src/item-db-stats.ts`: Gegenstände mit Typ, Sperrfeldern, Effekten, Fähigkeiten und deutschem Namen
- `src/spell-db-data.ts`, `src/spell-db.ts`: Zaubernamen
- `src/class-db-data.ts`, `src/class-db.ts`, `src/class-edit.ts`: Klassen, Kits, Voraussetzungen, Klassenfähigkeiten und die freie Klassenwahl
- `src/item-*.ts`: Namen, Beschreibung, Werte, Plätze, Einschränkungen und Verfügbarkeit je Spiel
- `src/spell-*.ts`, `src/spells.ts`: Zauber, deutsche Magiernamen, Sterne nach Haeravon (GameFAQs)
- `src/area-names.ts`, `src/ids.ts`, `src/rules.ts`, `src/progression.ts`: Gebiete, ID-Tabellen, Klassen- und Kitregeln, Erfahrungstabelle

## Aufbau

- `src/schema.ts`, `src/chr.ts`, `src/game.ts`, `src/archive.ts`: Dateiformate lesen und schreiben, bei Inventaränderung mit neu berechneten Offsets
- `src/app.ts`: Arbeitsbereich mit Gruppenleiste, Reitern und Fußleiste
- `src/ui/`: Bausteine (`dom`, `state`, `widgets`, `inventory`, `spells`, `tabs`, `party-views`, `icons`, `bmp`)
- `src/ui/advanced.ts`, `src/effect-names.ts`: Spielvariablen und Effektliste nach dem Vorbild von Shadow Keeper
- `src/equipment.ts`: Wirkung der Ausrüstung auf Rüstungsklasse, Widerstände und Werte
- `src/figure-layers.ts`, `src/ui/figure-sprites.ts`: Figur aus Bildern, `assets/sprites/`: Bilder und Anleitung, `tools/figuren/`: Bilder aus den 3D-Modellen rendern, `tools/sprites_bauen.py`: Raster zuschneiden
- `assets/icons/`: Gegenstandssymbole, `assets/app/`: App-Symbole und das Bild der Figur, `assets/PROMPTS.md`: Vorlagen für weitere Bilder
- `tools/`: Auslesen der Spieldateien (`items_exportieren.py`, `zauber_exportieren.py`, `klassen_exportieren.py`, `build_item_db.py`, `build_spell_db.py`, `build_class_db.py`), Symbole schneiden (`slice_*.py`), Testspielstand (`make-act5.mjs`)
- `test/`: Tests gegen echte Spielstände (klassisch, Steam, iPad) und Rauchtest der Oberfläche in jsdom

## Befehle

    npm install
    npm test         # Typprüfung, Bau und alle Tests
    npm run build    # baut dist/index.html
    npm run smoke    # Rauchtest der Oberfläche

GitHub Pages: In den Einstellungen des Repositorys unter Pages muss als Quelle „GitHub Actions“ stehen. Die Sicherheitsregeln (Content-Security-Policy, Referrer) stehen als `meta` in `index.template.html`, weil Pages keine eigenen Kopfzeilen setzen kann. Ohne Bau genügt es, den Inhalt von `dist/` auf einen beliebigen Webserver zu legen. Safari auf dem iPad öffnet lokale HTML-Dateien nicht mit Skript, dafür braucht es eine Webadresse.

## Hinweise

Vor jedem Test eine Kopie des Spielstands sichern. Quests, Journal und Gespräche lassen sich nicht setzen. Der Editor schreibt die Datei neu, das Spiel legt Gegenstände, die der Klasse nicht erlaubt sind, beim Laden oder Aufsteigen ab.

## Lizenz und Quellen

EEKeeper stammt von Shadow Keeper (Aaron O'Neil) ab und steht unter einer BSD-artigen Lizenz mit Zusatzbedingungen (COPYING im EEKeeper-Repo). Copyright-Hinweis und Credits mitführen; sie stehen auf dem Startbildschirm (Karte „Grundlagen und Dank“). Formatbeschreibungen, Klassen-, Kit-, Rassen- und Gesinnungsregeln stammen aus dem IESDP (gibberlings3.github.io/iesdp). Die ID-Tabellen und der Aufbau des Statistikblocks stammen aus JSEE Keeper (github.com/bitumin/jseekeeper). Schriften: SIL Open Font License (assets/fonts).

## Figur

Die Karte „Figur“ zeigt einen Körper je Rüstungsart mit Ebenen für Schild, Waffe und Helm, drehbar in 8 Richtungen, mit einer kurzen Ruheanimation (aus, wenn im System „Bewegung reduzieren“ eingestellt ist). Die Bilder liegen fertig in `assets/sprites/` und werden beim Bauen nach `dist/sprites/` kopiert. Erzeugt werden sie mit `tools/figuren/` aus den 3D-Modellen in `assets/3d-quellen/`; Pose und Platzierung stehen in `tools/figuren/config.json`.
