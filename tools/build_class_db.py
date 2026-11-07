#!/usr/bin/env python3
"""Erzeugt src/class-db-data.ts aus klassen_bg1.json und klassen_bg2.json (Ausgabe von klassen_exportieren.py).

Aufruf:  python3 tools/build_class_db.py klassen_bg1.json klassen_bg2.json

Die Tabellen von BG:EE und BG2:EE sind bis auf die Reihenfolge einzelner Zeilen gleich. Es gilt BG2, BG1 füllt Lücken.
Überschrieben wird nur src/class-db-data.ts (der Zugriffscode liegt in src/class-db.ts).
"""
import json, re, sys

def tab(text):
    """2DA als (Spaltennamen, {Zeile: [Werte]}); '*' und '****' werden zu None."""
    lines = [l for l in text.replace('\t', ' ').split('\n')]
    lines = [l for l in lines if l.strip()]
    head = lines[2].split() if len(lines) > 2 else []
    rows = {}
    for l in lines[3:]:
        p = l.split()
        rows[p[0]] = [None if v in ('*', '****') else v for v in p[1:]]
    return head, rows

def load(path):
    d = json.load(open(path, encoding='utf-8'))
    return d['tables'], d['strings']

def intv(v, d=0):
    try:
        return int(v, 0)
    except (TypeError, ValueError):
        return d

def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    t1, s1 = load(sys.argv[1])
    t2, s2 = load(sys.argv[2])
    def get(name):
        return t2.get(name) or t1.get(name)
    strings = {**s1, **s2}
    # Klassen-IDs
    classes = {}
    for l in get('CLASS.IDS').split('\n')[1:]:
        p = l.split()
        if len(p) >= 2 and p[0].isdigit() and int(p[0]) <= 21:
            classes[int(p[0])] = p[1]
    # Kits: CRE-Wert = Halbworte vertauscht
    kits = []
    for l in get('KITLIST.2DA').split('\n')[3:]:
        p = l.split()
        if len(p) < 10 or not p[0].isdigit() or p[1] == 'RESERVE':
            continue
        if p[7].lower() == '0xffffffff':
            continue  # nicht spielbar (Grizzlybär)
        kid = int(p[9], 16)
        cre = ((kid & 0xFFFF) << 16) | (kid >> 16)
        name = strings.get(p[3], p[1])
        cls = int(p[8]) if p[8].isdigit() else 0
        kits.append([p[1], cre, name, cls, p[5] if p[5] != '*' else ''])
    # Kits einer Zeile je Kit-ID nur einmal (Doppelte wie Lathander oder Tyr)
    seen, ukits = set(), []
    for k in kits:
        if k[1] in seen:
            continue
        seen.add(k[1]); ukits.append(k)
    kits = ukits
    # Voraussetzungen je Zeile (Klasse oder Kit)
    reqs = {}
    def put(table, key, fn):
        head, rows = tab(get(table))
        for r, v in rows.items():
            reqs.setdefault(r.upper(), {})[key] = fn(v, head)
    put('CLSRCREQ.2DA', 'races', lambda v, h: ''.join('1' if x == '1' else '0' for x in v[:7]))
    put('ALIGNMNT.2DA', 'align', lambda v, h: ''.join('1' if x == '1' else '0' for x in v[:9]))
    put('ABCLASRQ.2DA', 'mins', lambda v, h: [intv(x) for x in v[:6]])
    put('DUALCLAS.2DA', 'dual', lambda v, h: ''.join('1' if x == '1' else '0' for x in v[:6]))
    put('ABDCSCRQ.2DA', 'dualFrom', lambda v, h: [intv(x) for x in v[:6]])
    put('ABDCDSRQ.2DA', 'dualTo', lambda v, h: [intv(x) for x in v[:6]])
    h, rows = tab(get('CLASWEAP.2DA'))
    weapcols = h
    for r, v in rows.items():
        reqs.setdefault(r.upper(), {})['weap'] = ''.join('1' if x == '1' else '0' for x in v)
    # Erfahrung je Klassenzeile
    h, rows = tab(get('XPLEVEL.2DA'))
    for r, v in rows.items():
        reqs.setdefault(r.upper(), {})['xp'] = [intv(x) for x in v if x is not None]
    # Klassenfähigkeiten: Zauberkennungen aus GA_-Einträgen je CLAB-Datei
    clab = {}
    for name in sorted(set(t1) | set(t2)):
        if name.startswith('CLAB') and name.endswith('.2DA'):
            _, rows = tab(get(name))
            grants = sorted({x[3:] for v in rows.values() for x in v if x and x.startswith('GA_')})
            clab[name[:-4]] = grants
    # Höchstzahl Waffensterne: je Fertigkeits-Nummer (89 bis 115) und Klassen- oder Kit-Spalte
    h, rows = tab(get('WEAPPROF.2DA'))
    cols = h[3:]
    prof = {}
    for r, v in rows.items():
        pid = intv(v[0], -1)
        if pid >= 89:
            prof[pid] = {c.upper(): intv(x) for c, x in zip(cols, v[3:])}
    out = {'prof': prof, 'classes': classes, 'kits': kits, 'weapcols': weapcols, 'req': reqs, 'clab': clab}
    body = json.dumps(out, ensure_ascii=False, separators=(',', ':'))
    open('src/class-db-data.ts', 'w', encoding='utf-8').write(
        '// Erzeugt von tools/build_class_db.py aus den Spieldateien von BG:EE und BG2:EE. Nicht von Hand ändern.\n'
        '// kits: [Zeile, Kit-Wert im Charakter, deutscher Name, Einzelklasse, CLAB-Datei]. req: Voraussetzungen je Klassen- oder Kit-Zeile\n'
        '// (races: Mensch Elf Halbelf Zwerg Halbling Gnom Halbork, align: LG LN LE NG TN NE CG CN CE, mins: St Ge Ko In We Ch,\n'
        '// dual: Kämpfer Kleriker Magier Dieb Druide Waldläufer, dualFrom/dualTo: Mindestwerte alte/neue Klasse).\n'
        f'export const CLASS_DB = {body} as const;\n')
    print(len(classes), 'Klassen,', len(kits), 'Kits,', len(reqs), 'Zeilen,', len(clab), 'CLAB-Tabellen')

main()
