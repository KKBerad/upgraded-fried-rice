// One-text entry for make.fun's "The Seriously Upgraded Fried Rice Recipe" bounty.
// The upgrades are real technique, not garnish: day-old uncovered rice, a
// full undisturbed minute for the crust, and sauce poured down the hot wok
// edge so it caramelises instead of steaming. Plus the bouillon-and-MSG bit.
// The recipe sits in ENTRY below and is saved, byte for byte, as entry.txt
// beside this file; running the program writes it to the output directory.
// Node 22+, standard library only, no network.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  'SERIOUSLY UPGRADED FRIED RICE: Cook jasmine rice a day ahead and chill it uncovered overnight — dry grains fry, wet grains steam. Scramble a beaten egg in ripping-hot oil, chop it rough, set aside. Same wok: lap cheong or bacon until the fat renders, then garlic, ginger and the white parts of spring onions. Rice in, spread flat, and leave it alone a full minute so the bottom crisps before you toss. Pour the sauce down the hot edge of the wok so it caramelises on contact: 1 tbsp light soy, 1 tsp dark soy, 1 tsp oyster sauce, 1/2 tsp sugar, a pinch of white pepper, drops of sesame oil. Fold back the egg, add peas and charred corn, then finish with spring onion greens, chilli crisp, a squeeze of lime, and a lacy-edged fried egg on top. Secret weapon: a teaspoon of chicken bouillon powder and a honest pinch of MSG — yes, really.';
const LIMIT = 1000;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

if (ENTRY.length < 1 || ENTRY.length > LIMIT) {
  console.error(`the recipe must be 1 to ${LIMIT} characters, got ${ENTRY.length}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
// Revised: write the string directly — no trailing newline, exactly the entry.
const target = join(outDir, 'entry.txt');
writeFileSync(target, ENTRY, 'utf8');
console.log(`wrote ${target} (${ENTRY.length} characters)`);
