# BG:EE Charakter- und Spielstand-Editor

Version siehe `package.json`, Änderungen in `CHANGELOG.md`. Browser-Editor für Baldur's Gate: Enhanced Edition und Baldur's Gate II: Enhanced Edition, auch für die klassischen Spielstände. Er läuft komplett im Browser, nichts wird hochgeladen. Gebaut wird eine Seite (`dist/index.html`) mit den Figurenbildern in `dist/sprites/`, die auf Netlify und als Home-Bildschirm-App auf dem iPad läuft. Die Oberfläche ist deutsch und für Tablet und Handy gedacht.

Der Editor liest und schreibt Spielstände (`BALDUR.GAM` im Ordner, als ZIP oder als iCloud-Spielstand) und einzelne `.chr`-Dateien. Die Dateistruktur stammt aus EEKeeper (InfChr.h, InfCreature.h, InfGame.h) und ist nach TypeScript portiert.

## Was er kann

- Gruppe: Gold, Ruf, Ort, Mitglieder, Gruppenübersicht mit Rüstungsklasse und Trefferpunkten
- Charakter: Attribute, Stufe und Erfahrung, Klasse, Rasse, Kit, Gesinnung, Waffenfertigkeiten, Widerstände
- Inventar: Ausrüstung liegt auf der Figur, darunter Schnellplätze und Rucksack. Gegenstände suchen, hinzufügen, verschieben, Menge und Ladungen setzen
- Gegenstände: deutsche und englische Namen, Beschreibung mit Boni und Effekten, Hinweis, wenn Klasse, Rasse oder Gesinnung den Gegenstand nicht erlauben oder es ihn im Spiel nicht gibt
- Zauber: Zauberbuch, Memorierung, Plätze, Zauberfähigkeiten
- Figur: drehbare Figur aus hinterlegten Bildern mit Ruhe-Animation, Körper plus Ebenen für Rüstung (Stoff, Leder, Kette, Platte, Robe), Schild, Waffe und Helm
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
- `src/equipment.ts`: Wirkung der Ausrüstung auf Rüstungsklasse, Widerstände und Werte
- `src/figure-layers.ts`, `src/ui/figure-sprites.ts`: Figur aus Bildern, `assets/sprites/`: Bilder und Anleitung, `tools/sprites_bauen.py`: Bilder bauen
- `assets/icons/`: Gegenstandssymbole, `assets/app/`: App-Symbole und das Bild der Figur, `assets/PROMPTS.md`: Vorlagen für weitere Bilder
- `tools/`: Auslesen der Spieldateien (`items_exportieren.py`, `zauber_exportieren.py`, `klassen_exportieren.py`, `build_item_db.py`, `build_spell_db.py`, `build_class_db.py`), Symbole schneiden (`slice_*.py`), Testspielstand (`make-act5.mjs`)
- `test/`: Tests gegen echte Spielstände (klassisch, Steam, iPad) und Rauchtest der Oberfläche in jsdom

## Befehle

    npm install
    npm test         # Typprüfung, Bau und alle Tests
    npm run build    # baut dist/index.html
    npm run smoke    # Rauchtest der Oberfläche

Netlify: `netlify.toml` setzt Befehl und Ordner. Ohne Bau genügt es, den Inhalt von `dist/` hochzuladen. Safari auf dem iPad öffnet lokale HTML-Dateien nicht mit Skript, dafür braucht es eine Webadresse.

## Hinweise

Vor jedem Test eine Kopie des Spielstands sichern. Quests, Journal und Gespräche lassen sich nicht setzen. Der Editor schreibt die Datei neu, das Spiel legt Gegenstände, die der Klasse nicht erlaubt sind, beim Laden oder Aufsteigen ab.

## Lizenz und Quellen

Der eigene Quellcode steht unter der MIT-Lizenz (`LICENSE`). Ausgenommen sind Teile mit eigener Lizenz oder fremden Rechten:

- Die nach TypeScript portierten Dateistrukturen aus EEKeeper (vor allem `src/schema.ts`, `src/chr.ts`, `src/game.ts`) stehen unter der BSD-3-Clause-Lizenz von EEKeeper, Copyright (c) 2013 the EEKeeper Project. Der vollständige Text liegt in `LICENSE-EEKeeper.txt` und steht auch als Kommentar in der gebauten Seite.
- Namen, Beschreibungen und Werte von Gegenständen, Zaubern und Klassen in `src/*-data.ts` stammen aus den Spieldateien von BG:EE und BG2:EE; die Rechte daran liegen bei den Rechteinhabern der Spiele.
- Schriften unter der SIL Open Font License (`assets/fonts`).

EEKeeper stammt von Shadow Keeper (Copyright (C) 2000 Aaron O'Neil) ab. Die Qt-Oberfläche von EEKeeper ist nicht übernommen. Formatbeschreibungen, Klassen-, Kit-, Rassen- und Gesinnungsregeln stammen aus dem IESDP (gibberlings3.github.io/iesdp). Die ID-Tabellen und der Aufbau des Statistikblocks stammen aus JSEE Keeper (github.com/bitumin/jseekeeper). Schriften: SIL Open Font License (assets/fonts).

## Spiel-Sprites (optional)

Die Karte „Figur“ kann die Figur im Stil der Spielgrafik zeigen. Die Bilder liegen nicht im Editor, du erzeugst sie aus deiner eigenen Installation:

    python3 tools/sprites_exportieren.py "<Spielordner>" ~/Downloads/bg-sprites.bgpack

Die Datei im Editor über „Sprite-Paket laden“ öffnen. Sie bleibt im Browser (IndexedDB) und wird nicht hochgeladen.
