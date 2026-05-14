"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BibliotecaUseCase = void 0;
const crypto_1 = require("crypto");
const Prestamo_1 = require("../../domain/model/Prestamo");
const Reserva_1 = require("../../domain/model/Reserva");
const Multa_1 = require("../../domain/model/Multa");
const PoliticaPrestamo_1 = require("../../domain/model/PoliticaPrestamo");
class BibliotecaUseCase {
    constructor(libroSvc, miembroSvc, prestamoSvc, multaSvc, reservaSvc, ejemplarSvc, authSvc) {
        this.libroSvc = libroSvc;
        this.miembroSvc = miembroSvc;
        this.prestamoSvc = prestamoSvc;
        this.multaSvc = multaSvc;
        this.reservaSvc = reservaSvc;
        this.ejemplarSvc = ejemplarSvc;
        this.authSvc = authSvc;
        this.politica = new PoliticaPrestamo_1.PoliticaPrestamo("politica-default", 14, 500, 3, true);
    }
    // ── Auth ────────────────────────────────────────────────────
    async login(email, password) {
        return this.authSvc.login(email, password);
    }
    // ── Libros ──────────────────────────────────────────────────
    async registrarLibro(libro) { return this.libroSvc.registrar(libro); }
    async buscarLibros(filter) { return this.libroSvc.buscar(filter); }
    async obtenerLibroPorId(id) { return this.libroSvc.obtenerPorId(id); }
    async actualizarLibro(id, datos) {
        return this.libroSvc.actualizar(id, datos);
    }
    async eliminarLibro(id) { return this.libroSvc.eliminar(id); }
    async registrarEjemplar(ejemplar) { return this.ejemplarSvc.registrar(ejemplar); }
    // ── Miembros ─────────────────────────────────────────────────
    async registrarMiembro(miembro) { return this.miembroSvc.registrar(miembro); }
    async obtenerMiembro(id) { return this.miembroSvc.obtenerPorId(id); }
    async listarMiembros() { return this.miembroSvc.listarTodos(); }
    // ── Préstamos ────────────────────────────────────────────────
    async solicitarPrestamo(miembroId, ejemplarId, bibliotecarioId) {
        const miembro = await this.miembroSvc.obtenerPorId(miembroId);
        if (miembro.isNull())
            throw new Error("Miembro no encontrado");
        if (!miembro.puedePedir())
            throw new Error("Miembro bloqueado o con multa pendiente");
        const ejemplar = await this.ejemplarSvc.obtenerPorId(ejemplarId);
        if (!ejemplar)
            throw new Error("Ejemplar no encontrado");
        if (!ejemplar.isDisponible())
            throw new Error("Ejemplar no disponible");
        const fechaDev = new Date();
        fechaDev.setDate(fechaDev.getDate() + this.politica.getDuracion());
        // Estado inicial: PENDIENTE_RETIRO (bibliotecario debe confirmar)
        const prestamo = new Prestamo_1.Prestamo((0, crypto_1.randomUUID)(), ejemplarId, miembroId, bibliotecarioId, new Date(), undefined, fechaDev);
        // Marcar ejemplar reservado (no disponible) hasta que el bib confirme
        ejemplar.reservar();
        await this.ejemplarSvc.actualizar(ejemplar);
        return this.prestamoSvc.crear(prestamo);
    }
    async confirmarPrestamo(prestamoId) {
        const prestamo = await this.prestamoSvc.confirmar(prestamoId);
        // Cambiar ejemplar de RESERVADO a PRESTADO
        const ejemplar = await this.ejemplarSvc.obtenerPorId(prestamo.getEjemplarId());
        if (ejemplar) {
            ejemplar.prestar();
            await this.ejemplarSvc.actualizar(ejemplar);
        }
        // Reducir copias disponibles en el libro
        const libro = await this.libroSvc.obtenerLibroPorEjemplar(prestamo.getEjemplarId());
        if (libro) {
            libro.reducirDisponibles();
            await this.libroSvc.registrar(libro);
        }
        return prestamo;
    }
    async devolverLibro(prestamoId) {
        const prestamo = await this.prestamoSvc.devolver(prestamoId);
        const ejemplar = await this.ejemplarSvc.obtenerPorId(prestamo.getEjemplarId());
        if (ejemplar) {
            ejemplar.devolver();
            await this.ejemplarSvc.actualizar(ejemplar);
        }
        // Aumentar copias disponibles
        const libro = await this.libroSvc.obtenerLibroPorEjemplar(prestamo.getEjemplarId());
        if (libro) {
            libro.aumentarDisponibles();
            await this.libroSvc.registrar(libro);
        }
        const dias = prestamo.diasRetraso();
        if (dias > 0) {
            const monto = this.politica.calcularMulta(dias);
            const multa = new Multa_1.Multa((0, crypto_1.randomUUID)(), prestamoId, prestamo.getMiembroId(), monto, dias);
            await this.multaSvc.crear(multa);
            const miembro = await this.miembroSvc.obtenerPorId(prestamo.getMiembroId());
            if (!miembro.isNull()) {
                miembro.setMulta(true);
                await this.miembroSvc.registrar(miembro);
            }
        }
    }
    async obtenerPrestamosPorMiembro(miembroId) {
        return this.prestamoSvc.obtenerPorMiembro(miembroId);
    }
    async listarPrestamos() { return this.prestamoSvc.listarTodos(); }
    // ── Reservas ─────────────────────────────────────────────────
    async reservarLibro(miembroId, libroId) {
        const miembro = await this.miembroSvc.obtenerPorId(miembroId);
        if (miembro.isNull())
            throw new Error("Miembro no encontrado");
        if (!miembro.puedePedir())
            throw new Error("Miembro no puede realizar reservas");
        const libro = await this.libroSvc.obtenerPorId(libroId);
        if (!libro)
            throw new Error("Libro no encontrado");
        const reserva = new Reserva_1.Reserva((0, crypto_1.randomUUID)(), libroId, miembroId);
        return this.reservaSvc.crear(reserva);
    }
    async cancelarReserva(reservaId) { await this.reservaSvc.cancelar(reservaId); }
    async obtenerReservasPorMiembro(miembroId) {
        return this.reservaSvc.obtenerPorMiembro(miembroId);
    }
    // ── Multas ───────────────────────────────────────────────────
    async pagarMulta(multaId) {
        const multa = await this.multaSvc.pagar(multaId);
        const pendientes = await this.multaSvc.obtenerPorMiembro(multa.getMiembroId());
        if (!pendientes.some(m => !m.estaPagada())) {
            const miembro = await this.miembroSvc.obtenerPorId(multa.getMiembroId());
            if (!miembro.isNull()) {
                miembro.setMulta(false);
                miembro.activar(); // desbloquear: sin multas pendientes puede volver a pedir
                await this.miembroSvc.registrar(miembro);
            }
        }
    }
    async obtenerMultasPorMiembro(miembroId) {
        return this.multaSvc.obtenerPorMiembro(miembroId);
    }
    async listarTodasMultas() {
        return this.multaSvc.listarTodas();
    }
    // ── Reportes ─────────────────────────────────────────────────
    async reportePopularidad() {
        const prestamos = await this.prestamoSvc.listarTodos();
        const conteo = new Map();
        for (const p of prestamos) {
            const ejemplar = await this.ejemplarSvc.obtenerPorId(p.getEjemplarId());
            if (!ejemplar)
                continue;
            const libroId = ejemplar.getLibroId();
            conteo.set(libroId, (conteo.get(libroId) ?? 0) + 1);
        }
        const resultado = [];
        for (const [libroId, total] of conteo.entries()) {
            const libro = await this.libroSvc.obtenerPorId(libroId);
            resultado.push({ libroId, titulo: libro?.getTitulo() ?? libroId, totalPrestamos: total });
        }
        return resultado.sort((a, b) => b.totalPrestamos - a.totalPrestamos);
    }
}
exports.BibliotecaUseCase = BibliotecaUseCase;
//# sourceMappingURL=BibliotecaUseCase.js.map