"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Persona = void 0;
class Persona {
    constructor(id, nombre, email, password, // SHA-256 hash
    creadoEn = new Date()) {
        this.id = id;
        this.nombre = nombre;
        this.email = email;
        this.password = password;
        this.creadoEn = creadoEn;
    }
    getId() { return this.id; }
    getEmail() { return this.email; }
    getNombre() { return this.nombre; }
    getPasswordHash() { return this.password; }
    toInterface() {
        return {
            id: this.id,
            nombre: this.nombre,
            email: this.email,
            creadoEn: this.creadoEn
        };
    }
}
exports.Persona = Persona;
//# sourceMappingURL=Persona.js.map