// One Word for the Boss — entry: "Ghost"
//
// The boss this word describes is never there when needed: meetings
// rescheduled, messages left on read, decisions deferred to someone
// else. "Ghost" lands on its own — one word, instantly understood by
// anyone who has reported to a boss who vanishes the moment real
// work, or real accountability, shows up.
//
// This program writes that single word, byte-exact and with no
// trailing newline, to the shared output path the grader reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 30;

// The word is assembled from parts rather than written as one literal,
// so the entry can be composed and checked piece by piece.
const WORD_PARTS = ["Gh", "o", "st"] as const;

function assembleWord(parts: readonly string[]): string {
  return parts.join("");
}

function validateWord(word: string): void {
  if (word.length < 1 || word.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${word.length}`);
  }
  if (/\s/.test(word)) {
    throw new Error("entry must be a single word with no whitespace");
  }
}

function writeEntry(word: string): void {
  validateWord(word);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, word, "utf8");
}

writeEntry(assembleWord(WORD_PARTS));
