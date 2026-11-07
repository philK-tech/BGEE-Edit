# Figurenbilder

Der Editor zeigt die Figur aus Bildern in diesem Ordner. Sie werden beim Bauen nach `dist/sprites/` kopiert und beim Anzeigen geladen.
Es gibt keine Möglichkeit, eigene Bilder oder Pakete im Editor zu laden.

## Aufbau

- `manifest.json`: Feldgröße, Körperbasen (`bodies`) und Ebenen (`layers`).
- `body_<art>.webp`: Körper je Rüstungsart (`cloth`, `robe`, `leather`, `chain`, `plate`). Rüstung ersetzt den ganzen Körper.
- `layer_<schlüssel>.webp`: Ebene über dem Körper. Schlüssel: `helm`, `shield`, Waffen (`sword_small`, `sword_large`, `dagger`, `mace`, `hammer`, `morningstar`, `flail`, `club`, `axe`, `staff`, `spear`, `halberd`, `bow`, `crossbow`, `sling`, `dart`).
- Jede Datei ist ein Raster aus 4 Spalten x 2 Zeilen mit 8 Blickrichtungen: Süd, Südwest, West, Nordwest, Nord, Nordost, Ost, Südost. Alle Felder gleich groß, der Fußpunkt überall an derselben Stelle.

## Erzeugen aus 3D-Modellen (aktueller Weg)

Die Modelle (GLB, zum Beispiel aus Fast3d) liegen in `assets/3d-quellen/`. `tools/figuren/config.json` legt fest, welcher Körper und welcher Gegenstand wohin gehört (Skalierung, Drehung, Griffpunkt).
`npm install --no-save three playwright` und dann `node tools/figuren/rendern.cjs` (optional mit Körpernamen, zum Beispiel `plate`). Ergebnis sind `body_<art>.webp` und `layer_<schlüssel>_<art>.webp` samt `manifest.json`.
Neuer Gegenstand: GLB nach `assets/3d-quellen/`, Eintrag in `config.json`, rendern, in `src/figure-layers.ts` dem Gegenstandstyp zuordnen.

## Erzeugen aus Bildern (älterer Weg)

1. Körperbasis im Bildgenerator als Raster erzeugen (grüner Hintergrund #00FF00, keine Beschriftung, PNG).
2. Rüstungsarten als Bearbeitung der Basis im selben Chat: nur die Kleidung ändern, Körper, Pose und Position unverändert.
3. Helm, Schild und Waffen als Bearbeitung der Basis: nur den Gegenstand hinzufügen, alles andere unverändert.
3b. Sauberer als der Unterschied: Raster, in dem nur der Gegenstand sichtbar ist (Figur komplett in #00FF00). Bauen mit `python3 tools/sprites_bauen.py gegenstand sword_large raster.png`.
4. Bauen: `python3 tools/sprites_bauen.py koerper plate raster_plate.png` und `python3 tools/sprites_bauen.py ebene helm basis.png raster_helm.png --hinten 4,5`.
   Der Unterschied zwischen Basis und Bearbeitung ergibt die Ebene.

## Gegenstände als Drehscheibe (empfohlen)

Der Gegenstand allein in 8 Ansichten (Drehung um die senkrechte Achse in 45 Grad Schritten, Vorderseite zur Kamera beginnend), grüner Hintergrund. `python3 tools/sprites_bauen.py drehscheibe shield raster.png --hinten 4,5,6`, danach den Sitz am Körper je Richtung setzen: `python3 tools/sprites_bauen.py platz shield "x,y,s,r;..."` (Mitte im Körperfeld, Maßstab, Drehung in Grad, 8 Einträge).
