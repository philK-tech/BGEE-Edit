# Prompts für weitere Symbole

Stand 0.7.1: Alle drei Blätter (Gegenstände Ergänzung, Oberfläche, Klassenwappen) sind eingebaut. Die Prompts unten bleiben als Vorlage für weitere Blätter. Ab Blatt 4 (Stand 2.0.1) gilt der überarbeitete Stilblock B. Beim Klassenblatt fehlten passende Wappen für Kämpfer/Dieb und Kleriker/Magier ohne Dolch.


Vorgehen: Prompt an den Bildgenerator geben (am besten ein früheres Blatt als Stilvorlage anhängen: "same style as
the attached sheet"), Bild speichern, mir geben. Dann:

    python3 tools/slice_sheets.py <ordner> --plan <datei.jpg>=items2     (bzw. ui oder classes)
    npm run build

Die Symbole werden in Lesereihenfolge (Zeile für Zeile, links nach rechts) den Schlüsseln aus `tools/icon_map.json`
("planned") zugeordnet. Die Reihenfolge unten ist deshalb wichtig. Stimmt die Anzahl nicht, das Bild neu erzeugen lassen.
Der Editor erkennt neue Symbole ohne Codeänderung, die Regeln für Edelsteine, Ioun-Steine, Behälter und
Klassenwappen sind schon eingebaut.

Gemeinsamer Stilblock (in jeden Prompt einfügen):

> Style: hand-painted digital illustration, in the look of classic Baldur's Gate / Baldur's Gate 3 inventory icons.
> Rich but slightly muted colours, thin dark outline, soft light from the top left. Every icon shows exactly one
> object, no scene, no hands, no background inside the cell, no cast shadow beyond a faint contact shadow.
> Layout: a clean sheet on flat cream parchment background (#EDE9DD). Thin dark-grey grid lines (2 px), straight,
> continuous and full length, separating equal cells. Each icon is centered in the upper 65 percent of its cell.
> Below each icon a short caption in dark serif type, centered, at most two lines, never touching or overlapping the
> icon. The last row may be shorter. No numbers, no watermark, no other text.

## Blatt 1: Gegenstände, Ergänzung (35 Symbole, 7 Spalten x 5 Zeilen) → Plan `items2`

Create one image with a sheet of exactly 35 fantasy RPG inventory icons in a grid of 7 columns and 5 rows. [Stilblock]

Icons and captions in reading order:
Row 1: Lead Sling Bullets, Arrow Quiver, Metal Rod (sceptre with round head), Scroll Case (leather tube), Potion Case (leather case with vials), Gem Pouch, Ammo Belt.
Row 2: Leather Sling (with stone), Wooden Club, Katana, Pearly White Ioun Stone, Dusty Rose Ioun Stone, Pale Green Ioun Stone, Golden Ioun Stone.
Row 3: Obsidian Ioun Stone, Silver Ioun Stone, Lavender Ioun Stone, Bronze Ioun Stone, Red Gemstone (garnet), Orange Gemstone (sunstone), Yellow Gemstone (chrysoberyl).
Row 4: Green Gemstone (emerald), Teal Gemstone (turquoise), Blue Gemstone (sapphire), Purple Gemstone (amethyst), Pink Gemstone (rose quartz), Diamond, Black Opal.
Row 5: Pearl, Fire Opal (rainbow sheen), Thieves' Hood, Pile of Gold Coins, Bronze Horn, Harp, Stone Figurine.

(Ioun stones: small smooth floating gems in different colours, each with a slightly different shape.)

## Blatt 2: Oberfläche (24 Symbole, 6 Spalten x 4 Zeilen) → Plan `ui`

Create one image with a sheet of exactly 24 fantasy RPG interface icons in a grid of 6 columns and 4 rows. [Stilblock]
Make the motifs bolder and simpler than item icons so that they read clearly at 40 px.

Icons and captions in reading order:
Row 1: Strength (flexed muscular arm), Dexterity (winged boot), Constitution (heart on a small shield), Intelligence (glowing brain), Wisdom (owl head), Charisma (theatre mask).
Row 2: Hit Points (red heart), Experience (golden star burst), Death (skull), Save (floppy disk), Open (open folder), Innate Ability (purple spark).
Row 3: Star (filled gold), Star (empty outline), Map Pin, Party (three hero silhouettes), Settings (gear), Undo (curved arrow).
Row 4: Warning (triangle with exclamation mark), Check Mark, Search (magnifying glass), Armor Class (small heater shield with gauntlet), Attack Bonus (target with an arrow), Resistance (shield with four elemental symbols).

## Blatt 3: Klassenwappen (20 Symbole, 5 Spalten x 4 Zeilen) → Plan `classes`

Create one image with a sheet of exactly 20 round class emblems in a grid of 5 columns and 4 rows. [Stilblock]
Each emblem is a round medallion with a gold rim and a dark background, showing the class symbol in the middle, readable at 48 px.

Emblems and captions in reading order:
Row 1: Mage (star and pointed hat), Fighter (crossed swords), Cleric (golden sun holy symbol), Thief (dagger and half mask), Bard (lute).
Row 2: Paladin (winged shield), Fighter / Mage (sword and star), Fighter / Cleric (sword and sun), Fighter / Thief (sword and dagger), Fighter / Mage / Thief (sword, star and dagger).
Row 3: Druid (oak leaf), Ranger (bow and arrow), Mage / Thief (star and dagger), Cleric / Mage (sun and star), Cleric / Thief (sun and dagger).
Row 4: Fighter / Druid (sword and leaf), Fighter / Mage / Cleric (sword, star and sun), Cleric / Ranger (sun and bow), Sorcerer (flaming star), Monk (clenched fist).


# Überarbeitete Blätter (Stand 2.0.1)

Anlass: Die Zaubersymbole waren als blasse Streifen mit Hintergrundresten aus dem Blatt geschnitten, und dunkle Symbole
gingen auf der braunen Leiste unter. Der Editor legt Reiter-Symbole jetzt auf ein helles Medaillon und zeigt
Zaubersymbole in einem quadratischen Rahmen. Damit das gut aussieht, brauchen die neuen Blätter diese Eigenschaften.

Stilblock B (statt des gemeinsamen Stilblocks oben in Blatt 4 und 5 einfügen):

> Style: hand-painted digital illustration in the look of classic Baldur's Gate inventory and spell icons. Bold, simple
> silhouettes with a strong dark-brown outline (about 3 px at 96 px size) and high contrast between light and dark areas,
> so each icon stays readable at 40 px. Rich but slightly muted colours, soft light from the top left.
> Every icon shows exactly one motif, centered, filling about 80 percent of the icon area. No hands, no scene, no text,
> no letters, no numbers. No glow, halo, haze or mist that reaches beyond the object, no cast shadow, no frame around
> the object (unless the prompt says "tile").
> Layout: a clean sheet on perfectly flat cream parchment background (#EDE9DD) without any texture or vignette. Thin
> dark-grey grid lines (2 px), straight, continuous and full length, separating equal cells. Every icon sits centered in
> the upper 70 percent of its cell. Below each icon a short caption in dark serif type, centered, at most two lines,
> never touching the icon. No numbers, no watermark, no other text.

Hinweise:
- Kein Leuchten oder Dunst um die Motive: Beim Ausschneiden wird Hintergrund entfernt, und jeder weiche Schimmer wird sonst zu einem grauen Rest.
- Reiter-Symbole liegen im Editor auf einem hellen Medaillon. Dunkle, kräftige Motive mit braunem Rand wirken dort am besten, helle oder cremefarbene Flächen am Rand des Motivs gehen verloren.
- Kacheln (Blatt 5) schneidet `python3 tools/slice_tiles.py <blatt.jpg> spells 9 6` zu, nicht `slice_sheets.py`. Reiter-Symbole (Blatt 4) gehen mit `slice_sheets.py --plan blatt.jpg=tabs`.
- Bei Blatt 5 zwischen Kachel und Beschriftung mindestens 20 px Abstand verlangen: Bei fünf Kacheln hat die Beschriftung den unteren Rand überdeckt, der Zuschneider ergänzt ihn dann gespiegelt.
- Erzeugt der Generator zusätzliche Zeilen (Blatt 4 lieferte eine dritte mit Fantasienamen), schadet das nicht: nur die ersten Symbole gemäß Plan werden übernommen. Bei Blatt 5 muss die Zahl stimmen (54).

## Blatt 4: Reiter und Kopfsymbole (10 Symbole, 5 Spalten x 2 Zeilen) → Plan `tabs`

Create one image with a sheet of exactly 10 fantasy RPG interface icons in a grid of 5 columns and 2 rows. [Stilblock B]
The motifs are simple and heavy, made to sit on a light round medallion: dark brown, deep red, bronze and gold, no white parts.

Icons and captions in reading order:
Row 1: Character (head-and-shoulders silhouette of a helmeted hero in front of a rolled scroll), Inventory (leather backpack with buckles), Proficiencies (two crossed swords), Spellbook (open spellbook with one glowing violet rune floating above), Statistics (an abstract twenty-sided die, engraved facets, no numbers).
Row 2: Gold (small pile of gold coins with one coin standing on its edge), Reputation (golden laurel wreath around a small banner), Experience (golden star burst), Undo (one bold bronze arrow curving counter-clockwise), Hit points (red heart with a thin gold rim).

## Blatt 5: Zaubersymbole (54 Symbole, 9 Spalten x 6 Zeilen) → Plan `spells`

Create one image with a sheet of exactly 54 fantasy spell icons in a grid of 9 columns and 6 rows. [Stilblock B]
Here every icon is a "tile": a square painted tile with softly rounded corners and a thin dark-gold border, filling about
85 percent of the icon area, with a dark painted background of its own (colour by school: deep blue for
divination and abjuration, purple for enchantment, green for nature, red-brown for evocation, grey-violet for necromancy,
warm gold for holy magic). The motif is bold, centered and light enough to stand out from the tile background.

Icons and captions in reading order:
Row 1: Acid Arrow (green acid splash), Animate Dead (skeletal hands rising from a grave), Bless (golden halo above folded hands), Blur (shimmering smeared humanoid outline), Charm (pink swirled heart), Confusion (multicoloured spiral), Control Weather (storm cloud with wind swirls), Curse (withered grey hand), Detect Evil (open eye with small runes).
Row 2: Dispel Magic (shattering magical sigil), Domination (puppet on strings), Entangle (thorny vines), Fear (pale screaming mask), Feeblemind (cracked skull with green glow), Finger of Death (dark smoke shaped like a pointing finger), Fireball (ball of fire), Fire Elemental (creature of lava and stone), Force Orb (dark blue swirling sphere).
Row 3: Frost (ice shards), Ghost (wispy ghost), Globe of Protection (translucent dome), Haste (clock with speed lines), Heal (open hands with soft warm light), Hold (figure wrapped in glowing chains), Hypnotic Pattern (spiral eye pattern), Identify (magnifying glass with a small sigil), Invisibility (faint see-through figure).
Row 4: Knock (keyhole with a breaking lock), Levitate (feather with lift lines), Lightning (blue lightning bolts), Mirror Image (three ghostly duplicates of a figure), Magic Missile (glowing arcane darts), Negative Ray (purple comet-like ray), Petrify (body half turned to stone), Planar Gate (arched stone portal), Stinking Cloud (yellow-green poison cloud).
Row 5: Polymorph (swirling shapeshifting shape), Raise Dead (beam of light over a tomb), Remove Curse (broken chains), Resist Elements (shield with four elemental symbols), Shield Bubble (shimmering bubble), Sleep (crescent moon with sleeping marks), Slow (hourglass wrapped in chains), Speed Boots (winged boots), Spell Deflection (ornate hand mirror).
Row 6: Spell Turning (rotating glowing rune wheel), Stoneskin (stone golem torso), Strength (clenched fist with glow), Summoning Circle (chalk circle on the floor), Summon Portal (swirling portal), Sunbeam (golden beam of light), Vampiric Touch (red veins), Wall of Fire (wall of flames), Ward Rune (carved rune stone).

## Blatt 6 (optional): einfarbige Zaubersymbole wie im Spiel

Der Editor färbt die gemalten Kacheln von Blatt 5 selbst ein (rot schadet, blau hilft, weiß alles andere,
umschaltbar über „Weitere Aktionen"). Wer echte schlichte Glyphen wie im Handbuch möchte, kann diese drei
Blätter erzeugen lassen und zuschneiden (überschreibt die gemalten Kacheln):

    python3 tools/slice_tiles.py rot.jpg   spells_red   6 4
    python3 tools/slice_tiles.py blau.jpg  spells_blue  6 3
    python3 tools/slice_tiles.py weiss.jpg spells_white 4 3

Vorgeschichte: Ein Blatt mit allen 54 Symbolen und Farbe je Bildunterschrift (frühere Fassung dieses
Abschnitts) hat der Generator ignoriert und stattdessen jedes Symbol in seiner "natürlichen" Farbe gemalt
(Säure grün, Feuer orange, Frost eisblau). Ein Blatt je Farbe braucht keine Farbzuordnung mehr pro Symbol,
nur noch eine einzige Regel für das ganze Blatt — das sollte zuverlässiger laufen.

Die drei Prompts unten sind jeweils vollständig und in sich abgeschlossen (kein gemeinsamer Stilblock mehr) — das lief bei einem sehr langen, zusammengesetzten Prompt zuverlässiger.

### Blatt 6a: rot — Schaden und Zauber auf Gegner (24 Symbole, 6 Spalten x 4 Zeilen) → Plan `spells_red`

Create ONE image: a flat 2D icon reference sheet with EXACTLY 24 icons in a strict grid of 6 columns x 4 rows
(24 total — count them, no more, no fewer, no extra rows or columns).

Each icon: a bold, flat, single-colour silhouette pictogram, like a monochrome road-sign glyph. Filled
entirely in one solid red (#E2402F) — no gradient, no shading, no outline in another colour, no 3D, and
ignore the subject's natural colour (a frost icon is still plain red, not blue). Icon fills about 65% of a
small square dark tile (#221812) with rounded corners and a thin gold border, centered on a plain cream
sheet background (#EDE9DD) with thin grey grid lines. Small dark serif caption below each tile.

The 24 icons, left to right, top to bottom:
1 Acid Arrow (splashing droplet), 2 Charm (heart with spiral), 3 Confusion (spiral), 4 Curse (withered claw
hand), 5 Domination (puppet on strings), 6 Entangle (tangled thorny vines), 7 Fear (screaming mask),
8 Feeblemind (cracked skull), 9 Finger of Death (pointing skeletal finger), 10 Fireball (ball of flame),
11 Force Orb (circle with rings inside), 12 Frost (angular ice shards), 13 Hold (figure wrapped in chains),
14 Hypnotic Pattern (concentric spiral), 15 Lightning (jagged bolt), 16 Magic Missile (three small darts),
17 Negative Ray (jagged diagonal beam), 18 Petrify (figure half turned to cracked stone), 19 Stinking Cloud
(cloud with wavy stink lines), 20 Sleep (crescent moon with two "z"s), 21 Slow (hourglass wrapped in chain),
22 Sunbeam (triangular beam of light), 23 Vampiric Touch (hand with branching veins), 24 Wall of Fire (three
flame shapes in a row).

EXACTLY 24 icons, 6 per row, 4 rows. No extra icons, no legend, no text besides the 24 captions.

### Blatt 6b: blau — Verstärkung und Hilfe (18 Symbole, 6 Spalten x 3 Zeilen) → Plan `spells_blue`

Create ONE image: a flat 2D icon reference sheet with EXACTLY 18 icons in a strict grid of 6 columns x 3 rows
(18 total — count them, no more, no fewer, no extra rows or columns).

Each icon: a bold, flat, single-colour silhouette pictogram, like a monochrome road-sign glyph. Filled
entirely in one solid blue (#4F95EE) — no gradient, no shading, no outline in another colour, no 3D, and
ignore the subject's natural colour. Icon fills about 65% of a small square dark tile (#221812) with rounded
corners and a thin gold border, centered on a plain cream sheet background (#EDE9DD) with thin grey grid
lines. Small dark serif caption below each tile.

The 18 icons, left to right, top to bottom:
1 Bless (halo above praying hands), 2 Blur (blurred double-outline figure), 3 Globe of Protection (dome on a
stand), 4 Haste (clock with motion lines), 5 Heal (cupped hands with a small cross above), 6 Invisibility
(dotted, broken figure outline), 7 Levitate (feather with upward lines), 8 Mirror Image (three identical
figures side by side), 9 Polymorph (two crescents chasing in a circle), 10 Raise Dead (headstone with a beam
of light), 11 Remove Curse (broken chain link), 12 Resist Elements (shield split into four quarters), 13
Shield Bubble (circle of dashed beads), 14 Speed Boots (boot with small wings), 15 Spell Deflection (hand
mirror), 16 Spell Turning (looping arrow, like a recycle arrow), 17 Stoneskin (torso filled with brick
pattern), 18 Strength (single clenched fist).

EXACTLY 18 icons, 6 per row, 3 rows. No extra icons, no legend, no text besides the 18 captions.

### Blatt 6c: weiß — alles andere (12 Symbole, 4 Spalten x 3 Zeilen) → Plan `spells_white`

Create ONE image: a flat 2D icon reference sheet with EXACTLY 12 icons in a strict grid of 4 columns x 3 rows
(12 total — count them, no more, no fewer, no extra rows or columns).

Each icon: a bold, flat, single-colour silhouette pictogram, like a monochrome road-sign glyph. Filled
entirely in one solid warm off-white (#F2EAD2) — no gradient, no shading, no outline in another colour, no
3D, and ignore the subject's natural colour. Icon fills about 65% of a small square dark tile (#221812) with
rounded corners and a thin gold border, centered on a plain cream sheet background (#EDE9DD) with thin grey
grid lines. Small dark serif caption below each tile.

The 12 icons, left to right, top to bottom:
1 Animate Dead (skeletal hands reaching from a grave), 2 Control Weather (cloud with wind lines), 3 Detect
Evil (open eye with small runes), 4 Dispel Magic (shattering six-pointed star), 5 Fire Elemental (figure
made of jagged flame shapes), 6 Ghost (rounded ghost with wavy bottom edge), 7 Identify (magnifying glass
over a small rune), 8 Knock (keyhole with a crack), 9 Planar Gate (simple arched doorway), 10 Summoning
Circle (circle with a five-pointed star inside), 11 Summon Portal (swirling spiral inside a circle), 12 Ward
Rune (stone with a single carved rune).

EXACTLY 12 icons, 4 per row, 3 rows. No extra icons, no legend, no text besides the 12 captions.

Nach dem Erzeugen: Symbole zählen und mit dem Kontaktbogen oben (Blatt 5) vergleichen, ob Motiv und Zahl
stimmen. Weicht die Zahl ab, lieber neu erzeugen lassen als von Hand zurechtschneiden.

# Weitere Zaubersymbole und Vertraute (Stand 2.3.4)

31 Zaubersymbole fehlen noch (Editor zeigt dort das allgemeine Magier- oder Priestersymbol). Drei einfarbige Blätter wie
Blatt 6a bis 6c, jedes mit seinem eigenen Prompt. Zuschneiden mit `tools/slice_tiles.py <blatt> <plan> <spalten> <zeilen>`:
Rot `spells_new_red` 4x3, Blau `spells_new_blue` 5x2, Weiß `spells_new_white` 3x3. Vertraute (Gegenstandsstil, freigestellt)
mit `tools/slice_sheets.py --plan blatt.jpg=familiars`.

Prompts: siehe Chat-Verlauf vom 29.09.2026 (Sitzung zu Version 2.3.4); Texte unten.

## Rot (12) — Plan `spells_new_red`, 4 Spalten x 3 Zeilen
Kacheln wie Blatt 6a, Farbe #E2402F. Symbole: 1 Cacofiend (demon head with horns), 2 Writhing Fog (tendrils of fog), 3 Miscast Magic (rune with broken spark), 4 False Dawn (sun rising over horizon), 5 Blade Barrier (ring of blades), 6 Dolorous Decay (wilting dripping hand), 7 Bolt of Glory (beam from above), 8 Energy Blades (two crackling thrown blades), 9 Earthquake (cracked ground), 10 Ethereal Retribution (ghostly sword strike), 11 Implosion (spiral collapsing inward), 12 Globe of Blades (sphere of blades).

## Blau (10) — Plan `spells_new_blue`, 5 Spalten x 2 Zeilen
Farbe #4F95EE. Symbole: 1 Vocalize (mouth with sound waves), 2 Time Stop (clock with pause bars), 3 Zone of Sweet Air (breeze in a circle), 4 Spiritual Clarity (head profile with sparkle), 5 Death Ward (crossed-out skull in shield), 6 Pixie Dust (sparkling dust from a hand), 7 Magic Resistance (shield with swirl), 8 Repulse Undead (palm pushing a skull away), 9 Physical Mirror (mirror deflecting an arrow), 10 Aura of Flaming Death (figure in a ring of flame).

## Weiß (9) — Plan `spells_new_white`, 3 Spalten x 3 Zeilen
Farbe #F2EAD2. Symbole: 1 Infravision (eye with light rays), 2 Nahal's Reckless Dweomer (chaotic spark burst), 3 Minor Sequencer (three linked beads), 4 Limited Wish (genie lamp), 5 Wish (shooting star), 6 Call Woodland Beings (leaf-clad nymph), 7 Recall Spirit (harp with feather), 8 Aerial Servant (wind spirit swirl), 9 Spiritual Lock (padlock with wisps).

## Vertraute (8) — Plan `familiars`, 4 Spalten x 2 Zeilen, Gegenstandsstil
Stilblock oben, freigestellt auf cremefarbenem Blatt: 1 Pseudodragon, 2 Fairy Dragon, 3 Ferret, 4 Rabbit, 5 Cat, 6 Imp, 7 Dust Mephit, 8 Quasit (small full-body figures, sitting or hovering, one creature per icon).


## Figur-Hintergrund für das Inventar (optional, 1 Bild)

Der Editor zeichnet die Figur bisher als Umriss (SVG). Ein gemaltes Bild kann sie ersetzen. Prompt:

> Dark fantasy RPG paper-doll background, front view of a plain adventurer silhouette in simple dark leather and cloth, standing straight, arms slightly away from the body, full body from head to boots, centered, no weapons, no armour pieces, no text. Hand-painted in the style of classic Baldur's Gate inventory screens, warm parchment tones, soft vignette, low contrast so that icons laid on top stay readable. Portrait format 10:13, flat background without frame.

Danach Bild unter `assets/app/figure.jpg` ablegen und mir geben, ich binde es als Hintergrund der Figur ein.
