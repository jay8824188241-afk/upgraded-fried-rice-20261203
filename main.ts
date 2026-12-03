// The Seriously Upgraded Fried Rice Recipe
// Zero-dependency Node entrypoint: writes the recipe to entry.txt.
// Deterministic: fixed text, no time, no randomness, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `THE SERIOUSLY UPGRADED FRIED RICE

Serves 2 - 25 min + chilling.

INGREDIENTS
- 3 cups day-old jasmine rice
- 2 eggs + pinch of salt, beaten
- 150 g lap cheong or bacon, diced
- 3 scallions, whites/greens split
- 2 garlic cloves + 1 tsp ginger, minced
- 1 tbsp light soy; 1 tsp dark soy + oyster sauce
- 1/2 tsp each sugar + white pepper
- 2 tbsp oil, 1 tsp sesame oil; chili crisp

METHOD
1. Tray cold rice 15 min; break clumps. Dry grains fry; wet steam.
2. Scramble eggs in a smoking wok; out while glossy.
3. Render lap cheong till fat runs; whites, garlic, ginger, 20s.
4. Rice in one layer: press, wait 30s, toss, till grains jump.
5. Sauces on the hot rim, never the rice: caramelize, don't soak.
6. Eggs, sugar, pepper in; toss 30s. Off heat: sesame oil, greens.
7. Rest 1 minute; chili crisp on top.

UPGRADES THAT MATTER
- Wok hei = dry rice + real heat + patience.
- Rim-season, don't soak: burnt sugar, dry grains.
- Fat, aromatics, rice, in that order: coated, never drowned.
`;

const outputDir =
  process.env.OUTPUT_DIR || process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), RECIPE, "utf8");
