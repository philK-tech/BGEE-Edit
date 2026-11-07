#!/usr/bin/env python3
"""Liest alle Gegenstände (ITM) aus einer Baldur's-Gate-EE-Installation und schreibt sie als JSON.

Aufruf:  python3 items_exportieren.py "<Spielordner>" [Ausgabedatei.json] [Sprachordner]
Beispiel: python3 items_exportieren.py "$HOME/Library/Application Support/Steam/steamapps/common/Baldur's Gate Enhanced Edition" bg1.json de_DE

Es wird nur gelesen, im Spielordner wird nichts verändert. Benötigt nur Python 3.
"""
import json, os, struct, sys, zlib

def find(base, *parts):
    """Pfad ohne Rücksicht auf Groß-/Kleinschreibung und Schrägstrich-Art auflösen."""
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
    if raw[:4] == b'BIFC':  # komprimierte Variante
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

def parse_itm(b):
    if b[:4] != b'ITM ':
        return None
    u16 = lambda o: struct.unpack_from('<H', b, o)[0]
    u32 = lambda o: struct.unpack_from('<I', b, o)[0]
    s32 = lambda o: struct.unpack_from('<i', b, o)[0]
    res = lambda o: b[o:o + 8].split(b'\0')[0].decode('latin-1')
    it = {
        'version': b[4:8].decode('latin-1').strip(),
        'nameRef': u32(0x08), 'idNameRef': u32(0x0C), 'replacement': res(0x10),
        'flags': u32(0x18), 'type': u16(0x1C), 'usability': u32(0x1E), 'animation': b[0x22:0x24].split(b'\0')[0].decode('latin-1'),
        'minLevel': u16(0x24), 'minStr': u16(0x26), 'minStrBonus': b[0x28],
        'kit1': b[0x29], 'minInt': b[0x2A], 'kit2': b[0x2B], 'minDex': b[0x2C], 'kit3': b[0x2D],
        'minWis': b[0x2E], 'kit4': b[0x2F], 'minCon': b[0x30], 'proficiency': b[0x31], 'minCha': u16(0x32),
        'value': u32(0x34), 'maxStack': u16(0x38), 'icon': res(0x3A), 'lore': u16(0x42), 'groundIcon': res(0x44),
        'weight': u32(0x4C), 'descRef': u32(0x50), 'idDescRef': u32(0x54), 'descIcon': res(0x58), 'enchant': s32(0x60),
    }
    ab_off, ab_n, fx_off, eq_idx, eq_n = u32(0x64), u16(0x68), u32(0x6A), u16(0x6E), u16(0x70)
    def effect(o):
        return {'op': u16(o), 'target': b[o + 2], 'power': b[o + 3], 'p1': s32(o + 4), 'p2': s32(o + 8), 'timing': b[o + 12],
                'res': b[o + 13], 'dur': u32(o + 14), 'prob': [b[o + 18], b[o + 19]], 'file': res(o + 20),
                'dice': s32(o + 28), 'sides': s32(o + 32), 'save': u32(o + 36), 'saveBonus': s32(o + 40), 'special': u32(o + 44)}
    it['equipEffects'] = [effect(fx_off + (eq_idx + i) * 48) for i in range(eq_n) if fx_off + (eq_idx + i + 1) * 48 <= len(b)]
    abil = []
    for i in range(ab_n):
        o = ab_off + i * 56
        if o + 56 > len(b):
            break
        a = {'attack': b[o], 'idRequired': b[o + 1], 'location': b[o + 2], 'altSides': b[o + 3], 'icon': res(o + 4),
             'target': b[o + 0xC], 'targetCount': b[o + 0xD], 'range': u16(o + 0xE), 'launcher': b[o + 0x10],
             'altDice': b[o + 0x11], 'speed': b[o + 0x12], 'altBonus': b[o + 0x13], 'thac0': struct.unpack_from('<h', b, o + 0x14)[0],
             'sides': b[o + 0x16], 'school': b[o + 0x17], 'dice': b[o + 0x18], 'secondary': b[o + 0x19],
             'bonus': struct.unpack_from('<h', b, o + 0x1A)[0], 'damageType': u16(o + 0x1C), 'charges': u16(o + 0x22),
             'depletion': u16(o + 0x24), 'flags': u32(o + 0x26), 'projectile': u16(o + 0x2A)}
        n, first = u16(o + 0x1E), u16(o + 0x20)
        a['effects'] = [effect(fx_off + (first + j) * 48) for j in range(n) if fx_off + (first + j + 1) * 48 <= len(b)]
        abil.append(a)
    it['abilities'] = abil
    return it

def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    game = sys.argv[1]
    out = sys.argv[2] if len(sys.argv) > 2 else 'items.json'
    lang = sys.argv[3] if len(sys.argv) > 3 else 'de_DE'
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
    wanted = {}
    for i in range(nr):
        n, t, loc = struct.unpack_from('<8sHI', k, orr + i * 14)
        if t == 0x3ED:
            wanted.setdefault(loc >> 20, []).append((n.split(b'\0')[0].decode('latin-1').upper(), loc & 0x3FFF))
    items, missing = {}, []
    for bi, lst in sorted(wanted.items()):
        p = find(game, bifs[bi]) or find(game, 'lang', lang, bifs[bi])
        if not p:
            missing.append(bifs[bi]); continue
        raw, ent = read_bif(p)
        for name, idx in lst:
            if idx not in ent:
                continue
            o, sz, _t = ent[idx]
            it = parse_itm(raw[o:o + sz])
            if not it:
                continue
            it['name'] = tlk.get(it['nameRef']); it['idName'] = tlk.get(it['idNameRef'])
            it['desc'] = tlk.get(it['descRef']); it['idDesc'] = tlk.get(it['idDescRef'])
            items[name] = it
    json.dump({'game': os.path.basename(game.rstrip('/')), 'language': lang, 'count': len(items), 'items': items},
              open(out, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(f'{len(items)} Gegenstände nach {out} geschrieben ({os.path.getsize(out) // 1024} KB).')
    if missing:
        print('Nicht gefundene BIF-Dateien:', ', '.join(missing))

if __name__ == '__main__':
    main()
