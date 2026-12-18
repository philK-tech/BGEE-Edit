import { ChrFile, ChrFormatError, type ParseOptions } from './chr.js';

/**
 * Spielstand-Datei (BALDUR.GAM). Layout aus EEKeepers INF_GAME und INF_GAME_CHARINFO.
 * Alle Werte little-endian.
 *
 * Aufbau der Datei (an fünf Beispieldateien bestätigt):
 *   Header (180 Bytes) | Charinfo-Tabelle Gruppe | CREs der Gruppe | Charinfo-Tabelle übrige |
 *   CREs der übrigen | globale Variablen | Journal | Familiar-Block (400 Bytes, nur V2.x)
 *
 * Getestet mit V1.1 (klassisches BG1), V2.0 (klassisches BG2) und V2.0 (BG1:EE, Steam und iPad).
 */
const GAME = {
  signature: 0x00, // "GAME"
  version: 0x04, // "V1.1" (BG1 klassisch), "V2.0" / "V2.1" (BG2 und EE)
  time: 0x08, // u32, 300 Einheiten = 1 Stunde
  gold: 0x18, // u32, Gruppengold
  partyOffset: 0x20,
  partyCount: 0x24,
  outOffset: 0x30,
  outCount: 0x34,
  globalsOffset: 0x38,
  globalsCount: 0x3c,
  masterArea: 0x40, // 8 Bytes
  journalCount: 0x4c,
  journalOffset: 0x50,
  reputation: 0x54, // u8, 10-faches des Spielwerts
  currentArea: 0x58, // 8 Bytes
  familiarOffset: 0x68, // Familiar-Block, EEKeeper nennt es "AfterJournal"
  storedLocOffset: 0x6c, // zeigt in den Beispielen auf das Dateiende (Anzahl 0)
  pocketPlaneOffset: 0x78, // dito
  headerSize: 180, // 0xB4
} as const;

/** Header-Felder, die hinter den CRE-Blöcken liegen und beim Verschieben mitwandern müssen. */
const TAIL_OFFSET_FIELDS = [
  GAME.globalsOffset,
  GAME.journalOffset,
  GAME.familiarOffset,
  GAME.storedLocOffset,
  GAME.pocketPlaneOffset,
] as const;

/** Im Familiar-Block liegt bei +0x48 ein absoluter Offset auf "Familiar Extra" (Dateiende). */
const FAMILIAR_EXTRA_OFFSET = 0x48;

const CHARINFO = {
  size: 352, // 0x160
  partyPosition: 0x02, // u16, 0xFFFF = nicht in der Gruppe
  creOffset: 0x04, // u32, absolut in der Datei
  creSize: 0x08, // u32
  area: 0x18, // 8 Bytes
  name: 0xc0, // 21 Bytes, nur beim Spielercharakter befüllt
  nameLen: 21,
  /** Statistik-Block im Charinfo-Datensatz (Offsets aus JSEE Keeper). */
  stats: 0xe4,
} as const;

/** Datensatz einer globalen Variablen (INF_GAME_GLOBAL): Name 32 Bytes, Wert (i32) bei +0x28. */
const GLOBAL_SIZE = 0x54;
const GLOBAL_VALUE = 0x28;

export interface GlobalVar {
  /** Position in der Variablentabelle. */
  index: number;
  name: string;
  value: number;
}

/** Höchstzahl der Gruppenmitglieder. */
export const PARTY_MAX = 6;

/** Ab hier im Charinfo-Datensatz: Schnellzugriff (52 Bytes, wie im CHR-Header), danach der Name. */
const QUICK_START = 0x8c;
const QUICK_LEN = 0x34;
/** Beim Beitritt geänderte Stellen im Datensatz. */
const REC = { selected: 0x00, resref: 0x0c, orientation: 0x14, talkCounts: 0x2c, talkCountsEnd: 0x8c, statsEnd: 0x160 } as const;

