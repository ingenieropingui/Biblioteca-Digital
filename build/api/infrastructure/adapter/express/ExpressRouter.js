"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExpressRouter = void 0;
const HttpStatus_1 = require("../../../domain/status/HttpStatus");
const JwtUtil_1 = require("../../../../shared/infrastructure/JwtUtil");
const Controllers_1 = require("./Controllers");
class ExpressRouter {
    constructor(useCase) {
        this.authCtrl = new Controllers_1.AuthController(useCase);
        this.libroCtrl = new Controllers_1.LibroController(useCase);
        this.prestamoCtrl = new Controllers_1.PrestamoController(useCase);
        this.reservaCtrl = new Controllers_1.ReservaController(useCase);
        this.miembroCtrl = new Controllers_1.MiembroController(useCase);
        this.multaCtrl = new Controllers_1.MultaController(useCase);
        this.reporteCtrl = new Controllers_1.ReporteController(useCase);
    }
    handler() {
        return async (req, res) => {
            const rawUrl = req.url ?? "/";
            const path = rawUrl.split("?")[0];
            const method = req.method ?? "GET";
            res.setHeader("Content-Type", "application/json");
            res.setHeader("Access-Control-Allow-Origin", "*");
            if (method === "OPTIONS") {
                res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE");
                res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");
                res.writeHead(204);
                res.end();
                return;
            }
            // ── Rutas públicas ────────────────────────────────────────────────
            if (method === "POST" && path === "/auth/login")
                return this.authCtrl.login(req, res);
            if (method === "GET" && path === "/libros")
                return this.libroCtrl.getAll(req, res);
            const libroIdPublic = path.match(/^\/libros\/([^/]+)$/)?.[1];
            if (method === "GET" && libroIdPublic)
                return this.libroCtrl.getById(req, res, libroIdPublic);
            if (method === "POST" && path === "/miembros")
                return this.miembroCtrl.create(req, res);
            // ── JWT guard ────────────────────────────────────────────────────
            const authHeader = req.headers["authorization"] ?? "";
            const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;
            const payload = token ? (0, JwtUtil_1.verifyJwt)(token) : null;
            const guard = (...roles) => {
                if (!payload) {
                    res.writeHead(401);
                    res.end(JSON.stringify({ error: "Token requerido" }));
                    return false;
                }
                if (!roles.includes(payload.rol)) {
                    res.writeHead(403);
                    res.end(JSON.stringify({ error: `Acceso denegado. Se requiere: ${roles.join(" o ")}` }));
                    return false;
                }
                return true;
            };
            // ── Libros (protegidos) ──────────────────────────────────────────
            const libroId = path.match(/^\/libros\/([^/]+)$/)?.[1];
            if (method === "POST" && path === "/libros") {
                if (!guard("BIBLIOTECARIO", "ADMIN"))
                    return;
                return this.libroCtrl.create(req, res);
            }
            if (method === "PUT" && libroId) {
                if (!guard("BIBLIOTECARIO", "ADMIN"))
                    return;
                return this.libroCtrl.update(req, res, libroId);
            }
            if (method === "DELETE" && libroId) {
                if (!guard("BIBLIOTECARIO", "ADMIN"))
                    return;
                return this.libroCtrl.remove(req, res, libroId);
            }
            // ── Préstamos ────────────────────────────────────────────────────
            if (method === "GET" && path === "/prestamos") {
                if (!guard("BIBLIOTECARIO", "ADMIN"))
                    return;
                return this.prestamoCtrl.getAll(req, res);
            }
            if (method === "POST" && path === "/prestamos") {
                if (!guard("MIEMBRO", "BIBLIOTECARIO", "ADMIN"))
                    return;
                return this.prestamoCtrl.create(req, res);
            }
            const confirmarId = path.match(/^\/prestamos\/([^/]+)\/confirmar$/)?.[1];
            if (method === "PATCH" && confirmarId) {
                if (!guard("BIBLIOTECARIO", "ADMIN"))
                    return;
                return this.prestamoCtrl.confirmar(req, res, confirmarId);
            }
            const devId = path.match(/^\/prestamos\/([^/]+)\/devolucion$/)?.[1];
            if (method === "PATCH" && devId) {
                if (!guard("BIBLIOTECARIO", "ADMIN"))
                    return;
                return this.prestamoCtrl.devolver(req, res, devId);
            }
            // ── Reservas ─────────────────────────────────────────────────────
            if (method === "POST" && path === "/reservas") {
                if (!guard("MIEMBRO", "BIBLIOTECARIO", "ADMIN"))
                    return;
                return this.reservaCtrl.crear(req, res);
            }
            const reservaId = path.match(/^\/reservas\/([^/]+)$/)?.[1];
            if (method === "DELETE" && reservaId) {
                if (!guard("MIEMBRO", "BIBLIOTECARIO", "ADMIN"))
                    return;
                return this.reservaCtrl.cancelar(req, res, reservaId);
            }
            // ── Miembros ─────────────────────────────────────────────────────
            if (method === "GET" && path === "/miembros") {
                if (!guard("BIBLIOTECARIO", "ADMIN"))
                    return;
                return this.miembroCtrl.getAll(req, res);
            }
            const miembroPrestamos = path.match(/^\/miembros\/([^/]+)\/prestamos$/)?.[1];
            if (method === "GET" && miembroPrestamos) {
                if (!guard("MIEMBRO", "BIBLIOTECARIO", "ADMIN"))
                    return;
                return this.prestamoCtrl.getByMiembro(req, res, miembroPrestamos);
            }
            const miembroMultas = path.match(/^\/miembros\/([^/]+)\/multas$/)?.[1];
            if (method === "GET" && miembroMultas) {
                if (!guard("MIEMBRO", "BIBLIOTECARIO", "ADMIN"))
                    return;
                return this.miembroCtrl.getMultas(req, res, miembroMultas);
            }
            const miembroReservas = path.match(/^\/miembros\/([^/]+)\/reservas$/)?.[1];
            if (method === "GET" && miembroReservas) {
                if (!guard("MIEMBRO", "BIBLIOTECARIO", "ADMIN"))
                    return;
                return this.reservaCtrl.getByMiembro(req, res, miembroReservas);
            }
            const miembroId = path.match(/^\/miembros\/([^/]+)$/)?.[1];
            if (method === "GET" && miembroId) {
                if (!guard("MIEMBRO", "BIBLIOTECARIO", "ADMIN"))
                    return;
                return this.miembroCtrl.getById(req, res, miembroId);
            }
            // ── Multas ───────────────────────────────────────────────────────
            if (method === "GET" && path === "/multas") {
                if (!guard("BIBLIOTECARIO", "ADMIN"))
                    return;
                return this.multaCtrl.getAll(req, res);
            }
            const multaId = path.match(/^\/multas\/([^/]+)\/pagar$/)?.[1];
            if (method === "PATCH" && multaId) {
                if (!guard("MIEMBRO", "BIBLIOTECARIO", "ADMIN"))
                    return;
                return this.multaCtrl.pagar(req, res, multaId);
            }
            // ── Reportes ─────────────────────────────────────────────────────
            if (method === "GET" && path === "/reportes/popularidad") {
                if (!guard("BIBLIOTECARIO", "ADMIN"))
                    return;
                return this.reporteCtrl.popularidad(req, res);
            }
            // ── 404 ──────────────────────────────────────────────────────────
            res.writeHead(HttpStatus_1.HttpStatus.NOT_FOUND);
            res.end(JSON.stringify({ error: `Ruta no encontrada: ${method} ${path}` }));
        };
    }
}
exports.ExpressRouter = ExpressRouter;
//# sourceMappingURL=ExpressRouter.js.map