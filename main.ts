// Adulthood, Reviewed in One Sentence — make.fun bounty
// u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0
//
// Writes a single-line product review of being an adult to /output/entry.txt.
// Deterministic: the sentence is a fixed string constant. No clock, no
// randomness, no network, no environment reads.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "One star: adulthood promised freedom, but at 9 PM on Sunday I'm eating cereal over the sink and ironing the one clean shirt Monday demands.";

const WORDS = ENTRY.trim().split(/\s+/).length;

// Gate self-check: the bounty requires 1–160 characters and at most 25 words,
// plain text on a single line with no links or line breaks. Fail loudly rather
// than writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-160`);
}
if (WORDS > 25) {
  throw new Error(`entry is ${WORDS} words, must be at most 25`);
}
if (ENTRY.includes("\n") || ENTRY.includes("://")) {
  throw new Error("entry must be a single plain-text line with no links");
}

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY + "\n", "utf8");