/** Lage der Werte im Statistik-Block, relativ zu CHARINFO.stats. */
const STATS = {
  partyFlag: 0x10, // 1 = in der Gruppe
  firstLetter: 0x13, // erster Buchstabe des CRE-Namens ("*" bei gespeicherten Charakteren)
  strongestKillXp: 0x04,
  timeInParty: 0x08, // Zeiteinheiten, JSEE Keeper rechnet 15 Sekunden je Einheit
  timeJoined: 0x0c,
  chapterKillsXp: 0x14,
  chapterKillsCount: 0x18,
  gameKillsXp: 0x1c,
  gameKillsCount: 0x20,
} as const;

export interface CharStats {
  /** Spielstunden in der Gruppe. */
  hoursInParty: number;
  killsTotal: number;
  killsXpTotal: number;
  killsChapter: number;
  strongestKillXp: number;
}

const SUPPORTED = new Set(['V1.1', 'V2.0', 'V2.1']);

export interface GameCharacter {
  index: number;
  inParty: boolean;
  /** 0 = Spielercharakter. 0xFFFF bei Charakteren außerhalb der Gruppe. */
  partyPosition: number;
  area: string;
  /** Name aus dem Charinfo-Block. Nur der Spielercharakter hat einen, sonst leer (StrRef im CRE). */
  name: string;
  cre: ChrFile;
}

export type GameKind = 'BG1' | 'BG2' | 'unknown';

// Skriptnamen, die nur in einem der beiden Spiele vorkommen (Jaheira, Minsc, Imoen, Edwin und
// Viconia gibt es in beiden und zählen deshalb nicht).
const BG1_ONLY = ['KIVAN', 'XZAR', 'MONTARON', 'KHALID', 'DYNAHEIR', 'GARRICK', 'SHARTEL', 'TIAX', 'CORAN', 'FALDORN', 'YESLICK', 'KAGAIN', 'ELDOTH', 'ALORA', 'SAFANA', 'SKIE', 'QUAYLE', 'AJANTIS', 'BRANWEN', 'XAN'];
const BG2_ONLY = ['AERIE', 'ANOMEN', 'MAZZY', 'VALYGAR', 'YOSHIMO', 'KORGAN', 'CERND', 'JAN', 'KELDORN', 'HAERDALI', 'NALIA', 'HEXXAT', 'SAREVOK'];

export class GameFile {
  private readonly bytes: Uint8Array;
  private readonly dv: DataView;
  readonly version: string;
  readonly characters: GameCharacter[] = [];
  private readonly creOriginal = new Map<GameCharacter, { offset: number; size: number }>();
  private readonly recordOffsets = new Map<GameCharacter, number>();
  private readonly nameTouched = new Set<GameCharacter>();
  /** Charaktere, deren Gruppenplatz oder Ort geändert wurde (Charinfo-Block wird dann neu geschrieben). */
  private readonly placeTouched = new Map<GameCharacter, { x?: number; y?: number }>();
  private partyChanged = false;
  /** Neu aufgenommene Charaktere: ihr Charinfo-Datensatz existiert nur hier, nicht in den Originalbytes. */
  private readonly addedRecords = new Map<GameCharacter, Uint8Array>();
  /** Beitritt (true) oder Austritt (false): Auswahlmarke und Gruppenflag im Datensatz nachziehen. */
  private readonly membership = new Map<GameCharacter, boolean>();
  private nextIndex = 0;
  /** Ende des letzten CRE-Blocks, ab hier beginnen globale Variablen, Journal und Familiar-Block. */
  private restStart = 0;
  /** true, wenn die Datei genau dem erwarteten lückenlosen Aufbau entspricht. */
  private layoutOk = true;

  private constructor(buffer: ArrayBuffer, opts: ParseOptions) {
    this.bytes = new Uint8Array(buffer.slice(0));
    this.dv = new DataView(this.bytes.buffer);
    if (this.bytes.length < GAME.headerSize) throw new ChrFormatError('Datei zu klein für einen Spielstand');
    const ascii = (o: number, n: number) => String.fromCharCode(...this.bytes.subarray(o, o + n));
    if (ascii(GAME.signature, 4) !== 'GAME') throw new ChrFormatError('Signatur "GAME" fehlt');
    this.version = ascii(GAME.version, 4);
    if (!opts.ignoreVersions && !SUPPORTED.has(this.version)) {
      throw new ChrFormatError(`Nicht unterstützte GAM-Version "${this.version}"`);
    }
    const pc = this.dv.getUint32(GAME.partyCount, true);
    const oc = this.dv.getUint32(GAME.outCount, true);
    this.readGroup(this.dv.getUint32(GAME.partyOffset, true), pc, true, opts);
    this.readGroup(this.dv.getUint32(GAME.outOffset, true), oc, false, opts);
    this.nextIndex = this.characters.length;
    this.checkLayout();
  }

