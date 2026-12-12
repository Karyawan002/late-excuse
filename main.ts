// Funniest One-Line Excuse for Being Late.
// Writes the single judged line to /output/entry.txt.
// Node 22 standard library only, no network, same bytes every run.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Why this line: one culprit, two hostages taken in order, and a third
// implied hostage the cat is clearly willing to bargain over.
const line =
  "My cat sat on my keys, then on my phone, then looked at me like the third hostage was negotiable.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = existsSync("/output") ? "/output" : join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
