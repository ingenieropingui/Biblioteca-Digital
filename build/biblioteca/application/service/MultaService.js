"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MultaService = void 0;
class MultaService {
    constructor(repo) {
        this.repo = repo;
    }
    async crear(multa) {
        return this.repo.save(multa);
    }
    async pagar(multaId) {
        const multa = await this.repo.findById(multaId);
        if (!multa)
            throw new Error(`Multa ${multaId} no encontrada`);
        if (multa.estaPagada())
            throw new Error(`Multa ${multaId} ya fue pagada`);
        multa.pagar();
        return this.repo.save(multa);
    }
    async obtenerPorMiembro(miembroId) {
        return this.repo.findByMiembro(miembroId);
    }
    async listarTodas() {
        return this.repo.findAll();
    }
}
exports.MultaService = MultaService;
//# sourceMappingURL=MultaService.js.map