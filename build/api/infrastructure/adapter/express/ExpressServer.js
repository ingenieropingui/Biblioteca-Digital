"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExpressServer = void 0;
const http_1 = __importDefault(require("http"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const MIME = {
    ".html": "text/html; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon",
    ".map": "application/json",
    ".woff2": "font/woff2",
    ".woff": "font/woff",
    ".ttf": "font/ttf",
};
const API_PREFIXES = [
    "/auth", "/libros", "/prestamos", "/reservas",
    "/miembros", "/multas", "/reportes"
];
class ExpressServer {
    constructor(config, apiHandler) {
        this.config = config;
        // __dirname = build/api/infrastructure/adapter/express/
        // Go up 5 levels → project root, then into public/
        this.staticDir = path_1.default.resolve(__dirname, "../../../../../public");
        this.server = http_1.default.createServer((req, res) => {
            const rawPath = req.url ?? "/";
            const urlPath = rawPath.split("?")[0];
            const method = req.method ?? "GET";
            // CORS
            res.setHeader("Access-Control-Allow-Origin", "*");
            res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
            res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");
            if (method === "OPTIONS") {
                res.writeHead(204);
                res.end();
                return;
            }
            // Route to API handler if it's an API path
            const isApi = API_PREFIXES.some(p => urlPath.startsWith(p));
            if (isApi) {
                apiHandler(req, res);
                return;
            }
            // Static file serving
            let filePath = path_1.default.join(this.staticDir, urlPath === "/" ? "index.html" : urlPath);
            if (!fs_1.default.existsSync(filePath) || fs_1.default.statSync(filePath).isDirectory()) {
                filePath = path_1.default.join(this.staticDir, "index.html");
            }
            const ext = path_1.default.extname(filePath).toLowerCase();
            const mime = MIME[ext] ?? "application/octet-stream";
            fs_1.default.readFile(filePath, (err, data) => {
                if (err) {
                    res.writeHead(404, { "Content-Type": "text/plain" });
                    res.end("404 Not Found");
                    return;
                }
                res.writeHead(200, { "Content-Type": mime });
                res.end(data);
            });
        });
    }
    listen() {
        this.server.listen(this.config.port, () => {
            console.log(`\n╔══════════════════════════════════════════════════════════════╗`);
            console.log(`║     📚  BIBLIOTECA DIGITAL – DAWeb 2026-10 · UPB            ║`);
            console.log(`║         Arquitectura Hexagonal (Puertos y Adaptadores)       ║`);
            console.log(`║         Frontend MVC · TypeScript Strict · JWT · RBAC        ║`);
            console.log(`╚══════════════════════════════════════════════════════════════╝`);
            console.log(`\n🚀  Servidor:   http://localhost:${this.config.port}`);
            console.log(`🌐  Frontend:   http://localhost:${this.config.port}/`);
            console.log(`🔌  API REST:   http://localhost:${this.config.port}/libros`);
            console.log(`\n🔑  Credenciales:`);
            console.log(`    MIEMBRO        ana@biblioteca.upb.edu.co      /  clave123`);
            console.log(`    MIEMBRO        laura@biblioteca.upb.edu.co    /  clave123`);
            console.log(`    BIBLIOTECARIO  carlos@biblioteca.edu           /  bib123`);
            console.log(`    BIBLIOTECARIO  ana@biblioteca.edu              /  bib456`);
            console.log(`\n📂  Estáticos:  ${this.staticDir}`);
            console.log(`\n─────────────────────────────────────────────────────────────\n`);
        });
    }
    close() { this.server.close(); }
}
exports.ExpressServer = ExpressServer;
//# sourceMappingURL=ExpressServer.js.map