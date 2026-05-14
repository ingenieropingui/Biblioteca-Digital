"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PoliticaPrestamo = void 0;
class PoliticaPrestamo {
    constructor(id, duracionDias, multaPorDia, maxPrestamos, activa = true) {
        this.id = id;
        this.duracionDias = duracionDias;
        this.multaPorDia = multaPorDia;
        this.maxPrestamos = maxPrestamos;
        this.activa = activa;
    }
    getId() { return this.id; }
    getDuracion() { return this.duracionDias; }
    getMultaPorDia() { return this.multaPorDia; }
    getMax() { return this.maxPrestamos; }
    esActiva() { return this.activa; }
    calcularMulta(diasRetraso) {
        return Math.max(0, diasRetraso) * this.multaPorDia;
    }
    activar() { this.activa = true; }
    desactivar() { this.activa = false; }
    toInterface() {
        return {
            id: this.id,
            duracionDias: this.duracionDias,
            multaPorDia: this.multaPorDia,
            maxPrestamos: this.maxPrestamos,
            activa: this.activa
        };
    }
}
exports.PoliticaPrestamo = PoliticaPrestamo;
//# sourceMappingURL=PoliticaPrestamo.js.map