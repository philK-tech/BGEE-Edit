/**
 * Karte „Figur“: hinterlegte Bilder, Körper plus Ebenen für Rüstung, Schild, Waffe und Helm, drehbar in 8 Richtungen.
 * Die Bilder liegen als WebP-Raster im Ordner sprites/ und werden erst beim Anzeigen geladen.
 */
import { h } from './dom.js';
import type { ChrFile } from '../chr.js';
import { dirFromYaw8, idleFile, layerFile, planFigure, type LayerDef, type SpriteManifest } from '../figure-layers.js';
import { card, note } from './widgets.js';

let manifestP: Promise<SpriteManifest | null> | null = null;
const images = new Map<string, Promise<HTMLImageElement | null>>();

function loadManifest(): Promise<SpriteManifest | null> {
  manifestP ??= fetch('sprites/manifest.json')
    .then((r) => (r.ok ? (r.json() as Promise<SpriteManifest>) : null))
    .catch(() => null);
  return manifestP;
}

function loadImage(file: string): Promise<HTMLImageElement | null> {
  let p = images.get(file);
  if (!p) {
    p = new Promise((resolve) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = () => resolve(null);
      im.src = 'sprites/' + file;
    });
    images.set(file, p);
  }
  return p;
}

export function figureCard(cre: ChrFile): HTMLElement {
  const canvas = h('canvas', { class: 'sprite-canvas', width: 340, height: 391 });
  const view = h('div', { class: 'figure-view' }, canvas);
  const ctx = canvas.getContext('2d');
  const info = note('');
  let yaw = 0;
  let auto = false;
  let last = -1;
  let man: SpriteManifest | null = null;
  type Part = { def: LayerDef; img: HTMLImageElement; file: string; alt: (HTMLImageElement | null)[] };
  let parts: Part[] = [];
  let bodyPart: Part | null = null;
  let idleN = 1;
  let idleI = 0;

  const draw = () => {
    if (!ctx || !man || !bodyPart) return;
    const d = dirFromYaw8(yaw);
    last = d;
    const [cw, ch] = man.cell;
    const sx = (d % 4) * cw;
    const sy = Math.floor(d / 4) * ch;
    const scale = Math.min(canvas.width / cw, canvas.height / ch);
    const dw = cw * scale;
    const dh = ch * scale;
    const dx = (canvas.width - dw) / 2;
    const dy = canvas.height - dh;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    const put = (p: Part) => {
      const img = p.alt[idleI] ?? p.img;
      const fr = p.def.frames?.[d];
      const pl = p.def.place?.[d];
      if (fr && pl) {
        // Gegenstand allein: Ausschnitt mit Maßstab und Drehung auf die Stelle am Körper setzen
        ctx.save();
        ctx.translate(dx + pl[0] * scale, dy + pl[1] * scale);
        ctx.rotate(((pl[3] ?? 0) * Math.PI) / 180);
        const k = pl[2] * scale;
        ctx.drawImage(img, fr[0], fr[1], fr[2], fr[3], (-fr[2] * k) / 2, (-fr[3] * k) / 2, fr[2] * k, fr[3] * k);
        ctx.restore();
      } else if (!p.def.frames) {
        ctx.drawImage(img, sx, sy, cw, ch, dx, dy, dw, dh);
      }
    };
    const behind = parts.filter((p) => p.def.behind?.includes(d));
    const front = parts.filter((p) => !p.def.behind?.includes(d));
    for (const p of behind) put(p);
    put(bodyPart);
    for (const p of front) put(p);
  };

  const start = async () => {
    man = await loadManifest();
    if (!man || !Object.keys(man.bodies).length) {
      info.textContent = 'Für die Figur sind noch keine Bilder hinterlegt.';
      return;
    }
    const plan = planFigure(cre, man);
    const bd = man.bodies[plan.body];
    if (!bd) return;
    const bi = bd.file ? await loadImage(bd.file) : null;
    idleN = man.idle && man.idle > 1 ? man.idle : 1;
    const mk = (def: LayerDef, file: string, img: HTMLImageElement): Part => {
      const part: Part = { def, img, file, alt: new Array(idleN).fill(null) };
      part.alt[0] = img;
      // Ruhebilder im Hintergrund nachladen; bis dahin gilt das erste Bild
      for (let n = 1; n < idleN; n++) void loadImage(idleFile(file, n)).then((im) => { part.alt[n] = im; });
      return part;
    };
    bodyPart = bi && bd.file ? mk(bd, bd.file, bi) : null;
    const ls = await Promise.all(plan.layers.map(async (k) => {
      const def = man!.layers[k]!;
      const f = layerFile(def, plan.body);
      return { def, f, img: f ? await loadImage(f) : null };
    }));
    parts = ls.flatMap((l) => (l.img && l.f ? [mk(l.def, l.f, l.img)] : []));
    info.textContent = bodyPart ? '' : 'Das Körperbild konnte nicht geladen werden.';
    draw();
  };
  void start();

  let down = false;
  let x = 0;
  view.addEventListener('pointerdown', (e) => {
    down = true;
    auto = false;
    spin.textContent = 'Drehen';
    x = e.clientX;
    view.setPointerCapture?.(e.pointerId);
  });
  view.addEventListener('pointermove', (e) => {
    if (!down) return;
    yaw += (e.clientX - x) * 0.012;
    x = e.clientX;
    if (dirFromYaw8(yaw) !== last) draw();
  });
  const up = () => (down = false);
  view.addEventListener('pointerup', up);
  view.addEventListener('pointercancel', up);
  const spin = h('button', {
    type: 'button',
    class: 'btn small',
    onclick: () => {
      auto = !auto;
      spin.textContent = auto ? 'Drehung anhalten' : 'Drehen';
    },
  }, 'Drehen');
  const front = h('button', { type: 'button', class: 'btn small', onclick: () => { yaw = 0; auto = false; spin.textContent = 'Drehen'; draw(); } }, 'Von vorn');

  let lastT = performance.now();
  const tick = (now: number) => {
    if (!canvas.isConnected && now - lastT > 2000 && last >= 0) return; // Karte wurde entfernt
    const dt = Math.min(0.1, (now - lastT) / 1000);
    lastT = now;
    if (auto && canvas.isConnected) {
      yaw += dt * 0.9;
      if (dirFromYaw8(yaw) !== last) draw();
    }
    if (idleN > 1 && canvas.isConnected && !down) {
      // Atmen im Stand: etwa 4 Bilder pro Sekunde im Kreis
      const i = Math.floor(now / 260) % idleN;
      if (i !== idleI) {
        idleI = i;
        draw();
      }
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  return card('Figur', view, h('div', { class: 'figure-tools' }, spin, front), info);
}
