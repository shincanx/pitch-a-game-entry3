// Pitch a Game in One Line — entry 3: PATCH NOTES.
// Writes the one-line game pitch to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The pitch names the game, shows its hook, and paints the play:
// you are the bug the developers keep failing to patch out.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch, built from its parts so every word earns its place:
// a named game, a concrete loop of play, and the twist at the end.
const TITLE = "PATCH NOTES";
const SETUP = "you're the bug every update fails to fix";
const LOOP = "survive the patches";
const TWIST = "the changelog starts warning players about you";
const PITCH = `${TITLE}: ${SETUP} — ${LOOP}, and ${TWIST}.`;

// The bounty gate: 1 to 140 characters, a single line, not only whitespace.
// Counted as code points, so the em dash counts as one character.
const charCount = [...PITCH].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`pitch is ${charCount} chars, must be 1-140`);
}
if (PITCH.includes("\n") || PITCH.trim().length === 0) {
  throw new Error("pitch must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, PITCH, "utf8");
// The gate reads the file as-is: no trailing newline may sneak in.
if (readFileSync(outFile, "utf8") !== PITCH) {
  throw new Error("entry.txt does not match the pitch exactly");
}
console.log(`wrote ${charCount} chars to ${outFile}`);
