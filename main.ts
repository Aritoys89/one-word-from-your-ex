// One Word From Your Ex — make.fun entry.
// Writes the single word the entrant's ex would use to describe them
// to /output/entry.txt, where the competition gate and judge read it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const WORD = "Almost";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), WORD, "utf8");
