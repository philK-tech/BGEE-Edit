/**
 * BMP-Bilder der Spielstände (PORTRT0.bmp ... und BALDUR.bmp) in ein Format umwandeln, das jeder Browser
 * zeigt. Manche Browser stellen BMP aus Blob-Adressen nicht oder nur teilweise dar, dann bliebe das
 * Vorschaubild leer. Der Decoder liest unkomprimierte BMP mit 1, 4, 8, 16, 24 und 32 Bit.
 */

export interface Decoded {
  width: number;
  height: number;
  /** RGBA, Zeile für Zeile von oben nach unten. */
  rgba: Uint8ClampedArray<ArrayBuffer>;
}

/** Liest ein BMP. Gibt null zurück, wenn das Format nicht unterstützt wird oder die Datei zu kurz ist. */
export function decodeBmp(data: Uint8Array): Decoded | null {
  if (data.length < 26 || data[0] !== 0x42 || data[1] !== 0x4d) return null;
  const v = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const offset = v.getUint32(10, true);
  const headerSize = v.getUint32(14, true);
  if (headerSize < 12 || data.length < 14 + headerSize) return null;
  let width: number, height: number, bpp: number, compression = 0, colors = 0;
  if (headerSize === 12) {
    width = v.getUint16(18, true);
    height = v.getUint16(20, true);
    bpp = v.getUint16(24, true);
  } else if (headerSize >= 40) {
    width = v.getInt32(18, true);
    height = v.getInt32(22, true);
    bpp = v.getUint16(28, true);
    compression = v.getUint32(30, true);
    colors = v.getUint32(46, true);
  } else return null;
  const topDown = height < 0;
  height = Math.abs(height);
  if (width <= 0 || height <= 0 || width > 16384 || height > 16384) return null;
  if (compression !== 0 && !(compression === 3 && (bpp === 16 || bpp === 32))) return null;

  const rowBytes = Math.floor((width * bpp + 31) / 32) * 4;
  if (offset + rowBytes * height > data.length) return null;

  // Palette (bis 8 Bit)
  const palette: [number, number, number][] = [];
  if (bpp <= 8) {
    const entrySize = headerSize === 12 ? 3 : 4;
    const count = colors || 1 << bpp;
    const start = 14 + headerSize;
    for (let i = 0; i < count && start + i * entrySize + 2 < data.length; i++) {
      const o = start + i * entrySize;
      palette.push([data[o + 2]!, data[o + 1]!, data[o]!]);
    }
  }
  // Bitmasken bei 16 und 32 Bit mit Kompression 3, sonst Standard
  let masks: [number, number, number, number] = bpp === 16 ? [0x7c00, 0x03e0, 0x001f, 0] : [0x00ff0000, 0x0000ff00, 0x000000ff, 0];
  if (compression === 3 && headerSize >= 52) masks = [v.getUint32(54, true), v.getUint32(58, true), v.getUint32(62, true), headerSize >= 56 ? v.getUint32(66, true) : 0];
  const pal = (i: number): [number, number, number] => palette[i] ?? [0, 0, 0];
  const scale = (val: number, mask: number): number => {
    if (!mask) return 255;
    let shift = 0;
    while (!((mask >>> shift) & 1)) shift++;
    const max = mask >>> shift;
    return Math.round((((val & mask) >>> shift) * 255) / max);
  };

  const rgba = new Uint8ClampedArray(new ArrayBuffer(width * height * 4));
  for (let y = 0; y < height; y++) {
    const row = offset + (topDown ? y : height - 1 - y) * rowBytes;
    for (let x = 0; x < width; x++) {
      const o = (y * width + x) * 4;
      let r = 0, g = 0, b = 0, a = 255;
      if (bpp === 24) {
        const p = row + x * 3;
        b = data[p]!; g = data[p + 1]!; r = data[p + 2]!;
      } else if (bpp === 32) {
        const val = v.getUint32(row + x * 4, true);
        r = scale(val, masks[0]); g = scale(val, masks[1]); b = scale(val, masks[2]);
        a = masks[3] ? scale(val, masks[3]) : 255;
      } else if (bpp === 16) {
        const val = v.getUint16(row + x * 2, true);
        r = scale(val, masks[0]); g = scale(val, masks[1]); b = scale(val, masks[2]);
      } else if (bpp === 8) {
        [r, g, b] = pal(data[row + x]!);
      } else if (bpp === 4) {
        const byte = data[row + (x >> 1)]!;
        [r, g, b] = pal(x & 1 ? byte & 15 : byte >> 4);
      } else if (bpp === 1) {
        const bit = (data[row + (x >> 3)]! >> (7 - (x & 7))) & 1;
        [r, g, b] = pal(bit);
      } else return null;
      rgba[o] = r; rgba[o + 1] = g; rgba[o + 2] = b; rgba[o + 3] = a;
    }
  }
  return { width, height, rgba };
}

/**
 * Adresse zu einem Bild. BMP wird über ein Canvas in PNG umgewandelt, damit jeder Browser es zeigt.
 * Klappt das nicht (kein Canvas, unbekanntes Format), kommt die Blob-Adresse des Originals zurück.
 */
export function imageUrl(data: Uint8Array): string {
  try {
    const bmp = decodeBmp(data);
    if (bmp && typeof document !== 'undefined') {
      const canvas = document.createElement('canvas');
      canvas.width = bmp.width;
      canvas.height = bmp.height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.putImageData(new ImageData(bmp.rgba, bmp.width, bmp.height), 0, 0);
        const url = canvas.toDataURL('image/png');
        if (url.startsWith('data:image/png')) return url;
      }
    }
  } catch {
    /* weiter mit dem Original */
  }
  return URL.createObjectURL(new Blob([data.slice()], { type: 'image/bmp' }));
}
