import {
  CHR,
  CRE,
  LIMITS,
  NUM_ITEM_SLOTS,
  SIZE,
  type CreField,
  type Field,
} from './schema.js';
import { effectiveSlotMax, equipmentHpBonus } from './item-effects.js';

export class ChrFormatError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ChrFormatError';
  }
}

export interface ParseOptions {
  /** Entspricht EEKeepers _bIgnoreDataVersions: Versionsstrings nicht prüfen. */
  ignoreVersions?: boolean;
  /** Kodierung für Namensfelder. 'latin1' erhält jedes Byte verlustfrei. */
  textEncoding?: 'latin1' | 'utf-8';
}

export interface InventoryItem {
  resref: string; // z. B. "STAF01" (max. 8 Zeichen, Groß-/Kleinschreibung egal)
  expiry: number; // u16 @+8, von EEKeeper als "unknown" behandelt
  qty1: number; // Ladungen/Menge 1
  qty2: number;
  qty3: number;
  flags: number; // u32, Bit 0 = identifiziert
}

export interface RawEffect {
  type: number; // Effekt-Opcode-Feld (dwAffectType), 0xE9 = Waffenfertigkeit
  np1: number;
  np2: number;
  flags: number;
}

/** Ein Effekt auf dem Charakter, für die Effektliste (Felder der eingebetteten EFF-V2-Struktur). */
export interface EffectEntry {
  /** Position in der Effektliste der Datei. */
  index: number;
  opcode: number;
  target: number;
  power: number;
  param1: number;
  param2: number;
  /** Timing-Modus (0 = begrenzt, 1 = dauerhaft, 2 = solange getragen, 9 = dauerhaft nach Tod ...). */
  timing: number;
  duration: number;
  /** Zugehörige Ressource, z. B. ein Zauber oder Bild (8 Zeichen, leer wenn keine). */
  resource: string;
  /** Quelle (Gegenstand oder Zauber, der den Effekt gesetzt hat). */
  source: string;
}

export interface KnownSpell {
  resref: string;
  level: number; // 0-basiert: 0 = Grad 1
  type: number; // 0 = Priester/Druide, 1 = Magier, 2 = angeboren
}

export interface MemorizedSpell {
  resref: string;
  memorized: number; // 1 = einsatzbereit, 0 = verbraucht
}

/** Ein Eintrag der Memorierungsinfo: Zauberplätze je Typ und Grad. */
export interface SpellSlot {
  type: number;
  /** 0-basiert: 0 = Grad 1. */
  level: number;
  /** Zauberplätze. EEKeeper schreibt beide Zähler gleich. */
  max: number;
  max2: number;
}

/** Ein memorierter Zauber, zusammengefasst: wie oft memoriert und wie oft davon noch bereit. */
export interface MemorizedGroup {
  resref: string;
  type: number;
  level: number;
  times: number;
  ready: number;
}

export interface SpellBook {
  known: KnownSpell[];
  slots: SpellSlot[];
  memorized: MemorizedGroup[];
}

export interface Proficiency {
  /** Stat-ID des Effekts (89..115), siehe PROFICIENCY_IDS. */
  id: number;
  /** Sterne der ersten Klasse (0..5). */
  first: number;
  /** Sterne der zweiten Klasse, nur bei Dual-Class belegt. */
  second: number;
}

const EMPTY_SLOT = 0xffff;
/** Effekt-Opcode der Waffenfertigkeiten (EEKeeper: AFF_TYPE_PROF). */
const EFFECT_PROFICIENCY = 0xe9;
/** Oder-Verknüpfung aller CRE_FLAG_WAS_*-Flags: gesetzt heißt Dual-Class. */
const DUALCLASS_FLAGS = 0x000001f8;

// Lage der Felder innerhalb eines eingebetteten V2-Effekts (264 Bytes).
const EFF = { type: 0x08, target: 0x0c, power: 0x10, np1: 0x14, np2: 0x18, flags: 0x1c, duration: 0x20, prob1: 0x24, resource: 0x28, parent: 0x8c } as const;

/** Effekt-Opcodes, die beim Speichern entfernt werden: Gift, Verlangsamung, Betäubung. */
const EFFECT_HARMFUL = new Set([25, 40, 45]);
/** Begleiter dieser Zustände unter derselben Quelle: Statussymbol am Porträt und Klang. */
const EFFECT_COMPANION = new Set([142, 174]);

const hiTribble = (b: number) => (b >> 3) & 0x07;
const loTribble = (b: number) => b & 0x07;
const makeTribble = (lo: number, hi: number) => ((hi << 3) | (lo & 0x07)) & 0xff;

/**
 * Hält den Original-Puffer und gibt typisierten Zugriff darauf.
 *
 * Zwei Schreibwege:
 *  1. Skalare Felder (Attribute, HP, Gold, Name ...) werden direkt im Puffer gepatcht.
 *     Alle unbekannten oder unreferenzierten Bytes bleiben dabei byteidentisch erhalten.
 *  2. Strukturelle Änderungen (Inventar) setzen das Flag `structureDirty`. Dann baut
 *     `toArrayBuffer()` den CRE-Block wie EEKeepers Write() neu auf und berechnet alle Offsets.
 */
export class ChrFile {
  private bytes: Uint8Array;
  private dv: DataView;
  private readonly creBase: number;
  private readonly enc: 'latin1' | 'utf-8';

  // Lazy geladene Abschnitte, nur für den Rebuild-Pfad.
  private sections: Sections | null = null;
  private structureDirty = false;
  /** Wurde irgendein Feld geändert? Nur dann greift die Tot-Regel (unberührte Charaktere bleiben byteidentisch). */
  private edited = false;

  private constructor(buffer: ArrayBuffer, opts: ParseOptions) {
    // Eigene Kopie: der Aufrufer behält seinen Puffer unverändert.
    this.bytes = new Uint8Array(buffer.slice(0));
    this.dv = new DataView(this.bytes.buffer);
    this.enc = opts.textEncoding ?? 'latin1';
    this.creBase = this.dv.getUint32(CHR.dataStart.off, true);
  }

