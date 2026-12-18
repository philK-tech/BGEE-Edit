# Changelog

Versionierung nach SemVer (N.N.N), einheitlich mit den anderen Projekten. Bis 3.4.1 trugen die Nummern den Zusatz -beta.

## 3.7.1

- Die App läuft jetzt auf GitHub Pages (philk-tech.github.io/BGEE-Edit) statt auf Netlify. Neuer Workflow `veroeffentlichen.yml` prüft, baut und veröffentlicht bei jedem Push nach `main`; `netlify.toml` ist entfernt.
- Content-Security-Policy und Referrer-Regel stehen jetzt als `meta` in der Seite, weil GitHub Pages keine eigenen Kopfzeilen setzt. Einbetten in fremde Seiten (frame-ancestors, X-Frame-Options) lässt sich so nicht mehr sperren.

## 3.7.0

- Neu: Karte „Spielvariablen“ in der Gruppenansicht. Sie listet alle globalen Variablen aus BALDUR.GAM mit Suche und dem Filter „nur ungleich 0“ und lässt ihre Werte ändern. Vorbild ist der Reiter „Global Vars“ in Shadow Keeper.
- Neu: Karte „Effekte“ im Reiter „Werte“. Sie zeigt die Effekte auf dem Charakter mit deutschem Namen, Dauer und Quelle und lässt einzelne entfernen. Effekte getragener Gegenstände und die Waffenfertigkeiten bleiben dort unangetastet. Vorbild ist der Reiter „Affects“ in Shadow Keeper.
- Auf dem Startbildschirm stehen jetzt der Copyright-Hinweis von Shadow Keeper (Aaron O’Neil) und die übrigen Grundlagen, wie es die Lizenz von Shadow Keeper und EEKeeper verlangt.

## 3.6.1

- Fehler behoben: Die Animation der Figur lief nach dem Verlassen der Karte weiter, und jeder Wechsel von Figur oder Reiter startete eine weitere Schleife. Auf dem iPad kostete das mit der Zeit Akku und Rechenzeit. Jetzt endet die Schleife, sobald die Karte entfernt ist.
- Die Figur wird in der tatsächlichen Größe mal Pixeldichte gezeichnet und ist dadurch auf Retina-Bildschirmen scharf (vorher fest 340 × 391 Pixel, gestreckt und pixelig).
- Bei „Bewegung reduzieren“ in den Systemeinstellungen steht die Figur still; die Ruhebilder werden dann auch nicht geladen.
- Der Service Worker speichert nur noch erfolgreiche Antworten, damit offline keine Fehlerseite hängen bleibt.
- README aktualisiert (Versionsangabe, Abschnitt zur Figur statt der entfernten Sprite-Pakete).

## 3.6.0

- Figur mit Skelett: Die Arme sind jetzt gerigged (Schulter, Ellbogen, Hand je Seite, Gewichte nach Abstand zur Armachse). Statt in der A-Pose zu stehen, hängen die Arme am Körper, die Unterarme zeigen nach vorn. Waffen stehen senkrecht in der rechten Hand, Schild und Bogen sitzen vor der linken Hand. Die Pose steht in `tools/figuren/config.json` unter `pose`.
- Idle-Animation: Je Blickrichtung gibt es 4 Ruhebilder (Arme und Kopf bewegen sich leicht, wie beim Atmen). Die Anzeige wechselt etwa 4 Bilder pro Sekunde und lädt die Bilder 2 bis 4 im Hintergrund nach. `manifest.json` nennt die Anzahl unter `idle`; die Dateien heißen wie das erste Bild mit dem Zusatz `_i1` bis `_i3` (`idleFile` in `src/figure-layers.ts`).
- Helm: Die Lederhaube sitzt größer und tiefer, damit die Haare nicht herausschauen.
- Die Bilder im Ordner `assets/sprites` sind dadurch etwa viermal so groß (rund 12 MB im Repository, im Betrieb lädt der Browser nur die Dateien der gezeigten Figur).

## 3.5.0

- Neue Figurenbilder: Kettenhemd-Körper für Mann und Frau (die Rüstungsart Kette hat jetzt eigene Bilder statt Platte als Ersatz).
- Neue Waffen als Ebenen: Axt, Hellebarde (langer Axtkopf), Streitkolben, Speer, Stab und Bogen. Morgenstern, Flegel, Hammer und Keule erscheinen vorerst als Streitkolben.
- Drei weitere Helme (Topfhelm, offener Helm mit Nasensteg, Lederhaube mit Kragen) und ein Rundschild. Die Form folgt dem Namen des Gegenstands (`helmKey`, `shieldKey` in `src/figure-layers.ts`); der Hörnerhelm bleibt für Helme mit „Horn" im Namen, jeder andere Helm ohne Stichwort zeigt den offenen Helm.
- `tools/figuren/rendern.cjs` liest mit der Umgebungsvariable `FIG_CONFIG` auch eine andere Konfiguration, damit sich einzelne Gegenstände zum Prüfen rendern lassen.

## 3.4.5

- Zwei echte Spielstände (Steam Cloud) liegen jetzt als Testdateien im Repository: `test/spielstaende/nashkell-3.cloud` und `kapitel-7-start.cloud`. `test/spielstaende.test.ts` prüft je Spielstand das Einlesen (Gruppe, Charaktere, Gegenstände, Vorschaubild, Porträt), dass unverändertes Speichern Byte für Byte gleich ist, und das Ergänzen eines Gegenstands bis zum neu geschriebenen Paket. Diese Tests laufen auch in der Prüfung auf GitHub mit, weil sie nicht unter `test/fixtures/` liegen.

## 3.4.4

- Automatische Prüfung auf GitHub bei jedem Pull Request und jedem Push nach `main` (`.github/workflows/pruefen.yml`): Versionsführung, Typprüfung, Bau und alle Testdateien, die keinen Spielstand brauchen (`npm run test:ci`). Die Spielstände unter `test/fixtures/` liegen nicht im Repository; die betroffenen zwölf Testdateien nennt der Lauf als ausgelassen (seit 3.4.5 laufen zusätzlich die Spielstände unter `test/spielstaende/` mit). Vollständig bleibt nur der lokale Lauf mit `npm test`.
- `scripts/version.mjs` wie in den anderen Projekten: Keine Stelle der Versionsnummer wird zweistellig, auf x.9.9 folgt (x+1).0.0.

## 3.4.3

- Sicherheitsköpfe wie in den anderen Projekten: Content-Security-Policy (nur eigene Dateien; das eingebettete Skript, Schriften und Bilder als data:-Adressen und Downloads als blob: bleiben erlaubt), X-Frame-Options, Referrer-Policy, Permissions-Policy. Programmseite und Service Worker werden nie ungeprüft aus dem Cache genommen. Im Browser gegen die gebaute Seite geprüft, ohne Verstöße.
- `renovate.json`: Aktualisierungen der Abhängigkeiten als gesammelter Pull Request einmal im Monat, frühestens 14 Tage nach Erscheinen, nie automatisch zusammengeführt (wirkt, sobald die Renovate-App aktiviert ist).

## 3.4.2

- Der Zusatz -beta entfällt. Die Versionsführung ist vereinheitlicht: `npm run version:setze -- patch` schreibt `package.json`, `package-lock.json` und `src/version.ts` in einem Schritt, `npm run test:version` prüft alle Stellen und diesen Changelog. Die Sperrdatei stand noch auf 3.0.0-beta.

## 3.4.1-beta

- Schwerter und Dolch liegen besser in der Hand (25 Grad nach rechts gedreht), das Schild ist ebenfalls um 25 Grad nach rechts gekippt.

## 3.4.0-beta

- Vier weibliche Körper (Stoff, Leder, Platte, Robe). Der Editor wählt nach dem Geschlecht der Datei und nimmt sonst den männlichen Körper.
- Alle Körper haben jetzt Haare (kurz bei den Männern, lang bei den Frauen). Sie liegen unter dem Helm.
- Das Schild sitzt mit der Mitte der Rückseite auf dem Handrücken der linken Hand.

## 3.3.1-beta

- Schwerter zeigen nach oben (leicht nach außen und vorn geneigt), das Schild sitzt an der linken Hand, der Helm sitzt etwas höher, sodass kein Kopf mehr herausschaut.

## 3.3.0-beta

- Die Figur wird jetzt aus 3D-Modellen gerendert (Fast3d): vier Körper (Stoff, Leder, Platte, Robe) und die Ebenen Schild, Langschwert, Kurzschwert, Dolch und Helm, je Körper eigens an Hände und Kopf gesetzt und aus 8 Richtungen gerendert. Der Körper verdeckt die Gegenstände dabei richtig, deshalb braucht es keine Reihenfolge je Richtung.
- Kette hat noch keinen eigenen Körper und zeigt Platte. Die Farben der Datei werden noch nicht angewendet.
- Neu: `tools/figuren/` (Rendern aus den Modellen in `assets/3d-quellen/`). Die Bilder von Gemini und der Schild als Drehscheibe sind ersetzt.

## 3.2.0-beta

- Erste Ebene: Drachenschild. Gegenstände kommen als Drehscheibe (8 Ansichten allein) und werden je Richtung mit Position, Größe und Drehung an den Körper gesetzt. Bei abgewandter Figur liegt das Schild hinter dem Körper.
- `tools/sprites_bauen.py`: neue Befehle `drehscheibe` und `platz`.

## 3.1.0-beta

- Erster hinterlegter Körper: Mensch, männlich, einfache Kleidung, 8 Richtungen. Alle Rüstungsarten zeigen vorerst diesen Körper, Ebenen für Helm, Schild und Waffen folgen.

## 3.0.0-beta

- Die Figur besteht jetzt aus Bildern, die mit dem Editor ausgeliefert werden: ein Körper je Rüstungsart plus Ebenen für Schild, Waffe und Helm, drehbar in 8 Richtungen. Die Ebenen folgen dem Inventar der Datei.
- Entfernt: 3D-Figur (three.js und Modelle), Spiel-Sprites aus eigenem Paket (`.bgpack`) und das Laden eigener Bilder. Die Seite ist dadurch rund 650 KB kleiner, und der Ordner `models` entfällt.
- Neu: `tools/sprites_bauen.py` baut aus Rastern des Bildgenerators die Körper und Ebenen (siehe `assets/sprites/README.md`). Bis Bilder hinterlegt sind, zeigt die Karte einen Hinweis.
- Farben der Datei (Haut, Haar, Rüstung) werden vorerst nicht auf die Figur angewendet.

## 2.21.0-beta

- Figur: neue Ansicht „Eigene Bilder“. Sie nimmt ein Raster aus einem Bildgenerator (4 Spalten, 2 Zeilen, 8 Blickrichtungen, grüner Hintergrund), schneidet es, stellt den Hintergrund frei und zeigt die Figur drehbar. Mehrere Bildsätze sind möglich, sie bleiben im Browser.

## 2.20.2-beta

- Spiel-Sprite: Die Figur wird kleiner gezeigt (etwa die halbe Höhe des Feldes) und mit Scale2x geglättet. Das schärft die Umrisse, neue Details entstehen dabei nicht.
- Platzhalterfarben (Violett, Blau, Limette) im Metall der Rüstungen werden wie Metall eingefärbt. Das ist eine Näherung, die genaue Regel des Spiels ist unbekannt.
- Waffe und Schild in den seitlichen Ansichten: Das Spiel liefert dort ein Platzhalterbild mit falschem Ankerpunkt, jetzt wird das Bild der Nachbarrichtung benutzt. Der Sitz in der Hand ist noch nicht überall richtig. Dafür neue Prüfung `tools/sprites_pruefen7.py`.

## 2.20.1-beta

- Spiel-Sprite: Waffen, Schilde und Helme gibt es in drei Größen. Der Editor wählt je Körper die Größe, deren Helm zur Kopfhöhe passt, damit Zwerge und Halblinge den Helm nicht über dem Kopf tragen. Dafür das Paket mit der neuen Fassung von `sprites_exportieren.py` neu erzeugen. Ältere Pakete laufen weiter, dann nur mit der mittleren Größe.
- Der Helm sitzt jetzt genau dort, wo das Spiel ihn zeichnet.

## 2.20.0-beta

- Figur: neue Ansicht „Spiel-Sprite“. Der Editor zeigt die Figur im Stil der Spielgrafik, mit echten Farbverläufen, Waffe, Schild und Helm. Die Bilder stammen aus der eigenen Installation und werden nicht mit dem Editor ausgeliefert.
- Neues Werkzeug `tools/sprites_exportieren.py` erzeugt aus dem Spielordner eine Paketdatei (.bgpack). Sie wird im Editor geladen und nur im Browser gespeichert.
- Die 3D-Figur bleibt als zweite Ansicht erhalten.

