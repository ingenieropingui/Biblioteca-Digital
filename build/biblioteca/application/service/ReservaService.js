"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservaService = void 0;
class ReservaService {
    constructor(repo) {
        this.repo = repo;
    }
    async crear(reserva) {
        return this.repo.save(reserva);
    }
    async cancelar(reservaId) {
        const reserva = await this.repo.findById(reservaId);
        if (!reserva)
            throw new Error(`Reserva ${reservaId} no encontrada`);
        reserva.cancelar();
        return this.repo.save(reserva);
    }
    async obtenerPorMiembro(miembroId) {
        return this.repo.findByMiembro(miembroId);
    }
}
exports.ReservaService = ReservaService;
//# sourceMappingURL=ReservaService.js.map