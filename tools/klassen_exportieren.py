#!/usr/bin/env python3
"""Liest die Klassen-, Kit- und Regeltabellen (2DA und IDS) aus einer Baldur's-Gate-EE-Installation und schreibt sie als JSON.

Aufruf:  python3 klassen_exportieren.py "<Spielordner>" [Ausgabedatei.json] [Sprachordner]

Es wird nur gelesen, im Spielordner wird nichts verändert. Benötigt nur Python 3.
Ausgegeben werden die Tabellen für Klassen, Kits, Rassen, Gesinnungen, Attributsvoraussetzungen, Dual-Class,
Waffenfertigkeiten, Erfahrung, Trefferpunkte, Rettungswürfe, Zauberplätze und Klassenfähigkeiten (CLAB), dazu die
Texte der Kits aus dialog.tlk. Dateien im Ordner override ersetzen die aus den BIF-Archiven, wie im Spiel.
Mit dem Zusatz --alle (als letztes Argument) werden alle 2DA-Tabellen ausgegeben.
"""
import json, os, re, struct, sys, zlib

PATTERNS = [
    r'KITLIST', r'CLASWEAP', r'CLASISKL', r'CLSRCREQ', r'ABCLASRQ', r'ABCLSMOD', r'ABRACEAD', r'ALIGNMNT', r'DUALCLAS',
    r'MULTICLS', r'MCLASS', r'CLASSES', r'CLASTEXT', r'RACES', r'RACETEXT', r'HPCLASS', r'HPCONBON', r'HPPROF', r'THAC0',
    r'XPLEVEL', r'XPBONUS', r'LVLMOD', r'SAVE\w*', r'SKILL\w*', r'MXSPL\w*', r'CLAB\w*', r'WEAPPROF', r'PROFS\w*',
    r'WSPECIAL', r'BONUSCLS', r'MGSRCREQ', r'KITNAMES', r'ABDCSCRQ', r'ABDCDSRQ', r'MAGESCH\w*', r'SPLPROT',
    r'SPLSLOTS', r'CLASSLVL', r'LUABBR', r'NUMCLS?', r'SPELLS\w*', r'DUAL\w*',
]
IDS_NAMES = {'CLASS', 'KIT', 'RACE', 'ALIGNMNT', 'ALIGNMEN', 'GENDER', 'STATS', 'SUBRACE', 'EA'}

def find(base, *parts):
    cur = base
    for part in [p for x in parts for p in x.replace('\\', '/').split('/') if p]:
        try:
            names = os.listdir(cur)
        except OSError:
            return None
        hit = next((n for n in names if n.lower() == part.lower()), None)
        if hit is None:
            return None
        cur = os.path.join(cur, hit)
    return cur

class Tlk:
    def __init__(self, path):
        self.d = open(path, 'rb').read()
        self.count, self.off = struct.unpack_from('<II', self.d, 10)
    def get(self, ref):
        if ref < 0 or ref >= self.count:
            return ''
        _fl, _snd, _vol, _pit, o, l = struct.unpack_from('<H8sIIII', self.d, 18 + ref * 26)
        return self.d[self.off + o:self.off + o + l].decode('utf-8', 'replace')

def read_bif(path):
    raw = open(path, 'rb').read()
    if raw[:4] == b'BIFC':
        total = struct.unpack_from('<I', raw, 8)[0]
        out, p = bytearray(), 16
        while p + 8 <= len(raw) and len(out) < total:
            usz, csz = struct.unpack_from('<II', raw, p)
            out += zlib.decompress(raw[p + 8:p + 8 + csz]); p += 8 + csz
        raw = bytes(out)
    if raw[:4] != b'BIFF':
        raise ValueError('keine BIF-Datei')
    nfiles, _ntil, off = struct.unpack_from('<III', raw, 8)
    entries = {}
    for i in range(nfiles):
        loc, o, sz, typ, _ = struct.unpack_from('<IIIHH', raw, off + i * 16)
        entries[loc & 0x3FFF] = (o, sz, typ)
    return raw, entries

