import { setDbGame } from '../item-db.js';
import { imageUrl } from './bmp.js';
import { ChrFile, ChrFormatError } from '../chr.js';
import { GameFile, type GameCharacter, type GameKind } from '../game.js';
import { archiveFromFiles, cleanFolderName, isZip, openArchive, saveArchive, type SaveArchive } from '../archive.js';
import { classIdName, classPartCount, raceIdName } from '../ids.js';
import { toast } from './dom.js';

export type Loaded =
  | { kind: 'save'; fileName: string; game: GameFile; archive: SaveArchive | null }
  | { kind: 'chr'; fileName: string; chr: ChrFile };

export type TabId = 'overview' | 'items' | 'profs' | 'spells' | 'stats';

export interface ViewChar {
  /** Index in game.characters (Spielstand) oder 0 (.chr). */
  id: number;
  title: string;
  sub: string;
  cre: ChrFile;
  gc?: GameCharacter;
  inParty: boolean;
  pos: number;
}

export interface Change {
  label: string;
  from: string;
  to: string;
}

export const S = {
  loaded: null as Loaded | null,
  /** Öffnet dieselbe Quelle erneut, für "Alles verwerfen". */
  reload: null as (() => void) | null,
  /** Name des Ausgabeordners (Ordner-Modus) oder null bei flachem Archiv, .gam und .chr. */
  folderName: null as string | null,
  gameKind: 'unknown' as GameKind,
  legacy: false,
  /** -1 = Spielstand-Übersicht, sonst Index in viewChars(). */
  sel: -1,
  tab: 'overview' as TabId,
  changes: new Map<string, Change>(),
  output: null as { blob: Blob; file: File } | null,
  portraits: new Map<number, string>(),
  /** Porträt je Charakter (Index im Spielstand), beim Laden aus dem Gruppenplatz ermittelt. So bleibt das Bild beim Charakter, auch wenn sich die Gruppe ändert. */
  portraitByChar: new Map<string, string>(),
  /** Seit der letzten Änderung gespeichert oder geteilt. */
  saved: false,
  /** Stände zum Zurücknehmen: [0] ist der geöffnete Stand, danach einer je Änderung. */
  history: [] as { bytes: ArrayBuffer; changes: [string, Change][] }[],
  /** Länge von history beim letzten Speichern, damit Zurücknehmen bis dorthin wieder als gespeichert gilt. */
  savedDepth: -1,
  shot: null as string | null,
};

/** Rückrufe, die die Oberfläche setzt, damit der Zustand keine DOM-Abhängigkeit braucht. */
export const hooks = { chrome: () => {}, head: () => {}, view: () => {} };

/** "KIVAN" und "xan" werden zu "Kivan" und "Xan". Gemischte Schreibweisen bleiben. */
/** Hängt "-bearbeitet" an, aber nicht doppelt, falls der Ordner (z. B. aus einem vorigen Lauf) schon so heißt. */
function editedName(base: string): string {
  return /-bearbeitet$/.test(base) ? base : `${base}-bearbeitet`;
}

export function prettify(raw: string): string {
  if (!raw || raw.toLowerCase() === 'none') return '';
  return /^[a-z0-9_]+$/.test(raw) || /^[A-Z0-9_]+$/.test(raw) ? raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase() : raw;
}

export function describe(cre: ChrFile): string {
  const parts = Math.max(1, classPartCount(cre.get('class')));
  const lv = cre.levels.slice(0, Math.min(parts, 3)).join('/');
  return `${raceIdName(cre.get('race'))} ${classIdName(cre.get('class'))}, Stufe ${lv}`;
}

/** Anzeigename eines Charakters im Spielstand. */
export function titleOf(c: GameCharacter): string {
  return c.name || prettify(c.cre.name) || (c.inParty ? `Gruppenmitglied ${c.partyPosition + 1}` : `Charakter ${c.index + 1}`);
}

export function viewChars(): ViewChar[] {
  const L = S.loaded;
  if (!L) return [];
  if (L.kind === 'chr') return [{ id: 0, title: L.chr.name || 'Ohne Namen', sub: describe(L.chr), cre: L.chr, inParty: true, pos: 0 }];
  const make = (c: GameCharacter): ViewChar => ({
    id: c.index,
    gc: c,
    cre: c.cre,
    inParty: c.inParty,
    pos: c.partyPosition,
    title: titleOf(c),
    sub: describe(c.cre),
  });
  const party = L.game.characters.filter((c) => c.inParty).sort((a, b) => a.partyPosition - b.partyPosition).map(make);
  return party;
}

