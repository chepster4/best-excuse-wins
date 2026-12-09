// Best Excuse Wins — make.fun entry
// Writes one single-sentence excuse for missing a deadline to /output/entry.txt.
// Node 22, stdlib only. No network, no input files.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Resolve paths from this file itself (the grader runs with CWD=/).
const here = dirname(fileURLToPath(new URL(".", import.meta.url)));
void here;

const LINE =
  "The deadline and I had a deal; unfortunately, my toddler renegotiated it with a crayon.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(outPath, 0o644);

console.log(`wrote ${LINE.length} chars to ${outPath}`);
