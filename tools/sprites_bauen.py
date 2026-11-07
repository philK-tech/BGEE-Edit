#!/usr/bin/env python3
"""Figurenbilder für den Editor bauen (nur für die Pflege der Bilder, nicht für den Betrieb des Editors).

Eingabe sind Raster aus dem Bildgenerator: 4 Spalten x 2 Zeilen, 8 Blickrichtungen (Süd, Südwest, West, Nordwest, Nord, Nordost, Ost, Südost),
grüner Hintergrund (#00FF00), Figur in jedem Feld gleich groß und an derselben Stelle. Alle Raster einer Figur müssen dieselbe Größe haben.

  python3 tools/sprites_bauen.py koerper <Name> <Raster>
      Körperbasis (Name: cloth, robe, leather, chain oder plate): grün freistellen und als assets/sprites/<Name>.webp ablegen.
  python3 tools/sprites_bauen.py ebene <Schlüssel> <Basisraster> <Raster mit Gegenstand> [--hinten 4,5,6]
      Ebene (zum Beispiel helm, shield, sword_large) als Unterschied zwischen Basisraster und bearbeitetem Raster ausschneiden.
      --hinten: Richtungen (0 bis 7), in denen die Ebene hinter dem Körper liegt.
  python3 tools/sprites_bauen.py gegenstand <Schlüssel> <Raster> [--hinten 4,5,6]
      Ebene direkt aus einem Raster, in dem nur der Gegenstand sichtbar ist (Figur in der Hintergrundfarbe #00FF00). Sauberer als der Unterschied.
  python3 tools/sprites_bauen.py drehscheibe <Schlüssel> <Raster> [--hinten 4,5,6]
      Ebene aus einem Raster, das den Gegenstand allein in 8 Ansichten zeigt (Drehscheibe, eigene Feldgröße). Der Sitz am Körper steht danach
      im Manifest unter "place" (je Richtung: Mitte x, y im Körperfeld, Maßstab, Drehung in Grad) und wird mit `platz` gesetzt.
  python3 tools/sprites_bauen.py platz <Schlüssel> "x,y,s,r;x,y,s,r;..."   (8 Einträge)
  Optionen: --rand 0.08 löscht oben im Feld einen Streifen (Beschriftung), --schwelle 40 ändert die Empfindlichkeit des Unterschieds.

Ergebnis: assets/sprites/<Datei>.webp und assets/sprites/manifest.json (wird ergänzt). Benötigt Python 3 mit Pillow und numpy.
"""
import json, os, sys
import numpy as np
from PIL import Image, ImageFilter

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'sprites')


