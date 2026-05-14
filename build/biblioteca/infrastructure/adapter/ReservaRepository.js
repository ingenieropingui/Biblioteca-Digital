"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservaRepository = void 0;
class ReservaRepository {
    constructor() {
        this.store = new Map();
    }
    async save(r) { this.store.set(r.getId(), r); return r; }
    async findById(id) { return this.store.get(id) ?? null; }
    async findByMiembro(miembroId) {
        return Array.from(this.store.values()).filter(r => r.getMiembroId() === miembroId);
    }
}
exports.ReservaRepository = ReservaRepository;
//# sourceMappingURL=ReservaRepository.js.map