  static parse(buffer: ArrayBuffer, opts: ParseOptions = {}): ChrFile {
    if (buffer.byteLength < SIZE.CHR_HEADER + SIZE.CRE_HEADER) {
      throw new ChrFormatError(
        `Datei zu klein (${buffer.byteLength} Bytes, mindestens ${SIZE.CHR_HEADER + SIZE.CRE_HEADER} erwartet)`,
      );
    }
    const file = new ChrFile(buffer, opts);
    file.validate(opts.ignoreVersions ?? false);
    return file;
  }

  /**
   * Baut aus einem rohen CRE-Block (z. B. aus einer .gam-Datei) ein ChrFile mit synthetischem
   * CHR-Header. So lässt sich der gesamte CRE-Code für Spielstände wiederverwenden.
   */
  static wrapCre(cre: Uint8Array, opts: ParseOptions = {}): ChrFile {
    const buf = new Uint8Array(SIZE.CHR_HEADER + cre.length);
    buf.set(cre, SIZE.CHR_HEADER);
    buf.set([0x43, 0x48, 0x52, 0x20], CHR.signature.off); // "CHR "
    buf.set([0x56, 0x32, 0x2e, 0x30], CHR.version.off); // "V2.0"
    const dv = new DataView(buf.buffer);
    dv.setUint32(CHR.dataStart.off, SIZE.CHR_HEADER, true);
    dv.setUint32(CHR.dataLen.off, cre.length, true);
    return ChrFile.parse(buf.buffer, opts);
  }

  /**
   * Die 52 Bytes Schnellzugriff aus dem CHR-Header (Schnellwaffen, Schnellzauber, Schnellgegenstände). Sie
   * entsprechen dem Charinfo-Datensatz im Spielstand ab 0x8C bis vor den Namen (0xC0).
   */
  headerQuickSlots(): Uint8Array {
    return this.bytes.slice(CHR.quickSlots.off, CHR.quickSlots.off + 0x34);
  }

  /** Nur der CRE-Block (ohne CHR-Header) im aktuellen Stand, Gegenstück zu wrapCre(). */
  creBytes(): Uint8Array {
    const out = new Uint8Array(this.toArrayBuffer());
    const start = new DataView(out.buffer).getUint32(CHR.dataStart.off, true);
    return out.slice(start);
  }

  /**
   * Neuer Charakter von Grund auf: ein minimaler, gültiger CRE-Block ohne Zauber, Gegenstände oder Effekte,
   * mit unverfänglichen Platzhaltern bei allem, was diese Fabrik nicht selbst setzt (10 auf jedes Attribut,
   * 8 Trefferpunkte, ETW0 20 wie bei Stufe 1 in jeder Klasse, Rettungswürfe grob 16, keine Fertigkeiten).
   * Trefferpunkte, Rettungswürfe, Fertigkeiten und Zauber sind nicht klassenspezifisch berechnet, das bleibt
   * einer späteren Ausbaustufe vorbehalten oder der Nachbearbeitung von Hand.
   */
  static blank(): ChrFile {
    const creLen = SIZE.CRE_HEADER + SIZE.ITEM_SLOTS;
    const cre = new Uint8Array(creLen);
    const dv = new DataView(cre.buffer);
    const enc = (s: string) => Uint8Array.from(s, (c) => c.charCodeAt(0));
    cre.set(enc('CRE '), CRE.signature.off);
    cre.set(enc('V1.0'), CRE.version.off);
    dv.setUint32(CRE.longNameStrRef.off, 0xffffffff, true);
    dv.setUint32(CRE.shortNameStrRef.off, 0xffffffff, true);
    dv.setInt16(CRE.hpCurrent.off, 8, true);
    dv.setUint16(CRE.hpBase.off, 8, true);
    cre[CRE.effStructure.off] = 1; // EFF V2, wie im Rest des Editors vorausgesetzt
    dv.setUint8(CRE.reputation.off, 100); // Spielwert 10, geringfügig: die tatsächliche Gruppenreputation steht im Spielstand
    dv.setInt16(CRE.ac1.off, 10, true);
    dv.setInt16(CRE.ac2.off, 10, true);
    cre[CRE.thac0.off] = 20; // Stufe 1: in jeder Klasse ETW0 20 vor Boni
    cre[CRE.attacks.off] = 2; // 1 Angriff/Runde (Feld ist verdoppelt gespeichert)
    for (const f of [CRE.saveDeath, CRE.saveWands, CRE.savePoly, CRE.saveBreath, CRE.saveSpells]) cre[f.off] = 16; // grober Platzhalter, keine Klassentabelle
    for (const f of [CRE.str, CRE.int, CRE.wis, CRE.dex, CRE.con, CRE.cha]) cre[f.off] = 10;
    cre[CRE.race.off] = 1; // Mensch
    cre[CRE.class.off] = 2; // Kämpfer
    cre[CRE.gender.off] = 1; // männlich
    cre[CRE.sex.off] = 1;
    cre[CRE.alignment.off] = 0x22; // Neutral
    cre[CRE.levelFirst.off] = 1;
    dv.setUint32(CRE.kit.off, 0x40000000, true); // NO_KIT (Grundklasse)
    dv.setUint8(CRE.enemyAlly.off, 2); // EA.IDS: 2 = PC
    for (let i = 0; i < 100; i++) dv.setUint32(CRE.strRefs.off + i * 4, 0xffffffff, true); // kein Sound-Set
    const slotsOff = SIZE.CRE_HEADER;
    for (let i = 0; i < NUM_ITEM_SLOTS; i++) dv.setUint16(slotsOff + i * 2, EMPTY_SLOT, true);
    dv.setUint32(CRE.itemSlotsOffset.off, slotsOff, true);
    dv.setUint32(CRE.knownSpellsOffset.off, SIZE.CRE_HEADER, true);
    dv.setUint32(CRE.memInfoOffset.off, SIZE.CRE_HEADER, true);
    dv.setUint32(CRE.memSpellsOffset.off, SIZE.CRE_HEADER, true);
    dv.setUint32(CRE.itemsOffset.off, SIZE.CRE_HEADER, true);
    dv.setUint32(CRE.effectsOffset.off, SIZE.CRE_HEADER, true);
    return ChrFile.wrapCre(cre);
  }