def key_green(rgb):
    """RGB-Feld (H,W,3) → RGBA mit freigestelltem Grün und abgemildertem Grünsaum."""
    a = rgb.astype(np.int16)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    m = np.maximum(r, b)
    d = g - m
    alpha = np.full(d.shape, 255, np.int16)
    alpha = np.where(d >= 90, 0, np.where(d > 18, 255 * (90 - d) // 72, 255))
    g2 = np.where(d > 18, m + 8, np.where(d > 0, m, g))
    out = np.dstack([r, np.clip(g2, 0, 255), b, alpha]).astype(np.uint8)
    return out


def load(path):
    return np.array(Image.open(path).convert('RGB'))


def manifest():
    p = os.path.join(OUT, 'manifest.json')
    return json.load(open(p)) if os.path.exists(p) else {'cell': [0, 0], 'bodies': {}, 'layers': {}}


def save(man):
    os.makedirs(OUT, exist_ok=True)
    json.dump(man, open(os.path.join(OUT, 'manifest.json'), 'w'), indent=1, ensure_ascii=False)


def check_size(man, rgb):
    h, w = rgb.shape[:2]
    cell = [w // 4, h // 2]
    if man['cell'] != [0, 0] and man['cell'] != cell:
        sys.exit(f'Rastergröße passt nicht: Feld {cell}, bisher {man["cell"]}. Alle Raster einer Figur müssen gleich groß sein.')
    man['cell'] = cell
    return cell


def clear_band(rgba, cell, frac):
    if frac <= 0:
        return
    band = int(cell[1] * frac)
    for row in range(2):
        rgba[row * cell[1]: row * cell[1] + band, :, 3] = 0


def save_webp(name, rgba):
    path = os.path.join(OUT, name + '.webp')
    os.makedirs(OUT, exist_ok=True)
    Image.fromarray(rgba, 'RGBA').save(path, 'WEBP', lossless=False, quality=92, method=6, exact=True)
    return os.path.getsize(path)


def main(argv):
    opts = {}
    args = []
    i = 0
    while i < len(argv):
        if argv[i].startswith('--'):
            opts[argv[i][2:]] = argv[i + 1]
            i += 2
        else:
            args.append(argv[i])
            i += 1
    if len(args) < 3:
        sys.exit(__doc__)
    rand = float(opts.get('rand', 0))
    man = manifest()
    if args[0] == 'koerper':
        name, sheet = args[1], args[2]
        rgb = load(sheet)
        cell = check_size(man, rgb)
        rgba = key_green(rgb)
        clear_band(rgba, cell, rand)
        size = save_webp('body_' + name, rgba)
        man['bodies'][name] = {'file': f'body_{name}.webp'}
        print(f'Körper {name}: {size // 1024} KB')
    elif args[0] == 'platz':
        man['layers'][args[1]]['place'] = [[float(v) for v in e.split(',')] for e in args[2].split(';')]
        print('Sitz gesetzt für', args[1])
    elif args[0] == 'drehscheibe':
        key, sheet = args[1], args[2]
        rgb = load(sheet)
        h, w = rgb.shape[:2]
        cw, ch = w // 4, h // 2
        rgba = key_green(rgb)
        clear_band(rgba, [cw, ch], rand)
        # Rasterlinien zwischen den Feldern entfernen
        m = 6
        for i in range(8):
            y0, x0 = (i // 4) * ch, (i % 4) * cw
            rgba[y0:y0 + m, x0:x0 + cw, 3] = 0
            rgba[y0 + ch - m:y0 + ch, x0:x0 + cw, 3] = 0
            rgba[y0:y0 + ch, x0:x0 + m, 3] = 0
            rgba[y0:y0 + ch, x0 + cw - m:x0 + cw, 3] = 0
        frames = []
        for i in range(8):
            c = rgba[(i // 4) * ch:(i // 4 + 1) * ch, (i % 4) * cw:(i % 4 + 1) * cw, 3] > 128
            ys, xs = np.nonzero(c)
            if not len(ys):
                frames.append([0, 0, 1, 1])
                continue
            frames.append([int((i % 4) * cw + xs.min()), int((i // 4) * ch + ys.min()), int(xs.max() - xs.min() + 1), int(ys.max() - ys.min() + 1)])
        size = save_webp('layer_' + key, rgba)
        layer = man['layers'].get(key, {})
        layer.update({'file': f'layer_{key}.webp', 'frames': frames})
        if 'hinten' in opts:
            layer['behind'] = [int(x) for x in opts['hinten'].split(',') if x != '']
        man['layers'][key] = layer
        print(f'Drehscheibe {key}: {size // 1024} KB, Ausschnitte {frames}')
    elif args[0] == 'gegenstand':
        key, sheet = args[1], args[2]
        rgb = load(sheet)
        cell = check_size(man, rgb)
        rgba = key_green(rgb)
        clear_band(rgba, cell, rand)
        # Reste kleiner als ein paar Punkte entfernen (Öffnen der Deckkraft)
        al = Image.fromarray(rgba[..., 3]).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(3))
        rgba[..., 3] = np.minimum(rgba[..., 3], np.array(al))
        size = save_webp('layer_' + key, rgba)
        layer = {'file': f'layer_{key}.webp'}
        if 'hinten' in opts:
            layer['behind'] = [int(x) for x in opts['hinten'].split(',') if x != '']
        man['layers'][key] = layer
        print(f'Ebene {key}: {size // 1024} KB')
    elif args[0] == 'ebene' and len(args) >= 4:
        key, base, edited = args[1], args[2], args[3]
        a, b = load(base), load(edited)
        if a.shape != b.shape:
            sys.exit('Basisraster und bearbeitetes Raster haben verschiedene Größen.')
        cell = check_size(man, a)
        thr = int(opts.get('schwelle', 40))
        diff = np.abs(a.astype(np.int16) - b.astype(np.int16)).max(axis=2)
        mask = Image.fromarray(((diff > thr) * 255).astype(np.uint8))
        # Rauschen entfernen (Öffnen), dann Ränder und kleine Lücken füllen (Schließen mit Aufweiten)
        mask = mask.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(3))
        mask = mask.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.MinFilter(5))
        m = np.array(mask) > 0
        rgba = key_green(b)
        rgba[..., 3] = np.where(m, rgba[..., 3], 0)
        clear_band(rgba, cell, rand)
        size = save_webp('layer_' + key, rgba)
        layer = {'file': f'layer_{key}.webp'}
        if 'hinten' in opts:
            layer['behind'] = [int(x) for x in opts['hinten'].split(',') if x != '']
        man['layers'][key] = layer
        print(f'Ebene {key}: {size // 1024} KB, {int(m.sum())} Punkte im Unterschied')
    else:
        sys.exit(__doc__)
    save(man)


if __name__ == '__main__':
    main(sys.argv[1:])
