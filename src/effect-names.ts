/**
 * Deutsche Kurznamen der Effekt-Opcodes für die Effektliste. Nummern und Bedeutung nach IESDP (Effects V2),
 * gekürzt auf die Opcodes, die in Spielständen häufig vorkommen. Unbekannte Nummern zeigt die Liste als „Effekt N“.
 */
const NAMES: Record<number, string> = {
  0: 'Rüstungsklasse', 1: 'Angriffe pro Runde', 2: 'Schlaf aufheben', 3: 'Berserker', 4: 'Berserker aufheben',
  5: 'Bezaubert', 6: 'Charisma', 7: 'Farbe', 8: 'Farbiges Leuchten', 9: 'Pulsierendes Leuchten', 10: 'Konstitution',
  11: 'Gift heilen', 12: 'Schaden', 13: 'Tod', 14: 'Auftauen', 15: 'Geschicklichkeit', 16: 'Hast', 17: 'Heilung',
  18: 'Maximale Trefferpunkte', 19: 'Intelligenz', 20: 'Unsichtbarkeit', 21: 'Wissen', 22: 'Glück', 23: 'Moral zurücksetzen',
  24: 'Panik', 25: 'Gift', 26: 'Fluch brechen', 27: 'Säureresistenz', 28: 'Kälteresistenz', 29: 'Elektrizitätsresistenz',
  30: 'Feuerresistenz', 31: 'Resistenz gegen magischen Schaden', 32: 'Wiederbeleben', 33: 'Rettungswurf Tod',
  34: 'Rettungswurf Zauberstäbe', 35: 'Rettungswurf Verwandlung', 36: 'Rettungswurf Odem', 37: 'Rettungswurf Zauber',
  38: 'Stille', 39: 'Schlaf', 40: 'Verlangsamung', 41: 'Funkeln', 42: 'Magierzauberplätze', 43: 'Versteinerung aufheben',
  44: 'Stärke', 45: 'Betäubung', 46: 'Betäubung aufheben', 47: 'Unsichtbarkeit aufheben', 48: 'Stille aufheben',
  49: 'Weisheit', 50: 'Farbiges Leuchten', 51: 'Farbtönung', 52: 'Aufhellen', 53: 'Animation ändern', 54: 'ETW0',
  55: 'Gesinnung töten', 56: 'Gesinnung umkehren', 57: 'Gesinnung ändern', 58: 'Magie bannen', 59: 'Leise bewegen',
  60: 'Zauberpatzer', 62: 'Priesterzauberplätze', 63: 'Infravision', 64: 'Infravision aufheben', 65: 'Verschwimmen',
  66: 'Durchscheinend', 67: 'Kreatur herbeirufen', 68: 'Herbeigerufenes entlassen', 69: 'Unauffindbarkeit',
  70: 'Unauffindbarkeit aufheben', 71: 'Geschlecht ändern', 72: 'KI-Typ ändern', 73: 'Schadensbonus', 74: 'Blindheit',
  75: 'Blindheit heilen', 76: 'Schwachsinn', 77: 'Schwachsinn heilen', 78: 'Krankheit', 79: 'Krankheit heilen',
  80: 'Taubheit', 81: 'Taubheit heilen', 82: 'KI-Skript setzen', 83: 'Schutz vor Geschoss', 84: 'Magische Feuerresistenz',
  85: 'Magische Kälteresistenz', 86: 'Hiebresistenz', 87: 'Wuchtresistenz', 88: 'Stichresistenz', 89: 'Geschossresistenz',
  90: 'Schlösser öffnen', 91: 'Fallen finden', 92: 'Taschendiebstahl', 93: 'Erschöpfung', 94: 'Rausch', 95: 'Fährtenlesen',
  96: 'Stufe ändern', 97: 'Außergewöhnliche Stärke', 98: 'Regeneration', 99: 'Zauberdauer', 100: 'Schutz vor Kreaturart',
  101: 'Immun gegen Effekt', 102: 'Immun gegen Zaubergrad', 103: 'Name ändern', 104: 'Erfahrung', 105: 'Gold entfernen',
  106: 'Moralbruch', 107: 'Porträt ändern', 108: 'Ruf', 109: 'Lähmung', 110: 'Rückzug', 111: 'Waffe erschaffen',
  112: 'Gegenstand entfernen', 113: 'Waffe anlegen', 114: 'Flimmern', 115: 'Gesinnung erkennen', 116: 'Unsichtbarkeit aufheben',
  117: 'Gebiet aufdecken', 118: 'Kreaturen zeigen', 119: 'Spiegelbild', 120: 'Immun gegen Waffen', 121: 'Grafikeffekt',
  122: 'Gegenstand erschaffen', 123: 'Gegenstand entfernen', 124: 'Teleport', 125: 'Entriegeln', 126: 'Bewegungsrate',
  127: 'Monster herbeirufen', 128: 'Verwirrung', 129: 'Hilfe', 130: 'Segnen', 131: 'Gebet', 132: 'Heilige Macht',
  133: 'Glück', 134: 'Versteinerung', 135: 'Verwandlung', 136: 'Sichtbar machen', 137: 'Fluchgebet', 138: 'Animationsfolge',
  139: 'Text anzeigen', 140: 'Zauberleuchten', 141: 'Lichteffekt', 142: 'Statussymbol', 143: 'Gegenstand in Platz',
  144: 'Knopf sperren', 145: 'Zaubern sperren', 146: 'Zauber wirken', 147: 'Zauber lernen', 148: 'Zauber auf Punkt wirken',
  149: 'Identifizieren', 150: 'Fallen finden', 151: 'Durch Kreatur ersetzen', 152: 'Film abspielen', 153: 'Zuflucht',
  154: 'Verstrickung', 155: 'Kleine Kugel', 156: 'Schutz vor Geschossen', 157: 'Netz', 158: 'Schmiere',
  159: 'Spiegelbild', 160: 'Zuflucht aufheben', 161: 'Furcht aufheben', 162: 'Lähmung aufheben', 163: 'Bewegungsfreiheit',
  164: 'Rausch aufheben', 165: 'Anhalten', 166: 'Magieresistenz', 167: 'ETW0 Fernkampf', 168: 'Kreatur entfernen',
  169: 'Statussymbol verhindern', 170: 'Schadensanimation', 171: 'Angeborene Fähigkeit geben', 172: 'Zauber entfernen',
  173: 'Giftresistenz', 174: 'Klang abspielen', 175: 'Festhalten', 176: 'Bewegungsrate', 177: 'EFF-Datei anwenden',
  178: 'ETW0 gegen Kreaturart', 179: 'Schaden gegen Kreaturart', 180: 'Gegenstand verbieten', 181: 'Gegenstandsart verbieten',
  182: 'Effekt beim Anlegen', 183: 'Effekt beim Anlegen (Art)', 184: 'Durch Wände gehen', 185: 'Festhalten',
  186: 'Kreatur versetzen', 187: 'Lokale Variable', 188: 'Zauber pro Runde', 189: 'Zauberzeit', 190: 'Angriffsgeschwindigkeit',
  191: 'Zauberstufe', 192: 'Vertrauten finden', 193: 'Unsichtbares sehen', 194: 'Gesprächspause ignorieren',
  195: 'Vertrautentod', 196: 'Vertrauten sperren', 197: 'Physischer Spiegel', 198: 'Effekt zurückwerfen',
  199: 'Zaubergrad zurückwerfen', 200: 'Zauberumkehr', 201: 'Zauberablenkung', 202: 'Zauberschule zurückwerfen',
  203: 'Zauberart zurückwerfen', 204: 'Schutz vor Zauberschule', 205: 'Schutz vor Zauberart', 206: 'Schutz vor Zauber',
  207: 'Zauber zurückwerfen', 208: 'Mindest-Trefferpunkte', 209: 'Machtwort Tod', 210: 'Machtwort Betäubung',
  211: 'Einkerkerung', 212: 'Befreiung', 213: 'Irrgarten', 214: 'Zauber wählen', 215: 'Grafikeffekt', 216: 'Stufenentzug',
  217: 'Machtwort Schlaf', 218: 'Steinhaut', 219: 'Malus auf Angriff und Rettungswürfe', 220: 'Schulschutz aufheben',
  221: 'Artschutz aufheben', 222: 'Teleportfeld', 223: 'Schulablenkung', 224: 'Wiederherstellung', 225: 'Magie entdecken',
  226: 'Artablenkung', 227: 'Schulumkehr', 228: 'Artumkehr', 229: 'Schutz nach Schule aufheben', 230: 'Schutz nach Art aufheben',
  231: 'Zeitstopp', 232: 'Kontingenz', 233: 'Waffenfertigkeit', 234: 'Kontingenz erschaffen', 235: 'Flügelschlag',
  236: 'Projiziertes Abbild', 237: 'Abbild', 238: 'Auflösung', 239: 'Fernsicht', 240: 'Statussymbol entfernen',
  241: 'Kreatur beherrschen', 242: 'Verwirrung heilen', 243: 'Ladungen entziehen', 244: 'Magierzauber entziehen',
  246: 'Berserker', 247: 'Nächste Kreatur angreifen', 248: 'Treffereffekt Nahkampf', 249: 'Treffereffekt Fernkampf',
  250: 'Höchstschaden', 251: 'Bardenlied ändern', 252: 'Falle stellen', 253: 'Kartennotiz', 254: 'Kartennotiz entfernen',
  255: 'Gegenstand erschaffen (Tage)', 256: 'Zaubersequenz', 257: 'Zaubersequenz erschaffen', 258: 'Zaubersequenz auslösen',
  259: 'Zauberfalle', 261: 'Verlorene Zauber wiederherstellen', 262: 'Sichtweite', 263: 'Meucheln', 264: 'Gegenstand fallen lassen',
  265: 'Globale Variable', 266: 'Zauberschutz aufheben', 267: 'Text unterdrücken', 268: 'Kriegsnebel aufdecken',
  269: 'Bildschirm schütteln', 270: 'Fortsetzen', 271: 'Kreatur ausschalten', 272: 'EFF-Datei bei Bedingung',
  273: 'Frische Luft', 274: 'Zum Ziel teleportieren', 275: 'Verstecken', 276: 'Illusionen erkennen', 277: 'Fallen stellen',
  278: 'ETW0', 279: 'Knopf freigeben', 280: 'Wilde Magie', 281: 'Wilde Woge', 282: 'Skriptzustand', 283: 'Fluch (EFF-Datei)',
  284: 'ETW0 Nahkampf', 285: 'Schaden Nahkampf', 286: 'Schaden Fernkampf', 287: 'Auswahlkreis entfernen', 288: 'ETW0 Faust',
  289: 'Schaden Faust', 290: 'Titel ändern', 291: 'Grafikeffekte sperren', 292: 'Immun gegen Meucheln',
  293: 'Dauerhafte KI', 294: 'Verzögerung', 295: 'Endgültiger Tod gesperrt', 296: 'Immun gegen Animation',
  297: 'Immun gegen Untote vertreiben', 298: 'Taschenebene', 299: 'Chaosschild', 300: 'Kollision', 301: 'Kritische Treffer',
  302: 'Jeden Gegenstand benutzen', 303: 'Meucheln bei jedem Treffer', 304: 'Massenwiederbelebung', 305: 'ETW0 Nebenhand',
  306: 'ETW0 Haupthand', 307: 'Fährtenlesen', 308: 'Immun gegen Fährtenlesen', 309: 'Lokale Variable', 310: 'Immun gegen Zeitstopp',
  311: 'Wunsch', 312: 'Immun gegen Wegsperren', 313: 'Hochstufige Fähigkeit', 314: 'Steinhaut-Schutz', 315: 'Animation entfernen',
  316: 'Rasten', 317: 'Hast', 318: 'Schutz vor Ressource', 319: 'Gegenstand nutzbar für',
  321: 'Effekte einer Quelle entfernen', 324: 'Immun gegen Ressource', 325: 'Alle Rettungswürfe',
  326: 'Zauber anwenden', 346: 'Rettungswurf gegen Schule',
};

export function effectName(opcode: number): string {
  return NAMES[opcode] ?? `Effekt ${opcode}`;
}

/** Wann der Effekt gilt (Timing-Modus). */
export function timingName(timing: number): string {
  switch (timing) {
    case 0: case 10: return 'befristet';
    case 1: case 9: return 'dauerhaft';
    case 2: return 'solange getragen';
    case 3: case 6: return 'verzögert, befristet';
    case 4: case 7: return 'verzögert, dauerhaft';
    case 5: case 8: return 'verzögert, solange getragen';
    default: return `Modus ${timing}`;
  }
}

/** Effekte, die ein getragener Gegenstand setzt. Sie entstehen beim Anlegen neu, die Liste bietet kein Entfernen an. */
export const fromEquippedItem = (timing: number): boolean => timing === 2 || timing === 5 || timing === 8;

/** Waffenfertigkeiten sind Effekte, werden aber im Reiter „Fertigkeiten“ bearbeitet. */
export const PROFICIENCY_OPCODE = 233;

/** Lokale und globale Variablen, die Skripte über Effekte setzen. Sie gehören zu Quests und Gesprächen und bleiben stehen. */
export const isScriptState = (opcode: number): boolean => opcode === 187 || opcode === 265 || opcode === 309;
