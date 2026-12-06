const fs = require("node:fs");
const path = require("node:path");
const out = path.join("/output", "entry.txt");
fs.mkdirSync("/output", { recursive: true });
const line = "Your whole CLI is one 18 MB JavaScript file, so at 2am 'just read the code' means scrolling a single file until your scroll wheel files for overtime.";
fs.writeFileSync(out, line, "utf8");
