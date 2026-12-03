import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Where the GPS Finally Gives Up — one short line: the thing a GPS actually
// says when it finally stops trying to place you, in the device's own voice.
const ENTRY =
  "Signal lost. I've rerouted you three times and you've ignored me four. From here on, you're the GPS.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The gate allows 1 to 200 characters; refuse to write anything longer.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-200 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
