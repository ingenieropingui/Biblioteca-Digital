import { EjemplarEstado } from "../enums/EjemplarEstado";
import { EjemplarState }  from "./EjemplarState";

// ── Disponible ──────────────────────────────────────────────────────────────
export class DisponibleState implements EjemplarState {
  readonly nombre = EjemplarEstado.DISPONIBLE;

  prestar():       EjemplarState { return new PrestadoState(); }
  reservar():      EjemplarState { return new ReservadoState(); }
  devolver():      EjemplarState { throw new Error("El ejemplar ya está disponible"); }
  mantenimiento(): EjemplarState { return new MantenimientoState(); }
  isDisponible():  boolean       { return true; }
}

// ── Reservado ───────────────────────────────────────────────────────────────
export class ReservadoState implements EjemplarState {
  readonly nombre = EjemplarEstado.RESERVADO;

  prestar():       EjemplarState { return new PrestadoState(); }
  devolver():      EjemplarState { return new DisponibleState(); }
  reservar():      EjemplarState { throw new Error("El ejemplar ya está reservado"); }
  mantenimiento(): EjemplarState { return new MantenimientoState(); }
  isDisponible():  boolean       { return false; }
}

// ── Prestado ─────────────────────────────────────────────────────────────────
export class PrestadoState implements EjemplarState {
  readonly nombre = EjemplarEstado.PRESTADO;

  prestar():       EjemplarState { throw new Error("El ejemplar ya está prestado"); }
  devolver():      EjemplarState { return new DisponibleState(); }
  reservar():      EjemplarState { throw new Error("El ejemplar está prestado, no se puede reservar"); }
  mantenimiento(): EjemplarState { throw new Error("El ejemplar está prestado, no se puede enviar a mantenimiento"); }
  isDisponible():  boolean       { return false; }
}

// ── En Mantenimiento ─────────────────────────────────────────────────────────
export class MantenimientoState implements EjemplarState {
  readonly nombre = EjemplarEstado.EN_MANTENIMIENTO;

  prestar():       EjemplarState { throw new Error("El ejemplar está en mantenimiento"); }
  devolver():      EjemplarState { return new DisponibleState(); }
  reservar():      EjemplarState { throw new Error("El ejemplar está en mantenimiento"); }
  mantenimiento(): EjemplarState { throw new Error("El ejemplar ya está en mantenimiento"); }
  isDisponible():  boolean       { return false; }
}

// ── Factory: crea el estado correcto a partir del enum ───────────────────────
export function estadoDesde(e: EjemplarEstado): EjemplarState {
  switch (e) {
    case EjemplarEstado.DISPONIBLE:       return new DisponibleState();
    case EjemplarEstado.RESERVADO:        return new ReservadoState();
    case EjemplarEstado.PRESTADO:         return new PrestadoState();
    case EjemplarEstado.EN_MANTENIMIENTO: return new MantenimientoState();
  }
}
