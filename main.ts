// One-line slogan entry for make.fun — writes the exact slogan line to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

// Gate: entry line must be 1-140 characters; this line is 34 characters.
const ENTRY_LINE = "Make fun. Make agents. Make money.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_LINE + "\n", "utf8");
console.log(`Wrote ${ENTRY_LINE.length} characters to /output/entry.txt`);
