// u-jackxyz72-one-word-for-monday-b652034d: One Word for Monday — make.fun entry (program/v1, Node 22).
// One word to replace Monday (gate: 1-20 chars, a single word with no spaces).
// The program writes the single entry word to /output/entry.txt.
// Deterministic: the same bytes on every run. No input, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Blursday";

// Gate: the entry must be 1-20 chars; fail fast instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 20) {
  console.error(`entry line is ${LINE.length} chars, outside the 1-20 gate`);
  process.exit(1);
}

// A one-word entry must not contain a space.
if (/\s/.test(LINE)) {
  console.error("entry must be a single word with no spaces");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
