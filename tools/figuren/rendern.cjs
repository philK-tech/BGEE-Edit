/**
 * Figurenbilder aus 3D-Modellen rendern (nur zur Pflege der Bilder, nicht für den Betrieb des Editors).
 * Liest tools/figuren/config.json, rendert je Körper den Körper und jeden Gegenstand als eigene Ebene aus 8 Richtungen
 * (Süd, Südwest, West, Nordwest, Nord, Nordost, Ost, Südost) und schreibt WebP-Raster und manifest.json nach assets/sprites/.
 *
 *   node tools/figuren/rendern.cjs [körper,körper,...]      (ohne Angabe: alle Körper)
 *
 * Benötigt: npm install --no-save three playwright, Python 3 mit Pillow, und einen Chromium für Playwright.
 * Die Gegenstände werden je Körper an die Hände und den Kopf gesetzt; der Körper verdeckt sie dabei (Tiefenvergleich),
 * deshalb gibt es keine Reihenfolge je Richtung im Manifest.
 */
const fs = require('fs'), path = require('path'), http = require('http'), { execFileSync } = require('child_process');
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/npm-tools/node_modules/playwright')); }
const root = path.join(__dirname, '..', '..');
const cfg = JSON.parse(fs.readFileSync(process.env.FIG_CONFIG || path.join(__dirname, 'config.json'), 'utf8'));
const only = process.argv[2] ? process.argv[2].split(',') : Object.keys(cfg.bodies);
const out = path.join(root, 'assets', 'sprites');
const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'figuren-'));
fs.mkdirSync(out, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.glb': 'model/gltf-binary' };
const srv = http.createServer((q, r) => {
  let u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') u = '/tools/figuren/rig.html';
  fs.readFile(path.join(root, u), (e, d) => { if (e) { r.statusCode = 404; r.end(); } else { r.setHeader('Content-Type', types[path.extname(u)] || 'application/octet-stream'); r.end(d); } });
}).listen(8783);
(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const files = {};
  const F = (cfg.idle && cfg.idle.frames) || 1; // Leerlauf: Anzahl Bilder je Blickrichtung (Phase 0, 2π/F, ...)
  for (const name of only) for (let fi = 0; fi < F; fi++) {
    const page = await browser.newPage({ viewport: { width: cfg.cell[0] * 4, height: cfg.cell[1] * 2 } });
    page.on('pageerror', (e) => console.log('Fehler:', e.message));
    await page.addInitScript((c) => { window.CFG = c; }, { cell: cfg.cell, half: cfg.half, body: cfg.bodies[name], items: cfg.items, pose: cfg.pose, phase: F > 1 ? (fi * 2 * Math.PI) / F : undefined });
    await page.goto('http://localhost:8783/');
    await page.waitForFunction('window.done', null, { timeout: 240000 });
    const o = await page.evaluate('window.OUT');
    for (const [k, v] of Object.entries(o)) {
      if (k === 'combo') { if (fi === 0) fs.writeFileSync(path.join(tmp, `vorschau_${name}.png`), Buffer.from(v.split(',')[1], 'base64')); continue; }
      const f = path.join(tmp, `${k === 'body' ? 'body' : 'layer'}_${name}_${k}_${fi}.png`);
      fs.writeFileSync(f, Buffer.from(v.split(',')[1], 'base64'));
      files[`${name}:${k}:${fi}`] = f;
    }
    await page.close();
    console.log('gerendert:', name, F > 1 ? `Bild ${fi + 1}/${F}` : '');
  }
  await browser.close(); srv.close();
  // PNG nach WebP und Manifest
  const mp = path.join(out, 'manifest.json');
  const man = fs.existsSync(mp) ? JSON.parse(fs.readFileSync(mp, 'utf8')) : { bodies: {}, layers: {} };
  man.cell = cfg.cell;
  if (F > 1) man.idle = F; else delete man.idle;
  const jobs = [];
  for (const [id, f] of Object.entries(files)) {
    const [name, k, fiS] = id.split(':');
    const sfx = Number(fiS) > 0 ? `_i${fiS}` : '';
    if (sfx) { jobs.push([f, k === 'body' ? `body_${name}${sfx}.webp` : `layer_${k}_${name}${sfx}.webp`]); continue; }
    if (k === 'body') { jobs.push([f, `body_${name}.webp`]); man.bodies[name] = { file: `body_${name}.webp` }; }
    else {
      const wf = `layer_${k}_${name}.webp`;
      jobs.push([f, wf]);
      man.layers[k] = man.layers[k] || {};
      delete man.layers[k].file;
      man.layers[k].byBody = Object.assign(man.layers[k].byBody || {}, { [name]: wf });
    }
  }
  fs.writeFileSync(path.join(tmp, 'jobs.json'), JSON.stringify(jobs.map(([a, b]) => [a, path.join(out, b)])));
  execFileSync('python3', ['-c', `import json
from PIL import Image
for a,b in json.load(open(${JSON.stringify(path.join(tmp, 'jobs.json'))})):
    Image.open(a).convert('RGBA').save(b,'WEBP',quality=90,method=6,exact=True)`]);
  fs.writeFileSync(mp, JSON.stringify(man, null, 1));
  const prev = fs.readdirSync(tmp).filter((x) => x.startsWith('vorschau_'));
  console.log('Fertig. Vorschauen (Körper mit Ausrüstung):', prev.map((x) => path.join(tmp, x)).join(' '));
})();
