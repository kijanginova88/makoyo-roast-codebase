import { mkdirSync, writeFileSync } from "node:fs";

// One-line roast of the make.fun kit CLI itself: cli/makefun.mjs is a single
// 18,577,352-byte JavaScript file (per the kit's own kit.json), so the whole
// CLI is one file. The line below is 149 characters: inside the gate's
// 1-180 character window, written verbatim to /output/entry.txt.
const LINE =
  "Your whole CLI is one 18 MB JavaScript file, so at 2am 'just read the code' means scrolling a single file until your scroll wheel files for overtime.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
