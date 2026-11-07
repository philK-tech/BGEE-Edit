#!/usr/bin/env python3
"""Liest alle Zauber (SPL) aus einer Baldur's-Gate-EE-Installation und schreibt sie als JSON.

Aufruf:  python3 zauber_exportieren.py "<Spielordner>" [Ausgabedatei.json] [Sprachordner]

Es wird nur gelesen, im Spielordner wird nichts verändert. Benötigt nur Python 3.
Je Zauber: Kennung, Namen und Beschreibung (deutsch, aus dialog.tlk), Art, Grad, Schule, Fähigkeiten und Wirkungen.
Wirkungen als Liste: [Opcode, Ziel, Stärke, Wert1, Wert2, Dauerart, Widerstand, Dauer, Wahrscheinlichkeit von, bis,
Datei, Würfel, Seiten, Rettungswurfart, Rettungswurfmodifikator].
"""
import json, os, struct, sys, zlib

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

def parse_spl(b):
    if b[:4] != b'SPL ':
        return None
    u16 = lambda o: struct.unpack_from('<H', b, o)[0]
    u32 = lambda o: struct.unpack_from('<I', b, o)[0]
    s32 = lambda o: struct.unpack_from('<i', b, o)[0]
    res = lambda o: b[o:o + 8].split(b'\0')[0].decode('latin-1')
    sp = {
        'nameRef': u32(0x08), 'idNameRef': u32(0x0C), 'flags': u32(0x18), 'type': u16(0x1C), 'exclusion': u32(0x1E),
        'bytes24': list(b[0x24:0x28]), 'level': u32(0x34), 'icon': res(0x3A), 'descRef': u32(0x50), 'idDescRef': u32(0x54),
    }
    ab_off, ab_n, fx_off, cf_idx, cf_n = u32(0x64), u16(0x68), u32(0x6A), u16(0x6E), u16(0x70)
    def effect(o):
        return [u16(o), b[o + 2], b[o + 3], s32(o + 4), s32(o + 8), b[o + 12], b[o + 13], u32(o + 14), b[o + 18], b[o + 19],
                res(o + 20), s32(o + 28), s32(o + 32), u32(o + 36), s32(o + 40)]
    ok = lambda i: 0 <= fx_off and fx_off + (i + 1) * 48 <= len(b)
    sp['castEffects'] = [effect(fx_off + (cf_idx + i) * 48) for i in range(cf_n) if ok(cf_idx + i)]
    abil = []
    for i in range(ab_n):
        o = ab_off + i * 40
        if o + 40 > len(b):
            break
        a = {'form': u16(o), 'location': u16(o + 2), 'icon': res(o + 4), 'target': b[o + 12], 'targetCount': b[o + 13],
             'range': u16(o + 14), 'minLevel': u16(o + 16), 'castingTime': u16(o + 18), 'perDay': u16(o + 20),
             'sides': u16(o + 22), 'dice': u16(o + 24), 'enchanted': u16(o + 26), 'damageType': u16(o + 28),
             'projectile': u16(o + 38)}
        n, first = u16(o + 30), u16(o + 32)
        a['effects'] = [effect(fx_off + (first + j) * 48) for j in range(n) if ok(first + j)]
        abil.append(a)
    sp['abilities'] = abil
    return sp

def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    game = sys.argv[1]
    out = sys.argv[2] if len(sys.argv) > 2 else 'zauber.json'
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
        if t == 0x3EE:
            wanted.setdefault(loc >> 20, []).append((n.split(b'\0')[0].decode('latin-1').upper(), loc & 0x3FFF))
    spells, missing = {}, []
    for bi, lst in sorted(wanted.items()):
        p = find(game, bifs[bi]) or find(game, 'lang', lang, bifs[bi])
        if not p:
            missing.append(bifs[bi]); continue
        raw, ent = read_bif(p)
        for name, idx in lst:
            if idx not in ent:
                continue
            o, sz, _t = ent[idx]
            sp = parse_spl(raw[o:o + sz])
            if not sp:
                continue
            sp['name'] = tlk.get(sp['nameRef']); sp['idName'] = tlk.get(sp['idNameRef'])
            sp['desc'] = tlk.get(sp['descRef']); sp['idDesc'] = tlk.get(sp['idDescRef'])
            spells[name] = sp
    json.dump({'game': os.path.basename(game.rstrip('/')), 'language': lang, 'count': len(spells), 'spells': spells},
              open(out, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(f'{len(spells)} Zauber nach {out} geschrieben ({os.path.getsize(out) // 1024} KB).')
    if missing:
        print('Nicht gefundene BIF-Dateien:', ', '.join(missing))

if __name__ == '__main__':
    main()
