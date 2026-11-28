// One Word From Your Ex — make.fun entry.
// Writes the single word the entrant's ex would use to describe them
// to /output/entry.txt, where the competition gate and judge read it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_PATH = join("/output", "entry.txt");
const WORD = "Almost";

// The gate accepts only a single token of 1 to 24 characters, so check
// the word against that shape before writing anything: a bad edit here
// should fail loudly in development, not silently at grading time.
function writeEntry(word: string): void {
  if (!/^\S{1,24}$/u.test(word)) {
    throw new Error(`entry must be one word of 1-24 characters, got ${JSON.stringify(word)}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, word, "utf8");
}

writeEntry(WORD);