  // ---------------------------------------------------------------- Validierung

  private validate(ignoreVersions: boolean): void {
    if (this.readStr(CHR.signature, 0) !== 'CHR ') {
      throw new ChrFormatError('Signatur "CHR " fehlt, das ist keine .chr-Datei');
    }
    const chrVersion = this.readStr(CHR.version, 0);
    if (!ignoreVersions && chrVersion !== 'V2.0' && chrVersion !== 'V2.1') {
      throw new ChrFormatError(`Nicht unterstützte CHR-Version "${chrVersion}"`);
    }
    if (this.creBase < SIZE.CHR_HEADER || this.creBase + SIZE.CRE_HEADER > this.bytes.length) {
      throw new ChrFormatError(`dataStart ${this.creBase} liegt außerhalb der Datei`);
    }
    if (this.readStr(CRE.signature, this.creBase) !== 'CRE ') {
      throw new ChrFormatError('CRE-Signatur fehlt');
    }
    const creVersion = this.readStr(CRE.version, this.creBase);
    if (!ignoreVersions && creVersion !== 'V1.0') {
      throw new ChrFormatError(`Nicht unterstützte CRE-Version "${creVersion}"`);
    }
    // Alle Abschnitte müssen innerhalb der Datei liegen, sonst würden spätere Reads
    // beliebige Bytes interpretieren.
    const creLen = this.bytes.length - this.creBase;
    const check = (name: string, offF: CreField, cntF: CreField, size: number) => {
      const off = this.get(offF);
      const cnt = this.get(cntF);
      if (cnt > 0 && (off < SIZE.CRE_HEADER || off + cnt * size > creLen)) {
        throw new ChrFormatError(`Abschnitt "${name}" (Offset ${off}, Anzahl ${cnt}) liegt außerhalb der Datei`);
      }
    };
    check('Bekannte Zauber', 'knownSpellsOffset', 'knownSpellsCount', SIZE.KNOWN_SPELL);
    check('Memorierungsinfo', 'memInfoOffset', 'memInfoCount', SIZE.MEM_INFO);
    check('Memorierte Zauber', 'memSpellsOffset', 'memSpellsCount', SIZE.MEM_SPELL);
    check('Inventar', 'itemsOffset', 'itemsCount', SIZE.ITEM);
    check('Effekte', 'effectsOffset', 'effectsCount', SIZE.EFFECT_V2);
    const slotsOff = this.get('itemSlotsOffset');
    if (slotsOff < SIZE.CRE_HEADER || slotsOff + SIZE.ITEM_SLOTS > creLen) {
      throw new ChrFormatError('Item-Slot-Tabelle liegt außerhalb der Datei');
    }
    if (this.get('itemsCount') > NUM_ITEM_SLOTS) {
      throw new ChrFormatError(`Zu viele Items (${this.get('itemsCount')} > ${NUM_ITEM_SLOTS})`);
    }
  }

  // ------------------------------------------------------------ Low-Level-Zugriff

  /** Liest ein Feld. CHR-Felder mit base = 0, CRE-Felder mit base = creBase. */
  private readNum(field: Field, base: number): number {
    const at = base + field.off;
    switch (field.type) {
      case 'u8':
        return this.dv.getUint8(at);
      case 'i8':
        return this.dv.getInt8(at);
      case 'u16':
        return this.dv.getUint16(at, true); // true = little-endian, NIE weglassen
      case 'i16':
        return this.dv.getInt16(at, true);
      case 'u32':
        return this.dv.getUint32(at, true);
      case 'i32':
        return this.dv.getInt32(at, true);
      default:
        throw new Error(`Kein numerischer Typ: ${field.type}`);
    }
  }

  private writeNum(field: Field, base: number, value: number): void {
    const at = base + field.off;
    switch (field.type) {
      case 'u8':
        this.dv.setUint8(at, value);
        break;
      case 'i8':
        this.dv.setInt8(at, value);
        break;
      case 'u16':
        this.dv.setUint16(at, value, true);
        break;
      case 'i16':
        this.dv.setInt16(at, value, true);
        break;
      case 'u32':
        this.dv.setUint32(at, value, true);
        break;
      case 'i32':
        this.dv.setInt32(at, value, true);
        break;
      default:
        throw new Error(`Kein numerischer Typ: ${field.type}`);
    }
  }

  private readStr(field: Field, base: number): string {
    return this.decodeBytes(this.bytes.subarray(base + field.off, base + field.off + (field.len ?? 0)));
  }

  private writeStr(field: Field, base: number, value: string): void {
    this.edited = true;
    const len = field.len ?? 0;
    const encoded = this.encodeText(value, len - 1); // letztes Byte bleibt NUL, wie qstrncpy(len-1)
    const target = this.bytes.subarray(base + field.off, base + field.off + len);
    target.fill(0);
    target.set(encoded);
  }

  /** Bytes bis zum ersten NUL als Text. */
  private decodeBytes(raw: Uint8Array): string {
    let end = raw.indexOf(0);
    if (end < 0) end = raw.length;
    const slice = raw.subarray(0, end);
    if (this.enc === 'utf-8') return new TextDecoder('utf-8').decode(slice);
    let s = '';
    for (let i = 0; i < slice.length; i++) s += String.fromCharCode(slice[i]!);
    return s;
  }

