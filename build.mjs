import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, statSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';

/** Alle .ts-Dateien unter dir, rekursiv (ohne die von diesem Skript selbst erzeugte Datei). */
function collectTs(dir, out = []) {
  for (const f of readdirSync(dir)) {
    if (f === 'icon-data.generated.ts') continue;
    const p = join(dir, f);
    const st = statSync(p);
    if (st.isDirectory()) collectTs(p, out);
    else if (f.endsWith('.ts')) out.push(p);
  }
  return out;
}

// Nur die Symbole einbetten, die der Code auch wirklich anfordern kann: assets/icons/ enthält mehr
// (eine Bild-Bibliothek für künftige Zuordnungen, siehe tools/icon_map.json), aber jedes zusätzliche
// Bild vergrößert dist/index.html, auch wenn es nie zu sehen ist. Ein Schlüssel gilt als erreichbar,
// wenn sein Dateiname als eigenständiges Wort irgendwo im Quelltext steht (deckt Zeichenketten und
// Objekt-Schlüssel gleichermaßen ab), oder wenn er zu den dynamisch gebauten Klassensymbolen
// (`class_${id}`, src/ui/icons.ts) gehört.
const sourceText = collectTs('src').map((p) => readFileSync(p, 'utf8')).join('\n');
const dynamicKeys = new Set(Array.from({ length: 20 }, (_, i) => `class_${i + 1}`));
const reachable = (key) => dynamicKeys.has(key) || new RegExp(`\\b${key}\\b`).test(sourceText);

const iconDir = 'assets/icons';
const icons = {};
let skipped = 0;
if (existsSync(iconDir)) {
  for (const f of readdirSync(iconDir)) {
    const m = /^(.+)\.(png|webp)$/i.exec(f);
    if (!m) continue;
    if (!reachable(m[1])) {
      skipped++;
      continue;
    }
    icons[m[1]] = `data:image/${m[2].toLowerCase()};base64,` + readFileSync(`${iconDir}/${f}`).toString('base64');
  }
}
writeFileSync('src/icon-data.generated.ts', `// Wird von build.mjs erzeugt (${Object.keys(icons).length} Symbole, ${skipped} unerreichbare ausgelassen).\nexport const ICON_DATA: Record<string, string> = ${JSON.stringify(icons)};\n`);

const r = await build({
  entryPoints: ['src/app.ts'],
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['es2020'],
  write: false,
  legalComments: 'none',
});
let js = r.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
// Schriften (SIL Open Font License, siehe assets/fonts/) direkt einbetten, damit sie auch offline laden.
const font = (family, file, weight) =>
  `@font-face{font-family:'${family}';font-style:normal;font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${readFileSync(`assets/fonts/${file}`).toString('base64')}) format('woff2')}`;
const fonts = [font('Cinzel', 'cinzel-latin-700-normal.woff2', 700), font('Alegreya', 'alegreya-latin-400-normal.woff2', 400), font('Alegreya', 'alegreya-latin-700-normal.woff2', 700)].join('\n');

const tpl = readFileSync('index.template.html', 'utf8');
mkdirSync('dist', { recursive: true });
writeFileSync('dist/index.html', tpl.replace('__FIGURE__', () => `data:image/webp;base64,${readFileSync('assets/app/figure.webp').toString('base64')}`).replace('/*__FONTS__*/', () => fonts).replace('/*__SCRIPT__*/', () => js));

// Installierbar auf iPad und iPhone ("Zum Home-Bildschirm"), läuft danach auch offline.
for (const size of [180, 192, 512]) writeFileSync(`dist/icon-${size}.png`, readFileSync(`assets/app/icon-${size}.png`));
writeFileSync(
  'dist/manifest.webmanifest',
  JSON.stringify({
    name: 'BG:EE Editor',
    short_name: 'BG:EE Editor',
    lang: 'de',
    start_url: './',
    scope: './',
    display: 'standalone',
    background_color: '#1c140d',
    theme_color: '#1c140d',
    icons: [192, 512].map((s) => ({ src: `icon-${s}.png`, sizes: `${s}x${s}`, type: 'image/png' })),
  }),
);
// Figurenbilder (Ebenen als WebP-Raster plus manifest.json): eigene Dateien neben der Seite, werden erst beim Anzeigen geladen.
mkdirSync('dist/sprites', { recursive: true });
if (existsSync('assets/sprites')) {
  for (const f of readdirSync('assets/sprites')) if (/\.(webp|png|json)$/.test(f)) copyFileSync(`assets/sprites/${f}`, `dist/sprites/${f}`);
}
const cacheName = 'bgee-' + Date.now().toString(36);
writeFileSync(
  'dist/sw.js',
  `const C='${cacheName}';const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))))});
`,
);
console.log('dist/index.html', (js.length / 1024).toFixed(0) + ' KB Skript', `(${Object.keys(icons).length} Symbole eingebettet, ${skipped} ausgelassen)`);
