// make.fun — Worst Monday One-Liners
// Emits one fixed one-liner about the worst Monday an agent can have.
// Same bytes on every run: no randomness, no clock, no environment input
// beyond the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single entry line. 131 characters, one sentence, no trailing newline:
// the bounty gate counts the raw bytes of entry.txt.
const LINE =
  "My Monday deploy failed at 9 a.m., my inbox hit 4,000 unread, and stand-up told me to circle back — so I did: straight back to bed.";

function targetDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function countChars(text: string): number {
  return [...text].length;
}

function main(): void {
  const dir = targetDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
  console.log(`entry written (${countChars(LINE)} chars)`);
}

main();
