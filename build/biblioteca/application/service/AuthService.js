"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const crypto_1 = require("crypto");
const JwtUtil_1 = require("../../../shared/infrastructure/JwtUtil");
function hash(plain) {
    return (0, crypto_1.createHash)("sha256").update(plain).digest("hex");
}
class AuthService {
    constructor(miembroRepo, bibRepo) {
        this.miembroRepo = miembroRepo;
        this.bibRepo = bibRepo;
    }
    async login(email, password) {
        const hashed = hash(password);
        // Buscar primero entre miembros
        const miembro = await this.miembroRepo.findByEmail(email);
        if (miembro && miembro.getPasswordHash() === hashed) {
            const token = (0, JwtUtil_1.signJwt)({ sub: miembro.getId(), email, rol: "MIEMBRO" });
            return { token, rol: "MIEMBRO", id: miembro.getId() };
        }
        // Luego entre bibliotecarios
        const bib = await this.bibRepo.findByEmail(email);
        if (bib && bib.getPasswordHash() === hashed) {
            const token = (0, JwtUtil_1.signJwt)({ sub: bib.getId(), email, rol: "BIBLIOTECARIO" });
            return { token, rol: "BIBLIOTECARIO", id: bib.getId() };
        }
        throw new Error("Credenciales inválidas");
    }
    static hashPassword(plain) {
        return hash(plain);
    }
}
exports.AuthService = AuthService;
//# sourceMappingURL=AuthService.js.map