  static parse(buffer: ArrayBuffer, opts: ParseOptions = {}): GameFile {
    return new GameFile(buffer, opts);
  }

  private readGroup(offset: number, count: number, inParty: boolean, opts: ParseOptions): void {
    if (count === 0) return;
    if (offset < GAME.headerSize || offset + count * CHARINFO.size > this.bytes.length) {
      throw new ChrFormatError(`Charakterliste (Offset ${offset}, Anzahl ${count}) liegt außerhalb der Datei`);
    }
    for (let i = 0; i < count; i++) {
      const rec = offset + i * CHARINFO.size;
      const creOffset = this.dv.getUint32(rec + CHARINFO.creOffset, true);
      const creSize = this.dv.getUint32(rec + CHARINFO.creSize, true);
      if (creOffset + creSize > this.bytes.length) {
        throw new ChrFormatError(`CRE von Charakter ${i} liegt außerhalb der Datei`);
      }
      const cre = ChrFile.wrapCre(this.bytes.subarray(creOffset, creOffset + creSize), opts);
      const ch: GameCharacter = {
        index: this.characters.length,
        inParty,
        partyPosition: this.dv.getUint16(rec + CHARINFO.partyPosition, true),
        area: this.readLatin1(rec + CHARINFO.area, 8),
        name: this.readLatin1(rec + CHARINFO.name, CHARINFO.nameLen),
        cre,
      };
      this.characters.push(ch);
      this.creOriginal.set(ch, { offset: creOffset, size: creSize });
      this.recordOffsets.set(ch, rec);
    }
  }

  /** Prüft, ob Tabellen und CREs lückenlos hintereinander liegen. Nur dann ist ein Rebuild erlaubt. */
  private checkLayout(): void {
    let cursor = GAME.headerSize;
    for (const inParty of [true, false]) {
      const list = this.characters.filter((c) => c.inParty === inParty);
      if (!list.length) continue;
      const tableStart = this.recordOffsets.get(list[0]!)!;
      if (tableStart !== cursor) this.layoutOk = false;
      cursor = tableStart + list.length * CHARINFO.size;
      for (const c of list) {
        const o = this.creOriginal.get(c)!;
        if (o.offset !== cursor) this.layoutOk = false;
        cursor = o.offset + o.size;
      }
    }
    this.restStart = cursor;
    if (cursor > this.bytes.length) this.layoutOk = false;
  }

  private readLatin1(off: number, len: number): string {
    const raw = this.bytes.subarray(off, off + len);
    const end = raw.indexOf(0);
    return String.fromCharCode(...raw.subarray(0, end < 0 ? len : end));
  }

  get gold(): number {
    return this.dv.getUint32(GAME.gold, true);
  }
  set gold(v: number) {
    if (!Number.isFinite(v)) throw new RangeError('Ungültiger Goldwert');
    this.dv.setUint32(GAME.gold, Math.min(0xffffffff, Math.max(0, Math.trunc(v))), true);
  }

  /** Spielwert 0..20, gespeichert wird das 10-fache. */
  get reputation(): number {
    return Math.floor(this.dv.getUint8(GAME.reputation) / 10);
  }
  set reputation(v: number) {
    this.dv.setUint8(GAME.reputation, Math.min(20, Math.max(0, Math.trunc(v))) * 10);
  }

  /** Ingame-Uhrzeit in Stunden seit Spielbeginn. Die Datei speichert 300 Einheiten pro Stunde. */
  get hoursPlayed(): number {
    return this.dv.getUint32(GAME.time, true) / 300;
  }

  /** Hauptgebiet und aktuelles Gebiet als Area-Codes, z. B. "AR2600". */
  get masterArea(): string {
    return this.readLatin1(GAME.masterArea, 8);
  }
  get currentArea(): string {
    return this.readLatin1(GAME.currentArea, 8);
  }

