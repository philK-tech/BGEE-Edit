#!/usr/bin/env python3
"""
Macht die hellen Innenflächen von Ringen und Ketten transparent (assets/icons/ring*.webp, necklace.webp).

Beim Freistellen blieb das Loch im Ring (der Blatthintergrund darin) als weiße, deckende Fläche stehen. Auf dunklem
Grund wie im Inventar fällt es auf. Erkannt wird die größte helle, kaum farbige Fläche (Kante mindestens 150 Bildpunkte
groß); der Rand wird um einen Punkt aufgeweitet, damit kein heller Saum bleibt. Wiederholbar.

Aufruf:  python3 tools/clean_ring_holes.py [--dry]
"""
import re
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as ndi

ICONS = Path(__file__).resolve().parent.parent / 'assets' / 'icons'
PATTERN = re.compile(r'^(ring(_bronze|_silver)?|necklace)$')


def clean(path: Path, dry: bool):
    a = np.array(Image.open(path).convert('RGBA'))
    rgb = a[:, :, :3].astype(int)
    al = a[:, :, 3]
    mn, mx = rgb.min(axis=2), rgb.max(axis=2)
    light = (al > 200) & (mn >= 200) & ((mx - mn) <= 40)
    lab, k = ndi.label(light)
    if not k:
        return None
    sizes = ndi.sum(light, lab, range(1, k + 1))
    i = int(np.argmax(sizes)) + 1
    if sizes[i - 1] < 150:
        return None
    hole = ndi.binary_dilation(lab == i, iterations=1)
    a[hole, 3] = 0
    if not dry:
        Image.fromarray(a, 'RGBA').save(path, 'WEBP', quality=92, method=6)
    return f'{int(sizes[i - 1])} Bildpunkte transparent'


def main():
    dry = '--dry' in sys.argv
    n = 0
    for f in sorted(ICONS.glob('*.webp')):
        if PATTERN.match(f.stem):
            r = clean(f, dry)
            if r:
                n += 1
                print(f'{f.stem}: {r}')
    print(f'{n} Symbole {"würden bereinigt" if dry else "bereinigt"}.')


if __name__ == '__main__':
    main()
