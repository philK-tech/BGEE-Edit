#!/usr/bin/env python3
"""Erzeugt src/spell-db-data.ts aus den Exporten von tools/zauber_exportieren.py (zauber_bg1.json, zauber_bg2.json).

Aufruf: python3 tools/build_spell_db.py zauber_bg1.json zauber_bg2.json
Es werden nur Kennung, deutscher Name, Art und Grad übernommen.
"""
import json, sys

def main():
    a = json.load(open(sys.argv[1], encoding='utf-8'))['spells']
    b = json.load(open(sys.argv[2], encoding='utf-8'))['spells']
    lines = []
    for code in sorted(set(a) | set(b)):
        v = b.get(code) or a.get(code)
        name = (v['idName'] or v['name']).replace('\t', ' ').replace('\n', ' ').strip()
        if name:
            lines.append(f"{code}\t{name}\t{v['type']}\t{v['level']}")
    open('src/spell-db-data.ts', 'w', encoding='utf-8').write(
        "/**\n * Zaubernamen aus den Spieldateien (BG:EE und BG2:EE, deutsch). Erzeugt von tools/build_spell_db.py.\n"
        " * Zeile: Kennung, Name, Art (1 Magier, 2 Priester, 4 Angeborene ...), Grad (1-basiert).\n */\n"
        "export const SPELL_DB_RAW = `" + '\n'.join(lines).replace('\\', '\\\\').replace('`', "'").replace('${', '$ {') + "`;\n")
    print(len(lines), 'Zauber')

main()
