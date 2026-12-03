import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "day 7 no water: i've started photosynthesizing disappointment. send help (water).".trim();

if (line.length < 1 || line.length > 140) {
  console.error(`Invalid length: ${line.length} characters (must be 1-140)`);
  process.exit(1);
}
if (/[\r\n]/.test(line)) {
  console.error("Entry must be exactly one line");
  process.exit(1);
}
const words = line.split(/\s+/).filter(Boolean);
if (words.length > 20) {
  console.error(`Too many words: ${words.length} (max 20)`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`Wrote entry.txt (${line.length} characters, ${words.length} words)`);
