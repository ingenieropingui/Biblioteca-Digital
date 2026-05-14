"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MantenimientoState = exports.PrestadoState = exports.ReservadoState = exports.DisponibleState = void 0;
exports.estadoDesde = estadoDesde;
const EjemplarEstado_1 = require("../enums/EjemplarEstado");
// ── Disponible ──────────────────────────────────────────────────────────────
class DisponibleState {
    constructor() {
        this.nombre = EjemplarEstado_1.EjemplarEstado.DISPONIBLE;
    }
    prestar() { return new PrestadoState(); }
    reservar() { return new ReservadoState(); }
    devolver() { throw new Error("El ejemplar ya está disponible"); }
    mantenimiento() { return new MantenimientoState(); }
    isDisponible() { return true; }
}
exports.DisponibleState = DisponibleState;
// ── Reservado ───────────────────────────────────────────────────────────────
class ReservadoState {
    constructor() {
        this.nombre = EjemplarEstado_1.EjemplarEstado.RESERVADO;
    }
    prestar() { return new PrestadoState(); }
    devolver() { return new DisponibleState(); }
    reservar() { throw new Error("El ejemplar ya está reservado"); }
    mantenimiento() { return new MantenimientoState(); }
    isDisponible() { return false; }
}
exports.ReservadoState = ReservadoState;
// ── Prestado ─────────────────────────────────────────────────────────────────
class PrestadoState {
    constructor() {
        this.nombre = EjemplarEstado_1.EjemplarEstado.PRESTADO;
    }
    prestar() { throw new Error("El ejemplar ya está prestado"); }
    devolver() { return new DisponibleState(); }
    reservar() { throw new Error("El ejemplar está prestado, no se puede reservar"); }
    mantenimiento() { throw new Error("El ejemplar está prestado, no se puede enviar a mantenimiento"); }
    isDisponible() { return false; }
}
exports.PrestadoState = PrestadoState;
// ── En Mantenimiento ─────────────────────────────────────────────────────────
class MantenimientoState {
    constructor() {
        this.nombre = EjemplarEstado_1.EjemplarEstado.EN_MANTENIMIENTO;
    }
    prestar() { throw new Error("El ejemplar está en mantenimiento"); }
    devolver() { return new DisponibleState(); }
    reservar() { throw new Error("El ejemplar está en mantenimiento"); }
    mantenimiento() { throw new Error("El ejemplar ya está en mantenimiento"); }
    isDisponible() { return false; }
}
exports.MantenimientoState = MantenimientoState;
// ── Factory: crea el estado correcto a partir del enum ───────────────────────
function estadoDesde(e) {
    switch (e) {
        case EjemplarEstado_1.EjemplarEstado.DISPONIBLE: return new DisponibleState();
        case EjemplarEstado_1.EjemplarEstado.RESERVADO: return new ReservadoState();
        case EjemplarEstado_1.EjemplarEstado.PRESTADO: return new PrestadoState();
        case EjemplarEstado_1.EjemplarEstado.EN_MANTENIMIENTO: return new MantenimientoState();
    }
}
//# sourceMappingURL=EjemplarStates.js.map