  /** Anzahl globaler Variablen und Journaleinträge, nur zur Anzeige. */
  get globalsCount(): number {
    return this.dv.getUint32(GAME.globalsCount, true);
  }
  get journalCount(): number {
    return this.dv.getUint32(GAME.journalCount, true);
  }

  /**
   * Rät das Spiel anhand der Skriptnamen der Charaktere. Gebietscodes von BG1 und BG2
   * überschneiden sich, deshalb braucht die Anzeige von Gebietsnamen diese Unterscheidung.
   */
  detectGame(): GameKind {
    if (this.version === 'V1.1') return 'BG1'; // nur das klassische BG1 nutzt diese GAM-Version
    let bg1 = 0;
    let bg2 = 0;
    for (const c of this.characters) {
      const n = c.cre.name.toUpperCase().replace(/^TT/, '');
      if (BG1_ONLY.includes(n)) bg1++;
      if (BG2_ONLY.includes(n)) bg2++;
    }
    if (bg1 > bg2) return 'BG1';
    if (bg2 > bg1) return 'BG2';
    return 'unknown';
  }

  /** Kill-Statistik und Gruppenzeit aus dem Charinfo-Datensatz. Nur Anzeige. */
  getStats(ch: GameCharacter): CharStats {
    const { dv, off } = this.rec(ch);
    const at = off + CHARINFO.stats;
    const u = (o: number) => dv.getUint32(at + o, true);
    return {
      hoursInParty: (u(STATS.timeInParty) * 15) / 3600, // beim Spielercharakter meist 0
      killsTotal: u(STATS.gameKillsCount),
      killsXpTotal: u(STATS.gameKillsXp),
      killsChapter: u(STATS.chapterKillsCount),
      strongestKillXp: u(STATS.strongestKillXp),
    };
  }

  /** Name des Spielercharakters (max. 20 Zeichen, wie EEKeeper). Nur wenn dort bereits ein Name steht. */
  setPlayerName(ch: GameCharacter, name: string): void {
    if (!ch.name) throw new ChrFormatError('Dieser Charakter hat keinen Namen im Charinfo-Block (NPC mit StrRef)');
    ch.name = name.slice(0, 20);
    this.nameTouched.add(ch);
  }

  /** Datensatz-Bytes eines Charakters, mit Blick auf den Ort im jeweiligen Puffer. */
  private rec(ch: GameCharacter): { dv: DataView; off: number } {
    const added = this.addedRecords.get(ch);
    if (added) return { dv: new DataView(added.buffer, added.byteOffset, added.byteLength), off: 0 };
    return { dv: this.dv, off: this.recordOffsets.get(ch)! };
  }

  private patchedRecord(ch: GameCharacter): Uint8Array {
    const added = this.addedRecords.get(ch);
    const rec = this.recordOffsets.get(ch)!;
    const copy = added ? added.slice() : this.bytes.slice(rec, rec + CHARINFO.size);
    const place = this.placeTouched.get(ch);
    const joined = this.membership.get(ch);
    if (joined !== undefined) {
      const cv = new DataView(copy.buffer, copy.byteOffset, copy.byteLength);
      cv.setUint16(REC.selected, joined ? 1 : 0, true);
      copy[CHARINFO.stats + STATS.partyFlag] = joined ? 1 : 0;
    }
    if (place) {
      const cv = new DataView(copy.buffer, copy.byteOffset, copy.byteLength);
      cv.setUint16(CHARINFO.partyPosition, ch.inParty ? ch.partyPosition : 0xffff, true);
      const area = copy.subarray(CHARINFO.area, CHARINFO.area + 8);
      area.fill(0);
      for (let i = 0; i < Math.min(8, ch.area.length); i++) area[i] = ch.area.charCodeAt(i) & 0xff;
      if (place.x !== undefined) cv.setUint16(CHARINFO.area + 8, place.x, true);
      if (place.y !== undefined) cv.setUint16(CHARINFO.area + 10, place.y, true);
    }
    if (this.nameTouched.has(ch)) {
      const target = copy.subarray(CHARINFO.name, CHARINFO.name + CHARINFO.nameLen);
      target.fill(0);
      for (let i = 0; i < Math.min(ch.name.length, CHARINFO.nameLen - 1); i++) target[i] = ch.name.charCodeAt(i) & 0xff;
    }
    return copy;
  }