def text_of(b):
    if b[:2] == b'\xff\xff':
        return None  # verschlüsselte IDS-Datei des klassischen Spiels, in der EE nicht üblich
    return b.decode('utf-8', 'replace').replace('\r\n', '\n').replace('\r', '\n')

def main():
    args = [a for a in sys.argv[1:] if a != '--alle']
    everything = '--alle' in sys.argv
    if not args:
        sys.exit(__doc__)
    game = args[0]
    out = args[1] if len(args) > 1 else 'klassen.json'
    lang = args[2] if len(args) > 2 else 'de_DE'
    key_path = find(game, 'chitin.key')
    tlk_path = find(game, 'lang', lang, 'dialog.tlk') or find(game, 'dialog.tlk')
    if not key_path or not tlk_path:
        sys.exit(f'chitin.key oder dialog.tlk nicht gefunden (key: {key_path}, tlk: {tlk_path})')
    tlk = Tlk(tlk_path)
    k = open(key_path, 'rb').read()
    nb, nr, ob, orr = struct.unpack_from('<IIII', k, 8)
    bifs = []
    for i in range(nb):
        _ln, no, nl, _loc = struct.unpack_from('<IIHH', k, ob + i * 12)
        bifs.append(k[no:no + nl].split(b'\0')[0].decode('latin-1'))
    pat = re.compile('^(' + '|'.join(PATTERNS) + ')$', re.I)
    wanted = {}
    for i in range(nr):
        n, t, loc = struct.unpack_from('<8sHI', k, orr + i * 14)
        name = n.split(b'\0')[0].decode('latin-1').upper()
        if t == 0x3F4 and (everything or pat.match(name)):
            wanted.setdefault(loc >> 20, []).append((name, '2DA', loc & 0x3FFF))
        elif t == 0x3F0 and name in IDS_NAMES:
            wanted.setdefault(loc >> 20, []).append((name, 'IDS', loc & 0x3FFF))
    tables, missing = {}, []
    for bi, lst in sorted(wanted.items()):
        p = find(game, bifs[bi]) or find(game, 'lang', lang, bifs[bi])
        if not p:
            missing.append(bifs[bi]); continue
        raw, ent = read_bif(p)
        for name, kind, idx in lst:
            if idx not in ent:
                continue
            o, sz, _t = ent[idx]
            txt = text_of(raw[o:o + sz])
            if txt is None:
                missing.append(f'{name}.{kind} (verschlüsselt)'); continue
            tables[f'{name}.{kind}'] = txt
    # Dateien im Override-Ordner haben Vorrang
    ov = find(game, 'override')
    if ov:
        for fn in os.listdir(ov):
            stem, ext = os.path.splitext(fn)
            ext = ext.upper().lstrip('.')
            name = stem.upper()
            if (ext == '2DA' and (everything or pat.match(name))) or (ext == 'IDS' and name in IDS_NAMES):
                txt = text_of(open(os.path.join(ov, fn), 'rb').read())
                if txt is not None:
                    tables[f'{name}.{ext}'] = txt
    # Texte der Kits und Klassen aus dialog.tlk (alle ganzen Zahlen in KITLIST, CLASTEXT, RACETEXT)
    strings = {}
    for tname in ('KITLIST.2DA', 'CLASTEXT.2DA', 'RACETEXT.2DA', 'CLASSES.2DA'):
        for line in tables.get(tname, '').split('\n')[3:]:
            for cell in line.split():
                if cell.isdigit() and 0 < int(cell) < tlk.count:
                    strings.setdefault(cell, tlk.get(int(cell)))
    json.dump({'game': os.path.basename(game.rstrip('/')), 'language': lang, 'count': len(tables), 'tables': tables, 'strings': strings},
              open(out, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(f'{len(tables)} Tabellen und {len(strings)} Texte nach {out} geschrieben ({os.path.getsize(out) // 1024} KB).')
    if missing:
        print('Nicht gefunden oder nicht lesbar:', ', '.join(missing))

if __name__ == '__main__':
    main()
