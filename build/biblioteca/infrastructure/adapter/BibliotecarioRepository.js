"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BibliotecarioRepository = void 0;
class BibliotecarioRepository {
    constructor() {
        this.store = new Map();
    }
    async save(b) { this.store.set(b.getId(), b); return b; }
    async findById(id) { return this.store.get(id) ?? null; }
    async findByEmail(email) {
        for (const b of this.store.values())
            if (b.getEmail() === email)
                return b;
        return null;
    }
    async findAll() { return Array.from(this.store.values()); }
}
exports.BibliotecarioRepository = BibliotecarioRepository;
//# sourceMappingURL=BibliotecarioRepository.js.map