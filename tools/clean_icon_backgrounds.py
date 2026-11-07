#!/usr/bin/env python3
"""
Entfernt den schwach deckenden Hintergrundkasten aus Gegenstandssymbolen (assets/icons/*.webp, ohne spell_, class_, tab_).

Beim Ausschneiden mancher Blätter (Schmuck, Armschienen, Stäbe, Schriftrollen …) blieb um das Motiv ein Rechteck aus dem
Blatthintergrund mit geringer Deckkraft stehen (Alpha etwa 8 bis 50). Im Editor zeichnet es einen hellen oder grauen
Kasten um den Gegenstand, der sich von den freigestellten Symbolen unterscheidet.

Erkennung: Ein Symbol hat einen Kasten, wenn sehr viele Bildpunkte fast denselben kleinen Alpha-Wert (1 bis 120) haben.
Bildpunkte bis knapp über diesem Wert werden transparent, außer sie liegen unmittelbar am Motiv (Kantenglättung).
Lässt sich beliebig oft wiederholen: gesäuberte Symbole haben kein Plateau mehr und bleiben unverändert.

Aufruf:  python3 tools/clean_icon_backgrounds.py [--dry]
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as ndi

ICONS = Path(__file__).resolve().parent.parent / 'assets' / 'icons'
SKIP = ('spell_', 'class_', 'tab_', 'wiz_')


def plateau(alpha: np.ndarray):
    h = np.bincount(alpha.ravel(), minlength=256)
    k = int(np.argmax(h[1:161])) + 1
    band = int(h[max(1, k - 8) : k + 9].sum())
    # Spitzenwert 1 sind nur Reste der Freistellung, kein Kasten
    return (k, band) if band > 1200 or (band > 1000 and k > 10) else None


def clean(path: Path, dry: bool):
    im = Image.open(path).convert('RGBA')
    a = np.array(im)
    alpha = a[:, :, 3].astype(int)
    p = plateau(alpha)
    if p is None:
        return None
    k, _ = p
    limit = k + 10
    solid = alpha > limit + 40
    # Das Motiv besteht aus den größeren zusammenhängenden Flächen (leicht aufgeweitet, damit ein Handschuhpaar oder ein
    # Edelstein am Ring dazugehört). Kleine Reste und die gepunktete Kante des Kastens liegen außerhalb und fallen weg.
    grown = ndi.binary_dilation(solid, iterations=4)
    lab, n = ndi.label(grown)
    if n:
        sizes = ndi.sum(grown, lab, range(1, n + 1))
        keep = np.isin(lab, [i + 1 for i, sz in enumerate(sizes) if sz >= 0.05 * sizes.max()])
    else:
        keep = grown
    keep = ndi.binary_dilation(keep, iterations=1)
    near = ndi.binary_dilation(solid, iterations=2) & keep
    kill = ((alpha <= limit) & ~near) | ~keep
    a[:, :, 3] = np.where(kill, 0, a[:, :, 3])
    if not dry:
        Image.fromarray(a, 'RGBA').save(path, 'WEBP', quality=92, method=6)
    return f'Plateau {k}, {int(kill.sum())} Bildpunkte entfernt'


def main():
    dry = '--dry' in sys.argv
    n = 0
    for f in sorted(ICONS.glob('*.webp')):
        if f.stem.startswith(SKIP):
            continue
        r = clean(f, dry)
        if r:
            n += 1
            print(f'{f.stem}: {r}')
    print(f'{n} Symbole {"würden bereinigt" if dry else "bereinigt"}.')


if __name__ == '__main__':
    main()
