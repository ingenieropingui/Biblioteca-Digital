"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Multa = void 0;
const MultaEstado_1 = require("./enums/MultaEstado");
class Multa {
    constructor(id, prestamoId, miembroId, monto, diasRetraso, estado = MultaEstado_1.MultaEstado.PENDIENTE) {
        this.id = id;
        this.prestamoId = prestamoId;
        this.miembroId = miembroId;
        this.monto = monto;
        this.diasRetraso = diasRetraso;
        this.estado = estado;
    }
    getId() { return this.id; }
    getPrestamoId() { return this.prestamoId; }
    getMiembroId() { return this.miembroId; }
    getMonto() { return this.monto; }
    getEstado() { return this.estado; }
    estaPagada() { return this.estado === MultaEstado_1.MultaEstado.PAGADA; }
    pagar() {
        this.estado = MultaEstado_1.MultaEstado.PAGADA;
        this.fechaPago = new Date();
    }
    calcular() { return this.monto; }
    toInterface() {
        return {
            id: this.id,
            prestamoId: this.prestamoId,
            miembroId: this.miembroId,
            monto: this.monto,
            diasRetraso: this.diasRetraso,
            estado: this.estado,
            fechaPago: this.fechaPago
        };
    }
}
exports.Multa = Multa;
//# sourceMappingURL=Multa.js.map