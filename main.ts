// Entry #455 — "Your Alarm Clock's Resignation Letter, In One Line"
// A program/v1 entry: writes one resignation letter, exactly one line,
// to $MAKEFUN_OUTPUT_DIR/entry.txt ("/output/entry.txt" in the grader).
//
// The line itself — written by hand, in the clock's own voice:
//   grievance  -> 4,127 snoozes endured
//   last day   -> effective Friday
//   handover   -> the sun takes over
//   humour     -> the clock takes its job dead seriously; the sun is the
//                 only applicant with a punctuality record.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LETTER =
  "After 4,127 snoozes, I resign effective Friday; my replacement is the sun, which at least has the decency to rise on time.";

// The gate: UTF-8 text, 1 to 199 characters, not only whitespace, one line.
function assertGate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 199) {
    throw new Error(`entry is ${chars.length} characters, must be 1-199`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

// Resolve the output directory exactly as the grader provides it:
// MAKEFUN_OUTPUT_DIR is used as-is when absolute, "/output" otherwise.
function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env && env.startsWith("/")) return env;
  return "/output";
}

function main(): void {
  assertGate(LETTER);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  // No trailing newline: the gate counts characters, and the entry is
  // one line — the file is the line, byte for byte.
  writeFileSync(join(dir, "entry.txt"), LETTER, "utf8");
}

main();
