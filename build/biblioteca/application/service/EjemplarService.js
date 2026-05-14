"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EjemplarService = void 0;
class EjemplarService {
    constructor(repo) {
        this.repo = repo;
    }
    async registrar(ejemplar) {
        return this.repo.save(ejemplar);
    }
    async obtenerPorId(id) {
        return this.repo.findById(id);
    }
    async obtenerPorLibro(libroId) {
        return this.repo.findByLibro(libroId);
    }
    async actualizar(ejemplar) {
        return this.repo.save(ejemplar);
    }
}
exports.EjemplarService = EjemplarService;
//# sourceMappingURL=EjemplarService.js.map