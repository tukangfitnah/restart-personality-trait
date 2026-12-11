// "Restart Required to Update: The Honest One-Line Popup" (make.fun).
// Writes the single entry line to <output>/entry.txt, nothing else.
// Deterministic and offline: no clock, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// The popup, being honest for once: the tabs were never a workflow,
// they were a personality trait. 110 characters, limit is 199.
const LINE =
  "Restart required: your 40 unsaved tabs are being wiped — they were never a workflow, just a personality trait.";

if (LINE.length > 199) {
  throw new Error(`entry line is ${LINE.length} characters, over the 199 limit`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(resolve(outDir, "entry.txt"), LINE, "utf8");
