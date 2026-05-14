"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrestamoRepository = void 0;
class PrestamoRepository {
    constructor() {
        this.store = new Map();
    }
    async save(p) { this.store.set(p.getId(), p); return p; }
    async findById(id) { return this.store.get(id) ?? null; }
    async findByMiembro(miembroId) {
        return Array.from(this.store.values()).filter(p => p.getMiembroId() === miembroId);
    }
    async findAll() { return Array.from(this.store.values()); }
}
exports.PrestamoRepository = PrestamoRepository;
//# sourceMappingURL=PrestamoRepository.js.map