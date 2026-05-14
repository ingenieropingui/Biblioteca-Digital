"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LibroRepository = void 0;
class LibroRepository {
    constructor() {
        this.store = new Map();
    }
    async save(libro) {
        this.store.set(libro.getId(), libro);
        return libro;
    }
    async findById(id) {
        return this.store.get(id) ?? null;
    }
    async findAll(_filter) {
        return Array.from(this.store.values());
    }
    async delete(id) {
        this.store.delete(id);
    }
}
exports.LibroRepository = LibroRepository;
//# sourceMappingURL=LibroRepository.js.map