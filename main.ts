// Pitch the 1 kg High-Protein Pizza
// Entry program: writes the pitch text to <output>/entry.txt.
// Gate: UTF-8 text of 1..600 characters, not only white space.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The pitch. Ingredients are weighed so the whole pizza totals 1 kg:
//   dough 280 g (200 g bread flour + 80 g Greek yogurt)
//   tomato sauce 120 g, mozzarella 150 g, parmesan 30 g,
//   chicken breast 200 g, turkey pepperoni 60 g,
//   cottage cheese 80 g, vegetables 80 g  ->  1000 g total,
// roughly 160 g of protein across the pie (~40 g per quarter).
const PITCH =
  "One kilo of pizza, 160 g of protein — yet eats like a real Friday-night pizza, not a gym compromise. " +
  "The base: a 280 g yogurt dough (200 g bread flour, 80 g Greek yogurt), puffy-rimmed, crisp underneath. " +
  "On top: 120 g garlicky tomato sauce, 150 g low-moisture mozzarella, 30 g parmesan, 200 g shredded chicken breast, " +
  "60 g turkey pepperoni, 80 g cottage cheese, 80 g peppers, onion, mushrooms. " +
  "One kilo exactly — about 40 g of protein per quarter slice. " +
  "Fifteen minutes in a home oven at 250°C: bubbling cheese, crisp pepperoni edges, juicy chicken. " +
  "Dinner and your protein target, one tray.";

function main(): void {
  // Gate guard: the entry must be 1..600 characters. Count code points
  // so the check matches the scorer's character count, and refuse to
  // write anything out of range rather than ship an invalid entry.
  const chars = [...PITCH].length;
  if (chars < 1 || chars > 600 || PITCH.trim() === "") {
    throw new Error(`pitch out of gate range: ${chars} characters`);
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });

  // Clear the contents of the output directory (never the directory
  // itself: in the grader /output is a mount point).
  for (const name of readdirSync(OUTPUT_DIR)) {
    rmSync(join(OUTPUT_DIR, name), { recursive: true, force: true });
  }

  writeFileSync(join(OUTPUT_DIR, "entry.txt"), PITCH + "\n", "utf8");
}

main();
