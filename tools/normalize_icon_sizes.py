#!/usr/bin/env python3
"""
Bringt Gegenstandssymbole auf eine einheitliche Größe (assets/icons/*.webp, 96 x 96).

Symbole aus manchen Blättern (Ringe, Armschienen, Handschuhe, Dolche, Schilde) füllen ihr Feld nur zur Hälfte und
wirken im Inventar neben Rüstungen und Schwertern winzig. Jedes Symbol, dessen längste sichtbare Kante unter
MIN_EDGE liegt, wird auf TARGET Punkte vergrößert (höchstens um den Faktor MAX_SCALE) und mittig gesetzt. Größere
bleiben unverändert, deshalb ist der Lauf wiederholbar. Nicht angefasst werden Oberflächen-, Klassen-, Zauber-,
Reiter-, Vertrauten- und Spielsymbole.

Aufruf:  python3 tools/normalize_icon_sizes.py [--dry]
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

ICONS = Path(__file__).resolve().parent.parent / 'assets' / 'icons'
SKIP = ('spell_', 'class_', 'tab_', 'wiz_', 'fam_', 'game_', 'star_', 'save', 'search', 'innate', 'skull', 'undo', 'warning',
        'open', 'xp', 'hp', 'thac0', 'str', 'dex', 'con', 'int', 'wis', 'cha', 'settings', 'mage', 'priest', 'gold_pile', 'coin')
MIN_EDGE = 78
TARGET = 84
MAX_SCALE = 1.7


def process(path: Path, dry: bool):
    im = Image.open(path).convert('RGBA')
    a = np.array(im)
    ys, xs = np.where(a[:, :, 3] > 60)
    if len(xs) < 30:
        return None
    x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    w, h = x1 - x0, y1 - y0
    edge = max(w, h)
    if edge >= MIN_EDGE:
        return None
    scale = min(TARGET / edge, MAX_SCALE)
    crop = im.crop((x0, y0, x1, y1))
    # Vormultiplizierte Deckkraft, damit beim Vergrößern keine dunklen oder hellen Säume entstehen.
    c = np.array(crop).astype(float)
    al = c[:, :, 3:4] / 255.0
    c[:, :, :3] *= al
    pre = Image.fromarray(c.astype(np.uint8), 'RGBA')
    nw, nh = max(1, round(w * scale)), max(1, round(h * scale))
    big = np.array(pre.resize((nw, nh), Image.LANCZOS)).astype(float)
    ba = big[:, :, 3:4] / 255.0
    big[:, :, :3] = np.where(ba > 0.01, big[:, :, :3] / np.maximum(ba, 0.01), 0)
    out = Image.new('RGBA', (im.width, im.height), (0, 0, 0, 0))
    out.paste(Image.fromarray(np.clip(big, 0, 255).astype(np.uint8), 'RGBA'), ((im.width - nw) // 2, (im.height - nh) // 2))
    if not dry:
        out.save(path, 'WEBP', quality=92, method=6)
    return f'{edge} → {round(edge * scale)}'


def main():
    dry = '--dry' in sys.argv
    n = 0
    for f in sorted(ICONS.glob('*.webp')):
        if f.stem.startswith(SKIP):
            continue
        r = process(f, dry)
        if r:
            n += 1
            print(f'{f.stem}: {r}')
    print(f'{n} Symbole {"würden angepasst" if dry else "angepasst"}.')


if __name__ == '__main__':
    main()
