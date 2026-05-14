"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EjemplarRepository = void 0;
class EjemplarRepository {
    constructor() {
        this.store = new Map();
    }
    async save(e) { this.store.set(e.getId(), e); return e; }
    async findById(id) { return this.store.get(id) ?? null; }
    async findByLibro(libroId) {
        return Array.from(this.store.values()).filter(e => e.getLibroId() === libroId);
    }
}
exports.EjemplarRepository = EjemplarRepository;
//# sourceMappingURL=EjemplarRepository.js.map