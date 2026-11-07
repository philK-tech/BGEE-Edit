import { unzipSync, zipSync, type Zippable } from 'fflate';
import { ChrFormatError } from './chr.js';

/**
 * Spielstand-Container. Steam-Cloud (.cloud), iOS-Export (.bg1save / .bg2save) und normale
 * ZIP-Dateien sind ZIP-Archive mit dem Inhalt eines Spielstand-Ordners (BALDUR.gam, BALDUR.SAV, *.bmp).
 * Dieselbe Struktur entsteht, wenn man einen Ordner oder mehrere Dateien direkt auswählt.
 * Dateinamen tauchen in wechselnder Groß-/Kleinschreibung auf (BALDUR.GAM im klassischen Spiel,
 * BALDUR.gam in der Steam-Cloud), darum wird ohne Beachtung der Schreibweise gesucht.
 */
export interface SaveArchive {
  /** Originalreihenfolge und -schreibweise der Einträge (Pfade wie im Archiv). */
  entries: Map<string, Uint8Array>;
  /** Pfad des GAM-Eintrags in exakt der Schreibweise des Archivs. */
  gamName: string;
  /** Verzeichnis, in dem die GAM liegt ("" = Archivwurzel), z. B. "000000007-Prolog Start". */
  dir: string;
  /** Letzter Teil von dir, der Name des Spielstand-Ordners ("" bei flachem Archiv). */
  folder: string;
}

/** Mac-Müll, der in Ordner-Ausgaben nichts verloren hat. */
const JUNK = /(^|\/)(__MACOSX\/|\._[^/]*$|\.DS_Store$|Thumbs\.db$)/i;
export const isJunk = (path: string): boolean => JUNK.test(path);

export function isZip(bytes: Uint8Array): boolean {
  return bytes.length > 4 && bytes[0] === 0x50 && bytes[1] === 0x4b && (bytes[2] === 3 || bytes[2] === 5);
}

function describe(entries: Map<string, Uint8Array>): SaveArchive {
  const gamName = [...entries.keys()].find((n) => !isJunk(n) && /(^|\/)baldur\.gam$/i.test(n));
  if (!gamName) throw new ChrFormatError('BALDUR.GAM fehlt (im Archiv oder unter den gewählten Dateien)');
  const cut = gamName.lastIndexOf('/');
  const dir = cut < 0 ? '' : gamName.slice(0, cut);
  const folder = dir.slice(dir.lastIndexOf('/') + 1);
  return { entries, gamName, dir, folder };
}

export function openArchive(buffer: ArrayBuffer): SaveArchive {
  let files: Record<string, Uint8Array>;
  try {
    files = unzipSync(new Uint8Array(buffer));
  } catch (e) {
    throw new ChrFormatError(`ZIP konnte nicht gelesen werden: ${(e as Error).message}`);
  }
  const entries = new Map<string, Uint8Array>();
  for (const [name, data] of Object.entries(files)) {
    if (name.endsWith('/')) continue; // Verzeichniseinträge ignorieren
    entries.set(name, data);
  }
  return describe(entries);
}

/** Baut ein Archiv aus einzeln gewählten Dateien oder einem Ordner. path = relativer Pfad (oder nur der Dateiname). */
export function archiveFromFiles(files: { path: string; data: Uint8Array }[]): SaveArchive {
  const entries = new Map<string, Uint8Array>();
  for (const f of files) entries.set(f.path.replace(/^\/+/, ''), f.data);
  return describe(entries);
}

/**
 * Packt das Archiv mit neuem GAM neu zusammen. Alle anderen Einträge bleiben Byte für Byte erhalten.
 * Level 0 = "store", wie in der Steam-Cloud-Datei. BALDUR.SAV ist intern bereits komprimiert.
 *
 * folderName gesetzt: Ordner-Ausgabe. Alle Dateien des Spielstand-Ordners (auch die unveränderten) liegen in
 * einem Ordner dieses Namens, Mac-Müll entfällt. Ohne folderName bleibt die Struktur wie im Original.
 */
export function saveArchive(archive: SaveArchive, newGam: ArrayBuffer, folderName?: string): ArrayBuffer {
  const out: Zippable = {};
  for (const [name, data] of archive.entries) {
    const bytes = name === archive.gamName ? new Uint8Array(newGam) : data;
    if (folderName === undefined) {
      out[name] = [bytes, { level: 0 }];
      continue;
    }
    if (isJunk(name)) continue;
    if (archive.dir && !name.startsWith(`${archive.dir}/`)) continue; // gehört nicht zum Spielstand-Ordner
    const rel = archive.dir ? name.slice(archive.dir.length + 1) : name;
    out[`${folderName}/${rel}`] = [bytes, { level: 0 }];
  }
  const zipped = zipSync(out);
  return zipped.buffer.slice(zipped.byteOffset, zipped.byteOffset + zipped.byteLength) as ArrayBuffer;
}

/** Ungültige Zeichen für Ordnernamen entfernen (Schrägstriche, Steuerzeichen), Länge begrenzen. */
export function cleanFolderName(name: string): string {
  // eslint-disable-next-line no-control-regex
  return name.replace(/[\\/:*?"<>|\u0000-\u001f]/g, '').trim().slice(0, 120);
}
