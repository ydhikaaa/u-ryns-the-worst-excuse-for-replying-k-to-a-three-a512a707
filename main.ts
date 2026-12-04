// Worst Excuse for Replying "K" — make.fun program/v1 entry.
// Deterministic: writes one excuse line to entry.txt in the output dir.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, beat by beat: an absurd peer-review ceremony whose whole
// output is the same single letter it was convened to avoid sending.
const BEATS = [
  "That 'k' was peer-reviewed:",
  "I drafted fourteen replies to your three paragraphs,",
  "read them aloud to my houseplants,",
  "and after a heated committee vote,",
  "we shipped the strongest candidate: k",
];

const LINE = BEATS.join(" ");

// The sealed gate: UTF-8 text of 1 to 280 characters, not only whitespace.
function assertGate(text: string): void {
  if (text.length < 1 || text.length > 280 || text.trim().length === 0) {
    throw new Error(`entry outside the 1-280 character gate: ${text.length}`);
  }
}

function main(): void {
  assertGate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
