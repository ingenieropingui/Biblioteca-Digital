"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MiembroService = void 0;
const NullMiembro_1 = require("../../domain/model/NullMiembro");
class MiembroService {
    constructor(repo) {
        this.repo = repo;
    }
    async registrar(m) { return this.repo.save(m); }
    async listarTodos() { return this.repo.findAll(); }
    async obtenerPorId(id) {
        return (await this.repo.findById(id)) ?? new NullMiembro_1.NullMiembro();
    }
}
exports.MiembroService = MiembroService;
//# sourceMappingURL=MiembroService.js.map