  /**
   * Nimmt einen Charakter in die Gruppe auf oder setzt ihn auf einen anderen Platz. Ort und Koordinaten kommen in den
   * Charinfo-Block, das Spiel setzt die Figur beim Laden dorthin. Die Gruppe darf höchstens sechs Mitglieder haben.
   */
  placeInParty(ch: GameCharacter, position: number, place?: { area?: string; x?: number; y?: number }): void {
    if (position < 0 || position > PARTY_MAX - 1) throw new RangeError('Gruppenplatz 0 bis 5');
    const others = this.characters.filter((c) => c !== ch && c.inParty && c.partyPosition === position);
    if (others.length) throw new RangeError(`Gruppenplatz ${position} ist schon vergeben`);
    if (!ch.inParty) this.membership.set(ch, true);
    ch.inParty = true;
    ch.partyPosition = position;
    if (place?.area) ch.area = place.area;
    this.placeTouched.set(ch, { x: place?.x, y: place?.y });
    this.partyChanged = true;
  }

  /** Anzahl der Gruppenmitglieder. */
  get partySize(): number {
    return this.characters.filter((c) => c.inParty).length;
  }

  /** Ob sich die Gruppe ändern lässt: nur bei lückenlos aufgebauten Dateien (siehe checkLayout). */
  get canChangeParty(): boolean {
    return this.layoutOk;
  }

  /** Kleinster freier Gruppenplatz (0 bis 5), null wenn die Gruppe voll ist. */
  freePartyPosition(): number | null {
    const used = new Set(this.characters.filter((c) => c.inParty).map((c) => c.partyPosition));
    for (let p = 0; p < PARTY_MAX; p++) if (!used.has(p)) return p;
    return null;
  }

  /** Charaktere außerhalb der Gruppe, die sich aufnehmen lassen (Gefährten des Spiels). */
  outsiders(): GameCharacter[] {
    return this.characters.filter((c) => !c.inParty);
  }

  /**
   * Nimmt einen Charakter, der schon im Spielstand steht (z. B. Imoen), in die Gruppe auf und stellt ihn an den
   * angegebenen Ort. Der Platz ist der erste freie.
   */
  joinParty(ch: GameCharacter, place: { area: string; x: number; y: number }): void {
    if (ch.inParty) throw new RangeError('Der Charakter ist schon in der Gruppe');
    const position = this.freePartyPosition();
    if (position === null) throw new RangeError(`Die Gruppe ist voll (höchstens ${PARTY_MAX})`);
    this.placeInParty(ch, position, place);
  }

  /**
   * Nimmt einen Charakter aus einer .chr-Datei neu in den Spielstand und die Gruppe auf, auf den ersten freien
   * Platz. Der Datensatz entsteht aus einem vorhandenen als Vorlage (gleiche Version des Formats), alles
   * Persönliche (Statistik, Gesprächszähler, Lieblingszauber) wird geleert, Schnellzugriff und Namen liefert die .chr.
   */
  addCharacter(chr: ChrFile, place: { area: string; x: number; y: number }): GameCharacter {
    if (!this.layoutOk) throw new ChrFormatError('Diese Datei ist anders aufgebaut als erwartet, die Gruppe lässt sich hier nicht ändern.');
    const position = this.freePartyPosition();
    if (position === null) throw new RangeError(`Die Gruppe ist voll (höchstens ${PARTY_MAX})`);
    const name = chr.name.slice(0, CHARINFO.nameLen - 1);
    const record = this.newRecord(chr, name);
    const ch: GameCharacter = { index: this.nextIndex++, inParty: false, partyPosition: 0xffff, area: place.area, name, cre: chr };
    this.characters.push(ch);
    this.addedRecords.set(ch, record);
    this.creOriginal.set(ch, { offset: 0, size: -1 }); // -1: gilt immer als geändert, es gibt keinen Originalblock
    this.placeInParty(ch, position, place);
    return ch;
  }