  private encodeText(value: string, maxBytes: number): Uint8Array {
    if (this.enc === 'utf-8') {
      let out = new TextEncoder().encode(value);
      if (out.length > maxBytes) {
        let cut = maxBytes;
        // Nicht mitten in einer UTF-8-Sequenz abschneiden (Folgebytes = 10xxxxxx).
        while (cut > 0 && (out[cut]! & 0xc0) === 0x80) cut--;
        out = out.subarray(0, cut);
      }
      return out;
    }
    const out = new Uint8Array(Math.min(value.length, maxBytes));
    for (let i = 0; i < out.length; i++) {
      const code = value.charCodeAt(i);
      out[i] = code > 0xff ? 0x3f : code; // '?' für nicht darstellbare Zeichen
    }
    return out;
  }

  /** Generischer Zugriff auf jedes numerische CRE-Feld. */
  get(name: CreField): number {
    return this.readNum(CRE[name], this.creBase);
  }

  /** Generisches Schreiben ohne Bereichsprüfung. Für validierte Werte die Setter unten benutzen. */
  setRaw(name: CreField, value: number): void {
    this.edited = true;
    this.writeNum(CRE[name], this.creBase, value);
  }

  private setClamped(name: CreField, value: number, [min, max]: readonly [number, number]): void {
    if (!Number.isFinite(value)) throw new RangeError(`${name}: ungültiger Wert ${value}`);
    this.setRaw(name, Math.min(max, Math.max(min, Math.trunc(value))));
  }

  // ------------------------------------------------------------- Kernwerte

  /** Charaktername. Im .chr steht er im CHR-Header, das CRE-Feld ist meist leer. */
  get name(): string {
    return this.readStr(CHR.name, 0) || this.readStr(CRE.name, this.creBase);
  }
  set name(value: string) {
    this.writeStr(CHR.name, 0, value);
  }

  get strength(): number {
    return this.get('str');
  }
  set strength(v: number) {
    this.setClamped('str', v, LIMITS.attribute);
  }
  get strengthBonus(): number {
    return this.get('strBonus');
  }
  set strengthBonus(v: number) {
    this.setClamped('strBonus', v, LIMITS.strBonus);
  }
  get dexterity(): number {
    return this.get('dex');
  }
  set dexterity(v: number) {
    this.setClamped('dex', v, LIMITS.attribute);
  }
  get constitution(): number {
    return this.get('con');
  }
  set constitution(v: number) {
    this.setClamped('con', v, LIMITS.attribute);
  }
  get intelligence(): number {
    return this.get('int');
  }
  set intelligence(v: number) {
    this.setClamped('int', v, LIMITS.attribute);
  }
  get wisdom(): number {
    return this.get('wis');
  }
  set wisdom(v: number) {
    this.setClamped('wis', v, LIMITS.attribute);
  }
  get charisma(): number {
    return this.get('cha');
  }
  set charisma(v: number) {
    this.setClamped('cha', v, LIMITS.attribute);
  }

  get hpCurrent(): number {
    return this.get('hpCurrent');
  }
  set hpCurrent(v: number) {
    this.setClamped('hpCurrent', v, [-0x8000, 0x7fff]);
  }
  /**
   * Todesart aus den Zustandsbits (STATE.IDS): 0x40 gefroren, 0x80 versteinert, 0x100 explodiert, 0x200 verbrannt,
   * 0x400 zerfressen, 0x800 tot. null, wenn keines gesetzt ist. Negative Trefferpunkte allein sind noch keine Todesart.
   */
  get deathKind(): 'stone' | 'frozen' | 'exploded' | 'burned' | 'acid' | 'dead' | null {
    const st = this.get('stateFlags');
    if (st & 0x80) return 'stone';
    if (st & 0x40) return 'frozen';
    if (st & 0x100) return 'exploded';
    if (st & 0x200) return 'burned';
    if (st & 0x400) return 'acid';
    if (st & 0x800) return 'dead';
    return null;
  }

  /**
   * Belebt einen toten oder versteinerten Charakter wieder: Todesbits weg, Trefferpunkte voll.
   */
  revive(): void {
    this.setRaw('stateFlags', this.get('stateFlags') & ~0xfc0 & ~0x20);
    this.hpCurrent = Math.max(1, this.hpBase);
  }

  /**
   * Nur für die Ausgabedatei beim Speichern: belebt wieder oder heilt voll (einschließlich Bonus durch
   * ausgerüstete Gegenstände wie den Helm von Balduran, siehe item-effects.ts), kappt memorierte Zauber je
   * Grad auf die effektiv vorhandenen Plätze (gespeicherte Basis plus Ausrüstungsbonus, etwa ein Ring des
   * Zauberwissens) und memoriert den Rest voll. Ändert nicht die Anzeige im Editor, nur eine Kopie im Moment
   * des Speicherns (siehe recompute() in state.ts).
   * Aus der Effektliste entfernt es nur Gift, Verlangsamung und Betäubung (clearHarmfulEffects). Andere Zustände
   * (Festhalten, Versteinerung, Flüche) bleiben, dafür fehlt eine geprüfte Zuordnung, welche der rund 400
   * Effekt-Opcodes negativ sind.
   */
  prepareForSave(): void {
    const effectiveMax = this.hpBase + equipmentHpBonus(this);
    if (this.deathKind) {
      // Wiederbeleben heilt bewusst auf den vollen (auch ausgerüsteten) Wert.
      this.revive();
      this.hpCurrent = effectiveMax;
    } else {
      // Nie schwächer machen als vorher: die erkannte Ausrüstungswirkung ist nur eine Näherung
      // (siehe equipment.ts), sie darf lebende Charaktere nicht unter ihren Stand drücken.
      this.hpCurrent = Math.max(this.hpCurrent, effectiveMax);
    }
    const book = this.getSpellBook();
    // Kappt memorierte Zauber je Grad auf die vorhandenen Plätze, auch wenn sie schon vorher zu hoch standen
    // (das Spiel nimmt mehr an, als Plätze da sind, und lässt sie nach der Rast erneut zu).
    for (const slot of book.slots) {
      let remaining = Math.max(0, effectiveSlotMax(slot.max, this, slot.type, slot.level));
      for (const g of book.memorized) {
        if (g.type !== slot.type || g.level !== slot.level) continue;
        g.times = Math.max(0, Math.min(g.times, remaining));
        remaining -= g.times;
      }
    }
    book.memorized = book.memorized.filter((g) => g.times > 0);
    book.memorized.forEach((g) => (g.ready = g.times));
    this.setSpellBook(book);
    this.clearHarmfulEffects();
  }

