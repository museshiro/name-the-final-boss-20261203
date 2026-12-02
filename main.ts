// Entry: Name the Final Boss (u-shino-name-the-final-boss-bba81f6d).
// Writes the final boss name, and nothing else, to /output/entry.txt.
// Deterministic: no input, no network, no environment gating.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "The Unmaking Choir";
const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
