/**
 * build.js – Cross-platform build script (Windows / Mac / Linux)
 * Uses TypeScript compiler API directly. No PATH dependency.
 */
const path = require("path");
const fs   = require("fs");

const ROOT = path.resolve(__dirname, "..");

console.log("🔨 Compilando TypeScript…");

const tsPath = path.join(ROOT, "node_modules", "typescript", "lib", "typescript.js");
if (!fs.existsSync(tsPath)) {
  console.error("❌ TypeScript no encontrado. Ejecutá: npm install");
  process.exit(1);
}

const ts = require(tsPath);

const configPath = path.join(ROOT, "tsconfig.json");
const { config } = ts.readConfigFile(configPath, ts.sys.readFile);
const { options, fileNames } = ts.parseJsonConfigFileContent(config, ts.sys, ROOT);

const program    = ts.createProgram(fileNames, options);
const emitResult = program.emit();

// Only fail on ERRORS (category 2), ignore Warnings (1) and Messages (0)
const diagnostics = ts
  .getPreEmitDiagnostics(program)
  .concat(emitResult.diagnostics)
  .filter(d => d.category === 2 /* Error */);

if (diagnostics.length > 0) {
  diagnostics.forEach(d => {
    const msg = ts.flattenDiagnosticMessageText(d.messageText, "\n");
    if (d.file) {
      const { line, character } = ts.getLineAndCharacterOfPosition(d.file, d.start);
      console.error(`❌  ${path.relative(ROOT, d.file.fileName)}:${line+1}:${character+1}\n    ${msg}`);
    } else {
      console.error("❌ ", msg);
    }
  });
  console.error("\n❌ Compilación fallida – corregí los errores anteriores.\n");
  process.exit(1);
}

console.log("✅ TypeScript compilado exitosamente.");

// Copy db.json to build/
const src = path.join(ROOT,"src","biblioteca","infrastructure","adapter","db.json");
const dst = path.join(ROOT,"build","biblioteca","infrastructure","adapter","db.json");
fs.mkdirSync(path.dirname(dst), { recursive: true });
fs.copyFileSync(src, dst);
console.log("✅ db.json copiado a build/");
console.log("\n🚀 Listo. Ejecutá: npm start\n");