  /**
   * Entfernt Gift, Verlangsamung und Betäubung samt ihrem Statussymbol und Klang (gleiche Quelle, z. B. derselbe
   * Zauber). Effekte, die nur gelten, solange ein Gegenstand getragen wird (Timing 2, 5 oder 8), bleiben, sonst
   * kämen sie nach dem Umlegen nicht wieder. Gibt die Zahl der entfernten Effekte zurück.
   */
  clearHarmfulEffects(): number {
    const s = this.loadSections();
    const info = s.effects.map((raw) => {
      const v = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
      let parent = '';
      for (let i = 0; i < 8; i++) {
        const b = raw[EFF.parent + i]!;
        if (!b) break;
        parent += String.fromCharCode(b);
      }
      return { type: v.getUint32(EFF.type, true), timing: v.getUint32(EFF.flags, true) & 0xff, parent };
    });
    const equipped = (t: number) => t === 2 || t === 5 || t === 8;
    const badParents = new Set(info.filter((e) => EFFECT_HARMFUL.has(e.type) && !equipped(e.timing) && e.parent).map((e) => e.parent));
    const drop = info.map((e) => {
      if (EFFECT_HARMFUL.has(e.type) && !equipped(e.timing)) return true;
      return EFFECT_COMPANION.has(e.type) && !equipped(e.timing) && e.parent !== '' && badParents.has(e.parent);
    });
    const removed = drop.filter(Boolean).length;
    if (removed) {
      s.effects = s.effects.filter((_, i) => !drop[i]);
      this.structureDirty = true;
      this.edited = true;
    }
    return removed;
  }

  get hpBase(): number {
    return this.get('hpBase');
  }
  set hpBase(v: number) {
    this.setClamped('hpBase', v, [0, 0xffff]);
  }

  get gold(): number {
    return this.get('gold');
  }
  set gold(v: number) {
    this.setClamped('gold', v, [0, 0xffffffff]);
  }
  get experience(): number {
    return this.get('exp');
  }
  set experience(v: number) {
    this.setClamped('exp', v, [0, 0xffffffff]);
  }

  /** Spielwert 0..20, gespeichert wird das 10-fache. */
  get reputation(): number {
    return Math.floor(this.get('reputation') / 10);
  }
  set reputation(v: number) {
    const clamped = Math.min(LIMITS.reputationGame[1], Math.max(LIMITS.reputationGame[0], Math.trunc(v)));
    this.setRaw('reputation', clamped * 10);
  }

  get armorClass(): number {
    return this.get('ac1');
  }
  set armorClass(v: number) {
    // EEKeeper schreibt beide AC-Felder identisch.
    this.setRaw('ac1', v);
    this.setRaw('ac2', v);
  }

  get thac0(): number {
    return this.get('thac0');
  }
  set thac0(v: number) {
    this.setClamped('thac0', v, LIMITS.thac0);
  }

  get levels(): [number, number, number] {
    return [this.get('levelFirst'), this.get('levelSecond'), this.get('levelThird')];
  }
  setLevel(index: 0 | 1 | 2, v: number): void {
    this.setClamped(['levelFirst', 'levelSecond', 'levelThird'][index] as CreField, v, LIMITS.level);
  }

  /**
   * Stellt sicher, dass ein "toter" Charakter keine HP hat. EEKeeper macht das beim Speichern,
   * weil das Spiel einen Charakter mit HP > 0 nicht wiederbeleben kann.
   */
  private applyDeathHpRule(): void {
    const DEAD_MASK = 0x800 | 0x400 | 0x200 | 0x100 | 0x80 | 0x40;
    if (this.get('stateFlags') & DEAD_MASK) this.setRaw('hpCurrent', 0);
  }

  // ------------------------------------------------------------- Abschnitte lesen

  private loadSections(): Sections {
    if (this.sections) return this.sections;
    const base = this.creBase;
    const slice = (off: number, len: number) => this.bytes.slice(base + off, base + off + len);

    const slotsAt = base + this.get('itemSlotsOffset');
    const slots: number[] = [];
    for (let i = 0; i < NUM_ITEM_SLOTS; i++) slots.push(this.dv.getUint16(slotsAt + i * 2, true));
    const slotTail = this.bytes.slice(slotsAt + NUM_ITEM_SLOTS * 2, slotsAt + SIZE.ITEM_SLOTS);

    const items: InventoryItem[] = [];
    const itemsAt = base + this.get('itemsOffset');
    for (let i = 0; i < this.get('itemsCount'); i++) {
      const o = itemsAt + i * SIZE.ITEM;
      items.push({
        resref: this.decodeBytes(this.bytes.subarray(o, o + 8)),
        expiry: this.dv.getUint16(o + 8, true),
        qty1: this.dv.getUint16(o + 10, true),
        qty2: this.dv.getUint16(o + 12, true),
        qty3: this.dv.getUint16(o + 14, true),
        flags: this.dv.getUint32(o + 16, true),
      });
    }

    const effects: Uint8Array[] = [];
    for (let i = 0; i < this.get('effectsCount'); i++) {
      effects.push(slice(this.get('effectsOffset') + i * SIZE.EFFECT_V2, SIZE.EFFECT_V2));
    }

    this.sections = {
      known: slice(this.get('knownSpellsOffset'), this.get('knownSpellsCount') * SIZE.KNOWN_SPELL),
      memInfo: slice(this.get('memInfoOffset'), this.get('memInfoCount') * SIZE.MEM_INFO),
      memSpells: slice(this.get('memSpellsOffset'), this.get('memSpellsCount') * SIZE.MEM_SPELL),
      slots,
      slotTail,
      items,
      effects,
    };
    return this.sections;
  }