## 2.19.1-beta

- 3D-Figur: Ausrüstung neu gebaut. Schwerter, Äxte, Hellebarden, Speere, Stäbe, Bögen, Schilde, Helme und Umhänge haben jetzt echte Formen mit Metallglanz statt einfacher Klötze.
- Waffen sitzen in der Faust und zeigen locker nach vorn und außen; lange Waffen passen ins Bild, die Kamera ist etwas weiter weg.
- Weniger überbelichtet, kleiner Schild sichtbar.

## 2.19.0-beta

Geändert
- Die 3D-Figur nutzt jetzt echte Figurenmodelle (Quaternius, CC0, `assets/models/`, Quelle in `CREDITS.md`) statt Formen aus Boxen: Körper mit Gesicht, Kleidung und Rüstungsdetails, dazu eine Leerlauf-Animation. Das Modell richtet sich nach Geschlecht und Rüstung (Frau, Mann in Stoff, in Leder, in Metall). Haut, Haar, Stoff, Leder und Metall werden aus den Daten der Datei eingefärbt, die Hautfarbe nach der Rasse. Größe und Körperbau folgen der Rasse.
- Helm, Waffe, Schild, Umhang, Köcher, Rock der Magier sowie Ohren, Hauer und Bart hängen als Formen an den Knochen des Modells (`src/ui/figure-model.ts`).
- Die Modelle liegen als eigene Dateien in `dist/models/` (zusammen rund 2 MB) und werden erst beim Anzeigen geladen und für den Offline-Betrieb zwischengespeichert. Lassen sie sich nicht laden (zum Beispiel beim Öffnen der Datei von der Festplatte), zeigt die Karte die einfache Figur aus Formen.
- Die Figur bleibt beim Ändern von Werten stehen und wird nur neu gebaut, wenn sich Rasse, Geschlecht, Farben oder Ausrüstung ändern.

## 2.18.0-beta

Neu
- 3D-Figur in der Übersicht (`src/figure.ts`, `src/ui/figure3d.ts`, three.js): Beim Öffnen einer .chr-Datei oder eines Spielstands zeigt die Karte „Figur“ den Charakter als drehbares Modell (ziehen zum Drehen, „Von vorn“, Drehung anhalten). Rasse und Geschlecht bestimmen Größe, Körperbau, Ohren, Hauer und Bart. Ausrüstung erscheint auf der Figur: Rüstung (Stoff, Leder, Kette, Platte), Helm, Schild, Umhang, Stiefel, Handschuhe, Köcher und die Waffe aus dem ersten Schnellplatz.
- Die Figur folgt den Änderungen im Editor, etwa einem getauschten Gegenstand oder einer neuen Rasse.

Hinweise
- Das Spiel enthält keine 3D-Modelle, die Figur ist aus den Daten neu gezeichnet. Die Hautfarbe richtet sich nach der Rasse. Haar-, Kleidungs-, Leder- und Metallfarbe folgen den Farbnummern der Datei, aber nur genähert, weil die Farbtabelle des Spiels nicht im Editor liegt.
- Ohne WebGL zeigt die Karte nur einen Hinweis. Das Skript wächst um rund 500 KB.

## 2.17.0-beta

Neu
- Experiment-Schalter in der freien Klassenwahl: Kombinationen ohne Klassennummer im Spiel (zum Beispiel Waldläufer mit Kit Bogenschütze und Dieb) werden mit einer Ersatzklasse gespeichert. Waldläufer und Paladin zählen als Kämpfer, Hexenmeister als Magier, Druide als Kleriker, Barde und Mönch als Dieb. Das gewählte Kit kommt in das Kit-Feld. Fähigkeiten, die nur die Klasse selbst vergibt, fehlen. Im Spiel nicht geprüft.

## 2.16.0-beta

Neu
- Klassen, Kits und Regeln kommen jetzt aus den Spieldateien (`src/class-db.ts`, erzeugt mit `tools/klassen_exportieren.py` und `tools/build_class_db.py`): Kits je Klasse mit den deutschen Namen des Spiels, erlaubte Rassen, Gesinnungen und Mindestwerte je Klasse und Kit, Mehrfachklassen je Rasse, Dual-Class-Tabelle und Erfahrungstabelle. Die bisherige Handpflege ist ersetzt.
- Beim Übernehmen der Klassen fallen die Klassenfähigkeiten weg, die nur die alten Klassen oder Kits vergeben haben (zum Beispiel Berserker-Wut). Waffensterne werden auf die Höchstzahl der neuen Klasse (und des Kits) aus der Spieltabelle begrenzt.
- Neue Klasse in der Auswahl: Schamane (steht in den Spieltabellen).

Geändert
- Rassen der Magierschulen nach CLSRCREQ.2DA des Spiels (Elfen können mehrere Schulen wählen, die Handbücher sagen etwas anderes). Gnome sind bei Magiern und Mehrfachklassen mit Magier weiter immer Illusionisten.
- Erfahrung für die nächste Stufe aus XPLEVEL.2DA: Druiden ab Stufe 15 stimmten nicht, für Mönche fehlte die Tabelle.

## 2.15.0-beta

Neu
- Freie Klassenwahl (Schalter „Alle Kombinationen erlauben“ in der Identität): bis zu drei Klassen als eigene Plätze, jeder mit einem Kit passend zur Klasse. Zwei Arten: Mehrfachklasse oder Dual-Class (vorherige und aktuelle Klasse). „Klassen übernehmen“ schreibt die Auswahl in den Charakter.
- Beim Übernehmen stehen alle Stufen auf 1, die Erfahrung bleibt. Entfernt werden Zauber und Zauberplätze einer Art, die keine der Klassen beherrscht, Diebesfertigkeiten ohne Dieb, Barde oder Mönch und Waffensterne über der Grenze der Klasse. Stufe und Erfahrung stellt man danach oben ein.
- Im freien Modus sind „Punkte verteilen“ und „Würfeln“ ausgeblendet, Attribute gehen von 1 bis 25.
- Der Spielstand kennt nur die Mehrfachklassen des Spiels und bei Dual-Class sechs mögliche vorherige Klassen. Andere Kombinationen meldet der Editor und übernimmt sie nicht. Es gibt nur ein Kit-Feld, bei Mehrfachklassen gilt das Kit der ersten Klasse mit Kit.
- Die Waffenfertigkeiten bleiben beim Ein- und Ausschalten von Dual-Class erhalten.

## 2.13.0-beta

Neu
- Inventar im Stil von Diablo: Die Ausrüstung liegt direkt auf einem Bild der Figur. Kopf oben, Amulett und Umhang an den Schultern, Waffe und Schild an den Händen, Rüstung in der Mitte, Gürtel, Handschuhe, Ringe und Stiefel an ihren Körperstellen, die drei Köcher am rechten Rand.
- Alle Plätze sind deutlich kleiner. Zweitwaffen und Schnellplätze stehen in einer Leiste mit sechs Plätzen, der Rucksack ist ein dichtes Raster.
- Namen stehen auf der Figur und in der Leiste nicht mehr unter den Symbolen, das Detailblatt zeigt sie.

Aufgeräumt
- Hinweise auf fehlende Spieltests und die Meldung „keine Werte bekannt“ bei Ausrüstung entfernt.
- Ungenutzte Hilfsfunktionen entfernt. README neu geschrieben.

## 2.12.0-beta

Neu
- Zaubernamen aus den Spieldateien (`src/spell-db.ts`, 1.125 Namen aus BG:EE und BG2:EE). Fähigkeiten und Zauber, die der Editor bisher nur als Code zeigte, haben jetzt deutsche Namen. Erzeugt mit `tools/zauber_exportieren.py` und `tools/build_spell_db.py`.
- Zauberfähigkeiten von Gegenständen ohne Eintrag in der Gegenstandsliste erscheinen in der Beschreibung („Feuerball (1×/Tag)“, „Schild (50 Ladungen)“). Bei Gegenständen mit Eintrag werden gleichnamige Fähigkeiten mit den Ladungen aus dem Spiel genauer.

## 2.11.0-beta

Geändert
- Klassen-, Rassen- und Gesinnungsverbote kommen jetzt aus den Gegenstandsdaten des Spiels statt aus dem Leitfaden. Der Hinweis „darf diese Figur nicht benutzen“ ist damit für alle 2.989 Gegenstände genau, nicht mehr geraten. Er nennt den Grund (Klasse, Rasse oder Gesinnung). Mehrfachklassen haben im Spiel eigene Sperrfelder und werden direkt danach geprüft. Beispiele: Jaheira (Kämpferin/Druidin) darf die Schattenrüstung nicht, den Ankheg-Panzer schon; die Robe der guten Erzmagier ist für Böse und Neutrale gesperrt.
- Rüstungsklasse, Rüstungsmodifikatoren gegen Hieb, Wucht, Stich und Geschosse, Rettungswürfe, Trefferpunkte (fest und in Prozent), Widerstände, Magieresistenz, Attribute, Zauberplätze, Immunitäten sowie Treffer- und Schadensbonus und Grundschaden der Waffen stammen aus den Spieldateien (`src/item-db-stats.ts`). Sie ersetzen die Schätzung nach dem Namen und die Angaben der Gegenstandsliste. Beispiel: Die Rüstung PLAT09 hat RK 1, die Schätzung sagte 3.
- Tempo, Regeneration, Tagesfähigkeiten, Diebesfertigkeiten und Sondertexte stammen weiter aus der Gegenstandsliste. Das gilt auch, wenn BG1 und BG2 einen Code verschieden führen und noch kein Spiel geladen ist.
- Die Summen im Werte-Reiter und die Beschreibung im Detailblatt benutzen die neuen Zahlen.

## 2.10.0-beta

Neu
- Datenbank aus den Spieldateien (`src/item-db.ts`): 2.989 Gegenstände aus BG:EE und BG2:EE mit Art, offiziellem deutschem Namen, Verzauberung, Stapelgröße und Verwendbarkeit. Erzeugt mit `tools/items_exportieren.py` (liest die Installation) und `tools/build_item_db.py`.

Geändert
- Welcher Gegenstand in welchen Platz passt, richtet sich nach seiner echten Art (ITM-Typ) statt nach dem Präfix des Codes. Beispiel: Zauberroben gehören zur Rüstung, Umhänge in den Rückenplatz, Beutel nur in den Rucksack.
- Ob es einen Gegenstand im geladenen Spiel gibt, steht jetzt fest: Die Spieldateien sagen, in welchem der beiden Spiele der Code vorkommt.
- Die Auswahlliste nimmt zusätzlich tragbare und benutzbare Gegenstände auf, die bisher fehlten. Symbole für sie richten sich notfalls nach der Art des Gegenstands.
- Stapelware wird nach der echten Stapelgröße erkannt.

## 2.9.2-beta

Geändert
- Die Auswahl beim Hinzufügen kennt jetzt auch Beutel und Behälter (Edelsteinbeutel, Schriftrollenbehälter, Tränketasche, Nimmervoller Beutel), Golem-Handbücher, Instrumente und weitere benutzbare oder sammelbare Gegenstände: Edelsteine, Hörner, Harfen, Figuren, Medaillons, Kugeln, Heilige Symbole und Ähnliches. Briefe, Schlüssel, Leichen und Notizen bleiben draußen. Gegenstände aus BG2 haben in BG1 keine Wirkung, lassen sich aber hinzufügen.

## 2.9.1-beta

Geändert
- Das Detailblatt eines Gegenstands zeigt nur noch eine Beschreibung der Boni und Effekte (`src/item-describe.ts`): zuerst die Zahlen (Rüstungsklasse, Verzauberung, Schaden mit Würfel und Spanne, Rettungswürfe, Widerstände, Immunitäten, Attribute, Zauberplätze, Regeneration, Tagesfähigkeiten), dann die Sondereffekte in lesbarer Form („Zählt als +4 Waffe gegen böse Wesen“, „Sonnenstrahl (1×/Tag)“). Gleiche Widerstände stehen zusammen („Widerstand Kälte, Feuer, Elektrizität +20 %“).
- Entfallen sind Herkunft, Verkaufspreis, die Klassenangabe und die Quellenhinweise („Werte nach …“, „Angaben der Liste …“).
- Dieselbe Beschreibung steht im Werte-Reiter bei den getragenen Gegenständen.

## 2.9.0-beta

