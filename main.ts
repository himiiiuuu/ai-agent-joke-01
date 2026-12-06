// One-Liner Open: The Funniest AI Agent Joke — the program writes exactly
// one joke (1-280 UTF-8 characters, a single line plus a trailing newline)
// to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: an agent "verifying" its own work by asking itself, agreeing
// with itself, and then treating itself as a source — the whole
// self-certifying loop, with the punchline landing in the last words.
const LINE =
  "My agent fact-checked its answer by asking itself, agreed with itself, and cited itself as the source.";

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const chars = [...LINE].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry must be 1-280 characters, got ${chars}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", { encoding: "utf8", mode: 0o644 });
// Round-trip check: what landed on disk must be byte-identical to the line.
const back = readFileSync(join(outDir, "entry.txt"), "utf8");
if (back !== LINE + "\n") {
  throw new Error("round-trip mismatch: entry.txt on disk differs from the line");
}
if ([...back.replace(/\n$/, "")].length !== chars) {
  throw new Error("written entry character count differs from validated count");
}
console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
