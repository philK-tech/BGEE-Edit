#!/usr/bin/env python3
"""
Schneidet ein Blatt mit gemalten Kacheln (abgerundetes Quadrat mit eigenem Hintergrund, Beschriftung darunter) in
Einzelbilder. Anders als slice_sheets.py wird hier nichts freigestellt: die Kachel ist das Symbol.

Aufruf:
  python3 tools/slice_tiles.py <blatt.jpg> <plan> <spalten> <zeilen> [--out ordner] [--debug bild.png]

Die Kacheln werden in Lesereihenfolge den Schlüsseln aus tools/icon_map.json ("planned") zugeordnet.

Je Kachel:
 1. Erwarteten Mittelpunkt aus dem regelmäßigen Raster bestimmen, dort die Kachel suchen (Bildpunkte, die sich vom
    Blatthintergrund abheben, größte zusammenhängende Fläche ohne die Beschriftung darunter).
 2. Ausschneiden, auf 96 x 96 bringen, Ecken mit abgerundeter Maske transparent machen.
 3. Fehlt der untere Rand einer Kachel (die Beschriftung hat ihn überdeckt), wird er aus dem oberen Rand gespiegelt.
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi

OUT = 96
RADIUS = 0.15  # Eckenradius in Anteilen der Kantenlänge


def option(name: str):
    return sys.argv[sys.argv.index(name) + 1] if name in sys.argv else None


def dark_segments(rgb: np.ndarray, top_hint: int, nominal_h: int, pitch_x: float):
    """Zusammenhängende dunkle Abschnitte (Kachelfläche) in einem Streifen mitten durch die Kachelzeile. Ein großes
    Symbol kann eine Kachel in zwei Abschnitte teilen, das behebt fit_columns()."""
    dark = rgb.max(axis=2) < 75
    y0, y1 = top_hint + int(0.3 * nominal_h), top_hint + int(0.7 * nominal_h)
    m = dark[y0:y1].mean(axis=0) > 0.15
    m = ndi.binary_closing(m, structure=np.ones(max(3, int(0.2 * pitch_x))))
    lab, n = ndi.label(m)
    return [(int(np.where(lab == i)[0].min()), int(np.where(lab == i)[0].max()) + 1) for i in range(1, n + 1)]


def fit_columns(all_segs, cols: int, pitch_x: float):
    """Mittelpunkte der Spalten aus allen Zeilen: Abschnitte in voller Kachellänge, nach Nähe zu `cols` Gruppen gebündelt.
    Die Spalten liegen auf gemalten Blättern nicht genau im Zellraster (Ränder), deshalb wird nicht aus der Bildbreite
    gerechnet. Liefert None, wenn nicht genau `cols` Gruppen entstehen."""
    lens = [b - a for segs in all_segs for a, b in segs]
    if not lens:
        return None
    full_len = float(np.percentile(lens, 80))
    centers = sorted((a + b) / 2 for segs in all_segs for a, b in segs if b - a >= 0.8 * full_len)
    groups: list[list[float]] = []
    for c in centers:
        if groups and c - groups[-1][-1] < 0.4 * pitch_x:
            groups[-1].append(c)
        else:
            groups.append([c])
    return [float(np.mean(g)) for g in groups] if len(groups) == cols else None


def tile_columns(rgb: np.ndarray, bg: np.ndarray, segs, centers, pitch_x: float, y0: int, y1: int):
    """Links/rechts jeder Kachel einer Zeile: alle dunklen Abschnitte nahe dem Spaltenmittelpunkt zusammen, dazu der
    goldene Rand (äußerste Spalten, die sich noch stark vom Blatt abheben)."""
    far = (np.abs(rgb[y0:y1].astype(int) - bg).sum(axis=2) > 100).mean(axis=0) > 0.85
    runs = []
    for e in centers:
        mine = [(a, b) for a, b in segs if abs((a + b) / 2 - e) < 0.4 * pitch_x]
        if not mine:
            return None
        a, b = min(m[0] for m in mine), max(m[1] for m in mine)
        limit = int(0.1 * (b - a))
        while limit and a > 0 and far[a - 1]:
            a, limit = a - 1, limit - 1
        limit = int(0.1 * (b - a))
        while limit and b < len(far) and far[b]:
            b, limit = b + 1, limit - 1
        runs.append((a, b))
    return runs


def locate(rgb: np.ndarray, bg: np.ndarray, xl: int, xr: int, top_hint: int, nominal_h: int):
    """Findet Kachelanfang und -ende einer Kachel mit bekannter Breite über ihren goldenen Rand (waagerechte, durchgehende
    Linie oben und unten). Der Suchbereich für den Anfang beginnt knapp über dem Hinweis, damit die Gitterlinie zwischen
    den Zeilen nicht mitzählt. Ist der untere Rand nicht zu finden (die Beschriftung hat ihn überdeckt), meldet das zweite
    Ergebnis False; die Höhe gilt dann als Breite (Kacheln sind quadratisch)."""
    H, W, _ = rgb.shape
    far = np.abs(rgb.astype(int) - bg).sum(axis=2) > 100
    w = xr - xl
    inner = far[:, xl + int(0.15 * w) : xr - int(0.15 * w)].mean(axis=1)
    top_rows = np.where(inner[max(0, top_hint - 8) : top_hint + int(0.2 * nominal_h)] > 0.85)[0]
    if not len(top_rows):
        return None
    yt = max(0, top_hint - 8) + int(top_rows.min())
    b0, b1 = yt + int(0.85 * w), min(H, yt + int(1.08 * w))
    bot_rows = np.where(inner[b0:b1] > 0.85)[0]
    if len(bot_rows):
        return (xl, yt, xr, b0 + int(bot_rows.max()) + 1), True
    return (xl, yt, xr, yt + w), False


def rounded_mask(size: int, radius: float) -> Image.Image:
    s = 4
    m = Image.new('L', (size * s, size * s), 0)
    ImageDraw.Draw(m).rounded_rectangle([0, 0, size * s - 1, size * s - 1], radius=int(size * s * radius), fill=255)
    return m.resize((size, size), Image.LANCZOS)


def restore_bottom(tile: Image.Image, rows: int) -> Image.Image:
    """Ersetzt die untersten Zeilen durch die gespiegelten obersten (Rand und Verlauf der Kachel)."""
    a = np.array(tile.convert('RGB'))
    a[-rows:] = a[:rows][::-1]
    return Image.fromarray(a)


def main() -> None:
    if len(sys.argv) < 5:
        sys.exit(__doc__)
    sheet, plan, cols, rows = Path(sys.argv[1]), sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
    out = Path(option('--out') or 'assets/icons')
    out.mkdir(parents=True, exist_ok=True)
    keys = json.loads((Path(__file__).parent / 'icon_map.json').read_text(encoding='utf8'))['planned'][plan]
    if len(keys) != cols * rows:
        sys.exit(f'Plan {plan} hat {len(keys)} Schlüssel, das Blatt {cols * rows} Kacheln.')

    rgb = np.array(Image.open(sheet).convert('RGB'))
    H, W, _ = rgb.shape
    bg = np.median(rgb[2:8, 2:8].reshape(-1, 3), axis=0)
    pitch_x, pitch_y = W / cols, H / rows
    # Zeilenabstand ist bei gemalten Blättern nicht immer gleichmäßig: Zeilenmitten aus dem Profil der ersten Spalte
    # bestimmen (Bildpunkte, die sich vom Blatthintergrund abheben) und bei Bedarf auf gleichmäßigen Abstand
    # zurückfallen. Die erwartete Kachelhöhe (für die Fensterbreite und die Suche nach dem unteren Rand) hängt von
    # der Auflösung und der Zeilenzahl ab, darum aus dem Zeilenabstand geschätzt statt fest verdrahtet.
    col_band = np.abs(rgb[:, 6 : int(pitch_x) - 6].astype(int) - bg).sum(axis=2) > 90
    prof = col_band.sum(axis=1)
    runs, inrun, start = [], False, 0
    for y, v in enumerate(prof):
        if v > 40 and not inrun:
            start, inrun = y, True
        if v <= 40 and inrun:
            runs.append((start, y - 1))
            inrun = False
    tall = [r for r in runs if 0.25 * pitch_y <= r[1] - r[0] <= 0.85 * pitch_y]
    nominal_h = int(np.median([b - a for a, b in tall])) if tall else int(0.5 * pitch_y)
    if len(tall) >= rows:
        # Der senkrechte Suchbereich je Zeile kommt direkt aus dem gefundenen Streifen: knapp über dem Kachelanfang bis
        # weit genug darunter für die Beschriftung, aber nicht bis in die nächste Zeile.
        windows = [(max(0, a - 8), min(int(b + 0.7 * pitch_y), int((r + 1) * pitch_y))) for r, (a, b) in enumerate(tall[:rows])]
    else:
        windows = [(int(r * pitch_y), int((r + 1) * pitch_y)) for r in range(rows)]

    hints = [windows[r][0] + 8 if len(tall) >= rows else int(r * pitch_y + 0.05 * pitch_y) for r in range(rows)]
    all_segs = [dark_segments(rgb, h, nominal_h, pitch_x) for h in hints]
    centers = fit_columns(all_segs, cols, pitch_x)
    if centers is None:
        sys.exit(f'Die Spalten des Blatts wurden nicht als {cols} gleichmäßige Kachelreihen erkannt. Bild prüfen und ggf. neu erzeugen.')

    tiles, boxes = [], []
    for r in range(rows):
        top_hint = hints[r]
        y0, y1 = top_hint + int(0.3 * nominal_h), top_hint + int(0.7 * nominal_h)
        xranges = tile_columns(rgb, bg, all_segs[r], centers, pitch_x, y0, y1)
        if xranges is None:
            sys.exit(f'Zeile {r + 1}: Nicht in jeder Spalte eine Kachel gefunden. Bild prüfen und ggf. neu erzeugen.')
        for c, (xl, xr) in enumerate(xranges):
            res = locate(rgb, bg, xl, xr, top_hint, nominal_h)
            if res is None:
                sys.exit(f'Kachel Zeile {r + 1} Spalte {c + 1} nicht gefunden.')
            boxes.append(res)
    ok = [b for b, f in boxes if f]
    fixed_flags = [not f for _, f in boxes]
    boxes = [b for b, _ in boxes]
    if not ok:  # kein einziger unterer Rand gefunden: Notlösung aus den ungenauen Boxen selbst
        ok = boxes
    med_w = float(np.median([b[2] - b[0] for b in ok]))
    med_h = float(np.median([b[3] - b[1] for b in ok]))
    print(f'Kachelgröße (Median): {med_w:.0f} x {med_h:.0f}')

    base = Image.open(sheet).convert('RGB')
    mask = rounded_mask(OUT, RADIUS)
    for i, ((x0, y0, x1, y1), key) in enumerate(zip(boxes, keys)):
        cx = (x0 + x1) / 2
        # Einheitlicher Ausschnitt in Mediangröße, oben ausgerichtet (der obere Rand ist immer sauber).
        cw, ch = int(round(med_w)), int(round(med_h))
        left, top = int(round(cx - cw / 2)), y0
        fixed = ' (unterer Rand fehlte, aus dem oberen gespiegelt)' if fixed_flags[i] else ''
        tile = base.crop((left, top, left + cw, top + ch)).resize((OUT, OUT), Image.LANCZOS)
        if fixed:
            tile = restore_bottom(tile, 14)
        rgba = tile.convert('RGBA')
        rgba.putalpha(mask)
        rgba.save(out / f'{key}.webp', 'WEBP', quality=90, method=6)
        tiles.append(rgba)
        if fixed:
            print(f'{key}{fixed}')
    if option('--debug'):
        cell = 110
        sheet_im = Image.new('RGB', (cols * cell, rows * cell), (50, 36, 22))
        for i, t in enumerate(tiles):
            sheet_im.paste(t, ((i % cols) * cell + 7, (i // cols) * cell + 7), t)
        sheet_im.save(option('--debug'))
    print(f'{len(tiles)} Kacheln nach {out} geschrieben.')


if __name__ == '__main__':
    main()
