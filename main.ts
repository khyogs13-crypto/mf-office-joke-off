// The One-Sentence Office Joke-Off — entry program.
//
// Writes one original office-life joke, exactly one sentence and under
// 200 characters, to <MAKEFUN_OUTPUT_DIR>/entry.txt (or /output/entry.txt
// when the variable is unset, as in the grader sandbox).
// The output is deterministic: every run writes the same bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// My own original joke, written for this bounty.
const JOKE =
  "My boss says my pay reflects my potential, so apparently my potential can't afford rent either.";

function main(): void {
  // Guard the gate: 1-199 characters, exactly one sentence, not blank.
  const text = JOKE.trim();
  if (text.length < 1 || text.length > 199) {
    throw new Error(`joke must be 1-199 characters, got ${text.length}`);
  }
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`joke must be exactly one sentence, got ${sentences.length}`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  // Round-trip check: what the grader reads must be exactly this joke.
  const written = readFileSync(outPath, "utf8");
  if (written !== text) {
    throw new Error("entry.txt round-trip mismatch");
  }
}

main();
