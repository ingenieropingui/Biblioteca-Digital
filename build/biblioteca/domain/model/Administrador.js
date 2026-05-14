"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Administrador = void 0;
const Persona_1 = require("./Persona");
class Administrador extends Persona_1.Persona {
    constructor(id, nombre, email, password, nivelAcceso) {
        super(id, nombre, email, password);
        this.nivelAcceso = nivelAcceso;
    }
    getNivel() { return this.nivelAcceso; }
    gestionarPolitica() { console.log("Política actualizada por", this.nombre); }
    generarReporte() { console.log("Reporte generado por", this.nombre); }
    toInterface() {
        return { ...super.toInterface(), nivelAcceso: this.nivelAcceso };
    }
}
exports.Administrador = Administrador;
//# sourceMappingURL=Administrador.js.map