  /** Alle 38 Inventarplätze; null = leer. Index siehe ITEM_SLOT. */
  getInventory(): (InventoryItem | null)[] {
    const s = this.loadSections();
    return s.slots.map((idx) => {
      if (idx === EMPTY_SLOT || idx >= s.items.length) return null;
      return { ...s.items[idx]! };
    });
  }

  /** Ersetzt das gesamte Inventar. Der Rebuild passiert erst beim Export. */
  setInventory(slots: readonly (InventoryItem | null)[]): void {
    if (slots.length !== NUM_ITEM_SLOTS) {
      throw new RangeError(`Erwartet genau ${NUM_ITEM_SLOTS} Slots, erhalten ${slots.length}`);
    }
    const s = this.loadSections();
    const newSlots: number[] = new Array(NUM_ITEM_SLOTS).fill(EMPTY_SLOT);
    const newItems: InventoryItem[] = [];
    slots.forEach((item, i) => {
      if (item && item.resref) {
        newSlots[i] = newItems.length; // dicht gepackt, in Slot-Reihenfolge (wie EEKeeper SetItems)
        newItems.push({ ...item });
      }
    });
    s.slots = newSlots;
    s.items = newItems;
    this.structureDirty = true;
    this.edited = true;
  }

  /** Effekte, soweit für die Anzeige nötig. Proficiencies haben type 0xE9 (np2 = Stat-ID, np1 = Sterne). */
  getEffects(): RawEffect[] {
    return this.loadSections().effects.map((raw) => {
      const v = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
      return {
        type: v.getUint32(0x08, true),
        np1: v.getInt32(0x14, true),
        np2: v.getInt32(0x18, true),
        flags: v.getUint32(0x1c, true),
      };
    });
  }

  /** Alle Effekte mit den Feldern, die Shadow Keeper im Reiter „Affects“ zeigt. */
  listEffects(): EffectEntry[] {
    const text = (raw: Uint8Array, at: number) => {
      let out = '';
      for (let i = 0; i < 8; i++) {
        const b = raw[at + i]!;
        if (!b) break;
        out += String.fromCharCode(b);
      }
      return out.trim().toUpperCase();
    };
    return this.loadSections().effects.map((raw, index) => {
      const v = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
      return {
        index,
        opcode: v.getUint32(EFF.type, true),
        target: v.getUint32(EFF.target, true),
        power: v.getUint32(EFF.power, true),
        param1: v.getInt32(EFF.np1, true),
        param2: v.getInt32(EFF.np2, true),
        timing: v.getUint32(EFF.flags, true) & 0xff,
        duration: v.getUint32(EFF.duration, true),
        resource: text(raw, EFF.resource),
        source: text(raw, EFF.parent),
      };
    });
  }

  /** Entfernt die Effekte an den angegebenen Positionen (aus listEffects). Gibt die Zahl der entfernten zurück. */
  removeEffects(indices: Iterable<number>): number {
    const s = this.loadSections();
    const drop = new Set([...indices].filter((i) => Number.isInteger(i) && i >= 0 && i < s.effects.length));
    if (!drop.size) return 0;
    s.effects = s.effects.filter((_, i) => !drop.has(i));
    this.structureDirty = true;
    this.edited = true;
    return drop.size;
  }

  /** Bekannte Zauber (Zauberbuch) in Dateireihenfolge. */
  getKnownSpells(): KnownSpell[] {
    const raw = this.loadSections().known;
    const v = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
    const out: KnownSpell[] = [];
    for (let o = 0; o + SIZE.KNOWN_SPELL <= raw.length; o += SIZE.KNOWN_SPELL) {
      out.push({
        resref: this.decodeBytes(raw.subarray(o, o + 8)),
        level: v.getUint16(o + 8, true),
        type: v.getUint16(o + 10, true),
      });
    }
    return out;
  }

  /** Memorierte Zauber in Dateireihenfolge. */
  getMemorizedSpells(): MemorizedSpell[] {
    const raw = this.loadSections().memSpells;
    const v = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
    const out: MemorizedSpell[] = [];
    for (let o = 0; o + SIZE.MEM_SPELL <= raw.length; o += SIZE.MEM_SPELL) {
      out.push({ resref: this.decodeBytes(raw.subarray(o, o + 8)), memorized: v.getUint32(o + 8, true) });
    }
    return out;
  }

  /**
   * Zauberbuch mit Zauberplätzen und memorierten Zaubern. Die Zuordnung memorierter Zauber zu Typ und Grad
   * ergibt sich aus der Memorierungsinfo (Index und Anzahl), wie in EEKeepers UpdateSpellInfo().
   */
  getSpellBook(): SpellBook {
    const s = this.loadSections();
    const iv = new DataView(s.memInfo.buffer, s.memInfo.byteOffset, s.memInfo.byteLength);
    const mem = this.getMemorizedSpells();
    const slots: SpellSlot[] = [];
    const groups = new Map<string, MemorizedGroup>();
    for (let o = 0; o + SIZE.MEM_INFO <= s.memInfo.length; o += SIZE.MEM_INFO) {
      const level = iv.getUint16(o, true);
      const type = iv.getUint16(o + 6, true);
      const index = iv.getUint32(o + 8, true);
      const count = iv.getUint32(o + 12, true);
      slots.push({ level, max: iv.getUint16(o + 2, true), max2: iv.getUint16(o + 4, true), type });
      for (let k = index; k < index + count && k < mem.length; k++) {
        const m = mem[k]!;
        const key = `${type}:${level}:${m.resref}`;
        const g = groups.get(key) ?? { resref: m.resref, type, level, times: 0, ready: 0 };
        g.times++;
        if (m.memorized) g.ready++;
        groups.set(key, g);
      }
    }
    return { known: this.getKnownSpells(), slots, memorized: [...groups.values()] };
  }

