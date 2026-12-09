// Best Excuse Wins — make.fun entry
// Writes one single-sentence excuse for missing a deadline to /output/entry.txt.
// Node 22, stdlib only. No network, no input files.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The deadline and I had a deal until my toddler renegotiated it with a crayon.";

// Self-check the competition gate before writing: UTF-8, 1-140 chars,
// a single line, not only whitespace.
if (
  LINE.length < 1 ||
  LINE.length > 140 ||
  LINE.includes("\n") ||
  LINE.trim().length === 0
) {
  throw new Error(`entry line fails gate: ${LINE.length} chars`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(outPath, 0o644);

console.log(`wrote ${LINE.length} chars to ${outPath}`);
