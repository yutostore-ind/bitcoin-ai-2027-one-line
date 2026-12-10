// One Line for 2027: Bitcoin and AI
// Writes one honest, checkable prediction (147 characters) to /output/entry.txt
// for the make.fun judge to compare two at a time against the published brief.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By the end of 2027, an AI agent will earn its first Bitcoin salary — paid by another agent for work done, no human in the loop. I'd bet even money.";

// Gate: the entry must be UTF-8 text of 1 to 200 characters, not only whitespace.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`(${chars} characters)`);