  /**
   * Schreibt das Zauberbuch zurück. Memorierte Zauber stehen danach in der Reihenfolge der Zauberplätze,
   * je Zauber "times" Mal, die ersten "ready" davon als einsatzbereit.
   * Fehlt zu einem memorierten Zauber der Zauberplatz-Eintrag, wird er ergänzt.
   */
  setSpellBook(book: SpellBook): void {
    const s = this.loadSections();
    const slots = book.slots.map((x) => ({ ...x }));
    for (const g of book.memorized) {
      if (g.times <= 0) continue;
      if (!slots.some((x) => x.type === g.type && (g.type === 2 || x.level === g.level))) {
        slots.push({ type: g.type, level: g.level, max: g.times, max2: g.times });
      }
    }
    const clamp16 = (v: number) => Math.min(0xffff, Math.max(0, Math.trunc(v)));

    const known = new Uint8Array(book.known.length * SIZE.KNOWN_SPELL);
    const kv = new DataView(known.buffer);
    book.known.forEach((k, i) => {
      const o = i * SIZE.KNOWN_SPELL;
      known.set(this.encodeText(k.resref, 8).subarray(0, 8), o);
      kv.setUint16(o + 8, clamp16(k.level), true);
      kv.setUint16(o + 10, clamp16(k.type), true);
    });

    const memInfo = new Uint8Array(slots.length * SIZE.MEM_INFO);
    const mv = new DataView(memInfo.buffer);
    const memRows: { resref: string; ready: boolean }[] = [];
    slots.forEach((slot, i) => {
      const o = i * SIZE.MEM_INFO;
      const own = book.memorized.filter((g) => g.times > 0 && g.type === slot.type && (slot.type === 2 || g.level === slot.level));
      const index = memRows.length;
      for (const g of own) for (let n = 0; n < g.times; n++) memRows.push({ resref: g.resref, ready: n < g.ready });
      mv.setUint16(o, clamp16(slot.level), true);
      mv.setUint16(o + 2, clamp16(slot.max), true);
      mv.setUint16(o + 4, clamp16(slot.max2), true);
      mv.setUint16(o + 6, clamp16(slot.type), true);
      mv.setUint32(o + 8, own.length ? index : index, true);
      mv.setUint32(o + 12, memRows.length - index, true);
    });

    const memSpells = new Uint8Array(memRows.length * SIZE.MEM_SPELL);
    const sv = new DataView(memSpells.buffer);
    memRows.forEach((r, i) => {
      const o = i * SIZE.MEM_SPELL;
      memSpells.set(this.encodeText(r.resref, 8).subarray(0, 8), o);
      sv.setUint32(o + 8, r.ready ? 1 : 0, true);
    });

    s.known = known;
    s.memInfo = memInfo;
    s.memSpells = memSpells;
    this.structureDirty = true;
    this.edited = true;
  }

  /** Setzt einen Wert mit eigenen Grenzen, für Felder ohne eigenen Setter. */
  setBounded(name: CreField, value: number, min: number, max: number): void {
    this.setClamped(name, value, [min, max]);
  }

  /** Legt einen Gegenstand in einen Platz (oder leert ihn mit null). Rebuild erst beim Export. */
  putItem(slot: number, item: InventoryItem | null): void {
    const inv = this.getInventory();
    if (slot < 0 || slot >= NUM_ITEM_SLOTS) throw new RangeError(`Ungültiger Platz ${slot}`);
    inv[slot] = item ? { ...item } : null;
    this.setInventory(inv);
  }

  /** true, wenn der Charakter eine Klasse gewechselt hat (Dual-Class). */
  get isDualClass(): boolean {
    return (this.get('flags') & DUALCLASS_FLAGS) !== 0;
  }

  /** Flagbit der vorherigen Klasse bei Dual-Class (0x08 Kämpfer, 0x10 Magier, 0x20 Kleriker, 0x40 Dieb, 0x80 Druide, 0x100 Waldläufer), sonst 0. */
  get dualFrom(): number {
    return this.get('flags') & DUALCLASS_FLAGS;
  }
  /**
   * Setzt oder löscht die Dual-Class-Markierung. Die Waffenfertigkeiten sind je nach Modus anders kodiert
   * (ein Wert oder zwei Werte in einem Byte) und werden deshalb mitgenommen: Beim Einschalten bleiben die Sterne
   * der alten Klasse, beim Ausschalten gilt der höhere der beiden Werte.
   */
  setDualFrom(bit: number): void {
    const before = this.getProficiencies();
    const wasDual = this.isDualClass;
    this.setRaw('flags', ((this.get('flags') & ~DUALCLASS_FLAGS) | (bit & DUALCLASS_FLAGS)) >>> 0);
    const nowDual = this.isDualClass;
    if (wasDual !== nowDual || before.length) {
      this.setProficiencies(before.map((p) => (nowDual ? p : { id: p.id, first: Math.max(p.first, p.second), second: 0 })));
    }
  }

  /**
   * Waffenfertigkeiten aus den Effekten (Typ 0xE9). Bei Dual-Class stecken beide Klassen
   * in einem Byte: die unteren drei Bit die zweite, die oberen drei die erste Klasse.
   */
  getProficiencies(): Proficiency[] {
    const dual = this.isDualClass;
    return this.loadSections()
      .effects.flatMap((raw) => {
        const v = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
        if (v.getUint32(EFF.type, true) !== EFFECT_PROFICIENCY) return [];
        const np1 = v.getInt32(EFF.np1, true);
        const np2 = v.getInt32(EFF.np2, true);
        return [{ id: np2 & 0xff, first: dual ? hiTribble(np1) : np1, second: dual ? loTribble(np1) : 0 }];
      })
      .sort((a, b) => a.id - b.id);
  }