Neu
- Die Eigenschaften aus deiner Gegenstandsliste sind jetzt Zahlen und gehen in die Berechnung ein (`src/item-props.ts` liest die Texte, `src/item-stats.ts` führt sie mit den bisherigen Werten zusammen). Erfasst sind für getragene Gegenstände (Rüstungen, Schilde, Helme, Schmuck, Umhänge, Stiefel, Gürtel, Handschuhe, Roben): Rüstungsklasse und Grund-RK, Rettungswürfe, Widerstände in Prozent je Schadensart (Feuer, Kälte, Elektrizität, Säure, Gift, Geschosse, Wucht, Klinge, Stich, Magieschaden), Magieresistenz, Immunitäten, Trefferpunkte (absolut und in Prozent), Attribute (gesetzt oder addiert), Zauberplätze je Grad, Treffer und Schaden, Angriffe pro Runde, Bewegungstempo, Regeneration, Diebesfertigkeiten und Tagesfähigkeiten („Unsichtbarkeit 1×/Tag“).
- Reiter „Werte“, Karte „Mit Ausrüstung“: neue Zeilen für Widerstände (Summe aller getragenen Gegenstände, begrenzt auf ±100 %), Immunitäten, Attribute mit Ausrüstung, Angriffe, Tempo, Regeneration, Fertigkeiten und Tagesfähigkeiten. Bei Jaheira ergibt Abwehrhelm plus Feuerschutzring zum Beispiel Feuer 60 %.
- Das Detailblatt eines Gegenstands nennt die Werte in Zahlen, zusätzlich zum Text „Laut Gegenstandsliste“.

