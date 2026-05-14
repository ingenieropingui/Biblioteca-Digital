"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Prestamo = void 0;
const PrestamoEstado_1 = require("./enums/PrestamoEstado");
class Prestamo {
    constructor(id, ejemplarId, miembroId, bibId, fechaSolicitud = new Date(), fechaRetiro, fechaDevEstimada, estado = PrestamoEstado_1.PrestamoEstado.PENDIENTE_RETIRO) {
        this.id = id;
        this.ejemplarId = ejemplarId;
        this.miembroId = miembroId;
        this.bibId = bibId;
        this.fechaSolicitud = fechaSolicitud;
        this.fechaRetiro = fechaRetiro;
        this.fechaDevEstimada = fechaDevEstimada;
        this.estado = estado;
    }
    getId() { return this.id; }
    getEjemplarId() { return this.ejemplarId; }
    getMiembroId() { return this.miembroId; }
    getBibId() { return this.bibId; }
    getEstado() { return this.estado; }
    getFechaDevEstimada() { return this.fechaDevEstimada; }
    getFechaDevReal() { return this.fechaDevReal; }
    confirmar() {
        this.fechaRetiro = new Date();
        this.estado = PrestamoEstado_1.PrestamoEstado.PRESTADO;
    }
    devolver() {
        this.fechaDevReal = new Date();
        this.estado = PrestamoEstado_1.PrestamoEstado.DEVUELTO;
    }
    marcarVencido() {
        this.estado = PrestamoEstado_1.PrestamoEstado.VENCIDO;
    }
    estaVencido() {
        if (!this.fechaDevEstimada)
            return false;
        const activo = this.estado === PrestamoEstado_1.PrestamoEstado.PRESTADO || this.estado === PrestamoEstado_1.PrestamoEstado.PENDIENTE_RETIRO;
        return activo && new Date() > this.fechaDevEstimada;
    }
    diasRetraso() {
        if (!this.fechaDevEstimada)
            return 0;
        const fin = this.fechaDevReal ?? new Date();
        const diff = fin.getTime() - this.fechaDevEstimada.getTime();
        return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
    }
    toInterface() {
        return {
            id: this.id,
            ejemplarId: this.ejemplarId,
            miembroId: this.miembroId,
            bibliotecarioId: this.bibId,
            fechaSolicitud: this.fechaSolicitud,
            fechaRetiro: this.fechaRetiro,
            fechaDevEstimada: this.fechaDevEstimada,
            fechaDevReal: this.fechaDevReal,
            estado: this.estado
        };
    }
}
exports.Prestamo = Prestamo;
//# sourceMappingURL=Prestamo.js.map