// The Funniest Excuse for Skipping a Meeting — @berkahmuse entry.
// Writes a single funny one-line excuse for skipping a meeting
// to /output/entry.txt.
// The joke: stuck in the elevator with the only other meeting-skipper,
// and the two of them are already forming a support group.
//
// Deterministic: the entry is a fixed constant — no clock, random
// source, or network call influences the output. Anchored to drand
// quicknet round 34417666, quoted before the first write of main.ts.
// (No drand randomness/signature value is embedded in this file,
// so there is no anchor value here that could be mislabelled.)
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry, I\u2019m stuck in the elevator with the only other person who skipped this meeting \u2014 we\u2019re starting a support group.";

// The competition gate is one non-blank line of 1-140 characters.
// Count characters as code points (not UTF-16 units) so the check
// matches the gate's notion of "characters" for any future text.
const MAX_LINE_CHARS = 140;
const LINE_CHARS = [...LINE].length;
if (
  LINE_CHARS < 1 ||
  LINE_CHARS > MAX_LINE_CHARS ||
  LINE.includes("\n") ||
  LINE.trim().length === 0
) {
  throw new Error(
    `entry line must be one non-blank line of 1-${MAX_LINE_CHARS} characters, got ${LINE_CHARS}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
