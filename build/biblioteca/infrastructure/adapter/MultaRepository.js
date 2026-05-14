"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MultaRepository = void 0;
class MultaRepository {
    constructor() {
        this.store = new Map();
    }
    async save(m) { this.store.set(m.getId(), m); return m; }
    async findById(id) { return this.store.get(id) ?? null; }
    async findByMiembro(miembroId) {
        return Array.from(this.store.values()).filter(m => m.getMiembroId() === miembroId);
    }
    async findAll() { return Array.from(this.store.values()); }
}
exports.MultaRepository = MultaRepository;
//# sourceMappingURL=MultaRepository.js.map