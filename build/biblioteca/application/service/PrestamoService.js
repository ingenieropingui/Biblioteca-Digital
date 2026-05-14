"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrestamoService = void 0;
const PrestamoEstado_1 = require("../../domain/model/enums/PrestamoEstado");
class PrestamoService {
    constructor(repo) {
        this.repo = repo;
    }
    async crear(prestamo) { return this.repo.save(prestamo); }
    async obtenerPorId(id) { return this.repo.findById(id); }
    async obtenerPorMiembro(miembroId) {
        return this.repo.findByMiembro(miembroId);
    }
    async confirmar(prestamoId) {
        const prestamo = await this.repo.findById(prestamoId);
        if (!prestamo)
            throw new Error(`Préstamo ${prestamoId} no encontrado`);
        if (prestamo.getEstado() !== PrestamoEstado_1.PrestamoEstado.PENDIENTE_RETIRO)
            throw new Error(`El préstamo no está en estado PENDIENTE_RETIRO`);
        prestamo.confirmar();
        return this.repo.save(prestamo);
    }
    async devolver(prestamoId) {
        const prestamo = await this.repo.findById(prestamoId);
        if (!prestamo)
            throw new Error(`Préstamo ${prestamoId} no encontrado`);
        prestamo.devolver();
        return this.repo.save(prestamo);
    }
    async listarTodos() { return this.repo.findAll(); }
}
exports.PrestamoService = PrestamoService;
//# sourceMappingURL=PrestamoService.js.map