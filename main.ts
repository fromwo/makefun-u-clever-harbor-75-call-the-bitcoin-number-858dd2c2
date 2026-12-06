import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Call the Bitcoin number: BTC at 2026-12-08 00:00 UTC.
// v1: a modest further slide — Friday's crash broke $42,000 and the
// forced selling behind it has not run its course yet.
const ENTRY =
  "$41,800 at 2026-12-08 00:00 UTC: Friday's 22% plunge to $41,958 broke $42,000 for the first time since January 2024, and with $82.8B of 24-hour volume the forced selling — margin calls like Trump Media's $25M top-up — still has sellers in control.";

if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${ENTRY.length}`);
}
if (/\r|\n/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters`);