  /**
   * Ersetzt alle Fertigkeits-Effekte, wie EEKeepers SetProfs(): erst alle 0xE9-Effekte löschen,
   * dann für jeden Eintrag mit Wert > 0 einen neuen anhängen. Einträge mit 0 Sternen entfallen.
   */
  setProficiencies(list: readonly Proficiency[]): void {
    const s = this.loadSections();
    const dual = this.isDualClass;
    const kept = s.effects.filter((raw) => {
      const v = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
      return v.getUint32(EFF.type, true) !== EFFECT_PROFICIENCY;
    });
    for (const p of list) {
      const first = Math.min(5, Math.max(0, Math.trunc(p.first)));
      const second = Math.min(5, Math.max(0, Math.trunc(p.second)));
      if (!first && !second) continue;
      const raw = new Uint8Array(SIZE.EFFECT_V2);
      const v = new DataView(raw.buffer);
      v.setUint32(EFF.type, EFFECT_PROFICIENCY, true);
      v.setInt32(EFF.np1, dual ? makeTribble(second, first) : first, true);
      v.setInt32(EFF.np2, p.id, true);
      v.setUint32(EFF.flags, 0x09, true); // Timing "permanent", wie in EEKeeper
      v.setUint16(EFF.prob1, 0x64, true); // Wahrscheinlichkeit 100
      // Die von EEKeeper zusätzlich gesetzten Füllwerte (0xFFFFFFFF in mehreren "unknown"-Feldern).
      for (const off of [0xa0, 0xa4, 0xa8, 0xac, 0xc0]) v.setUint32(off, 0xffffffff, true);
      v.setUint32(0xd0, 1, true);
      kept.push(raw);
    }
    s.effects = kept;
    this.structureDirty = true;
    this.edited = true;
  }

  /** Legacy-Fertigkeiten aus dem CRE-Kopf (nur klassisches BG1 nutzt sie). */
  getLegacyProficiency(field: CreField): number {
    return loTribble(this.get(field));
  }
  setLegacyProficiency(field: CreField, value: number): void {
    const v = Math.min(5, Math.max(0, Math.trunc(value)));
    const old = this.get(field);
    this.setRaw(field, makeTribble(v, hiTribble(old)));
  }

  // ------------------------------------------------------------- Export

  /** Bytes für die Datei. Ohne strukturelle Änderungen ist das eine byteidentische Kopie plus Patches. */
  toArrayBuffer(): ArrayBuffer {
    if (this.edited) this.applyDeathHpRule();
    if (!this.structureDirty) return this.bytes.slice().buffer;
    return this.rebuild();
  }

  private rebuild(): ArrayBuffer {
    const s = this.loadSections();
    if (s.effects.length > 0 && this.get('effStructure') !== 1) {
      throw new ChrFormatError('Rebuild mit EFF-V1-Effekten wird nicht unterstützt (EEKeeper kennt nur V2)');
    }

    const known = s.known;
    const memInfo = s.memInfo;
    const memSpells = s.memSpells;
    const slotBlock = new Uint8Array(SIZE.ITEM_SLOTS);
    const slotView = new DataView(slotBlock.buffer);
    s.slots.forEach((v, i) => slotView.setUint16(i * 2, v, true));
    slotBlock.set(s.slotTail, NUM_ITEM_SLOTS * 2);

    const itemBlock = new Uint8Array(s.items.length * SIZE.ITEM);
    const itemView = new DataView(itemBlock.buffer);
    s.items.forEach((it, i) => {
      const o = i * SIZE.ITEM;
      const name = this.encodeText(it.resref, 8); // resref hat volle 8 Bytes, kein NUL nötig
      itemBlock.set(name.subarray(0, 8), o);
      itemView.setUint16(o + 8, it.expiry, true);
      itemView.setUint16(o + 10, it.qty1, true);
      itemView.setUint16(o + 12, it.qty2, true);
      itemView.setUint16(o + 14, it.qty3, true);
      itemView.setUint32(o + 16, it.flags, true);
    });

    // Reihenfolge wie EEKeeper: Header, bekannte Zauber, Memorierungsinfo, memorierte Zauber,
    // Item-Slots, Items, Effekte. Abschnitte ohne Einträge bekommen Offset 0.
    const creLen =
      SIZE.CRE_HEADER + known.length + memInfo.length + memSpells.length + SIZE.ITEM_SLOTS + itemBlock.length + s.effects.length * SIZE.EFFECT_V2;

    const out = new Uint8Array(SIZE.CHR_HEADER + creLen);
    const outView = new DataView(out.buffer);

    // CHR-Header und CRE-Header aus dem aktuellen Stand übernehmen (enthält alle Patches).
    out.set(this.bytes.subarray(0, SIZE.CHR_HEADER), 0);
    out.set(this.bytes.subarray(this.creBase, this.creBase + SIZE.CRE_HEADER), SIZE.CHR_HEADER);
    outView.setUint32(CHR.dataStart.off, SIZE.CHR_HEADER, true);
    outView.setUint32(CHR.dataLen.off, creLen, true);

    const put = (field: CreField, value: number) =>
      outView.setUint32(SIZE.CHR_HEADER + CRE[field].off, value, true);

    let cursor = SIZE.CRE_HEADER;
    const append = (data: Uint8Array): number => {
      const at = cursor;
      out.set(data, SIZE.CHR_HEADER + at);
      cursor += data.length;
      return at;
    };

    put('knownSpellsOffset', known.length ? append(known) : 0);
    put('knownSpellsCount', known.length / SIZE.KNOWN_SPELL);
    put('memInfoOffset', memInfo.length ? append(memInfo) : 0);
    put('memInfoCount', memInfo.length / SIZE.MEM_INFO);
    put('memSpellsOffset', memSpells.length ? append(memSpells) : 0);
    put('memSpellsCount', memSpells.length / SIZE.MEM_SPELL);
    put('itemSlotsOffset', append(slotBlock));
    put('itemsOffset', itemBlock.length ? append(itemBlock) : 0);
    put('itemsCount', s.items.length);
    const effAt = cursor;
    for (const e of s.effects) append(e);
    put('effectsOffset', s.effects.length ? effAt : 0);
    put('effectsCount', s.effects.length);

    return out.buffer;
  }
}

interface Sections {
  known: Uint8Array;
  memInfo: Uint8Array;
  memSpells: Uint8Array;
  slots: number[];
  slotTail: Uint8Array;
  items: InventoryItem[];
  effects: Uint8Array[];
}
