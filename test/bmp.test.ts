import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { unzipSync } from 'fflate';
import { decodeBmp } from '../src/ui/bmp.js';

const px = (d: NonNullable<ReturnType<typeof decodeBmp>>, x: number, y: number) => [...d.rgba.subarray((y * d.width + x) * 4, (y * d.width + x) * 4 + 4)];

test('BMP-Decoder liest Porträt und Vorschaubild wie ein Referenzdecoder', () => {
  const files = unzipSync(new Uint8Array(readFileSync('test/fixtures/ipad-kapitel1.zip')));
  const get = (end: string) => Object.entries(files).find(([n]) => n.endsWith(end))![1];
  const portrait = decodeBmp(get('PORTRT0.bmp'))!;
  assert.equal(portrait.width, 54);
  assert.equal(portrait.height, 84);
  // Referenzwerte aus einem unabhängigen Decoder (Pillow)
  assert.deepEqual(px(portrait, 0, 0), [216, 225, 237, 255]);
  assert.deepEqual(px(portrait, 53, 0), [196, 223, 246, 255]);
  assert.deepEqual(px(portrait, 0, 83), [0, 0, 0, 255]);
  assert.deepEqual(px(portrait, 27, 42), [74, 36, 34, 255]);
  assert.deepEqual(px(portrait, 10, 5), [74, 64, 100, 255]);
  const shot = decodeBmp(get('BALDUR.bmp'))!;
  assert.equal(shot.width, 453);
  assert.equal(shot.height, 341);
  assert.deepEqual(px(shot, 0, 0), [44, 61, 23, 255]);
  assert.deepEqual(px(shot, 226, 170), [140, 129, 115, 255]);
  assert.deepEqual(px(shot, 10, 5), [38, 67, 26, 255]);
  const steam = unzipSync(new Uint8Array(readFileSync('test/fixtures/ee-steam.cloud')));
  const s = decodeBmp(steam['BALDUR.bmp']!)!;
  assert.equal(s.width, 170);
  assert.deepEqual(px(s, 0, 0), [39, 39, 39, 255]);
});

test('BMP-Decoder: 8 Bit mit Palette, von oben nach unten, und kaputte Eingaben', () => {
  // 2x2, 8 Bit, Palette rot/grün, Zeilen auf 4 Byte aufgefüllt, Höhe negativ = oben zuerst
  const b = new Uint8Array(14 + 40 + 8 + 8);
  const v = new DataView(b.buffer);
  b.set([0x42, 0x4d]);
  v.setUint32(2, b.length, true);
  v.setUint32(10, 14 + 40 + 8, true);
  v.setUint32(14, 40, true);
  v.setInt32(18, 2, true);
  v.setInt32(22, -2, true);
  v.setUint16(26, 1, true);
  v.setUint16(28, 8, true);
  v.setUint32(46, 2, true);
  b.set([0, 0, 255, 0, 0, 255, 0, 0], 14 + 40); // Palette (BGR0): 0 = rot, 1 = grün
  b.set([0, 1, 0, 0, 1, 0, 0, 0], 14 + 40 + 8); // Zeile 1: rot grün, Zeile 2: grün rot
  const d = decodeBmp(b)!;
  assert.deepEqual(px(d, 0, 0), [255, 0, 0, 255]);
  assert.deepEqual(px(d, 1, 0), [0, 255, 0, 255]);
  assert.deepEqual(px(d, 0, 1), [0, 255, 0, 255]);
  assert.equal(decodeBmp(new Uint8Array([1, 2, 3])), null);
  assert.equal(decodeBmp(b.subarray(0, 40)), null); // abgeschnitten
});
