const { execSync } = require("child_process");
const fs   = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "..");
const tsxWin  = path.join(ROOT, "node_modules", ".bin", "tsx.cmd");
const tsxUnix = path.join(ROOT, "node_modules", ".bin", "tsx");
const tsx     = fs.existsSync(tsxWin) ? `"${tsxWin}"` : `"${tsxUnix}"`;
execSync(`${tsx} --watch src/index.ts`, { stdio: "inherit", cwd: ROOT });