  private newRecord(chr: ChrFile, name: string): Uint8Array {
    const template = this.characters.find((c) => !c.inParty && !this.addedRecords.has(c)) ?? this.characters.find((c) => !this.addedRecords.has(c));
    const rec = new Uint8Array(CHARINFO.size);
    if (template) {
      const off = this.recordOffsets.get(template)!;
      rec.set(this.bytes.subarray(off, off + CHARINFO.size));
    }
    const dv = new DataView(rec.buffer);
    dv.setUint32(REC.orientation, 0, true);
    rec.fill(0, REC.talkCounts, REC.talkCountsEnd); // Gesprächszähler
    // Schnellzugriff: aus der .chr, oder leere Vorgaben wie beim Spiel (Faust/Standardplätze, Schnellgegenstände frei).
    const quick = chr.headerQuickSlots();
    if (quick.some((b) => b !== 0)) rec.set(quick, QUICK_START);
    else {
      rec.fill(0, QUICK_START, QUICK_START + QUICK_LEN);
      [0x23, 0x0a, 0x0a, 0x0a].forEach((v, i) => dv.setUint16(QUICK_START + i * 2, v, true));
      rec.fill(0xff, QUICK_START + 0x28, QUICK_START + QUICK_LEN);
    }
    rec.fill(0, CHARINFO.name, REC.statsEnd); // Name und Statistik leeren (Kills, Zeit, Lieblingszauber, Stimme ...)
    for (let i = 0; i < name.length; i++) rec[CHARINFO.name + i] = name.charCodeAt(i) & 0xff;
    rec[CHARINFO.stats + STATS.firstLetter] = 0x2a; // "*"
    const ref = '*' + (name.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 7) || 'NEU');
    rec.fill(0, REC.resref, REC.resref + 8);
    for (let i = 0; i < ref.length; i++) rec[REC.resref + i] = ref.charCodeAt(i);
    return rec;
  }

  /**
   * Der Charakter als eigenständige .chr-Datei (zum Weitergeben oder Wiederaufnehmen in einer Gruppe). Der Kopf
   * (Name, Schnellzugriff) kommt aus dem Charinfo-Datensatz, der CRE-Block aus dem aktuellen Stand im Editor.
   */
  exportChr(ch: GameCharacter): ArrayBuffer {
    const cre = ch.cre.creBytes();
    const { dv, off } = this.rec(ch);
    const rec = new Uint8Array(dv.buffer, dv.byteOffset + off, CHARINFO.size);
    const out = new Uint8Array(100 + cre.length);
    out.set([0x43, 0x48, 0x52, 0x20, 0x56, 0x32, 0x2e, 0x30], 0); // "CHR V2.0"
    const name = (ch.cre.name || ch.name || 'Charakter').slice(0, 20);
    for (let i = 0; i < name.length; i++) out[8 + i] = name.charCodeAt(i) & 0xff;
    const hv = new DataView(out.buffer);
    hv.setUint32(0x28, 100, true);
    hv.setUint32(0x2c, cre.length, true);
    out.set(rec.subarray(QUICK_START, QUICK_START + QUICK_LEN), 0x30);
    out.set(cre, 100);
    ChrFile.parse(out.buffer.slice(0)); // Gegenprobe: wieder lesbar
    return out.buffer;
  }

  /** Aktueller Ort eines Charakters (Gebiet und Koordinaten aus dem Charinfo-Block). */
  placeOf(ch: GameCharacter): { area: string; x: number; y: number } {
    const { dv, off } = this.rec(ch);
    const touched = this.placeTouched.get(ch);
    return {
      area: ch.area,
      x: touched?.x ?? dv.getUint16(off + CHARINFO.area + 8, true),
      y: touched?.y ?? dv.getUint16(off + CHARINFO.area + 10, true),
    };
  }

  /**
   * Nimmt einen Charakter aus der Gruppe. Gefährten des Spiels bleiben im Spielstand (außerhalb der Gruppe), ein in
   * dieser Sitzung neu aufgenommener Charakter verschwindet wieder ganz. Die übrigen rücken lückenlos nach.
   */
  removeFromParty(ch: GameCharacter): void {
    if (ch.partyPosition === 0 && ch.inParty) throw new RangeError('Der Spielercharakter bleibt in der Gruppe');
    if (this.addedRecords.has(ch)) {
      this.characters.splice(this.characters.indexOf(ch), 1);
      this.addedRecords.delete(ch);
      this.creOriginal.delete(ch);
      this.placeTouched.delete(ch);
      this.membership.delete(ch);
    } else {
      if (ch.inParty) this.membership.set(ch, false);
      ch.inParty = false;
      ch.partyPosition = 0xffff;
      this.placeTouched.set(ch, this.placeTouched.get(ch) ?? {});
    }
    this.compactParty();
    this.partyChanged = true;
  }

  /** Nummeriert die Gruppenplätze lückenlos ab 0 neu, in der bisherigen Reihenfolge. */
  private compactParty(): void {
    const party = this.characters.filter((c) => c.inParty).sort((a, b) => a.partyPosition - b.partyPosition);
    party.forEach((c, i) => {
      if (c.partyPosition === i) return;
      c.partyPosition = i;
      this.placeTouched.set(c, this.placeTouched.get(c) ?? {});
    });
  }

  /** Setzt Hauptgebiet und aktuelles Gebiet des Spielstands (z. B. "AR0700"). */
  setAreas(code: string): void {
    for (const field of [GAME.masterArea, GAME.currentArea]) {
      this.bytes.fill(0, field, field + 8);
      for (let i = 0; i < Math.min(8, code.length); i++) this.bytes[field + i] = code.charCodeAt(i) & 0xff;
    }
  }

  /**
   * Alle globalen Variablen in Dateireihenfolge (Datensätze zu 84 Bytes: Name 32 Bytes, Wert bei +0x28).
   * Shadow Keeper zeigt sie im Reiter „Global Vars“. Liegt die Tabelle nicht vollständig in der Datei, ist die Liste leer.
   */
  getGlobals(): GlobalVar[] {
    const off = this.dv.getUint32(GAME.globalsOffset, true);
    const n = this.dv.getUint32(GAME.globalsCount, true);
    if (!n || off < GAME.headerSize || off + n * GLOBAL_SIZE > this.bytes.length) return [];
    const out: GlobalVar[] = [];
    for (let i = 0; i < n; i++) {
      const o = off + i * GLOBAL_SIZE;
      out.push({ index: i, name: this.readLatin1(o, 32), value: this.dv.getInt32(o + GLOBAL_VALUE, true) });
    }
    return out;
  }

  /** Setzt den Wert der Variablen an Position index (aus getGlobals). Die Dateigröße bleibt gleich. */
  setGlobalAt(index: number, value: number): void {
    const off = this.dv.getUint32(GAME.globalsOffset, true);
    const n = this.dv.getUint32(GAME.globalsCount, true);
    if (!Number.isInteger(index) || index < 0 || index >= n || off + n * GLOBAL_SIZE > this.bytes.length) throw new RangeError(`Keine Variable an Position ${index}`);
    const v = Math.max(-0x80000000, Math.min(0x7fffffff, Math.trunc(value)));
    this.dv.setInt32(off + index * GLOBAL_SIZE + GLOBAL_VALUE, v, true);
  }

  /** Ändert den Wert einer vorhandenen globalen Variablen. false, wenn es sie nicht gibt. */
  setGlobal(name: string, value: number): boolean {
    const off = this.dv.getUint32(GAME.globalsOffset, true);
    const n = this.dv.getUint32(GAME.globalsCount, true);
    for (let i = 0; i < n; i++) {
      const o = off + i * GLOBAL_SIZE;
      if (this.readLatin1(o, 32).toUpperCase() === name.toUpperCase()) {
        this.dv.setInt32(o + GLOBAL_VALUE, value, true);
        return true;
      }
    }
    return false;
  }

  getGlobal(name: string): number | undefined {
    const off = this.dv.getUint32(GAME.globalsOffset, true);
    const n = this.dv.getUint32(GAME.globalsCount, true);
    for (let i = 0; i < n; i++) {
      const o = off + i * GLOBAL_SIZE;
      if (this.readLatin1(o, 32).toUpperCase() === name.toUpperCase()) return this.dv.getInt32(o + GLOBAL_VALUE, true);
    }
    return undefined;
  }

  /**
   * Schreibt Änderungen zurück. Ändert sich keine CRE-Größe (Attribute, HP, Gold, Name ...), bleiben
   * alle übrigen Bytes identisch. Ändert sich eine Größe (Inventar), wird die Datei wie in EEKeepers
   * Write() in fester Reihenfolge neu aufgebaut und alle betroffenen Offsets werden angepasst.
   */
  toArrayBuffer(): ArrayBuffer {
    const cres = new Map<GameCharacter, Uint8Array>();
    let sizesChanged = false;
    for (const ch of this.characters) {
      const cre = ch.cre.creBytes();
      cres.set(ch, cre);
      if (cre.length !== this.creOriginal.get(ch)!.size) sizesChanged = true;
    }
    return sizesChanged || this.partyChanged ? this.rebuild(cres) : this.patchInPlace(cres);
  }

  private patchInPlace(cres: Map<GameCharacter, Uint8Array>): ArrayBuffer {
    const out = this.bytes.slice();
    for (const ch of this.characters) {
      out.set(cres.get(ch)!, this.creOriginal.get(ch)!.offset);
      if (this.nameTouched.has(ch)) {
        const rec = this.recordOffsets.get(ch)!;
        out.set(this.patchedRecord(ch), rec);
      }
    }
    // Gold und Reputation wurden direkt in this.bytes geschrieben, die Kopie enthält sie bereits.
    return out.buffer;
  }

  private rebuild(cres: Map<GameCharacter, Uint8Array>): ArrayBuffer {
    if (!this.layoutOk) {
      throw new ChrFormatError('Diese Datei ist anders aufgebaut als erwartet. Größenänderungen sind hier nicht sicher, nur Werte ändern.');
    }
    const header = this.bytes.slice(0, GAME.headerSize);
    const hv = new DataView(header.buffer);
    const chunks: Uint8Array[] = [header];
    let cursor = GAME.headerSize;

    const emit = (inParty: boolean, offsetField: number, countField: number) => {
      const list = this.characters.filter((c) => c.inParty === inParty);
      if (inParty && this.partyChanged) list.sort((a, b) => a.partyPosition - b.partyPosition);
      hv.setUint32(countField, list.length, true);
      if (!list.length) return;
      const table = new Uint8Array(list.length * CHARINFO.size);
      const tv = new DataView(table.buffer);
      const tableStart = cursor;
      cursor += table.length;
      const blocks: Uint8Array[] = [];
      list.forEach((ch, i) => {
        const cre = cres.get(ch)!;
        table.set(this.patchedRecord(ch), i * CHARINFO.size);
        tv.setUint32(i * CHARINFO.size + CHARINFO.creOffset, cursor, true);
        tv.setUint32(i * CHARINFO.size + CHARINFO.creSize, cre.length, true);
        cursor += cre.length;
        blocks.push(cre);
      });
      hv.setUint32(offsetField, tableStart, true);
      chunks.push(table, ...blocks);
    };
    emit(true, GAME.partyOffset, GAME.partyCount);
    emit(false, GAME.outOffset, GAME.outCount);

    // Der Rest (Variablen, Journal, Familiar-Block) wird unverändert übernommen und wandert um delta.
    const delta = cursor - this.restStart;
    const rest = this.bytes.slice(this.restStart);
    for (const field of TAIL_OFFSET_FIELDS) {
      const v = hv.getUint32(field, true);
      if (v >= this.restStart) hv.setUint32(field, v + delta, true);
    }
    const oldFamiliar = this.dv.getUint32(GAME.familiarOffset, true);
    if (oldFamiliar >= this.restStart && oldFamiliar + FAMILIAR_EXTRA_OFFSET + 4 <= this.bytes.length) {
      const at = oldFamiliar - this.restStart + FAMILIAR_EXTRA_OFFSET;
      const rv = new DataView(rest.buffer);
      const v = rv.getUint32(at, true);
      if (v >= this.restStart) rv.setUint32(at, v + delta, true);
    }
    chunks.push(rest);

    const total = chunks.reduce((n, c) => n + c.length, 0);
    const out = new Uint8Array(total);
    let pos = 0;
    for (const c of chunks) {
      out.set(c, pos);
      pos += c.length;
    }
    return out.buffer;
  }
}
