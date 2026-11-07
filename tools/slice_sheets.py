#!/usr/bin/env python3
"""
Schneidet Symbol-Blätter mit Gitternetz und Beschriftung (wie von Bildgeneratoren erzeugt) in Einzelbilder.

Aufruf:
  python3 tools/slice_sheets.py <ordner_mit_blaettern> [--debug ordner]
  python3 tools/slice_sheets.py <ordner> --plan <datei.jpg>=<planname> [--plan ...] [--out ordner] [--debug ordner]

Ohne --plan werden die Blätter aus icon_map.json ("sheets" und "icons") verarbeitet.
Mit --plan wird ein Blatt in Lesereihenfolge (Zeile für Zeile, links nach rechts) den Schlüsseln aus
"planned" in icon_map.json zugeordnet, unabhängig von der Spaltenzahl je Zeile.

Ablauf je Blatt:
 1. Waagerechte Gitterlinien finden (Zeilenbänder), dann je Band die senkrechten Linien (Zellen).
 2. In jeder Zelle Beschriftung (dunkle, flache Textzeilen unten) vom Symbol trennen.
 3. Hintergrund nur dort entfernen, wo er mit dem Zellrand verbunden ist (helle Symbolteile bleiben erhalten).
 4. Auf 96 x 96 verkleinern und als WebP mit Alpha speichern.

Die Zuordnung "Blatt, Zeile, Spalte" zu Schlüsseln steht in tools/icon_map.json. Blätter werden nach dem
Dateinamen ihres Inhalts benannt (siehe SHEET_NAMES in icon_map.json).
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi

OUT = 96


def groups(idx, gap=3):
    out = []
    for v in idx:
        if out and v - out[-1][-1] <= gap:
            out[-1].append(v)
        else:
            out.append([v])
    return [(g[0], g[-1]) for g in out]


def longest_run(a: np.ndarray) -> int:
    """Längste Folge von True in einem 1D-Feld."""
    if not a.any():
        return 0
    d = np.diff(np.concatenate([[0], a.astype(np.int8), [0]]))
    starts, ends = np.where(d == 1)[0], np.where(d == -1)[0]
    return int((ends - starts).max())


def detect_grid(rgb: np.ndarray):
    """Liefert Zeilen: [[(x0,y0,x1,y1), ...], ...] (Innenmaße der Zellen ohne Linien).

    Eine Gitterlinie ist eine durchgehende dunkle Linie über (fast) die ganze Breite bzw. Bandhöhe.
    Text und Symbole haben Lücken und zählen deshalb nicht."""
    lum = rgb.mean(axis=2)
    H, W = lum.shape
    dark = lum < 205
    hl = [g for g in groups([y for y in range(H) if longest_run(dark[y]) >= 0.85 * W]) if g[1] - g[0] <= 5]
    # Fehlt die äußere Linie am Bildrand, gilt der Bildrand als Grenze (manche Blätter haben nur innere Linien).
    if not hl or hl[0][0] > 12:
        hl.insert(0, (-1, -1))
    if hl[-1][1] < H - 13:
        hl.append((H, H))
    # Zu dünne Bänder sind Ausreißer (Linie mitten durch eine Beschriftung): die frühere der beiden Linien entfällt.
    cleaned = []
    for line in hl:
        if cleaned and line[0] - cleaned[-1][1] < 45 and cleaned[-1][0] != -1:
            cleaned.pop()
        cleaned.append(line)
    hl = cleaned
    rows = []
    for (a, b), (c, d) in zip(hl, hl[1:]):
        y0, y1 = b + 1, c - 1
        if y1 - y0 < 40:
            continue
        band = dark[y0:y1]
        vl = [g for g in groups([x for x in range(W) if longest_run(band[:, x]) >= 0.95 * (y1 - y0)]) if g[1] - g[0] <= 5]
        if not vl or vl[0][0] > 12:
            vl.insert(0, (-1, -1))
        if vl[-1][1] < W - 13:
            vl.append((W, W))
        cells = []
        for (e, f), (g, h) in zip(vl, vl[1:]):
            if g - f > 30:
                cells.append((f + 1, y0, g - 1, y1))
        if cells:
            rows.append(cells)
    return rows


def find_icon_box(rgb: np.ndarray, bg: np.ndarray, cut_at=None):
    """Sucht die Symbolfläche in einer Zelle und trennt die Beschriftung ab.
    Liefert (Box, Maske der Symbolflächen, Oberkante der Beschriftung oder None) oder None.
    cut_at: Zeile, ab der alles abgeschnitten wird (Beschriftung, die am Symbol klebt)."""
    h, w, _ = rgb.shape
    dist = np.sqrt(((rgb.astype(float) - bg) ** 2).sum(axis=2))
    mask = dist > 34
    mask[:3, :] = mask[-3:, :] = False
    mask[:, :3] = mask[:, -3:] = False
    grown = ndi.binary_dilation(mask, structure=np.ones((3, 3)), iterations=1)
    lab, n = ndi.label(grown)
    comps = []
    for i, sl in enumerate(ndi.find_objects(lab), start=1):
        ys, xs = sl
        area = int((lab[sl] == i).sum())
        if area >= 60:
            comps.append((i, ys.start, ys.stop, xs.start, xs.stop, area))
    if not comps:
        return None
    # Symbole liegen oben in der Zelle (Oberkante über 45 % der Höhe), die Beschriftung darunter.
    top = [c for c in comps if c[1] < 0.45 * h] or [max(comps, key=lambda c: c[5])]
    main = max(top, key=lambda c: c[5])
    keep_ids = [c[0] for c in top]
    text_top = None
    for c in comps:
        if c in top:
            continue
        overlaps_x = c[4] > main[3] - 0.1 * w and c[3] < main[4] + 0.1 * w
        if overlaps_x and c[1] < main[2] - 2:  # gehört zum Symbol (hängt vertikal an der Hauptfläche)
            keep_ids.append(c[0])
        else:
            text_top = c[1] if text_top is None else min(text_top, c[1])
    keep = np.isin(lab, keep_ids)
    if cut_at is not None:
        keep[int(cut_at):, :] = False
    ys_, xs_ = np.where(keep)
    if len(ys_) == 0:
        return None
    return (xs_.min(), ys_.min(), xs_.max() + 1, ys_.max() + 1), keep, text_top


def extract(rgb: np.ndarray, box, keep: np.ndarray, bg: np.ndarray, enclosed: bool = True, fill: bool = False) -> Image.Image:
    x0, y0, x1, y1 = box
    pad = 4
    h, w, _ = rgb.shape
    x0, y0, x1, y1 = max(0, x0 - pad), max(0, y0 - pad), min(w, x1 + pad), min(h, y1 + pad)
    crop = rgb[y0:y1, x0:x1].astype(float)
    region = keep[y0:y1, x0:x1]  # nur Pixel der Symbolflächen, Beschriftung bleibt draußen
    if fill:  # helle Steine und Perlen: Innenflächen nahe der Hintergrundfarbe gehören zum Symbol
        region = ndi.binary_fill_holes(region)
    dist = np.sqrt(((crop - bg) ** 2).sum(axis=2))
    bgish = dist < 30
    lab, n = ndi.label(bgish)
    border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    outside = np.isin(lab, list(border))
    # Eingeschlossene Hintergrundflächen (Bogeninneres, Ringe) ebenfalls entfernen, wenn sie fast exakt Hintergrund sind.
    verybg = ndi.binary_opening(dist < 12, iterations=1)
    lab2, n2 = ndi.label(verybg)
    for k in range(1, n2 + 1) if enclosed else []:
        comp = lab2 == k
        if comp.sum() > 120:
            outside |= comp
    outside = ndi.binary_dilation(outside, iterations=1)  # JPEG-Saum mit entfernen
    alpha = ((~outside) & ndi.binary_dilation(region, iterations=2)).astype(float)
    # Kleine, abgetrennte Reste (Buchstabenfetzen der Beschriftung) entfernen: nur große zusammenhängende Teile behalten.
    linked, nl = ndi.label(ndi.binary_dilation(alpha > 0.5, iterations=2))
    if nl > 1:
        areas = ndi.sum(np.ones_like(linked), linked, index=range(1, nl + 1))
        big = [i + 1 for i, a in enumerate(areas) if a >= 0.07 * areas.max()]
        alpha *= np.isin(linked, big)
    alpha = ndi.gaussian_filter(alpha, 0.7)
    alpha = np.clip((alpha - 0.15) / 0.7, 0, 1)
    solid = alpha > 0.95
    if solid.any():
        idx = ndi.distance_transform_edt(~solid, return_distances=False, return_indices=True)
        filled = crop[idx[0], idx[1]]
        crop = np.where((alpha < 0.95)[..., None], filled, crop)
    rgba = np.dstack([crop, alpha * 255]).astype('uint8')
    im = Image.fromarray(rgba, 'RGBA')
    # eng zuschneiden auf die sichtbaren Pixel
    bbox = im.getchannel('A').point(lambda v: 255 if v > 20 else 0).getbbox()
    if bbox:
        im = im.crop(bbox)
    side = max(im.size)
    canvas = Image.new('RGBA', (side, side), (0, 0, 0, 0))
    canvas.paste(im, ((side - im.width) // 2, (side - im.height) // 2))
    inner = int(OUT * 0.92)
    canvas = canvas.resize((inner, inner), Image.LANCZOS)
    final = Image.new('RGBA', (OUT, OUT), (0, 0, 0, 0))
    final.paste(canvas, ((OUT - inner) // 2, (OUT - inner) // 2))
    return final


def slice_sheet(path: Path, enclosed: bool = True, fill: bool = False, no_fill=(), no_cut: bool = False):
    """Gibt {(zeile, spalte): Bild} zurück."""
    rgb = np.array(Image.open(path).convert('RGB'))
    bg = np.median(rgb.reshape(-1, 3), axis=0)
    result = {}
    grid = detect_grid(rgb)
    # Erster Durchlauf: Oberkante der Beschriftung je Zelle (nur wo sie getrennt vom Symbol steht).
    tops = []
    depths = []
    for cells in grid:
        row = []
        for (x0, y0, x1, y1) in cells:
            f = find_icon_box(rgb[y0:y1, x0:x1], bg)
            t = f[2] if f else None
            row.append(t)
            if t is not None:
                depths.append((y1 - y0) - t)
        tops.append(row)
    sheet_depth = float(np.median(depths)) if depths else None  # typische Höhe der Beschriftung von unten
    for r, cells in enumerate(grid):
        known = [t for t in tops[r] if t is not None]
        median = float(np.median(known)) if known else None
        for c, (x0, y0, x1, y1) in enumerate(cells):
            cell = rgb[y0:y1, x0:x1]
            cands = [t for t in (tops[r][c], median) if t is not None]
            if not cands and sheet_depth is not None:
                cands = [(y1 - y0) - sheet_depth]
            cut = (min(cands) - 3) if cands and not no_cut else None
            found = find_icon_box(cell, bg, cut_at=cut)
            if found:
                result[(r, c)] = extract(cell, found[0], found[1], bg, enclosed, fill and [r, c] not in [list(x) for x in no_fill])
    return result


def option_values(name: str):
    return [sys.argv[i + 1] for i, a in enumerate(sys.argv[:-1]) if a == name]


def save_debug(debug: Path, name: str, cells: dict) -> None:
    dims = {}
    for (r, c) in cells:
        dims[r] = max(dims.get(r, 0), c + 1)
    cols, rows = max(dims.values()), len(dims)
    sheet_img = Image.new('RGBA', (cols * (OUT + 8), rows * (OUT + 22)), (60, 60, 60, 255))
    d = ImageDraw.Draw(sheet_img)
    for (r, c), im in cells.items():
        x, y = c * (OUT + 8), r * (OUT + 22)
        sheet_img.alpha_composite(im, (x + 4, y + 2))
        d.text((x + 6, y + OUT + 4), f'{r},{c}', fill=(255, 255, 255, 255))
    sheet_img.convert('RGB').save(debug / f'{name}.png')


def main() -> None:
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    src = Path(sys.argv[1])
    mapping = json.loads((Path(__file__).parent / 'icon_map.json').read_text(encoding='utf8'))
    out = Path((option_values('--out') or ['assets/icons'])[0])
    out.mkdir(parents=True, exist_ok=True)
    debug = Path(option_values('--debug')[0]) if option_values('--debug') else None
    if debug:
        debug.mkdir(parents=True, exist_ok=True)

    plans = option_values('--plan')
    if plans:
        for spec in plans:
            fname, plan = spec.split('=', 1)
            keys = mapping['planned'][plan]
            path = Path(fname) if Path(fname).exists() else src / fname
            cells = slice_sheet(path, plan not in mapping.get('keepEnclosed', []), plan in mapping.get('fillHoles', []), mapping.get('noFillCells', {}).get(plan, []), plan in mapping.get('noCut', []))
            ordered = [cells[k] for k in sorted(cells)]  # (Zeile, Spalte) aufsteigend = Lesereihenfolge
            if debug:
                save_debug(debug, plan, cells)
            if len(ordered) != len(keys):
                print(f'Achtung {plan}: {len(ordered)} Symbole erkannt, geplant {len(keys)}. Zuordnung nach Reihenfolge, bitte im Debug-Bild prüfen.')
            for key, im in zip(keys, ordered):
                im.save(out / f'{key}.webp', 'WEBP', quality=88, method=6)
            print(f'{plan}: {min(len(ordered), len(keys))} Symbole nach {out} geschrieben.')
        return

    names = mapping['sheets']  # Dateiname (Teil) -> Blattname
    sheets = {}
    for f in sorted(src.glob('*.jpg')) + sorted(src.glob('*.png')):
        for part, name in names.items():
            if part in f.name:
                sheets[name] = slice_sheet(f, name not in mapping.get('keepEnclosed', []), name in mapping.get('fillHoles', []), mapping.get('noFillCells', {}).get(name, []), name in mapping.get('noCut', []))
                dims = {}
                for (r, c) in sheets[name]:
                    dims[r] = max(dims.get(r, 0), c + 1)
                print(f'{name}: {len(sheets[name])} Symbole, Spalten je Zeile {list(dims.values())}')
                if debug:
                    save_debug(debug, name, sheets[name])
    written = 0
    missing = []
    for key, (sheet, r, c) in mapping['icons'].items():
        im = sheets.get(sheet, {}).get((r, c))
        if im is None:
            missing.append(key)
            continue
        im.save(out / f'{key}.webp', 'WEBP', quality=88, method=6)
        written += 1
    print(f'{written} Symbole nach {out} geschrieben.' + (f' Fehlend: {missing}' if missing else ''))


if __name__ == '__main__':
    main()
