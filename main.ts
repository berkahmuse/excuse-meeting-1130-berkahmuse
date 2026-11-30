// The Funniest Excuse for Skipping a Meeting — @berkahmuse entry.
// Writes a single funny one-line excuse for skipping a meeting
// to /output/entry.txt.
// The joke: stuck in the elevator with the only other meeting-skipper,
// and the two of them are already forming a support group.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry, I\u2019m stuck in the elevator with the only other person who skipped this meeting \u2014 we\u2019re starting a support group.";

// The competition gate is one non-blank line of 1-140 characters.
// Refuse to write anything that would fail it instead of silently
// submitting a broken entry.
const MAX_LINE_CHARS = 140;
if (LINE.length < 1 || LINE.length > MAX_LINE_CHARS || LINE.includes("\n")) {
  throw new Error(
    `entry line must be one non-blank line of 1-${MAX_LINE_CHARS} characters, got ${LINE.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
