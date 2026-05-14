"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Ejemplar = void 0;
const EjemplarEstado_1 = require("./enums/EjemplarEstado");
const EjemplarStates_1 = require("./state/EjemplarStates");
class Ejemplar {
    constructor(id, libroId, codigoBarras, estado = EjemplarEstado_1.EjemplarEstado.DISPONIBLE, fechaAdquisicion = new Date()) {
        this.id = id;
        this.libroId = libroId;
        this.codigoBarras = codigoBarras;
        this.fechaAdquisicion = fechaAdquisicion;
        this.state = (0, EjemplarStates_1.estadoDesde)(estado);
    }
    getId() { return this.id; }
    getLibroId() { return this.libroId; }
    getCodigo() { return this.codigoBarras; }
    getEstado() { return this.state.nombre; }
    isDisponible() { return this.state.isDisponible(); }
    prestar() { this.state = this.state.prestar(); }
    devolver() { this.state = this.state.devolver(); }
    reservar() { this.state = this.state.reservar(); }
    mantenimiento() { this.state = this.state.mantenimiento(); }
    toInterface() {
        return {
            id: this.id,
            libroId: this.libroId,
            codigoBarras: this.codigoBarras,
            estado: this.state.nombre,
            fechaAdquisicion: this.fechaAdquisicion,
            // Alias used by the frontend decorator
            fechaIngreso: this.fechaAdquisicion
        };
    }
}
exports.Ejemplar = Ejemplar;
//# sourceMappingURL=Ejemplar.js.map