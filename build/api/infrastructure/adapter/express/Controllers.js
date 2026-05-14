"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReporteController = exports.MultaController = exports.MiembroController = exports.ReservaController = exports.PrestamoController = exports.LibroController = exports.AuthController = exports.AbstractController = void 0;
const crypto_1 = require("crypto");
const crypto_2 = require("crypto");
const HttpStatus_1 = require("../../../domain/status/HttpStatus");
const Libro_1 = require("../../../../biblioteca/domain/model/Libro");
const Ejemplar_1 = require("../../../../biblioteca/domain/model/Ejemplar");
const Miembro_1 = require("../../../../biblioteca/domain/model/Miembro");
const TipoMiembro_1 = require("../../../../biblioteca/domain/model/enums/TipoMiembro");
// ── AbstractController ────────────────────────────────────────────────────
class AbstractController {
    readBody(req) {
        return new Promise((resolve, reject) => {
            let data = "";
            req.on("data", (c) => (data += c.toString()));
            req.on("end", () => resolve(data));
            req.on("error", reject);
        });
    }
    json(res, status, body) {
        res.writeHead(status, { "Content-Type": "application/json" });
        res.end(JSON.stringify(body, null, 2));
    }
    ok(res, body) { this.json(res, HttpStatus_1.HttpStatus.OK, body); }
    created(res, body) { this.json(res, HttpStatus_1.HttpStatus.CREATED, body); }
    notFound(res, msg = "No encontrado") { this.json(res, HttpStatus_1.HttpStatus.NOT_FOUND, { error: msg }); }
    badRequest(res, msg) { this.json(res, HttpStatus_1.HttpStatus.BAD_REQUEST, { error: msg }); }
    unauthorized(res, msg = "No autorizado") { this.json(res, 401, { error: msg }); }
    forbidden(res, msg = "Acceso denegado") { this.json(res, 403, { error: msg }); }
    serverError(res, err) {
        const msg = err instanceof Error ? err.message : "Error interno";
        console.error("❌", msg);
        this.json(res, HttpStatus_1.HttpStatus.SERVER_ERROR, { error: msg });
    }
}
exports.AbstractController = AbstractController;
// ── AuthController ────────────────────────────────────────────────────────
class AuthController extends AbstractController {
    constructor(useCase) {
        super();
        this.useCase = useCase;
    }
    async login(req, res) {
        try {
            const body = await this.readBody(req);
            if (!body.trim())
                return this.badRequest(res, "Body vacío");
            const { email, password } = JSON.parse(body);
            if (!email || !password)
                return this.badRequest(res, "email y password son requeridos");
            const result = await this.useCase.login(email, password);
            // Enrich nombre — check miembro first, then the rol tells us it's BIBLIOTECARIO
            let nombre = email.split("@")[0];
            if (result.rol === "MIEMBRO") {
                try {
                    const m = await this.useCase.obtenerMiembro(result.id);
                    if (!m.isNull())
                        nombre = m.toInterface().nombre ?? nombre;
                }
                catch { /* ignore */ }
            }
            else {
                // Bibliotecario — nombre comes from jwt payload via AuthService
                try {
                    const miembros = await this.useCase.listarMiembros();
                    // Not found in miembros, so nombre stays as email prefix
                    // But we stored it in the token — decode it
                    const payload64 = result.token.split(".")[1];
                    const decoded = JSON.parse(Buffer.from(payload64, "base64url").toString());
                    if (decoded.nombre)
                        nombre = decoded.nombre;
                }
                catch { /* ignore */ }
            }
            this.ok(res, {
                token: result.token,
                usuario: { id: result.id, email, nombre, rol: result.rol }
            });
        }
        catch (e) {
            const msg = e instanceof Error ? e.message : "";
            if (msg.includes("Credenciales"))
                this.unauthorized(res, msg);
            else
                this.serverError(res, e);
        }
    }
}
exports.AuthController = AuthController;
// ── LibroController ───────────────────────────────────────────────────────
class LibroController extends AbstractController {
    constructor(useCase) {
        super();
        this.useCase = useCase;
    }
    async getAll(req, res) {
        try {
            const qs = new URL(req.url, "http://localhost").searchParams;
            const filter = {
                titulo: qs.get("titulo") ?? undefined,
                autor: qs.get("autor") ?? undefined,
                isbn: qs.get("isbn") ?? undefined,
                genero: qs.get("genero") ?? undefined,
                disponible: qs.get("disponible") === "true" ? true : qs.get("disponible") === "false" ? false : undefined
            };
            const page = parseInt(qs.get("page") ?? "1", 10);
            const limit = parseInt(qs.get("limit") ?? "20", 10);
            const libros = await this.useCase.buscarLibros(filter);
            const total = libros.length;
            const data = libros.slice((page - 1) * limit, page * limit).map(l => l.toInterface());
            this.ok(res, { data, total, page, pages: Math.ceil(total / limit) });
        }
        catch (e) {
            this.serverError(res, e);
        }
    }
    async getById(req, res, id) {
        try {
            const libro = await this.useCase.obtenerLibroPorId(id);
            libro ? this.ok(res, libro.toInterface()) : this.notFound(res, `Libro '${id}' no encontrado`);
        }
        catch (e) {
            this.serverError(res, e);
        }
    }
    async create(req, res) {
        try {
            const body = await this.readBody(req);
            const { titulo, autor, isbn, genero, sinopsis, ejemplares = [] } = JSON.parse(body);
            if (!titulo || !autor || !isbn)
                return this.badRequest(res, "titulo, autor e isbn son requeridos");
            const libro = new Libro_1.Libro((0, crypto_1.randomUUID)(), titulo, autor, isbn, genero ?? "GENERAL", sinopsis ?? "");
            for (const ej of ejemplares) {
                const ejemplar = new Ejemplar_1.Ejemplar((0, crypto_1.randomUUID)(), libro.getId(), ej.codigoBarras);
                libro.addEjemplar(ejemplar);
                await this.useCase.registrarEjemplar(ejemplar);
            }
            const saved = await this.useCase.registrarLibro(libro);
            this.created(res, saved.toInterface());
        }
        catch (e) {
            this.serverError(res, e);
        }
    }
    async update(req, res, id) {
        try {
            const body = await this.readBody(req);
            const datos = JSON.parse(body);
            const libro = await this.useCase.actualizarLibro(id, datos);
            this.ok(res, libro.toInterface());
        }
        catch (e) {
            const msg = e instanceof Error ? e.message : "";
            if (msg.includes("no encontrado"))
                this.notFound(res, msg);
            else
                this.serverError(res, e);
        }
    }
    async remove(req, res, id) {
        try {
            await this.useCase.eliminarLibro(id);
            this.ok(res, { message: "Libro eliminado", id });
        }
        catch (e) {
            this.serverError(res, e);
        }
    }
}
exports.LibroController = LibroController;
// ── PrestamoController ────────────────────────────────────────────────────
class PrestamoController extends AbstractController {
    constructor(useCase) {
        super();
        this.useCase = useCase;
    }
    /** Enriches a raw prestamo interface with libro title */
    async enriquecer(p) {
        try {
            const libros = await this.useCase.buscarLibros({});
            for (const l of libros) {
                const iface = l.toInterface();
                for (const ej of iface.ejemplares ?? []) {
                    if (ej.id === p.ejemplarId) {
                        // Also get miembro nombre
                        let miembroNombre = p.miembroId;
                        try {
                            const m = await this.useCase.obtenerMiembro(p.miembroId);
                            if (!m.isNull())
                                miembroNombre = m.toInterface().nombre ?? miembroNombre;
                        }
                        catch { /* ignore */ }
                        return { ...p, libroTitulo: iface.titulo, libroAutor: iface.autor, libroId: iface.id, miembroNombre };
                    }
                }
            }
        }
        catch { /* ignore */ }
        return p;
    }
    async getAll(req, res) {
        try {
            const qs = new URL(req.url, "http://localhost").searchParams;
            const page = parseInt(qs.get("page") ?? "1", 10);
            const limit = parseInt(qs.get("limit") ?? "50", 10);
            const todos = await this.useCase.listarPrestamos();
            const sliced = todos.slice((page - 1) * limit, page * limit);
            const data = await Promise.all(sliced.map(p => this.enriquecer(p.toInterface())));
            this.ok(res, { data, total: todos.length, page, pages: Math.ceil(todos.length / limit) });
        }
        catch (e) {
            this.serverError(res, e);
        }
    }
    async create(req, res) {
        try {
            const body = await this.readBody(req);
            if (!body.trim())
                return this.badRequest(res, "Body vacío");
            const { miembroId, ejemplarId } = JSON.parse(body);
            if (!miembroId || !ejemplarId)
                return this.badRequest(res, "miembroId y ejemplarId son requeridos");
            // bibliotecarioId is "SISTEMA" when member requests directly
            const prestamo = await this.useCase.solicitarPrestamo(miembroId, ejemplarId, "SISTEMA");
            const enriched = await this.enriquecer(prestamo.toInterface());
            this.created(res, enriched);
        }
        catch (e) {
            const msg = e instanceof Error ? e.message : "";
            if (msg.includes("bloqueado") || msg.includes("multa"))
                this.json(res, 403, { error: msg });
            else if (msg.includes("no encontrado") || msg.includes("no disponible"))
                this.badRequest(res, msg);
            else
                this.serverError(res, e);
        }
    }
    async confirmar(req, res, id) {
        try {
            const prestamo = await this.useCase.confirmarPrestamo(id);
            const enriched = await this.enriquecer(prestamo.toInterface());
            this.ok(res, enriched);
        }
        catch (e) {
            const msg = e instanceof Error ? e.message : "";
            if (msg.includes("no encontrado") || msg.includes("PENDIENTE_RETIRO"))
                this.badRequest(res, msg);
            else
                this.serverError(res, e);
        }
    }
    async devolver(req, res, id) {
        try {
            await this.useCase.devolverLibro(id);
            this.ok(res, { message: "Devolución registrada exitosamente", prestamoId: id });
        }
        catch (e) {
            this.serverError(res, e);
        }
    }
    async getByMiembro(req, res, miembroId) {
        try {
            const prestamos = await this.useCase.obtenerPrestamosPorMiembro(miembroId);
            const enriched = await Promise.all(prestamos.map(p => this.enriquecer(p.toInterface())));
            this.ok(res, enriched);
        }
        catch (e) {
            this.serverError(res, e);
        }
    }
}
exports.PrestamoController = PrestamoController;
// ── ReservaController ─────────────────────────────────────────────────────
class ReservaController extends AbstractController {
    constructor(useCase) {
        super();
        this.useCase = useCase;
    }
    // POST /reservas  { miembroId, libroId }
    async crear(req, res) {
        try {
            const body = await this.readBody(req);
            if (!body.trim())
                return this.badRequest(res, "Body vacío");
            const { miembroId, libroId } = JSON.parse(body);
            if (!miembroId || !libroId)
                return this.badRequest(res, "miembroId y libroId son requeridos");
            const reserva = await this.useCase.reservarLibro(miembroId, libroId);
            this.created(res, reserva.toInterface());
        }
        catch (e) {
            const msg = e instanceof Error ? e.message : "";
            if (msg.includes("bloqueado") || msg.includes("multa"))
                this.json(res, 403, { error: msg });
            else if (msg.includes("no encontrado"))
                this.badRequest(res, msg);
            else
                this.serverError(res, e);
        }
    }
    // GET /miembros/:id/reservas
    async getByMiembro(req, res, miembroId) {
        try {
            const reservas = await this.useCase.obtenerReservasPorMiembro(miembroId);
            // Enrich with libro titulo
            const enriched = await Promise.all(reservas.map(async (r) => {
                const raw = r.toInterface();
                try {
                    const libro = await this.useCase.obtenerLibroPorId(raw.libroId);
                    if (libro)
                        raw.libroTitulo = libro.toInterface().titulo;
                }
                catch { /* ignore */ }
                return raw;
            }));
            this.ok(res, enriched);
        }
        catch (e) {
            this.serverError(res, e);
        }
    }
    // DELETE /reservas/:id
    async cancelar(req, res, id) {
        try {
            await this.useCase.cancelarReserva(id);
            this.ok(res, { message: "Reserva cancelada", reservaId: id });
        }
        catch (e) {
            this.serverError(res, e);
        }
    }
}
exports.ReservaController = ReservaController;
// ── MiembroController ─────────────────────────────────────────────────────
class MiembroController extends AbstractController {
    constructor(useCase) {
        super();
        this.useCase = useCase;
    }
    async getAll(req, res) {
        try {
            const miembros = await this.useCase.listarMiembros();
            this.ok(res, miembros.map(m => m.toInterface()));
        }
        catch (e) {
            this.serverError(res, e);
        }
    }
    async getById(req, res, id) {
        try {
            const m = await this.useCase.obtenerMiembro(id);
            m.isNull() ? this.notFound(res, `Miembro '${id}' no encontrado`) : this.ok(res, m.toInterface());
        }
        catch (e) {
            this.serverError(res, e);
        }
    }
    async getMultas(req, res, id) {
        try {
            const multas = await this.useCase.obtenerMultasPorMiembro(id);
            this.ok(res, multas.map(m => m.toInterface()));
        }
        catch (e) {
            this.serverError(res, e);
        }
    }
    async create(req, res) {
        try {
            const body = await this.readBody(req);
            if (!body.trim())
                return this.badRequest(res, "Body vacío");
            const { nombre, email, password, tipo } = JSON.parse(body);
            if (!nombre || !email || !password)
                return this.badRequest(res, "nombre, email y password son requeridos");
            const hashed = (0, crypto_2.createHash)("sha256").update(password).digest("hex");
            const tipoEnum = tipo === "DOCENTE" ? TipoMiembro_1.TipoMiembro.DOCENTE : TipoMiembro_1.TipoMiembro.ESTUDIANTE;
            const miembro = new Miembro_1.Miembro((0, crypto_1.randomUUID)(), nombre, email, hashed, tipoEnum);
            const saved = await this.useCase.registrarMiembro(miembro);
            this.created(res, saved.toInterface());
        }
        catch (e) {
            this.serverError(res, e);
        }
    }
}
exports.MiembroController = MiembroController;
// ── MultaController ───────────────────────────────────────────────────────
class MultaController extends AbstractController {
    constructor(useCase) {
        super();
        this.useCase = useCase;
    }
    // GET /multas  (staff: all fines)
    async getAll(req, res) {
        try {
            const multas = await this.useCase.listarTodasMultas();
            // Build member name lookup
            const miembros = await this.useCase.listarMiembros();
            const nombreMap = {};
            miembros.forEach(m => {
                const mi = m.toInterface();
                nombreMap[mi.id] = mi.nombre;
            });
            const allMultas = multas.map(mu => ({
                ...mu.toInterface(),
                miembroNombre: nombreMap[mu.getMiembroId()] ?? mu.getMiembroId()
            }));
            this.ok(res, allMultas);
        }
        catch (e) {
            this.serverError(res, e);
        }
    }
    // PATCH /multas/:id/pagar
    async pagar(req, res, id) {
        try {
            await this.useCase.pagarMulta(id);
            this.ok(res, { message: "Multa pagada correctamente", multaId: id });
        }
        catch (e) {
            const msg = e instanceof Error ? e.message : "";
            if (msg.includes("no encontrada"))
                this.notFound(res, msg);
            else
                this.serverError(res, e);
        }
    }
}
exports.MultaController = MultaController;
// ── ReporteController ─────────────────────────────────────────────────────
class ReporteController extends AbstractController {
    constructor(useCase) {
        super();
        this.useCase = useCase;
    }
    async popularidad(req, res) {
        try {
            const reporte = await this.useCase.reportePopularidad();
            this.ok(res, reporte);
        }
        catch (e) {
            this.serverError(res, e);
        }
    }
}
exports.ReporteController = ReporteController;
//# sourceMappingURL=Controllers.js.map