export const currentChar = (): ViewChar | null => viewChars()[S.sel] ?? null;

// ------------------------------------------------------------ Änderungsprotokoll

/** Merkt eine Änderung. Springt ein Wert auf den Ausgangswert zurück, verschwindet der Eintrag. */
export function record(key: string, label: string, from: string | number, to: string | number): void {
  const prev = S.changes.get(key);
  const f = prev ? prev.from : String(from);
  if (f === String(to)) S.changes.delete(key);
  else S.changes.set(key, { label, from: f, to: String(to) });
}

let recomputeTimer: ReturnType<typeof setTimeout> | null = null;

const HISTORY_MAX = 40;
const RECENT_KEY = 'bgee-editor:recent';

/** Zuletzt geöffnete Dateien, nur Name und Zeitpunkt (die Dateien selbst bleiben beim Nutzer). */
export function recentFiles(): { name: string; at: number }[] {
  try {
    const raw = JSON.parse(localStorage.getItem(RECENT_KEY) ?? '[]') as unknown;
    return Array.isArray(raw) ? raw.filter((r): r is { name: string; at: number } => typeof r?.name === 'string' && typeof r?.at === 'number').slice(0, 6) : [];
  } catch {
    return [];
  }
}

function rememberRecent(name: string): void {
  try {
    const list = [{ name, at: Date.now() }, ...recentFiles().filter((r) => r.name !== name)].slice(0, 6);
    localStorage.setItem(RECENT_KEY, JSON.stringify(list));
  } catch {
    // Speicher nicht verfügbar (privater Modus): dann eben ohne Liste.
  }
}

function snapshot(): { bytes: ArrayBuffer; changes: [string, Change][] } | null {
  const L = S.loaded;
  if (!L) return null;
  return { bytes: L.kind === 'chr' ? L.chr.toArrayBuffer() : L.game.toArrayBuffer(), changes: [...S.changes] };
}

function resetHistory(): void {
  S.savedDepth = -1;
  const snap = snapshot();
  S.history = snap ? [snap] : [];
}

/** Nimmt die letzte Änderung zurück. Gibt false zurück, wenn es nichts zurückzunehmen gibt. */
export function undo(): boolean {
  const L = S.loaded;
  if (!L || S.history.length < 2) return false;
  S.history.pop();
  const prev = S.history[S.history.length - 1]!;
  if (L.kind === 'chr') L.chr = ChrFile.parse(prev.bytes.slice(0));
  else L.game = GameFile.parse(prev.bytes.slice(0));
  S.changes = new Map(prev.changes);
  S.saved = S.history.length === S.savedDepth;
  S.sel = Math.min(S.sel, viewChars().length - 1);
  S.output = null;
  recompute();
  return true;
}

export function changed(key: string, label: string, from: string | number, to: string | number): void {
  record(key, label, from, to);
  S.saved = false;
  const snap = snapshot();
  if (snap) {
    S.history.push(snap);
    if (S.history.length > HISTORY_MAX) S.history.splice(1, 1);
  }
  // Die Ausgabe (ZIP samt BALDUR.SAV) wird erst nach einer kurzen Pause neu gebaut, nicht bei jedem Klick.
  // Speichern und Teilen bauen sie bei Bedarf sofort (ensureOutput).
  S.output = null;
  if (recomputeTimer) clearTimeout(recomputeTimer);
  recomputeTimer = setTimeout(() => {
    recomputeTimer = null;
    if (!S.output) recompute();
    hooks.chrome();
  }, 400);
  hooks.chrome();
  hooks.head();
}

// ------------------------------------------------------------ Export

export function outputName(): string {
  if (S.folderName) return `${S.folderName}.zip`;
  const name = S.loaded?.fileName ?? 'datei';
  const dot = name.lastIndexOf('.');
  const base = dot > 0 ? name.slice(0, dot) : name;
  const ext = dot > 0 ? name.slice(dot) : '';
  return `${base}-bearbeitet${ext}`;
}

/** Neuen Ausgabenamen setzen (nur Ordner-Modus). */
export function setFolderName(name: string): void {
  const clean = cleanFolderName(name);
  if (!clean || !S.folderName) return;
  S.folderName = clean;
  recompute();
  hooks.chrome();
}

