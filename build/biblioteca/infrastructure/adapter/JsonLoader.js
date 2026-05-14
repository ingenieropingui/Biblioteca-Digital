"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JsonLoader = void 0;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const crypto_1 = require("crypto");
const Libro_1 = require("../../domain/model/Libro");
const Ejemplar_1 = require("../../domain/model/Ejemplar");
const Miembro_1 = require("../../domain/model/Miembro");
const Bibliotecario_1 = require("../../domain/model/Bibliotecario");
const Multa_1 = require("../../domain/model/Multa");
const Prestamo_1 = require("../../domain/model/Prestamo");
const MultaEstado_1 = require("../../domain/model/enums/MultaEstado");
const PrestamoEstado_1 = require("../../domain/model/enums/PrestamoEstado");
const TipoMiembro_1 = require("../../domain/model/enums/TipoMiembro");
function sha256(s) { return (0, crypto_1.createHash)("sha256").update(s).digest("hex"); }
class JsonLoader {
    constructor(relativePath = "db.json") {
        this.dbPath = path_1.default.resolve(__dirname, relativePath);
    }
    load() {
        if (!fs_1.default.existsSync(this.dbPath))
            throw new Error(`db.json no encontrado: ${this.dbPath}`);
        return JSON.parse(fs_1.default.readFileSync(this.dbPath, "utf-8"));
    }
    async seed(useCase, bibRepoRef, multaRepo, prestamoRepo, _ejemplarRepo) {
        const db = this.load();
        // ── Libros + Ejemplares ─────────────────────────────────────
        let totalEj = 0;
        for (const lj of db.libros) {
            const libro = new Libro_1.Libro(lj.id, lj.titulo, lj.autor, lj.isbn, lj.genero, lj.sinopsis);
            for (const ej of lj.ejemplares) {
                const ejemplar = new Ejemplar_1.Ejemplar(ej.id, libro.getId(), ej.codigoBarras);
                libro.addEjemplar(ejemplar);
                await useCase.registrarEjemplar(ejemplar);
                totalEj++;
            }
            await useCase.registrarLibro(libro);
        }
        // ── Miembros ────────────────────────────────────────────────
        for (const mj of db.miembros) {
            const tipo = mj.tipo === "DOCENTE" ? TipoMiembro_1.TipoMiembro.DOCENTE : TipoMiembro_1.TipoMiembro.ESTUDIANTE;
            const pwd = mj.password.length === 64 ? mj.password : sha256(mj.password);
            await useCase.registrarMiembro(new Miembro_1.Miembro(mj.id, mj.nombre, mj.email, pwd, tipo, mj.estado, mj.multaPendiente));
        }
        // ── Bibliotecarios ──────────────────────────────────────────
        for (const bj of db.bibliotecarios ?? []) {
            const pwd = bj.password.length === 64 ? bj.password : sha256(bj.password);
            await bibRepoRef.save(new Bibliotecario_1.Bibliotecario(bj.id, bj.nombre, bj.email, pwd, bj.turno));
        }
        // ── Seed: Préstamos históricos (ya devueltos/vencidos) ───────
        if (prestamoRepo && db.prestamos_seed) {
            const estadoMap = {
                PENDIENTE_RETIRO: PrestamoEstado_1.PrestamoEstado.PENDIENTE_RETIRO,
                PRESTADO: PrestamoEstado_1.PrestamoEstado.PRESTADO,
                DEVUELTO: PrestamoEstado_1.PrestamoEstado.DEVUELTO,
                CANCELADO: PrestamoEstado_1.PrestamoEstado.CANCELADO,
                VENCIDO: PrestamoEstado_1.PrestamoEstado.VENCIDO,
            };
            for (const ps of db.prestamos_seed) {
                const p = new Prestamo_1.Prestamo(ps.id, ps.ejemplarId, // ← ejemplarId 2nd param per constructor
                ps.miembroId, ps.bibliotecarioId, new Date(ps.fechaSolicitud), new Date(ps.fechaRetiro), new Date(ps.fechaDevEstimada), estadoMap[ps.estado] ?? PrestamoEstado_1.PrestamoEstado.DEVUELTO);
                // Simulate the devolucion so fechaDevReal is set
                if (ps.estado === "DEVUELTO" && ps.fechaDevReal) {
                    // Use devolver() but override the internal date by calling it then patching
                    // Since devolver() uses new Date(), we call it and it sets DEVUELTO
                    p.devolver();
                }
                await prestamoRepo.save(p);
            }
        }
        // ── Seed: Multas históricas ─────────────────────────────────
        if (multaRepo && db.multas_seed) {
            for (const ms of db.multas_seed) {
                const estado = ms.estado === "PAGADA" ? MultaEstado_1.MultaEstado.PAGADA : MultaEstado_1.MultaEstado.PENDIENTE;
                await multaRepo.save(new Multa_1.Multa(ms.id, ms.prestamoId, ms.miembroId, ms.monto, ms.diasRetraso, estado));
            }
            const pending = (db.multas_seed).filter(m => m.estado === "PENDIENTE").length;
            if (pending > 0) {
                console.log(`    ⚠️  Multas pendientes seed: ${pending}`);
            }
        }
        console.log(`✅  db.json cargado:`);
        console.log(`    📚 Libros:         ${db.libros.length}`);
        console.log(`    📄 Ejemplares:     ${totalEj}`);
        console.log(`    👤 Miembros:       ${db.miembros.length}`);
        console.log(`    📚 Bibliotecarios: ${(db.bibliotecarios ?? []).length}`);
        const ps = (db.prestamos_seed ?? []).length;
        const ms = (db.multas_seed ?? []).length;
        if (ps)
            console.log(`    📋 Préstamos seed: ${ps}`);
        if (ms)
            console.log(`    💰 Multas seed:    ${ms}`);
    }
}
exports.JsonLoader = JsonLoader;
//# sourceMappingURL=JsonLoader.js.map