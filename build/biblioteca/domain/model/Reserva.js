"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Reserva = void 0;
const ReservaEstado_1 = require("./enums/ReservaEstado");
class Reserva {
    constructor(id, libroId, miembroId, fechaReserva = new Date(), estado = ReservaEstado_1.ReservaEstado.ACTIVA, notificado = false) {
        this.id = id;
        this.libroId = libroId;
        this.miembroId = miembroId;
        this.fechaReserva = fechaReserva;
        this.estado = estado;
        this.notificado = notificado;
    }
    getId() { return this.id; }
    getLibroId() { return this.libroId; }
    getMiembroId() { return this.miembroId; }
    getEstado() { return this.estado; }
    isNotificado() { return this.notificado; }
    notificar() {
        this.notificado = true;
        this.estado = ReservaEstado_1.ReservaEstado.NOTIFICADA;
    }
    cancelar() { this.estado = ReservaEstado_1.ReservaEstado.CANCELADA; }
    toInterface() {
        return {
            id: this.id,
            libroId: this.libroId,
            miembroId: this.miembroId,
            fechaReserva: this.fechaReserva,
            fechaSolicitud: this.fechaReserva, // alias for frontend
            estado: this.estado,
            notificado: this.notificado
        };
    }
}
exports.Reserva = Reserva;
//# sourceMappingURL=Reserva.js.map