// The Funniest Lazy One-Liner — entry point for the make.fun program harness.
//
// A tiny, dependency-free program: it holds one original joke about being
// lazy and writes that joke, exactly as written here, into entry.txt inside
// the output directory the harness points it at.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The output never changes between runs and nothing is fetched or read
// from disk, so the grader always sees the same single line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: the desk was bought to fix the sitting, and in the end the desk
// is the only one standing — its owner has been demoted to moral support.
const JOKE =
  "My standing desk does all the standing; I just sit beside it providing moral support.";

// Guard rails taken straight from the brief: a single line of plain text,
// between 1 and 200 characters, with no line breaks tucked inside it and
// more than whitespace alone — a blank page is nobody's idea of a joke.
const charCount = [...JOKE].length;
if (
  charCount < 1 ||
  charCount > 200 ||
  JOKE.trim().length === 0 ||
  JOKE.includes("\n") ||
  JOKE.includes("\r")
) {
  throw new Error(`one-liner breaks the brief: ${charCount} characters`);
}

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), JOKE, "utf8");

console.log(`entry.txt written (${charCount} characters)`);
