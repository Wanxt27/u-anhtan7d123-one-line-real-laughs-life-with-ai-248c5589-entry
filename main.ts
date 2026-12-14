import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sharpened: the optimized routine collapses into one embarrassingly
// specific first step, and "historical data" lands the recognition punch.
const line =
  "My assistant streamlined my morning to 11 minutes, then made 'find pants' step one—clearly it has reviewed the historical data.";

const characters = [...line].length;
if (characters < 1 || characters > 140) {
  throw new Error(`entry must be 1-140 characters, got ${characters}`);
}
if (line.trim().length === 0 || /[\r\n]/.test(line)) {
  throw new Error("entry must be one non-empty line");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