/**
 * Baut aus einem Spielstand eine speicherfertige Kopie: Gruppe geheilt, Zauber memoriert (siehe
 * ChrFile.prepareForSave), danach zur Kontrolle neu eingelesen. Das Original bleibt unberührt.
 * Wird sowohl vom eigentlichen Speichern als auch vom Herunterladen der reinen BALDUR.gam genutzt,
 * damit beide Wege dieselbe (geheilte, memorierte) Datei liefern.
 */
function buildPreparedGam(game: GameFile): ArrayBuffer {
  const gam = game.toArrayBuffer();
  const prepared = GameFile.parse(gam);
  for (const c of prepared.characters) if (c.inParty) c.cre.prepareForSave();
  const preparedGam = prepared.toArrayBuffer();
  GameFile.parse(preparedGam); // Gegenprobe: das Ergebnis muss wieder lesbar sein
  return preparedGam;
}

/** Baut die Ausgabedatei nach jeder Änderung neu, damit "Teilen" ohne await im Klick läuft. */
export function recompute(): void {
  S.output = null;
  const L = S.loaded;
  if (!L) return;
  try {
    let bytes: ArrayBuffer;
    if (L.kind === 'chr') {
      // Heilung und Memorierung gelten nur für die Ausgabe, auf einer eigenen Kopie: die Anzeige bleibt unverändert.
      const prepared = ChrFile.parse(L.chr.toArrayBuffer());
      prepared.prepareForSave();
      bytes = prepared.toArrayBuffer();
      ChrFile.parse(bytes); // Gegenprobe: das Ergebnis muss wieder lesbar sein
    } else {
      const preparedGam = buildPreparedGam(L.game);
      bytes = L.archive ? saveArchive(L.archive, preparedGam, S.folderName ?? undefined) : preparedGam;
      if (L.archive) openArchive(bytes);
    }
    const blob = new Blob([bytes], { type: 'application/octet-stream' });
    S.output = { blob, file: new File([blob], outputName(), { type: 'application/octet-stream' }) };
  } catch (e) {
    toast(`Speichern nicht möglich: ${(e as Error).message}`, 'error');
  }
}

export function saveBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

/** Baut die Ausgabe sofort, falls sie nach der letzten Änderung noch fehlt. Synchron, damit Safari die Nutzeraktivierung behält. */
function ensureOutput(): void {
  if (recomputeTimer) {
    clearTimeout(recomputeTimer);
    recomputeTimer = null;
  }
  if (!S.output) recompute();
}

function markSaved(): void {
  S.saved = true;
  S.savedDepth = S.history.length;
  hooks.chrome();
}

export function download(): void {
  ensureOutput();
  if (!S.output) return;
  saveBlob(S.output.blob, S.output.file.name);
  markSaved();
}

/** Nur die bearbeitete BALDUR.gam unter dem Originalnamen, zum Ersetzen im Spielstand-Ordner. Genauso geheilt und memoriert wie die volle Ausgabe. */
export function downloadGamOnly(): void {
  const L = S.loaded;
  if (!L || L.kind !== 'save' || !L.archive) return;
  const name = L.archive.gamName.split('/').pop() ?? 'BALDUR.gam';
  try {
    const preparedGam = buildPreparedGam(L.game);
    saveBlob(new Blob([preparedGam], { type: 'application/octet-stream' }), name);
    markSaved();
  } catch (e) {
    toast(`Speichern nicht möglich: ${(e as Error).message}`, 'error');
  }
}

export function share(): void {
  ensureOutput();
  if (!S.output) return;
  if (typeof navigator.canShare === 'function' && !navigator.canShare({ files: [S.output.file] })) {
    toast('Teilen wird hier nicht unterstützt. Nutze „Speichern“.', 'error');
    return;
  }
  // Kein await vor share(): Safari verlangt eine frische Nutzeraktivierung.
  navigator.share({ files: [S.output.file], title: S.output.file.name }).then(markSaved, (e: Error) => {
    if (e.name !== 'AbortError') toast(`Teilen fehlgeschlagen: ${e.message}. Nutze „Speichern“.`, 'error');
  });
}

// ------------------------------------------------------------ Laden

function freeUrls(): void {
  for (const u of S.portraits.values()) URL.revokeObjectURL(u);
  if (S.shot) URL.revokeObjectURL(S.shot);
  S.portraits.clear();
  S.portraitByChar.clear();
  S.shot = null;
}