Regeln
- Was die Regel oder die geprüfte BG1-Tabelle schon liefert, gewinnt; die Liste füllt nur Lücken, damit nichts doppelt zählt (Schutzring +1 bleibt RK 1 und Rettungswürfe 1). Ausnahme: Grund-RK von Rüstungen und Schildwerte nimmt der Editor aus der Liste, weil sie exakt ist (Ork'sche Lederrüstung +3 hat RK 4, nicht 5).
- Waffen bleiben unverändert: Ihre Wirkung gilt nur, solange sie geführt werden.
- Qualifizierte Angaben mit uneinheitlichem Vorzeichen in der Liste („RW+6 gg Drachenodem“, „RW-2 gg Lähmung“) sind nicht in den Summen, sie stehen weiter im Text.
- Tagesfähigkeiten sind aufgeführt, aber es wird nicht gezählt, ob sie heute benutzt wurden.

## 2.8.2-beta

Neu
- Deutsche Namen für alle übrigen Einträge der Enhanced-Edition-Liste (863 verschiedene Namen, über 1.000 Codes): Bücher („Geschichte des Schattentals I“, „Die Neun Höllen“), Briefe und Notizen, Tagebücher, Schlüssel, Schutzsteine, Leichen und Köpfe der Questfiguren, Zepter, Handbücher, Drachenier, Trankzutaten und sonstige Questgegenstände. Damit hat jeder Gegenstand, den der Editor kennt, einen deutschen Namen; ein Test prüft die ganze Liste.
- Wo die Liste für BG:EE und BG2:EE zwei Namen führt („A / B“), stehen beide auf Deutsch.

Hinweis
- Eigennamen bleiben („Ir'revrykal“, „Kondar“), Gattungsnamen sind übersetzt, Zusammensetzungen nach dem Muster der deutschen Liste („Schutzstein“ für Wardstone, „Tagebuch“ für Journal, „Schlüssel zum …“). Von Hand übersetzt, nicht aus dem Spiel gelesen; wo das Spiel anders heißt, bitte melden.

## 2.8.1-beta

Neu
- Deutsche Namen für die übrigen 345 ausrüstbaren Gegenstände der Enhanced-Edition-Liste (benannte Waffen, Amulette, Helme, Gürtel, Stiefel, Umhänge, Schilde, Ringe, Roben, Tränke). Damit hat jeder Gegenstand in der Auswahl einen deutschen Namen, ein Test prüft das. Eigennamen bleiben, Gattungsnamen sind übersetzt, ein „+N“ steht hinten („Purpurmorgen +2“, „Amulett des Flüsterns“, „Schwert der Trollenthauptung +1“). Übersetzt sind sie von Hand, nicht aus dem Spiel gelesen, Eigennamen wie „Crimson Dawn“ sinngemäß.

## 2.8.0-beta

Neu
- Englische Namen aus der vollständigen Codeliste der Enhanced Editions (BG:EE mit Siege of Dragonspear und BG2:EE): 1.688 weitere Gegenstände (`src/item-names-ee.ts`), darunter alle Gegenstände der Enhanced Edition, Questgegenstände, Bücher, Schlüssel, Briefe. Technische Einträge der Quelle (Angriffe, „No such index“, Dateinamen, ganze Sätze) sind ausgelassen. Die Diagnose meldet dadurch kaum noch Gegenstände ohne Namen.
- In die Auswahl beim Hinzufügen kommen davon nur ausrüstbare oder benutzbare Gegenstände (584 weitere: Waffen, Rüstungen, Helme, Schmuck, Tränke, Stäbe, Schriftrollen mit Zauber). Die Auswahl hat jetzt 1.304 Gegenstände. Briefe, Schlüssel, Körper und Ähnliches bleiben draußen, erscheinen aber mit Namen, wenn jemand sie trägt.
- Deutsche Namen für die neuen Gegenstände, soweit sie sich ableiten lassen: 112 Schriftrollen aus den deutschen Zaubernamen („Schriftrolle: Caco-Scheusal“) und die Regel „<Grundname> +N“ („Two-handed Sword +1“ → „Zweihänder +1“). 345 der neuen ausrüstbaren Gegenstände (hauptsächlich benannte Waffen, Amulette, Helme und Gürtel der Enhanced Edition) haben noch keinen deutschen Namen und erscheinen englisch.

Korrigiert
- Gegenstände mit Spielvorsilbe (BD = Siege of Dragonspear, OH, DW …) bekamen das Truhen-Symbol statt ihres Symbols. Die Symbolwahl folgt jetzt der Art hinter der Vorsilbe (Schwert, Helm, Gürtel, Amulett …).

Hinweis
- Die zweite Datei („About this list“, Wiki-Tabelle) ist nicht ausgewertet, sie enthält dieselben Codes ohne Trennzeichen.

## 2.7.0-beta

Neu
- Eigenschaften der Gegenstände nach deiner deutschen Gegenstandsliste (`src/item-info-de.ts`, 591 Einträge): Das Detailblatt zeigt unter „Laut Gegenstandsliste“ besondere Eigenschaften (Immunitäten, Widerstände, Zaubereffekte, Ladungen), Schaden oder Rüstungsklasse, Klassenangabe, Herkunft (Baldur’s Gate II, Thron des Bhaal, Bonusgegenstand) und den durchschnittlichen Verkaufspreis. Bei Tränken steht die Wirkdauer. Die Angaben sind die der Liste und nicht aus dem Spiel gelesen, das steht auch im Blatt. Sie stehen neben den Werten, die der Editor selbst ableitet.
- „Weiße Drachenschuppen +7“ (CHAN20) heißt jetzt so. In der Liste stand der Code fälschlich bei den blauen Drachenschuppen (PLAT20).

Hinweis
- Die Klassenangabe ist wörtlich die Spalte „Anm.“ der Liste (Ma, Kl, Pa …), ausgeschrieben. Ob sie „nur für“ oder „nicht für“ bedeutet, sagt die Liste nicht eindeutig (bei Roben heißt Ma „nur Magier“, bei den Armbändern der Bogenschützen widerspricht es der Sperrliste des Editors). Deshalb steht dort nur „Klassenangabe“.
- Nur Gegenstände, die deine Liste kennt, haben einen Eintrag (BG:EE-Fassungen ohne Zusatzeigenschaften, etwa das Schwert Baldurans aus BG1, zeigen weiter nur die vom Editor abgeleiteten Werte).

## 2.6.3-beta

Neu
- Deutsche Namen für die Klassen- und angeborenen Fähigkeiten, die in den Testspielständen vorkommen (Handauflegen, Kensai-Kiai, Berserkerwut, Schlingenfalle stellen, Druidenverwandlung: Braunbär/Wolf/Schwarzbär, Bhaalkind-Fähigkeiten, Minsc: Berserkerwut u. a.). SPCL102 kommt aus deiner Zauber-IDS (BLACKGUARD_ABSORB_HEALTH) und heißt „Dorn: Gesundheit absorbieren“.
- Deutsche Namen für die zehn BG2- und SoD-Priesterzauber, die deine deutsche Liste nicht kennt (Geisterwacht, Wabernder Nebel, Geistige Klarheit, Unheiliges Verderben, Geisterfeuer, Geistiges Schloss, Erdelementar, Ätherpforte, Ätherische Vergeltung, Gefallenen Deva herbeizaubern). Alle von Hand übersetzt.
- Diagnose: eigener Abschnitt „Fähigkeiten ohne Namen (angeboren, Klasse)“.

Korrigiert
- Liste „Angeborene Fähigkeiten“: Symbol und Name saßen schief (das Symbol nahm die ganze Zeilenbreite ein), jetzt links ausgerichtet.

## 2.6.2-beta

Neu
- Namen aus der Codeliste der Enhanced Edition für alle Gegenstände, die in den Testspielständen ohne Namen standen: Edventars Geschenk (MAGE05), Einladung, Adoys Gürtel, Briefe (SCRL2K, 2L, 2M, 2R), Sarevoks Tagebuch, Schriftrolle Großer Malison, Neeras Stab +1, Schleuder der unfehlbaren Treffsicherheit +1, Harrower +1, Rancor +1, Geschichte der Nether-Schriftrollen, Idol und die Kurz- und Zweihandschwerter der Testfiguren (TTSWORD5, TTSWORD6). In den beiden Testspielständen bleibt die Diagnose damit ohne Gegenstände oder Zauber ohne Namen.
- Alle acht Vertrauten mit Codes: FAMCAT (Katze), FAMDUST (Staubmephit), FAMFAIR (Feendrache), FAMFER (Frettchen), FAMIMP (Imp), FAMPSD (Pseudodrache), FAMQUAS (Quasit), FAMRAB (Kaninchen), jeweils auch die Varianten „…25“ aus Thron des Bhaal, mit ihren Symbolen. Die Symbole hängen jetzt am Code statt am Namen.

## 2.6.1-beta

Korrigiert
- Mehrfachklassen dürfen tragen, was mindestens eine ihrer Klassen benutzen darf. Vorher meldete der Editor „nicht für diese Klasse“ schon, wenn nur eine Klasse gesperrt war (Jaheira mit dem Ankheg-Panzer, Imoen mit den Armbändern der Bogenschützen). Gesperrt ist ein Gegenstand jetzt erst, wenn alle Klassen des Charakters ausgeschlossen sind.
- Das Spiel-Logo (Totenkopf) neben den Gegenständen ist überall entfernt (Kacheln, Detailblatt, Auswahlliste).
- Waffen, Köcher und Schnellplätze haben das gleiche Raster wie die Ausrüstung (vier gleich große Plätze je Zeile) und lesbare Beschriftung in Textfarbe statt Gold auf Beige. Lange Namen brechen um.
- Gegenstandssymbole einheitlich groß: 63 Symbole (Ringe, Armschienen, Handschuhe, Dolche, Schilde u. a.) füllten ihr Feld nur zur Hälfte und wirkten neben Rüstungen winzig. Sie sind auf gleiche Größe gebracht (`tools/normalize_icon_sizes.py`, wiederholbar).
- Ringe und Halskette hatten eine weiße, deckende Fläche im Innern (Loch im Ring). Sie ist transparent (`tools/clean_ring_holes.py`).
- Diagnose: angeborene Fähigkeiten und Klassenfähigkeiten (SPIN…, SPCL…) stehen nicht mehr unter „Zauber ohne Namen“, dort erscheinen nur noch echte Zauber.
- „Schriftrolle: Personen festhalten“ (SCRL1I) ist benannt.

## 2.6.0-beta

Neu
- Beim Speichern werden für die Gruppe automatisch Gift, Verlangsamung und Betäubung entfernt (samt Statussymbol und Klang derselben Quelle). Zusammen mit dem vollen Heilen und dem Neu-Memorieren aller Zauber, das es schon gab, sind das die Schnellaktionen je Charakter, ohne dass man etwas anklicken muss. Effekte, die nur gelten, solange ein Gegenstand getragen wird, bleiben. Festhalten (Lähmung), Versteinerung und Flüche bleiben ebenfalls, dafür fehlt eine geprüfte Zuordnung. Das Änderungsblatt weist auf die Automatik hin.
- Karte „Gruppenübersicht“ im Spielstand: alle Mitglieder in einer Tabelle (Stufe, Trefferpunkte, Rüstungsklasse mit Ausrüstung, ETW0, Attribute, Erfahrung). Ein Tipp auf eine Zeile öffnet den Charakter.
- Karte „Gegenstände der Gruppe“: durchsuchbare Liste aller Gegenstände in den Inventaren der Gruppe (deutsch und englisch, mit Kategorien), mit Träger und Anzahl. Ein Tipp öffnet das Inventar des Trägers.
- „Weitere Aktionen“ → „Diagnose“: Version, Datei, erkanntes Spiel und alles, was der Editor nicht kennt (Gegenstände und Zauber ohne Namen), dazu für die Klasse nicht erlaubte Gegenstände. Lässt sich kopieren.

## 2.5.0-beta

Neu
- Gruppenmitglieder lassen sich einzeln als .chr-Datei sichern (Knopf „.chr“ in der Karte „Gruppenmitglieder“). Der CRE-Block kommt aus dem aktuellen Stand im Editor, Name und Schnellzugriff aus dem Datensatz im Spielstand. Die Datei ist wieder lesbar und lässt sich über „Aus .chr-Datei hinzufügen“ in eine Gruppe aufnehmen. Ob das Spiel selbst sie importiert, ist nicht geprüft.

Geprüft
- Rubinas Testspielstand (41 Charaktere, Gruppe aus zwei): unveränderte Rundreise byteidentisch, drei Gefährten aufnehmen, Mitglied entfernen, Archiv neu schreiben und wieder öffnen, alle Reiter beider Charaktere im Browser ohne Fehler, Aufnehmen und Zurücknehmen.

## 2.4.0-beta

Neu
- 31 weitere Zaubersymbole (rot 12, blau 10, weiß 9): Cacofiend, Klingenbarriere, Erdbeben, Zeitstopp, Todesschutz, Magieresistenz, Begrenzter Wunsch, Wunsch, Infravision und weitere. Damit hat jeder der 324 Zauber des Editors sein eigenes Symbol, das allgemeine Magier- und Priestersymbol taucht nicht mehr auf. Die Zuordnung steht vor den allgemeinen Stichwörtern, damit etwa „Protection From …“ oder „Globe of Blades“ nicht falsch treffen.
- Symbole für die 8 Vertrauten (Pseudodrache, Feendrache, Frettchen, Kaninchen, Katze, Imp, Staubmephit, Quasit). FAMFAIR zeigt den Feendrachen, die übrigen Vertrauten werden nach dem Namen erkannt, sobald ihre Codes bekannt sind.

## 2.3.4-beta

Korrigiert
- Symbole der Heilhandschuhe und der Wunsch-Schriftrolle trugen noch einen hellen Kasten (Deckkraft 24 bis 48, vom Werkzeug bisher nicht erfasst). `tools/clean_icon_backgrounds.py` erkennt jetzt auch diese Stufe. Die übrigen Schmuck- und Zubehörsymbole habe ich auf hellem und dunklem Grund einzeln durchgesehen, dort sitzt nichts mehr im Kasten.

Neu
- Zuschneide-Pläne und Prompts für 31 noch fehlende Zaubersymbole (rot 12, blau 10, weiß 9) und für die 8 Vertrauten (`assets/PROMPTS.md`, `tools/icon_map.json`).

## 2.3.3-beta

Neu
- Benannt sind jetzt: Gürtel des Frostwiderstands (BELT16), Rasaads Stiefel (RSBOOT, auf einen Charakter beschränkt wie Boo oder Edwins Amulett) und Feendrache (Vertrauter, FAMFAIR).

Geändert
- Jeder Helm, den keine Namensliste kennt, heißt einfach „Helm“ (englisch „Helmet“), denn schlichte Helme ohne Verzauberung stehen in keiner Liste. Vorher stand „Helm (HELM01)“.

## 2.3.2-beta

Korrigiert
- Die Figur in der Mitte der Ausrüstung war schief gezeichnet, jetzt eine gleichmäßige Silhouette aus einfachen Formen.
- 61 Gegenstandssymbole (Ringe, Armschienen, Handschuhe, Amulette, Stäbe, Schriftrollen, Schilde, Dolche u. a.) trugen einen hellen oder grauen Kasten um das Motiv, ein Rest des Blatthintergrunds mit schwacher Deckkraft. Der Kasten ist entfernt, die Symbole sind wie die übrigen freigestellt (`tools/clean_icon_backgrounds.py`, wiederholbar).
- Gegenstände, die keine Namensliste kennt (vor allem Neuheiten der Enhanced Edition), zeigten den nackten Code („HELM01“). Jetzt steht die Art dabei: „Helm (HELM01)“, „Gürtel (BELT16)“, „Stiefel (RSBOOT)“.

## 2.3.1-beta

Neu
- Alle übrigen Gegenstände des Katalogs haben jetzt deutsche Namen (von Hand übersetzt und abgesegnet): Standardwaffen (Langschwert, Streitaxt, Dolch …), Standardrüstungen, Edelsteine, Halsketten, Ringe, benannte Waffen, Trankflaschen, Bücher und alle 103 Schriftrollen („Schriftrolle: Feuerball“, „Verfluchte Schriftrolle: Schwäche“). Die Namen der Schriftrollen kommen aus den deutschen Zaubernamen des Editors. Die Übersetzung gilt nach englischem Namen und deckt damit auch Varianten und Aliase ab (`itemNameDeByEnglish()` in `src/item-names-de.ts`).

Geändert
- Ein „+N“ steht durchgehend hinter dem Namen („Streitaxt +2“, „Kurzbogen +4, Gesens“, „Dolch +2, 'Herz des Golems'“), auch bei den Namen aus 2.3.0. Namen ohne Waffenart bekamen sie dazu, z. B. „Streitaxt der Unnachgiebigkeit +3“, „Katana der Corthalas +2“.
- „Poisoned Arrow“ heißt „Giftpfeil“, „Wand of the Heavens“ „Stab der Himmel“.

## 2.3.0-beta

Neu
- Deutsche Gegenstandsnamen für 589 Gegenstände aus der deutschen Liste (Waffen, Munition, Rüstungen, Schilde, Helme, Stiefel, Gürtel, Handschuhe, Umhänge, Ringe, Amulette, Stäbe, Taschen, Tränke, sonstiges Magisches): Inventar, Detailblatt, Werte-Reiter und Auswahlliste zeigen den deutschen Namen, der englische steht als Zusatz. Die Suche findet deutsch und englisch. Gegenstände, die nur die deutsche Liste kennt (etwa Azlaers Harfe, Jans Monsterverscheucher), lassen sich jetzt auch hinzufügen. Ohne deutschen Namen gilt weiter der englische. Übernommen sind nur Codes und Namen (`src/item-names-de.ts`), keine Eigenschaftstexte oder Preise.
- Die Anreicherungsstufe (farbiger Schein) erkennt „+N“ auch im deutschen Namen.

Hinweis
- Bei „Katana +1“ (SW1H55) weicht die Liste vom englischen Namen („Katana +2“) ab, bei Drizzts Verteidiger gilt die Waffe als +5. Ein Test prüft alle übrigen „+N“ der deutschen Namen gegen die englischen und hat dabei falsch zugeordnete Codes aufgedeckt (PLAT20 kommt in der Liste doppelt vor, die blauen Drachenschuppen gelten dort).

## 2.2.2-beta

Neu
- Deutsche Namen für alle 120 Priester- und Druidenzauber der deutschen Zauberliste (Segen, Leichte Wunden heilen, Heilung, Auferstehung …). Bisher standen sie nur englisch da. Der englische Name steht als Zusatz darunter, ebenso wie bei den Magierzaubern. Zehn Zauber aus BG2 und SoD (etwa Spirit Fire, Writhing Fog) stehen nicht in der Liste und bleiben englisch.

Korrigiert
- Heilung und Aufhebung von Schäden (Furcht bannen, Gift verlangsamen, Gift neutralisieren, Krankheit heilen, Fluch brechen, Lähmung aufheben, Freiheit) bekamen das rote Schadenssymbol, weil ihr Stichwort (Furcht, Gift, Fluch) zuerst traf. Sie zeigen jetzt das blaue Aufhebungs-Symbol.

## 2.2.1-beta

Korrigiert
- Zaubersymbole zu dunkel und „Schutz vor Versteinerung“ schwarz: Der Farbfilter aus 2.1.0 (für die alten gemalten Kacheln) hat die neuen, schon einfarbigen Symbole nochmals abgedunkelt. Filter, Farbflächen und der Umschalter „Zaubersymbole bunt/einfarbig“ sind entfernt, die Symbole erscheinen in ihren Originalfarben.
- Schutzzauber (Schutz vor Feuer, Kälte, Blitz, Versteinerung) bekamen das rote Symbol des Schadenszaubers, weil dessen Stichwort zuerst traf. Die Regeln für Schutz und Abwehr stehen jetzt vor den Schadenszaubern, alle „Schutz vor …“ sind blau.
- „Petrify“ war zu dunkel nachgefärbt, jetzt so hell wie die übrigen roten.
- Blaue Symbole waren teils schief zugeschnitten (heller Streifen an der Seite, Motiv abgeschnitten): `tools/slice_tiles.py` bestimmt die Kachelpositionen jetzt aus den dunklen Kachelflächen und dem goldenen Rand statt aus dem Zellraster, das auf gemalten Blättern nicht genau stimmt (Ränder, ungleiche Abstände). Auch helle Symbole und große Motive, die eine Kachel optisch teilen, werden erkannt.

## 2.2.0-beta

Neu
- Die 54 Zaubersymbole sind jetzt echte einfarbige Piktogramme (rot/blau/weiß), einzeln gemalt auf drei Blättern statt gemalter Kacheln mit Filter darüber. Deutlich klarer erkennbar als die vorige Fassung.

Korrigiert
- `tools/slice_tiles.py` hat Zeilenhöhe und Suchfenster fest auf die Maße des ersten (9×6-)Blatts verdrahtet gehabt. Bei anderen Rasterformen (6×4, 6×3, 4×3) hat das Zuschneiden abgestürzt oder falsch getroffen. Beides hängt jetzt vom tatsächlichen Zeilenabstand des jeweiligen Blatts ab.
- „Petrify“ hatte auf dem roten Blatt eine goldene statt roten Hälfte (Fehler im erzeugten Bild); von Hand auf einheitliches Rot nachgefärbt.

## 2.1.2-beta

Korrigiert
- Prompts für die drei einfarbigen Zauber-Symbolblätter (`assets/PROMPTS.md`) gekürzt und je Blatt eigenständig gemacht: Das eine, lange, zusammengesetzte Prompt hat der Bildgenerator falsch gerastert (7 statt 6 Spalten) und mit zusätzlichen, nicht angeforderten Symbolen aufgefüllt.

## 2.1.1-beta

Korrigiert
- „Geisterform“ (spell_ghost) steht im Code bei den sonstigen Zaubern (weiß), nicht bei den hilfreichen (blau) – in der letzten Antwort im Chat hatte ich das falsch genannt. Die neuen Zuschneide-Pläne dafür sind jetzt korrekt: Rot 24, Blau 18, Weiß 12.

Neu
- Prompts für drei einfarbige Zauber-Symbolblätter (rot/blau/weiß statt einem gemischten Blatt) in `assets/PROMPTS.md`, mit den passenden Zuschneide-Plänen `spells_red`, `spells_blue`, `spells_white` in `tools/icon_map.json`.

## 2.1.0-beta

Neu
- Neue Symbole: zehn Reiter- und Kopfsymbole (Übersicht, Inventar, Fertigkeiten, Zauber, Werte, Gold, Ruf, Erfahrung, Zurücknehmen, Trefferpunkte) und 54 neu gemalte Zauberkacheln ersetzen die alten, blassen Zaubersymbole. Schneiden mit `tools/slice_tiles.py`; bei fünf Kacheln fehlte der untere Rand und wurde ergänzt.
- Zaubersymbole einfarbig wie im Spiel: rot für Schaden und Gegner, blau für Verstärkung und Hilfe, weiß für alles andere. Die gemalten Kacheln werden dafür per Filter eingefärbt (keine zusätzlichen Bilddateien). Umschaltbar über „Weitere Aktionen“, einfarbig ist voreingestellt. Die Einstufung erfolgt nach Zauberart (`spellKind()` in `src/spell-icons.ts`), nicht aus den Spieldaten.
- „Zauber hinzufügen“ zeigt je Zauber sein Symbol statt überall dasselbe Buch. Zaubersymbole sind in der Liste, der Leiste der memorierten Zauber und der Trefferliste größer (44 Punkte).

Entfernt
- `tools/clean_spell_icons.py`, nicht mehr nötig.

## 2.0.1-beta

Korrigiert
- Reiter: Die Symbole liegen jetzt auf einem hellen, runden Medaillon mit Goldrand, dunkle Symbole gehen auf der braunen Leiste nicht mehr unter. Der aktive Reiter leuchtet.
- Zaubersymbole: 45 der 54 Symbole waren als blasse Streifen mit grauem Hintergrundrest und Gitterresten aus dem Blatt geschnitten, viele Motive zu klein. Die Reste sind entfernt, die Motive auf einheitliche Größe gebracht, „Schlaf“ ist ein abgerundetes Quadrat (`tools/clean_spell_icons.py`, wiederholbar).

Neu
- Neue Symbole lassen sich nachrüsten: Gibt es `tab_overview`, `tab_items`, `tab_profs`, `tab_spells`, `tab_stats`, `tab_gold`, `tab_reputation`, `tab_xp`, `tab_undo` oder `tab_hp` in `assets/icons/`, nimmt der Editor sie ohne Codeänderung, sonst die bisherigen.
- Prompts für zwei neue Symbolblätter (Reiter und Kopfsymbole, Zaubersymbole als Kacheln) samt überarbeitetem Stilblock in `assets/PROMPTS.md`, Pläne `tabs` und `spells` in `tools/icon_map.json`.

## 2.0.0-beta

Neu
- Aussehen am Spiel orientiert: dunkles Leder (dunkler Modus) oder Pergament (heller Modus), goldene Doppelrahmen, Titelbänder über den Karten, Steinknöpfe, Serifenschriften Cinzel und Alegreya (SIL Open Font License, eingebettet, `assets/fonts/`). Porträts im Hochformat mit Goldrand und rotem Lebensbalken, Tote mit Schädel.
- Inventar als Puppe: die Ausrüstungsplätze links und rechts um eine Figur, Waffen, Köcher und Schnellplätze als Leiste darunter.
- Fertigkeiten als Rauten-Kästchen wie im Charakterbogen.
- Attribute zeigen ihre Wirkung (Stärke: Treffer und Schaden, Geschick: RK und Fernkampf) und einen Hinweis, wenn ein Wert über der Grenze der Rasse liegt.
- Erfahrung: Anzeige der Punkte für die nächste Stufe und Knopf „Auf nächste Stufe“ (nicht bei Mönch und Klassenwechslern).
- Ruf mit Einstufung und Wirkung (eigene Bezeichnungen, keine Spieltexte), Untergrenze 1.
- Zauber: Reiter je Grad, Antippen des Zaubersymbols memoriert einmal mehr.
- Letzte Änderung zurücknehmen (Pfeil in der Fußleiste), bis zu 40 Schritte.
- Liste „Zuletzt bearbeitet“ auf der Startseite (nur Namen, im Browser gespeichert).
- Installierbar über „Zum Home-Bildschirm“ und danach offline nutzbar (Manifest, Symbol, Service Worker in `dist/`).
- Auf breiten Bildschirmen (iPad quer) steht die Gruppenleiste hochkant rechts.

## 1.7.0-beta

Korrigiert
- Porträts bleiben beim Charakter: Nach dem Entfernen eines Gruppenmitglieds zeigten die nachrückenden Charaktere das Bild ihres Vorgängers.
- „Aus .chr-Datei hinzufügen“ schränkt die Dateiauswahl nicht mehr auf .chr ein, iOS hat solche Dateien sonst ausgegraut. Wird ein Charakter doppelt aufgenommen, erscheint ein Hinweis.
- Punkte verteilen: Der Topf gilt je Charakter. Ohne Würfeln ist er die aktuelle Summe, Attribute lassen sich dann nur umverteilen. Nach dem Würfeln geht keins über den Topf hinaus und keins unter 10. Der Topf lässt sich nicht mehr von Hand verstellen.
- Kopfzeile und Gruppenleiste zeigen das Trefferpunkte-Maximum samt Ausrüstungsbonus (vorher z. B. „93 / 88“).

Geändert
- Speichern baut die Ausgabe erst bei Bedarf beziehungsweise nach einer kurzen Pause, nicht mehr bei jedem Klick. Nach dem Speichern oder Teilen zeigt die Fußleiste „✓ Gespeichert“, die Warnung beim Verlassen entfällt dann.
- Werte-Tabelle „Mit Ausrüstung“ bricht Wörter nicht mehr mitten durch.
- Aktuelle Trefferpunkte sind nur noch Anzeige, weil beim Speichern ohnehin voll geheilt wird.
- Stufen von Mehrfachklassen heißen nach der Klasse („Stufe Kämpfer“), „THAC0“ heißt überall „ETW0“.
- Zauberleiste: verbrauchte Zauber sind nicht mehr ausgegraut, die doppelte Grad-Beschriftung ist weg.
- Leere Rucksackplätze zeigen nur noch ihre Nummer.
- Fertigkeiten: Sterne über der üblichen Klassengrenze sind blass, gesetzte darüber rot umrandet (nur Hinweis).
- Gegenstände, die sich mit einem anderen getragenen ausschließen, sagen das auch im Detailblatt.

Entfernt
- Reste des Charakter-Assistenten (Stufe-1-Tabellen, Filter für Rasse, Kit und Gesinnung) samt Tests.

## 1.6.0-beta

Neu
- Spielstand, Karte „Gruppenmitglieder“: Mitglieder aus der Gruppe nehmen (der Anführer bleibt), Charaktere aus einer oder mehreren .chr-Dateien in die Gruppe aufnehmen, solange weniger als sechs drin sind, und Gefährten des Spiels, die im Spielstand außerhalb der Gruppe stehen (Imoen, Aerie …), wieder aufnehmen. Neue Mitglieder erscheinen am Standort der Gruppe (Gebiet und Koordinaten des Anführers, leicht versetzt). Die übrigen rücken lückenlos nach.
- Ein entfernter Gefährte bleibt mit allen Daten im Spielstand (außerhalb der Gruppe). Ein in derselben Sitzung neu aufgenommener Charakter verschwindet beim Entfernen wieder ganz.
- Der Datensatz eines neuen Mitglieds entsteht aus einem vorhandenen des Spielstands als Vorlage; Schnellzugriff und Name kommen aus der .chr, Statistik und Gesprächszähler sind leer. Die Änderung steht im Protokoll und lässt sich mit „Alle Änderungen verwerfen“ zurücknehmen.

## 1.5.0-beta

Neu
- Waffen und Rüstung zeigen jetzt ihre Anreicherungsstufe als farbigen Schein um dasselbe Symbol: blau bei +1, rot bei +2, grün bei +3, gold ab +4 (+4 und +5 teilen sich die Farbe). Reiner CSS-Filter (`drop-shadow`) auf dem bestehenden Bild, keine zusätzlichen Symbol-Dateien nötig (`enchantTier()`/`itemIcon()` in `src/ui/icons.ts`).
- Normale Edelsteine ohne Eigenschaften (Rubin, Diamant, Türkis …) zeigen jetzt ein einziges generisches Symbol statt zehn Farbvarianten.

Geändert
- `dist/index.html` bettet nur noch Symbole ein, die der Code auch tatsächlich anfordern kann (`build.mjs` durchsucht dafür den Quelltext). Die Bild-Bibliothek in `assets/icons/` und die Sprite-Zuordnung in `tools/icon_map.json` bleiben vollständig erhalten, nur nicht mehr alles davon landet in der Ausgabedatei. Skriptgröße dadurch von rund 1897 KB auf 1703 KB.

## 1.4.0-beta

Entfernt
- „Neuen Charakter erstellen“ (der Charakter-Assistent) ist raus: nur noch ein Editor für vorhandene .chr-Dateien und Spielstände, kein Werkzeug mehr zum Erstellen von Grund auf. Entfernt: `src/ui/newchar.ts`, `src/starter-gear.ts`, der Button samt Erklärtext auf der Startseite.

## 1.3.0-beta

Neu
- Charakter-Assistent, Fertigkeiten-Schritt: die vier Kampfstile (Einzelwaffen-Stil, Schwert und Schild, Zwei Waffen, Zweihandwaffen-Stil) fehlten komplett, jetzt für jede Klasse wählbar, vom selben Punktebudget wie die Waffen (`STYLE_IDS` in `src/level1.ts`).
- Startausrüstung berücksichtigt den am stärksten investierten Kampfstil: „Zwei Waffen“ gibt eine zweite einhändige Waffe in den zweiten Waffenplatz statt eines Schilds; „Schwert und Schild“ gibt auch Klassen ohne Schild-Kategorie (z. B. Magier) einen Schild, außer bei Dieben.

## 1.2.1-beta

Korrigiert
- „Punkte“-Anzeige beim Attribute-Verteilen zeigte die gerade zugewiesene Summe statt des Gesamtbudgets (Sockel 60 + gewürfelter Topf); zeigt jetzt das feste Gesamtbudget, das sich nur beim erneuten Würfeln ändert.

## 1.2.0-beta

Neu
- Startausrüstung im Charakter-Assistenten: Nach dem Herunterladen trägt der neue Charakter automatisch eine einfache, unverzauberte Waffe passend zur am stärksten investierten Waffenfertigkeit, dazu Rüstung und (bei einhändiger Waffe, außer bei Dieben) einen Schild passend zur Klasse. Keine magischen Gegenstände. Kostet zusammen höchstens 200 Gold (eigene Hausregel-Preisliste), dazu ein festes Startgold von 100. Die Übersichtsseite zeigt die geplante Ausrüstung vor dem Herunterladen an (neue Datei `src/starter-gear.ts`).

Geändert
- Attribute würfeln (Charakter-Assistent und „Punkte verteilen“ beim Bearbeiten): Setzt alle sechs auf den Grundwert 10 zurück und würfelt einen Punktetopf aus 6 × 2W3 (12 bis 36), der sich frei auf die sechs Attribute verteilen lässt (neue Datei `src/dice.ts`).

## 1.1.1-beta

Korrigiert
- Speichern konnte memorierte Kleriker- und Druidenzauber unter den zuvor gültigen Stand kürzen, weil die erkannte Ausrüstungswirkung den Weisheitsbonus auf Zauberplätze (MXSPLWIS.2DA) nicht kannte (betraf z. B. Jaheira und Yeslick in den Testspielständen, WIS 19–20). Der Bonus wird jetzt wie im Spiel aus der Weisheit berechnet.
- Speichern konnte lebende Charaktere mit hohem Ausrüstungsbonus schwächer machen als vorher (Trefferpunkte wurden hart auf den erkannten Wert gesetzt statt nur angehoben).
- „Nur BALDUR.gam speichern“ ließ Heilen und Memorieren aus und prüfte das Ergebnis nicht gegen; nutzt jetzt denselben vorbereiteten Stand wie der normale Speichern-Knopf.
- Werte-Reiter „Mit Ausrüstung“ zählte mehrere sich ausschließende Gegenstände (Ringe/Amulette/Umhänge/Rüstungen des Schutzes) fälschlich zusammen; nur der erste getragene zählt jetzt, mit Hinweis auf die übrigen.
- „Ort der Gruppe“: Der Hinweistext passte nicht immer zu den angezeigten Koordinaten. Die versetzten Koordinaten pro Gruppenmitglied liefen nahe des Kartenrands über 65535 und dort still um; jetzt gekappt.
- Aria-Zustände (aktiver Reiter, Fertigkeits-Sterne) wurden als leeres Attribut statt als "true"/"false" geschrieben und waren für Screenreader unsichtbar.
- Erneutes Öffnen eines schon „-bearbeiteten“ Ordners hängte den Zusatz kein zweites Mal an.

Geändert
- Dialoge (Änderungen, Weitere Aktionen, Ordnername, Klassenregeln, Gegenstand) bekommen beim Öffnen den Tastaturfokus und geben ihn beim Schließen zurück, dazu `aria-modal`.
- Warnsymbole im Inventar und der Warnhinweistext nutzen jetzt die Akzentfarbe `--warn` statt eines fest codierten Tons mit zu wenig Kontrast.
- Die Klasse `.pname` (Fertigkeiten-Zeile) und `.stars` (Zauber-Sternebewertung) kollidierten mit gleichnamigen Klassen der Gruppenleiste und der Sterne-Widgets und hoben dort teils die Auslassungspunkte auf; umbenannt in `.profname` und `.starRating`.
- „Teilen“ prüft jetzt vorab mit `canShare`, ob die Datei überhaupt teilbar ist, statt nur auf das Vorhandensein der Funktion zu schauen.
- Spielzeit unter einem Tag zeigt jetzt Stunden statt „ca. 0 Tage“.
- Gruppengold zeigt das Münzstapel-Symbol statt des kaum als Gold erkennbaren Gesichts-Symbols.
- Veraltete Startseitentexte aktualisiert (Charakter-Assistent hat inzwischen auch Fertigkeiten und Zauberbuch; „Safari am PC“ gibt es nicht).
- Tote Hilfsfunktionen `downloadBytes` und `prepareShare` entfernt.

## 1.1.0-beta

Neu
- 54 neue Zauber-Symbole aus sechs Bildvorlagen, nach Wirkung geordnet (Elementarschaden, Schutz, Geist/Illusion, Beschwörung/Totenmagie, Verstärkung/Verwandlung, Göttliches/Natur). Eine Stichwort-Zuordnung nach dem englischen Zaubernamen ordnet automatisch 292 von 324 Zaubern eines davon zu (Feuerball → Feuer, Passwand → Fluchtsymbol, Bannfluch → Fluch-Symbol usw.), sichtbar in den Zauberzeilen, der Eingeprägt-Leiste und der Zauberbuch-Auswahl im Charakter-Assistenten. Ohne Treffer bleibt es beim allgemeinen Magier-/Priestersymbol.

Geändert
- Charakter-Assistent: echte Einschränkungen statt nur Warnhinweisen. Rasse, Klasse, Kit und Gesinnung schränken sich jetzt gegenseitig in der Auswahl ein (z. B. zeigt die Klassenliste für Halblinge keinen Paladin mehr, die Gesinnungsliste für Paladine nur noch Rechtschaffen Gut). Ändert eine frühere Wahl eine spätere ungültig, springt sie automatisch auf einen gültigen Wert. Die Mindestwerte der Klasse gelten jetzt als echte Untergrenze bei den Attributen, nicht nur als Hinweis.
- Attribute: kein Eingabefeld fürs Punktebudget mehr. Start ist eine feste Verteilung mit Summe 92 (wie ein erster Wurf), nur der Würfeln-Knopf ändert die Summe noch.
- Waffenfertigkeiten: die Startpunkte verteilen sich jetzt automatisch vollständig auf die erlaubten Waffen bis zum Klassenlimit, tauschen zwischen Waffen geht weiterhin von Hand.

## 1.0.1-beta

Neu
- Waffenfertigkeiten haben jetzt Symbole: im Fertigkeiten-Schritt des Charakter-Assistenten und im Fertigkeiten-Reiter beim Bearbeiten (dort auch für die 15 Legacy-Fertigkeiten aus dem klassischen BG1). Dafür brauchte es keine neuen Bilder, fast jede Waffe hatte schon ein passendes Symbol aus dem Gegenstands-Satz.

## 1.0.0-beta

Geändert
- Neue Symbole für die Schritte im Charakter-Assistenten (Geschlecht, Rasse, Klasse, Kit, Gesinnung, Attribute, Fertigkeiten, Name, Übersicht), aus einer neunten Bildvorlage zugeschnitten und freigestellt.
- Versionsschema auf 1.0.0-beta umgestellt (siehe Hinweis oben): kein Neustart bei 0.x, sondern eine Markierung, dass der Editor jetzt alle Grundwege einmal komplett kann.

## 0.13.1-alpha

Neu
- Neuen Charakter erstellen: Schritt "Fertigkeiten" mit echten Werten für Stufe 1 statt Platzhaltern. Trefferpunkte jetzt als Maximum des Trefferwürfels der Klasse (bei Mehrfachklassen der Durchschnitt), Rettungswürfe und Waffenfertigkeiten (erlaubte Waffen, Startpunkte, höchstens 2 je Waffe bei Kämpfer-artigen Klassen) aus einer vom Nutzer bereitgestellten Tabelle. Magier und Hexenmeister wählen dabei 2 Zauber fürs Startzauberbuch aus der Grad-1-Liste, ohne die Gegenschule einer Spezialisierung. Quelle und offene Kit-Sonderregeln (Berserker/Kensai fünf statt zwei Startpunkte, Cavalier ohne Fernkampf usw., nicht eingerechnet) stehen in level1.ts.
- ETW0 bleibt wie schon vorher 20 (bei jeder Klasse gleich auf Stufe 1), das war schon korrekt.

## 0.13.0-alpha

Neu
- "Neuen Charakter erstellen" auf der Startseite, als zweiter Weg neben dem Öffnen eines Spielstands. Gerüst-Fassung: Geschlecht, Rasse, Klasse, Kit, Gesinnung, Attribute (mit demselben Würfeln wie im Werte-Reiter), Name, dann eine Übersicht mit Download als .chr-Datei zum Importieren im Spiel ("Charakter importieren"). Nutzt dieselben Regeln (Mindestwerte, Rassen- und Gesinnungsbeschränkungen), die auch beim Bearbeiten vorhandener Charaktere schon warnen.
- Noch nicht dabei: Porträt (dafür bräuchte es Bilddaten aus dem Spiel, die dieser Editor nicht mitbringt), Waffenfertigkeiten, Zauberauswahl, sowie Trefferpunkte, Rettungswürfe und ETW0 nach echter Klassentabelle. Die erzeugte Datei trägt dort unverfängliche Platzhalter (8 Trefferpunkte, ETW0 20, Rettungswürfe 16, keine Fertigkeiten) – die Übersichtsseite empfiehlt, die heruntergeladene Datei hier im Editor noch einmal zu öffnen und das von Hand zu prüfen, bevor sie ins Spiel importiert wird. Der "Spiel"-Schritt (BG1:EE/BG2:EE) aus der Vorlage ist vorerst weggelassen, weil er bislang nichts beeinflusst hätte; er kommt mit der Fertigkeiten-/Zauber-Ausbaustufe zurück, wo er die Auswahl wirklich einschränkt.

## 0.12.5-alpha

Geändert
- Punkte verteilen: neuer Knopf „Würfeln“, der die sechs Attribute nach der echten Regel des Spiels neu setzt (7 × 3W6, der schlechteste der sieben Würfe fällt weg, die restlichen sechs verteilen sich auf die Attribute). Tauschen zwischen den Attributen geht danach von Hand.

## 0.12.4-alpha

Geändert
- Neue Symbole: Rand der freigestellten Bilder farblich angeglichen (vorher schimmerte am Rand ein leichter Cremeton durch, der nicht ganz zum Rest passte).
- Attribute-Karte: Umschalter „Punkte verteilen“ als zweite Ansicht neben den einzelnen Reglern. Zeigt ein frei wählbares Budget (Start 92) und wie viel davon noch übrig ist, während die sechs Attribute wie gewohnt einzeln bearbeitet werden. Keine feste Regel des Spiels, nur eine Rechenhilfe; die Mindestwerte der Klasse stehen weiterhin in der Regelkarte darunter.

## 0.12.3-alpha

Neu
- 63 neue Symbole aus deinen sieben Bildvorlagen: 9 Ringe, 9 Amulette, 9 Waffen/Schilde, 9 Kuriositäten (Becher, Weinflasche, Brille, Hasenpfote, Pflock, Seelenstein, Knochen, Pluderhose, Bündel), 9 Schriftrollen nach Zauberschule (Bezauberung, Beschwörung, Nekromantie, Weissagung, Gift, Schutz, Verwandlung, verflucht, Wunsch), 9 Zauberstäbe/-arten, 9 Armschienen/Handschuhe. Freigestellt und automatisch zugeordnet, unter anderem: Ringe und Amulette nach Edelstein bzw. Wirkung (Feuerwiderstand, Tierfreundschaft, Regeneration …), Zauberstäbe nach Zauber (Frost, Blitz, Schlaf, Beschwörung, Gift, Verwandlung, Lähmung …), Schriftrollen nach Schule (bisher fielen z. B. Bezauberungs- und Beschwörungszauber auf die allgemeine Rolle zurück), Armschienen der Bogenkunst und Handschuhe der Heilung auf ihr eigenes Bild, "Widder"-Stäbe auf den Widderkopf-Stab.
- Flammenschwerter (Flame Tongue, The Burning Earth) und verfluchte Schwerter bekommen jetzt ein eigenes Symbol statt des allgemeinen Schwerts.
- Gegenstände mit Sondercodes (NP…, DW…, WA…, MISC…) werden jetzt über den Namen zugeordnet. Vorher zeigten 91 Gegenstände die Truhe, etwa "Drow Long Sword +3" oder "Robe of Vecna"; jetzt keiner mehr.

## 0.12.2-alpha

Geändert
- Symbole: Gegenstände mit Sondercodes (NP…, DW…, WA…, MISC…) werden jetzt über den Namen zugeordnet. Vorher zeigten 91 Gegenstände die Truhe, etwa „Drow Long Sword +3“ oder „Robe of Vecna“; jetzt keiner mehr.

## 0.12.1-alpha

Geändert
- Welche Gegenstände es nur in BG1:EE oder nur in BG2:EE gibt, kommt jetzt aus der Liste "GameFiles/ListItems" des Baldur's Gate Wiki, die aus den Spieldateien ausgelesen ist (rund 120 Codes nur BG1:EE, rund 930 nur BG2:EE, dazu die Präfixe BD für Siege of Dragonspear und OH für die neuen EE-Begleiter in BG2). Sie ersetzt die Schätzung nach Haeravons Listen, die mehrere Gegenstände fälschlich einem Spiel zugeordnet hatte (etwa Munitionsgürtel, Gürtel der Trägheitsbarriere, mehrere Ringe, Amulette und Handbücher). Die Liste widerspricht keinem Gegenstand, der in echten Spielständen beobachtet wurde.
- Gegenstände des anderen Spiels gelten jetzt als "nicht in diesem Spiel" statt "vermutlich".
- Wappen: nur noch zwei, eines für BG1:EE (auch Siege of Dragonspear) und eines für BG2:EE (auch Throne of Bhaal). Gegenstände, die es nur in einem Spiel gibt, tragen das passende Wappen im Inventar, in der Suche und im Detailblatt.

## 0.12.0-alpha

Neu
- Gegenstandswerte: Rüstungsklasse, ETW0, Schaden, Rettungswürfe, Trefferpunkte, Magieresistenz, Zauberplätze und gesetzte Attribute zu den Gegenständen. Für BG1 aus Lilura1s Gegenstandsliste (Code und Werte, rund 150 Gegenstände), für alles andere abgeleitet aus Art und Verzauberung (Waffe +N, Rüstungsart, Schilde, Schutzringe und -umhänge, Armschienen der Verteidigung) samt Grundschaden je Waffenart nach AD&D. Das Detailblatt im Inventar zeigt die Werte und woher sie stammen.
- Werte-Reiter: Karte "Mit Ausrüstung" mit Rüstungsklasse (Rüstung, Gegenstände, Geschick), ETW0 und Schaden je Waffe (mit Stärke), Rettungswürfen, Trefferpunkten und Magieresistenz sowie einer Liste der getragenen Gegenstände. Waffenfertigkeiten, Kit und Zauber sind nicht eingerechnet.
- Zauber-Leiste: Hinweis, wenn mehr memoriert ist, als Plätze da sind.

Korrigiert
- Das Spiel speichert die Wirkung ausgerüsteter Gegenstände nicht im Spielstand, es rechnet sie beim Laden neu. 0.11.4 las sie aus der Effektliste und fand dort nichts. Beim Speichern wären deshalb die mit dem Ring des Zauberwissens memorierten Zauber des Grads 1 auf den Grundwert gekürzt worden und die Heilung hätte die 5 Trefferpunkte des Helms von Balduran weggelassen. Jetzt kommen beide Boni aus den getragenen Gegenständen. Geprüft am Spielstand aus dem Test (Xan 54 von 49 Trefferpunkten, 8 von 4 Plätzen auf Grad 1).
- Der Test aus 0.11.1, der 8 memorierte Zauber bei 4 Plätzen als Fehler behandelte, war falsch: Auch der Xan der Testdatei trägt den Ring.

## 0.11.4-alpha

Geändert
- Boni durch ausgerüstete Gegenstände (mehr Trefferpunkte, mehr Zauberplätze, etwa vom Helm von Balduran oder einem Ring des Zauberwissens) fließen jetzt ein: Das automatische Heilen beim Speichern zielt auf den effektiven Wert, nicht nur auf den gespeicherten Grundwert, und die Zauber-Leiste rechnet den Bonus in die Kappung und die Anzahl der Felder mit ein. Grundlage sind die Effekte, die das Spiel selbst an den Charakter hängt, solange der Gegenstand ausgerüstet ist (Opcode 18, 42, 62 nach IESDP) – keine Gegenstands-Datenbank nötig, nur noch nicht im Spiel geprüft.
- Trefferpunkte-Karte zeigt jetzt einen Hinweis, wenn Ausrüstung mehr Trefferpunkte gibt, als der Grundwert zeigt.

## 0.11.3-alpha

Geändert
- Zauber-Leiste: freie Zauberplätze stehen jetzt als leere, gestrichelte Felder mit da, wie im Spiel. Mehr Plätze über den Zauberplätze-Stepper anlegen erzeugt sie leer, ein bekannter Zauber lässt sich direkt hineinmemorieren.

## 0.11.2-alpha

Geändert
- Charaktere außerhalb der Gruppe lassen sich nicht mehr anzeigen oder bearbeiten (der Knopf „Weitere“ ist entfallen). Für sie gibt es im Spielstand keine Porträt-Bilddaten, nur für die aktive Gruppe.
- Zauber-Reiter: Die memorierten Zauber stehen jetzt als Leiste aus einzelnen Feldern da, wie im Spiel (Kopfzeile „Eingeprägt: x/y“, ein Feld je Vorbereitung, verbrauchte Vorbereitungen blass). Antippen eines Felds nimmt eine Vorbereitung weg. Keine eigenen Symbole dafür, nur das allgemeine Magier- oder Priestersymbol.

## 0.11.1-alpha

Geändert
- Startseite: Es gibt nur noch einen Öffnen-Knopf, für den ganzen Ordner. Der Knopf oben in der Kopfzeile ist entfallen. Die vier Ausgabe-Symbole oben auf der Startseite sind ebenfalls entfallen (im Knopf "Spielstand" und beim erkannten Spiel bleiben sie). Die Hilfetexte zu iPad, Steam Cloud und Speicherorten sind an den Ordner-Weg angepasst.
- Speichern heilt und belebt jetzt automatisch die ganze Gruppe voll und memoriert alle Zauber wieder einsatzbereit, dafür sind die einzelnen Knöpfe "Voll heilen", "Wiederbeleben" und "Alle Zauber auffüllen" entfallen. Das ändert nur die Ausgabedatei, nicht die Anzeige im Editor.
- Memorierte Zauber sind je Grad auf die vorhandenen Zauberplätze gekappt, auch wenn beim Öffnen schon mehr memoriert war. Im Test angenommen hat das Spiel auch zu viel Memoriertes, ließ die überzähligen Zauber wirken und füllte sie nach der Rast wieder auf.
- Kapitel ändern ist entfallen (nur die Story-Variable, nichts Spürbares im Spiel).
- Zauber-Reiter: eine Leiste zeigt die memorierten Zauber je Grad zusammengefasst (antippen nimmt einen memorierten Zauber wieder weg), darunter die bekannten Zauber als bisher. Der Hinweistext zu den Haeravon-Sternen ist entfallen, die Sterne selbst (mit Erklärung als Tooltip) bleiben.
- Angeborene Fähigkeiten und Klassen-Sonderfähigkeiten (SPIN, SPCL) haben jetzt englische Namen statt des rohen Codes, soweit bekannt (Quelle: ein Forenbeitrag mit den Tastenbelegungs-Codes). Weiterhin nur zur Ansicht, nicht über "Zauber hinzufügen" wählbar.
- Hauptseite: "BG2:EE" ausgeschrieben, der Hinweis vor dem Speichern ist jetzt schlicht "Nutzung auf eigene Gefahr" statt einer Liste, was im Spiel schon getestet wurde.

Bekannt / offen
- Zustände aus der Effektliste (Gift, Fesselung, Verlangsamung und Ähnliches) räumt "automatisch heilen" nicht weg, nur Tod/Versteinerung/Trefferpunkte. Dafür fehlt eine geprüfte Zuordnung, welche der rund 400 Effekt-Opcodes negativ sind.
- Porträts gibt es nur für Charaktere in der aktiven Gruppe (aus PORTRT0–5 im Spielstand). Für Charaktere außerhalb der Gruppe hat der Spielstand keine Bilddaten, sie zeigen weiterhin das Klassenwappen.

## 0.11.0-alpha

Neu
- Symbole der vier Ausgaben (Baldur's Gate, Siege of Dragonspear, Baldur's Gate II, Thron des Bhaal). Sie stehen im Knopf "Spielstand" und beim erkannten Spiel. Der Editor unterscheidet die Ausgabe am Gebiet (BD-Codes für Siege of Dragonspear) und am Kapitel (ab 8 in BG2 der Thron des Bhaal).

## 0.10.1-alpha

Neu (aus dem IESDP, den 2DA-Dateien von BG(2)EE)
- Klassen, Kits, Rassen, Gesinnungen und Mindestwerte stimmen jetzt mit den Spieldateien überein (abclasrq, clsrcreq, mgsrcreq, alignmnt, dualclas, kitlist). Korrigiert: Priester des Talos nur NE, CN, CE. Priester des Helm nur LG, LN, LE und TN. Priester des Lathander LG, NG, TN und CG. Berserker nicht rechtschaffen. Kensai nicht chaotisch. Magierschulen mit ihren Mindestwerten (zum Beispiel Bannmagier Weisheit 15, Illusionist Geschick 16). Schattentänzer, Zwergischer Verteidiger, Drachenjünger und Mönchskits mit Mindestwerten. Wildmagier nur Mensch, Elf, Halbelf.
- Kit-Werte: Der Barbar hat den Wert 16384 und ist unter den Kämpfer-Kits wählbar. Der Wildmagier hat 32768 (bisher stand 2147483648 aus JSEE Keeper, das nicht zur Wortreihenfolge der übrigen Kits passt).
- Schutzgegenstände: Magische Rüstungen, Umhänge, Ringe und Amulette des Schutzes wirken nicht zusammen (itemexcl.2da). Trägt eine Figur mehrere davon, bekommen sie ein Warnzeichen.
- Der Ort "Zentral-Baldur's-Gate" nutzt jetzt Xans Standort (1656 / 1446). Sophia steckte bei 1500 / 1300 in einem Haus.

## 0.10.0-alpha

Aus dem Test im Spiel (BG1:EE, iPad) bestätigt: Gold, Erfahrung, Gegenstände, Gruppe aufnehmen und Ort ändern, Ordner mit dem Zusatz "-bearbeitet". Das Spiel lässt Gegenstände weg, die es nicht gibt, und legt beim Stufenaufstieg ab, was die Klasse nicht benutzen darf.

Neu
- Wiederbeleben: Tote und Versteinerte erkennt der Editor am Zustand (nicht nur an negativen Trefferpunkten). "Wiederbeleben" entfernt den Zustand und füllt die Trefferpunkte. Bisher hieß es, das gehe nur im Spiel.
- Spielstand: Kapitel ändern (nur die Variable) und "Ort der Gruppe": Gebiet und Koordinaten setzen, die Gruppe wird nebeneinander gestellt. Für Zentral-Baldur's-Gate (AR0700) ist eine bewährte Stelle hinterlegt (1656, 1446), bei anderen Gebieten sind die Koordinaten geraten.
- Klassen und Gegenstände: Ausgerüstete Gegenstände, die die Klasse laut Leitfaden nicht benutzen darf, bekommen ein Warnzeichen, ebenso im Auswahlblatt. Grundlage sind Haeravons Angaben (rund 120 Gegenstände) und die im Test beobachteten (Diebesrüstung und Diebesstiefel bei Kämpferin/Druidin).
- `tools/make-act5.mjs`: ersetzt Imoen durch Coran (Imoens Gespräch aus Akt 1 hing), belebt Versteinerte, gibt Jaheira keine Diebesausrüstung mehr und nutzt die bewährte Stelle.

Bekannt / offen
- Quests, Journal und Gespräche (Variablen der Story) lassen sich nicht setzen. Ein früher Spielstand hat sie nicht, ein Kapitel-Wert allein ändert nichts. Denkbar wäre, Variablen aus einem echten späten Spielstand zu übernehmen.
- Die Klassenprüfung deckt nur Gegenstände mit bekannten Angaben ab. Einfache Rüstungen und Waffen fehlen.

## 0.9.1-alpha

Neu
- Gegenstände je Spiel: Beim Hinzufügen blendet der Editor Gegenstände aus, die es im geladenen Spiel nicht gibt (BG2-Gegenstände in BG1 und umgekehrt). Grundlage sind echte Spielstände (193 Gegenstände aus BG1, 145 aus BG2, dazu die drei, die das Spiel nach dem Laden entfernt hat) und Haeravons Gegenstandslisten (249 Gegenstände nur in der BG2-Liste). Ausgerüstete Gegenstände, die es im Spiel vermutlich nicht gibt, bekommen ein Warnzeichen. Der Knopf "Auch BG2-Gegenstände" zeigt alles.
- `GameFile` kann Charaktere in die Gruppe aufnehmen und herausnehmen, Ort und Koordinaten setzen, das Gebiet des Spielstands und globale Variablen (z. B. CHAPTER) ändern. Noch ohne Oberfläche.
- `tools/make-act5.mjs`: erzeugt aus einem Spielstand eine ausgerüstete Sechsergruppe in Kapitel 5 (Testspielstand).

Bekannt / offen
- Gegenstände, die in keiner der Quellen stehen, bleiben sichtbar. Ein Gegenstand kann in keiner Liste stehen und trotzdem im Spiel fehlen.

## 0.9.0-alpha

Behoben
- Beim Laden eines Ordners blieben Vorschaubild und Porträts leer, und damit auch das Klassenwappen. Die BMP-Bilder des Spielstands werden jetzt selbst gelesen und als PNG angezeigt, das klappt in jedem Browser. Lässt sich ein Bild trotzdem nicht darstellen, erscheint statt des Porträts das Klassenwappen und das Vorschaubild verschwindet, statt leer zu bleiben.

Neu
- Sterne bei Zaubern nach der Einschätzung von Haeravon aus seinen GameFAQs-Leitfäden zu BG:EE und BG2: ★★★ seine Top-Zauber je Grad (von ihm ausdrücklich markiert), ★★ brauchbar, ★ schwach oder verzichtbar (beide Stufen aus seinem Text abgeleitet). Getrennt nach Spiel und nach Magier, Kleriker und Druide. Im Zauberbuch und beim Hinzufügen zu sehen, dort auch mit "Beste zuerst" und Filter auf ★★★.
- Namen der Priesterzauber der Epischen Stufe (Sturm der Vergeltung, Aura des flammenden Todes und weitere) in der Zaubertabelle.

## 0.8.2-alpha

Geändert
- Magierschulen mit den Rassen aus der Tabelle "Class Restrictions by Race" im BG:EE-Leitfaden von Haeravon (deckt sich mit dem BG2-Handbuch, nicht mit der früheren Klassenübersicht): Bannmagier, Anrufer und Nekromant nur Menschen, Beschwörer und Verwandler Menschen und Halbelfen, Seher und Verzauberer zusätzlich Elfen, Illusionist Menschen und Gnome. Damit ist der frühere Widerspruch aufgelöst, die Rassen stehen jetzt in den Regeln und lösen Hinweise aus.
- Gnome als Magier sind immer Illusionisten. Ein Gnom ohne dieses Kit bekommt einen Hinweis.
- Die Mindestwerte der Spezialisten (BG2-Handbuch) bleiben nur Anzeige.

Bestätigt durch die Tabelle (keine Änderung nötig): Mehrfachklassen je Rasse, Barde nur Mensch und Halbelf, Druide nur Mensch und Halbelf, Waldläufer und Hexenmeister Mensch, Elf, Halbelf, Paladin und Mönch nur Menschen, Barbar alle Rassen, Kämpfer und Dieb alle Rassen.

## 0.8.1-alpha

Geändert (Regeln nach den drei Handbüchern geprüft)
- Diebe dürfen nie rechtschaffen gut sein (Klassenregel, nicht nur bei Kits). Schattentänzer müssen nicht rechtschaffen sein. Barden müssen zumindest teilweise neutral sein. Sonnenseele-Mönche sind rechtschaffen gut, Dunkelmond-Mönche rechtschaffen böse.
- Schwarze Garde, Schattentänzer, Zwergischer Verteidiger, Drachenjünger und die Mönchskits gibt es laut BG:EE-Handbuch auch in BG1:EE. Im Original-Baldur's-Gate gibt es außer den Magierschulen keine Kits, dort zeigt der Editor nur diese.
- Waldläufer: im Original nur Menschen und Halbelfen, in der Enhanced Edition auch Elfen.
- Gnome sind als Kämpfer/Illusionist, Kleriker/Illusionist und Illusionist/Dieb möglich. Das Kit hebt dort die Rassenregel der Klasse auf.
- Mehrfachklassen haben kein Kit. Sonst gibt es einen Hinweis.
- Regelblatt: Mehrfachklassen je Rasse (BG2-Handbuch), wer nicht zur Dual-Klasse wechseln darf, Handbuchangaben zu den Magierschulen.

Neu
- Zauberschulen für die 180 deutschen Magierzauber. Bei Spezialisten steht die Gegenschule dabei. Zauber der Gegenschule werden markiert und beim Hinzufügen gemeldet, das Spiel nimmt sie aber an.

Bekannt / offen
- Ob das Spiel die Regeln bei bereits gespeicherten Charakteren durchsetzt, ist nicht getestet. Der Editor gibt nur Hinweise und sperrt nichts.
- Das BG2-Handbuch nennt für Spezialisten Mindestwerte (Weisheit 15 bis 16 und ähnlich). Sie stehen nur im Regelblatt und lösen keine Warnung aus.

## 0.8.0-alpha

Neu
- Zauber bearbeiten (Reiter "Zauber"): bekannte Zauber hinzufügen und entfernen, Zauberplätze je Grad ändern, Memorierung je Zauber einstellen, "Alle Zauber auffüllen". Magier und Priester/Druiden getrennt, angeborene Fähigkeiten nur zur Ansicht. Grundlage ist EEKeepers Aufbau (Zauberplätze, Index und Anzahl der memorierten Zauber werden beim Speichern neu berechnet).
- Deutsche Namen für 180 Magierzauber (aus der Zauberliste des deutschen Spiels). Suche findet deutsche und englische Namen.
- Kits als Unterklassen: Die Kit-Auswahl zeigt nur Kits, die zur Klasse passen. Ändert sich die Klasse, springt ein unpassendes Kit auf "Grundklasse". Unter der Auswahl stehen die Voraussetzungen (Mindestwerte, Rassen, Gesinnung) mit Hinweis, ob sie erfüllt sind.
- "Klassenregeln nachschlagen": Klassen, Kits, Mehrfachklassen und die Tabelle der Dual-Klassen.
- Gebietsnamen für Baldur's Gate 2 (Schatten von Amn, Thron des Bhaal, Zusatzcharaktere) aus der BG2:EE-Lua-Datei.

Geändert
- `areaName()` beachtet das erkannte Spiel: gleiche Codes in BG1 und BG2 zeigen das jeweils richtige Gebiet.

Bekannt / offen
- Nicht im Spiel getestet. Was eine Klasse zaubern darf und wie viele Plätze sie hat, prüft der Editor nicht. Bei Hexenmeistern werden neue Zauber mit allen Plätzen memoriert, das ist aus EEKeepers Beschreibung abgeleitet.
- Kit-Werte gelten für BG2:EE. In BG1:EE bietet der Editor nur die ersten 21 Kits und die Magierschulen an. Der Barbar zählt im Spiel als Kämpfer-Kit, sein Wert ist nicht hinterlegt und bleibt erhalten.
- Deutsche Namen gibt es für Magierzauber, nicht für Priesterzauber.

## 0.7.1-alpha

Neu
- 79 weitere Symbole aus deinen drei neuen Blättern: Oberfläche (Attribute, Trefferpunkte, Erfahrung, Tod, Speichern, Öffnen, Sterne, Karte, Gruppe, Einstellungen, Rückgängig, Warnung, Haken, Suche, Rüstungsklasse, Angriffsbonus, Resistenz), Gegenstände (Schleuderkugeln, Köcher, Rute, Behälter, Ioun-Steine, Edelsteine nach Farbe, Perle, Keule, Katana, Diebeskapuze, Goldhaufen, Horn, Harfe, Figur) und Klassenwappen für alle 20 Klassen. Damit haben 218 Symbole ein eigenes Bild.
- Der Schneider erkennt jetzt auch Blätter ohne äußere Gitterlinien, entfernt einzelne Ausreißerlinien und füllt helle Steine und Perlen, statt Löcher zu lassen.

Bekannt / offen
- Das Klassenblatt hatte Duplikate und falsch beschriftete Zellen. Zugeordnet habe ich nach dem Aussehen. Kämpfer/Dieb zeigt dasselbe wie Kämpfer, Kleriker/Magier zeigt zusätzlich einen Dolch.
- Die Gruppenleiste zeigt weiter das Porträt aus dem Spielstand, wenn eines vorhanden ist. Klassenwappen erscheinen nur für Charaktere ohne Porträt.

## 0.7.0-alpha

Neu
- Ordner statt Dateitausch: Der Editor öffnet einen ganzen Spielstand-Ordner (Ordnerauswahl, Ziehen und Ablegen) oder mehrere gewählte Dateien (BALDUR.GAM, BALDUR.SAV, Bilder). Gespeichert wird eine ZIP mit einem neuen Ordner "<Name>-bearbeitet", darin alle Dateien, auch die unveränderten. In der Dateien-App antippen, Ordner an die richtige Stelle verschieben.
- Dasselbe gilt für ZIPs mit Ordner (iPad-Export). Mac-Müll (`__MACOSX`, `._*`, `.DS_Store`) entfällt in der Ausgabe.
- "Ordnernamen ändern" unter "Weitere Aktionen".
- Flache Archive (.cloud, .bg1save, .bg2save) bleiben flach, damit der Import weiter passt.

Bekannt / offen
- Ob das Spiel einen Ordner mit dem Zusatz "-bearbeitet" im Namen anzeigt und lädt, ist nicht getestet. Steht dort dieselbe Nummer wie im Original, kann sie doppelt vorkommen.
- Ordnerauswahl per Dateidialog gibt es in Safari auf iPad und iPhone erst ab Version 18.4. Vorher bleibt die Mehrfachauswahl.
- Den neuen Ordner direkt ins Dateisystem zu schreiben kann Safari nicht (kein Zugriff auf Ordner). Chrome könnte es, ist aber nicht eingebaut.

## 0.6.1-alpha

Neu
- Vorbereitung für weitere Symbole: `slice_sheets.py --plan` ordnet ein neues Blatt in Lesereihenfolge den geplanten Schlüsseln zu (`items2`, `ui`, `classes` in `tools/icon_map.json`), ausführliche Prompts in `assets/PROMPTS.md`.
- Der Editor erkennt neue Symbole ohne Codeänderung: Edelsteine nach Farbe, Ioun-Steine, Schriftrollenköcher, Trankkoffer, Edelsteinbeutel, Keule, Katana, Horn, Harfe, Figur.
- Klassenwappen in der Gruppenleiste, wenn kein Porträt vorhanden ist. Symbole für Rüstungsklasse und THAC0.

Bekannt / offen
- Die neuen Schlüssel haben noch kein Bild, bis die Blätter vorliegen. Bis dahin gilt das Emoji.

## 0.6.0-alpha

Neu
- 139 eigene Gegenstandssymbole aus den Bildblättern (Waffen, Rüstungen, Helme, Schilde, Umhänge, Stiefel, Ringe, Amulette, Tränke, Schriftrollen, Bücher, Schlüssel, Sonstiges). Sie sind als WebP eingebettet, die Datei bleibt eine einzelne HTML.
- Das Symbol richtet sich nach Code-Präfix und Stichwörtern im Namen: Feuerpfeil, Feuertrank, Schriftrolle "Fireball", Kettenhemd, Plattenpanzer, Zweihänder, Kurzbogen und so weiter.
- `tools/slice_sheets.py` schneidet Bildblätter mit Gitter und Beschriftung automatisch (Gitterlinien erkennen, Beschriftung abtrennen, Hintergrund entfernen). `tools/icon_map.json` ordnet Symbole zu.
- Symbole ohne Bild fallen auf ein Emoji zurück, ebenso bei Ladefehler.

Geändert
- Kategorie-Filter im Item-Dialog arbeitet mit den Grundschlüsseln der feinen Symbole.
- Prompt-Vorlage nur noch für das Oberflächen-Blatt.

Bekannt / offen
- Ohne eigenes Bild bleiben Schleuderkugeln, Köcher und Stäbe/Ruten (Emoji). Die Schleuder zeigt vorläufig Bolas.
- Die Symbole stammen aus KI-erzeugten Blättern. Einzelne Ränder können leichte Reste zeigen, ein Blick in echtem Safari steht aus.
- Attribute, Kopfzeile und Reiter nutzen weiter Emoji.

## 0.5.0-alpha

Neu (Oberfläche komplett überarbeitet)
- Arbeitsbereich statt langer Liste: Gruppenleiste mit Porträts (aus dem Spielstand-Archiv) und Lebensbalken, darunter Reiter Übersicht, Inventar, Fertigkeiten, Zauber, Werte. Der Reiter "Spielstand" enthält Gold, Ruf und Eckdaten.
- Zahlenfelder mit Minus/Plus und Schnellwahl (+1000 und so weiter), Attribute als Kacheln, Sterne für Fertigkeiten, Schalter statt Häkchen.
- Inventar als Ausrüstungspuppe plus Rucksackraster. Tippen öffnet ein Blatt: Menge, identifiziert, verschieben, entfernen, oder mit Suche und Kategorien hinzufügen.
- Änderungsprotokoll mit "Alle Änderungen verwerfen", Fußleiste mit Speichern, Meldungen oben statt im Text.
- "Weitere Charaktere" als durchsuchbare Liste. Startseite mit Hilfe zum Finden der Spielstände.
- Symbole: Emoji als Ersatz, eigene Bilder aus `assets/icons/` werden beim Build eingebettet. `tools/slice_icons.py` schneidet ein Symbol-Blatt automatisch, Prompts in `assets/PROMPTS.md`.

Geändert
- Neue Ordnerstruktur `src/ui/`. Der Rauchtest prüft die neue Oberfläche.

Bekannt / offen
- Das Layout ist nur in jsdom geprüft (Aufbau und Abläufe), nicht in einem echten Browser. Abstände und Umbrüche in Safari sind ungesehen.
- Die Emoji-Ersatzsymbole sehen je nach Gerät unterschiedlich aus.

## 0.4.0-alpha

Neu
- Waffenfertigkeiten bearbeiten. In BG2 und den Enhanced Editions über die Effekte (Opcode 0xE9) wie in EEKeepers `SetProfs()`, inklusive Dual-Class (zwei Werte in einem Byte). Im klassischen BG1 über die alten Bytes im Charakterkopf.
- Klasse, Rasse, Kit, Gesinnung und Geschlecht als Auswahllisten mit 40 Kits und allen Spielerklassen.
- Kill-Statistik und Gruppenzeit je Charakter (aus dem Charinfo-Block).
- `src/ids.ts` mit den ID-Tabellen (Zahlenwerte aus JSEE Keeper, deutsche Bezeichnungen).

Geändert
- Die Deploy-Datei wird nicht mehr getrennt ausgeliefert, `dist/index.html` liegt im Projekt.

Bekannt / offen
- Zauber lassen sich weiterhin nur ansehen.
- Die Fertigkeits-ID 110 ist in der übernommenen Tabelle nicht benannt und erscheint als "Fertigkeit #110".
- Klasse oder Kit zu ändern rechnet keine Zauber oder Fertigkeiten neu, das Spiel könnte davon durcheinanderkommen.

## 0.3.0-alpha

Neu
- Inventar in Spielständen bearbeiten: Menge oder Ladungen ändern, "identifiziert" umschalten, Gegenstände entfernen und hinzufügen. Dafür baut `GameFile` die `.gam` bei Größenänderungen neu auf und passt alle Offsets an (Charinfo, Variablen, Journal, Familiar-Block).
- Gegenstands-Auswahl mit Vorschlagsliste (Name oder Code). Plätze werden anhand des Code-Präfixes geprüft, unbekannte Codes nur auf ausdrücklichen Wunsch.
- Zauber (bekannt und memoriert) werden mit Namen angezeigt, `spell-names.ts` mit 330 Zaubern aus BGEE.lua.
- Gebietsnamen für BG1:EE, Siege of Dragonspear und Black Pits (`area-names.ts`), Spiel-Erkennung BG1/BG2 anhand der Skriptnamen.
- Weitere Werte: Rüstungsklasse, THAC0, Rettungswürfe, Diebesfertigkeiten, Resistenzen, Gesinnung.
- Versionsanzeige in der Oberfläche.

Geändert
- `npm test` findet alle Testdateien per Glob.
- Der Steam-Save aus dem Projekt ist BG1:EE (Gebiet AR0125, Temple of Bhaal) und nicht BG2:EE, wie zuvor angenommen.

Bekannt / offen
- Zauber und Fertigkeiten lassen sich noch nicht bearbeiten.
- Der Rebuild ist an fünf echten Dateien auf Konsistenz geprüft, aber nicht im Spiel geladen.
- EEKeeper passt beim Speichern nur den Familiar-Zeiger im Header an. Dieser Editor passt zusätzlich die Zeiger für gespeicherte Orte, Taschenebene und den Zeiger im Familiar-Block an.

## 0.2.0

- `.gam`, `.cloud`, `.bg1save`, `.bg2save` und `.zip` öffnen, Werte bearbeiten, Item-Namen (975 Codes).

## 0.1.0

- Erster Prototyp: `.chr` lesen und schreiben.
