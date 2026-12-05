import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// Generation-3 championship single-sentence prediction (114 ASCII bytes).
const ENTRY_LINE =
  "Next week, Bitcoin fees will hit $140 as AI agents fill every block with permanent 1-star reviews of their owners.";

function main(): void {
  const normalized = ENTRY_LINE.trim();
  const charCount = [...normalized].length;
  if (charCount < 1 || charCount > 280) {
    throw new Error(`Entry length out of bounds: ${charCount}`);
  }
  if (/[\r\n]/.test(normalized)) {
    throw new Error("Entry must be a single line with no newline characters");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, normalized, { encoding: "utf8" });
}

main();
