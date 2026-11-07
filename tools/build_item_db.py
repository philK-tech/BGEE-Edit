#!/usr/bin/env python3
"""Erzeugt src/item-db-data.ts aus den beiden Exporten von tools/items_exportieren.py (bg1.json, bg2.json).

Aufruf: python3 tools/build_item_db.py bg1.json bg2.json
Die Exporte selbst gehören nicht ins Repository (Spieldaten, mehrere MB). Das Ergebnis (src/item-db-data.ts) enthält je Gegenstand nur Code,
Spiel, Art, deutschen Namen, Verzauberung, Stapelgröße und Verwendbarkeit.
"""
import json, re, sys

def clean(s: str) -> str:
    s = (s or '').replace('\t', ' ').replace('\n', ' ').strip()
    m = re.match(r'^\+(\d+)\s+(.+)$', s)  # "+2 Langschwert" -> "Langschwert +2"
    return f'{m.group(2)} +{m.group(1)}' if m else s

# Wirkungen, die der Editor liest (nur Ausrüstungseffekte auf den Träger): Rüstungsklasse, Attribute, Trefferpunkte,
# Widerstände, Rettungswürfe, Zauberplätze, Immunität, Magieresistenz, ETW0 und Schaden.
FX_OPS = {0, 6, 167, 10, 15, 18, 19, 27, 28, 29, 30, 31, 33, 34, 35, 36, 37, 42, 44, 45, 49, 54, 62, 73, 83, 86, 87, 88, 89, 90, 91, 92, 97, 98, 101, 120, 126, 166, 169, 173}

def row(code, v, games):
    name = clean(v['idName'] or v['name'])
    fx = ';'.join(f"{e['op']}:{e['p1']}:{e['p2']}" for e in v['equipEffects'] if e['op'] in FX_OPS and e['target'] == 1)
    # Angriffsfähigkeiten (Nahkampf 1, Fernkampf 2, Geschoss 4): Würfelseiten, Würfel, Schadensbonus, ETW0-Bonus, Schadensart
    atk = next((a for a in v['abilities'] if a['attack'] in (1, 2, 4)), None)
    ab = '' if not atk else '/'.join(str(atk[k]) for k in ('attack', 'sides', 'dice', 'bonus', 'thac0', 'damageType'))
    # Benutzbare Fähigkeiten (Magie 3): Ladungen/Aufladeart
    def spell(a):
        e = next((e for e in a['effects'] if e['op'] in (146, 148) and e['file']), None)
        return e['file'].upper() if e else ''
    use = ';'.join(f"{a['charges']}/{a['depletion']}/{a['flags']}/{spell(a)}" for a in v['abilities'] if a['attack'] == 3)
    req = ','.join(str(v[k]) for k in ('minLevel', 'minStr', 'minInt', 'minDex', 'minWis', 'minCon', 'minCha'))
    return [code, games, str(v['type']), name, str(v['enchant']), str(v['maxStack']), str(v['usability']), str(v['flags']), fx, ab, use, req,
            ','.join(str(v[k]) for k in ('kit1', 'kit2', 'kit3', 'kit4'))]

def main():
    b1 = json.load(open(sys.argv[1], encoding='utf-8'))['items']
    b2 = json.load(open(sys.argv[2], encoding='utf-8'))['items']
    out = []
    for code in sorted(set(b1) | set(b2)):
        a, b = b1.get(code), b2.get(code)
        if a and b:
            ra, rb = row(code, a, '1'), row(code, b, '2')
            if ra[2:] == rb[2:]:
                out.append(row(code, a, '12'))
            else:
                out += [ra, rb]
        else:
            out.append(row(code, a or b, '1' if a else '2'))
    body = '\n'.join('\t'.join(r) for r in out)
    open('src/item-db-data.ts', 'w', encoding='utf-8').write(
        "/**\n * Gegenstandsdaten aus den Spieldateien (BG:EE und BG2:EE): Spiele, Art (ITM-Typ), deutscher Name, Verzauberung,\n"
        " * Stapelgröße, Verwendbarkeit und Flags. Erzeugt von tools/build_item_db.py aus den Exporten von items_exportieren.py.\n"
        " * Zeile: Code, Spiele (1, 2 oder 12), Art, Name, Verzauberung, Stapel, Verwendbarkeit, Flags (getrennt durch Tabulator).\n */\n"
        "export const ITEM_DB_RAW = `" + body.replace('\\', '\\\\').replace('`', "'").replace('${', '$ {') + "`;\n")
    print(len(out), 'Zeilen')

main()
