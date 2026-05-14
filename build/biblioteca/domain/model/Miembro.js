"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Miembro = void 0;
const Persona_1 = require("./Persona");
class Miembro extends Persona_1.Persona {
    constructor(id, nombre, email, password, tipo, estado = "activo", multaPendiente = false) {
        super(id, nombre, email, password);
        this.tipo = tipo;
        this.estado = estado;
        this.multaPendiente = multaPendiente;
    }
    getTipo() { return this.tipo; }
    getEstado() { return this.estado; }
    tieneMulta() { return this.multaPendiente; }
    puedePedir() {
        return this.estado === "activo" && !this.multaPendiente;
    }
    bloquear() { this.estado = "bloqueado"; }
    activar() { this.estado = "activo"; }
    setMulta(v) { this.multaPendiente = v; }
    isNull() { return false; }
    toInterface() {
        return {
            ...super.toInterface(),
            tipo: this.tipo,
            estado: this.estado,
            multaPendiente: this.multaPendiente
        };
    }
}
exports.Miembro = Miembro;
//# sourceMappingURL=Miembro.js.map