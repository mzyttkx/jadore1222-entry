/**
 * Kitchen Perfumery: Golden Orchard Bouquet
 *
 * Writes a deterministic, beginner-friendly perfume recipe to
 * `$OUTPUT_DIR/entry.txt` (default: `/output/entry.txt`).
 *
 * The blend is an original interpretation inspired by J'adore's publicly
 * listed notes; it is not Dior's proprietary formula. Keeping the notes in
 * structured data below makes the recipe easy to audit: every ingredient
 * and drop count lives in exactly one place, and the prose is assembled
 * from that data in a fixed order.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** A single fragrance ingredient and how many drops the recipe calls for. */
interface Note {
  name: string;
  drops: number;
}

/** A named layer of the fragrance pyramid (base, heart, or top). */
interface NoteGroup {
  heading: string;
  notes: Note[];
}

/**
 * The three layers, listed in the order they are blended:
 * base first for staying power, heart next for the floral body,
 * and the bright top notes last so they stay fresh.
 */
const NOTE_GROUPS: NoteGroup[] = [
  {
    heading: "Base notes",
    notes: [
      { name: "Musk", drops: 10 },
      { name: "Vanilla", drops: 8 },
      { name: "Cedarwood", drops: 6 },
      { name: "Blackberry", drops: 4 },
    ],
  },
  {
    heading: "Heart notes",
    notes: [
      { name: "Jasmine", drops: 10 },
      { name: "Lily-of-the-valley", drops: 8 },
      { name: "Tuberose", drops: 6 },
      { name: "Freesia", drops: 6 },
      { name: "Rose", drops: 8 },
      { name: "Orchid", drops: 4 },
      { name: "Plum", drops: 4 },
      { name: "Violet", drops: 4 },
    ],
  },
  {
    heading: "Top notes",
    notes: [
      { name: "Pear", drops: 6 },
      { name: "Melon", drops: 4 },
      { name: "Magnolia", drops: 6 },
      { name: "Peach", drops: 5 },
      { name: "Mandarin", drops: 8 },
      // FCF (bergapten-free) bergamot avoids the phototoxic compound
      // found in cold-pressed bergamot oil.
      { name: "Bergamot (FCF, bergapten-free)", drops: 8 },
    ],
  },
];

/** Render one layer of the pyramid as a headed, bulleted list. */
function formatNoteGroup(group: NoteGroup): string {
  const lines = group.notes.map((note) => `- ${note.name}: ${note.drops} drops`);
  return `${group.heading}:\n${lines.join("\n")}`;
}

/**
 * Assemble the full recipe text. The output is deterministic: the same
 * input data always produces byte-for-byte identical text.
 */
function buildRecipe(): string {
  const layers = NOTE_GROUPS.map(formatNoteGroup).join("\n\n");

  return `Kitchen Perfumery: Golden Orchard Bouquet
An original, beginner-friendly blend inspired by J'adore's public notes — not its proprietary formula.

Makes one 30 ml spray bottle. You will need cosmetic-grade fragrance oils or absolutes, a small glass beaker or shot glass, a pipette, and a clean 30 ml spray bottle.

Carrier:
- Perfumer's alcohol (or 95% grain alcohol where permitted): 24 ml

${layers}

Mixing: Pour the alcohol into the glass. Add the base notes first and swirl gently, then stir in the heart notes and swirl again. Add the top notes last, swirl once more, funnel the blend into the bottle, and cap it tightly. Label the bottle with the name and date, then shake gently for 10 seconds.

Maceration: Let the bottle rest in a cool, dark cupboard for 14 days, shaking it gently once a day during the first week. After resting, the scent will smell rounder and less sharply alcoholic.

Safety: Patch-test one spray on your inner forearm and wait 24 hours before wearing it. Do not use it if you notice redness, itching, or burning, and keep it away from eyes and broken skin.
`;
}

/** Write the recipe to `$OUTPUT_DIR/entry.txt`, creating the directory if needed. */
function main(): void {
  const outputDir = process.env.OUTPUT_DIR || "/output";
  const outputPath = join(outputDir, "entry.txt");

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, buildRecipe(), "utf8");
  console.log(`Wrote ${outputPath}`);
}

main();
