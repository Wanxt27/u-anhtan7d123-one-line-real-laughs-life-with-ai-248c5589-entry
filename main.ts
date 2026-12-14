import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Draft: a morning-routine scene with a self-deprecating turn.
const line =
  "My assistant helped me streamline my morning routine to eleven minutes, but then it added a step for finding my pants because it knows me.";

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
