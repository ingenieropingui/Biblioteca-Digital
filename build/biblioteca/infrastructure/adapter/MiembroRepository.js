"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MiembroRepository = void 0;
class MiembroRepository {
    constructor() {
        this.store = new Map();
    }
    async save(m) { this.store.set(m.getId(), m); return m; }
    async findById(id) { return this.store.get(id) ?? null; }
    async findByEmail(email) {
        for (const m of this.store.values())
            if (m.getEmail() === email)
                return m;
        return null;
    }
    async findAll() { return Array.from(this.store.values()); }
}
exports.MiembroRepository = MiembroRepository;
//# sourceMappingURL=MiembroRepository.js.map