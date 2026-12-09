// Wi-Fi Password Punchline Sprint — make.fun bounty entry.
//
// A program that writes one line of comedy about Wi-Fi passwords: the
// password you forgot, and the reset link waiting in an inbox you can
// only open on the Wi-Fi it unlocks. The line is a fixed string, so the
// output is byte-identical on every run — no network, no clock, no
// randomness anywhere in this program.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke. 85 characters, one line, no trailing newline in the file:
// the gate counts the file's characters, 1 to 140.
const JOKE: string =
  "I forgot the Wi-Fi password — the reset link is in an inbox I can only open on Wi-Fi.";

// The kit's entrypoint contract: the program writes its text to
// entry.txt under the output directory the grader hands it, falling
// back to /output when the variable is not set.
const OUTPUT_DIR: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH: string = join(OUTPUT_DIR, "entry.txt");

// Guard the gate before writing: one line, 1 to 140 characters, and
// not only whitespace. A broken line fails loudly here instead of
// silently producing an invalid entry.
if (
  JOKE.length < 1 ||
  JOKE.length > 140 ||
  JOKE.includes("\n") ||
  JOKE.trim().length === 0
) {
  throw new Error(`joke fails the entry gate: ${JOKE.length} characters`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, JOKE, "utf8");
