import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The vibe of this codebase, in one sentence: a single main.ts that
// prints one sentence and exits before it can acquire a worse vibe.
const LINE: string =
  "A single main.ts prints one sentence and exits in milliseconds, because this codebase refused to become the thing it was judging.";

const outDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