/** Merkmal, an dem das Porträt hängt: der Name, weil die Reihenfolge der Charaktere wechseln kann (Gruppe ändern, Zurücknehmen). */
export const portraitKey = (c: GameCharacter): string => c.name || c.cre.name;

/** Ordnet die Porträt-Dateien (nach Gruppenplatz benannt) einmalig beim Laden den Charakteren zu. */
function linkPortraits(game: GameFile): void {
  for (const c of game.characters) {
    const url = c.inParty ? S.portraits.get(c.partyPosition) : undefined;
    if (url) S.portraitByChar.set(portraitKey(c), url);
  }
}

/** Porträts (PORTRT0 bis 5) und Vorschaubild (BALDUR.bmp) aus den Dateien des Spielstands holen. */
function collectImages(entries: Map<string, Uint8Array>): void {
  for (const [name, data] of entries) {
    const m = /(^|\/)portrt(\d)\.bmp$/i.exec(name);
    if (m) S.portraits.set(Number(m[2]), imageUrl(data));
    else if (/(^|\/)baldur\.bmp$/i.test(name)) S.shot = imageUrl(data);
  }
}

/** Öffnet Dateiinhalt (ZIP, GAM oder CHR). Wirft bei unbekanntem Format. */
export function openBuffer(buf: ArrayBuffer, fileName: string): void {
  const head = new Uint8Array(buf.slice(0, 8));
  const tag = String.fromCharCode(...head.subarray(0, 4));
  let loaded: Loaded;
  freeUrls();
  if (isZip(head)) {
    const archive = openArchive(buf);
    const game = GameFile.parse(archive.entries.get(archive.gamName)!.slice().buffer as ArrayBuffer);
    loaded = { kind: 'save', fileName, game, archive };
    collectImages(archive.entries);
  } else if (tag === 'GAME') {
    loaded = { kind: 'save', fileName, game: GameFile.parse(buf), archive: null };
  } else if (tag === 'CHR ') {
    loaded = { kind: 'chr', fileName, chr: ChrFile.parse(buf) };
  } else {
    throw new ChrFormatError('Unbekanntes Format. Erwartet: Spielstand-ZIP (.cloud, .bg1save, .bg2save), BALDUR.GAM oder .chr');
  }
  S.loaded = loaded;
  rememberRecent(fileName);
  S.reload = () => openBuffer(buf, fileName);
  S.folderName = loaded.kind === 'save' && loaded.archive && loaded.archive.folder ? editedName(loaded.archive.folder) : null;
  if (loaded.kind === 'save') linkPortraits(loaded.game);
  S.changes.clear();
  S.saved = false;
  S.gameKind = loaded.kind === 'save' ? loaded.game.detectGame() : 'unknown';
  setDbGame(S.gameKind);
  S.legacy = loaded.kind === 'save' && loaded.game.version === 'V1.1';
  S.sel = loaded.kind === 'save' ? -1 : 0;
  S.tab = 'overview';
  resetHistory();
  recompute();
}

/**
 * Öffnet einen Ordner oder mehrere einzeln gewählte Dateien (BALDUR.GAM, BALDUR.SAV, Bilder ...).
 * path ist der relative Pfad (bei Ordnerauswahl inklusive Ordnername) oder nur der Dateiname.
 */
export function openFiles(files: { path: string; data: Uint8Array }[]): void {
  freeUrls();
  const archive = archiveFromFiles(files);
  const game = GameFile.parse(archive.entries.get(archive.gamName)!.slice().buffer as ArrayBuffer);
  const display = archive.folder || 'Ausgewählte Dateien';
  S.loaded = { kind: 'save', fileName: display, game, archive };
  rememberRecent(display);
  S.reload = () => openFiles(files);
  S.folderName = editedName(cleanFolderName(archive.folder) || 'Spielstand');
  collectImages(archive.entries);
  linkPortraits(game);
  S.changes.clear();
  S.saved = false;
  S.gameKind = game.detectGame();
  setDbGame(S.gameKind);
  S.legacy = game.version === 'V1.1';
  S.sel = -1;
  S.tab = 'overview';
  resetHistory();
  recompute();
}

export function closeFile(): void {
  freeUrls();
  S.loaded = null;
  S.reload = null;
  S.folderName = null;
  S.changes.clear();
  S.history = [];
  S.output = null;
}
