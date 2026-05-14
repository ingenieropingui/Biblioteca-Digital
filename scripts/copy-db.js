const fs   = require("fs");
const path = require("path");

const src = path.join(__dirname, "../src/biblioteca/infrastructure/adapter/db.json");
const dst = path.join(__dirname, "../build/biblioteca/infrastructure/adapter/db.json");

fs.mkdirSync(path.dirname(dst), { recursive: true });
fs.copyFileSync(src, dst);
console.log("✅  db.json copied to build/");
