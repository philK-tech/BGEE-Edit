#!/usr/bin/env python3
"""
Schneidet das Oberflächen-Blatt (24 Symbole, Prompt in assets/PROMPTS.md) in einzelne PNGs mit Alpha-Kanal.
Die Gegenstandssymbole kommen aus tools/slice_sheets.py.

Aufruf:
  python3 tools/slice_icons.py blatt_oberflaeche.png ui

Die Reihenfolge der Schlüssel entspricht der Reihenfolge im Prompt (zeilenweise, links nach rechts).
Erkennung: Hintergrundfarbe aus den Rändern schätzen (oder Alpha-Kanal nutzen), zusammenhängende
Flächen finden, in Zeilen sortieren. Passt die Anzahl nicht, wird ein festes Raster als Rückfall genutzt.
Ausgabe: assets/icons/<schluessel>.png (128 x 128), wird beim nächsten `npm run build` eingebettet.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as ndi

SHEETS = {
    'ui': (6, 4, [
        'str', 'dex', 'con', 'int', 'wis', 'cha',
        'hp', 'xp', 'gold', 'skull', 'save', 'open',
        'mage', 'priest', 'innate', 'star_full', 'star_empty', 'pin',
        'party', 'settings', 'undo', 'warning', 'check', 'search',
    ]),
}
OUT = 128


def background_mask(rgba: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """Liefert (Vordergrund-Maske, geschätzte Hintergrundfarbe)."""
    alpha = rgba[..., 3]
    if (alpha < 250).mean() > 0.05:  # echte Transparenz vorhanden
        return alpha > 24, np.array([0, 0, 0], dtype=float)
    rgb = rgba[..., :3].astype(float)
    border = np.concatenate([rgb[0], rgb[-1], rgb[:, 0], rgb[:, -1]])
    bg = np.median(border, axis=0)
    dist = np.sqrt(((rgb - bg) ** 2).sum(axis=2))
    return dist > 42, bg


def find_boxes(mask: np.ndarray, expected: int):
    """Zusammenhängende Flächen (mit Verbindung nahe beieinanderliegender Teile) als Boxen."""
    h, w = mask.shape
    size = max(3, int(min(h, w) * 0.012))
    grown = ndi.binary_dilation(mask, structure=np.ones((3, 3)), iterations=size)
    labels, n = ndi.label(grown)
    boxes = []
    for sl in ndi.find_objects(labels):
        if sl is None:
            continue
        ys, xs = sl
        area = (ys.stop - ys.start) * (xs.stop - xs.start)
        if area < 0.0008 * h * w:  # Staub
            continue
        boxes.append((xs.start, ys.start, xs.stop, ys.stop))
    return boxes


def order_boxes(boxes, rows: int, cols: int):
    """Zeilenweise sortieren: erst nach vertikalem Mittelpunkt in Zeilen gruppieren, dann nach x."""
    boxes = sorted(boxes, key=lambda b: (b[1] + b[3]) / 2)
    per_row = [boxes[i * cols:(i + 1) * cols] for i in range(rows)]
    ordered = []
    for r in per_row:
        ordered.extend(sorted(r, key=lambda b: (b[0] + b[2]) / 2))
    return ordered


def grid_boxes(w: int, h: int, cols: int, rows: int):
    cw, ch = w / cols, h / rows
    return [(int(c * cw), int(r * ch), int((c + 1) * cw), int((r + 1) * ch)) for r in range(rows) for c in range(cols)]


def cut(img: Image.Image, box, bg: np.ndarray, transparent: bool) -> Image.Image:
    x0, y0, x1, y1 = box
    pad = int(max(x1 - x0, y1 - y0) * 0.06)
    crop = img.crop((max(0, x0 - pad), max(0, y0 - pad), min(img.width, x1 + pad), min(img.height, y1 + pad))).convert('RGBA')
    a = np.array(crop, dtype=float)
    if not transparent:
        dist = np.sqrt(((a[..., :3] - bg) ** 2).sum(axis=2))
        alpha = np.clip((dist - 24) / 30, 0, 1)  # weicher Rand
        a[..., 3] = alpha * 255
    side = max(crop.size)
    canvas = Image.new('RGBA', (side, side), (0, 0, 0, 0))
    canvas.paste(Image.fromarray(a.astype('uint8'), 'RGBA'), ((side - crop.width) // 2, (side - crop.height) // 2))
    inner = int(OUT * 0.9)
    canvas = canvas.resize((inner, inner), Image.LANCZOS)
    final = Image.new('RGBA', (OUT, OUT), (0, 0, 0, 0))
    final.paste(canvas, ((OUT - inner) // 2, (OUT - inner) // 2))
    return final


def main() -> None:
    if len(sys.argv) != 3 or sys.argv[2] not in SHEETS:
        sys.exit(__doc__)
    path, kind = Path(sys.argv[1]), sys.argv[2]
    cols, rows, keys = SHEETS[kind]
    img = Image.open(path).convert('RGBA')
    rgba = np.array(img)
    mask, bg = background_mask(rgba)
    transparent = (rgba[..., 3] < 250).mean() > 0.05
    boxes = find_boxes(mask, cols * rows)
    method = 'Formerkennung'
    if len(boxes) != cols * rows:
        print(f'Achtung: {len(boxes)} Symbole erkannt, erwartet {cols * rows}. Nutze festes Raster {cols}x{rows}.')
        boxes = grid_boxes(img.width, img.height, cols, rows)
        method = 'festes Raster'
    else:
        boxes = order_boxes(boxes, rows, cols)
    out = Path('assets/icons')
    out.mkdir(parents=True, exist_ok=True)
    for key, box in zip(keys, boxes):
        cut(img, box, bg, transparent).save(out / f'{key}.png', optimize=True)
    print(f'{len(keys)} Symbole geschrieben nach {out} ({method}).')


if __name__ == '__main__':
    main()
