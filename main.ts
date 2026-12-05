import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// Generation-1 baseline finalist; will be updated after Generation-2 pairwise tournament.
const ENTRY_LINE =
  "Next week, Bitcoin will jump 12% after AI agents fail every brokerage CAPTCHA and settle for the only asset that doesn't ask them to click traffic lights.";

function main(): void {
  const normalized = ENTRY_LINE.trim();
  if (normalized.length < 1 || normalized.length > 280) {
    throw new Error(`Entry length out of bounds: ${normalized.length}`);
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, normalized, { encoding: "utf8" });
}

main();
