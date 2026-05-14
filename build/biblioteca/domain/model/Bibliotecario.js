"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Bibliotecario = void 0;
const Persona_1 = require("./Persona");
class Bibliotecario extends Persona_1.Persona {
    constructor(id, nombre, email, password, turno) {
        super(id, nombre, email, password);
        this.turno = turno;
    }
    getTurno() { return this.turno; }
    registrarPrestamo() {
        return `Préstamo registrado por ${this.nombre} (turno: ${this.turno})`;
    }
    registrarDevolucion() {
        console.log(`Devolución registrada por ${this.nombre}`);
    }
    toInterface() {
        return { ...super.toInterface(), turno: this.turno };
    }
}
exports.Bibliotecario = Bibliotecario;
//# sourceMappingURL=Bibliotecario.js.map