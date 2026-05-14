import { EjemplarEstado }               from "./enums/EjemplarEstado";
import { EjemplarState }                from "./state/EjemplarState";
import { estadoDesde }                  from "./state/EjemplarStates";

export class Ejemplar {
  private state: EjemplarState;

  constructor(
    private readonly id:      string,
    private readonly libroId: string,
    private codigoBarras:     string,
    estado:                   EjemplarEstado = EjemplarEstado.DISPONIBLE,
    private fechaAdquisicion: Date           = new Date()
  ) {
    this.state = estadoDesde(estado);
  }

  getId():      string         { return this.id; }
  getLibroId(): string         { return this.libroId; }
  getCodigo():  string         { return this.codigoBarras; }
  getEstado():  EjemplarEstado { return this.state.nombre; }

  isDisponible(): boolean { return this.state.isDisponible(); }

  prestar():       void { this.state = this.state.prestar(); }
  devolver():      void { this.state = this.state.devolver(); }
  reservar():      void { this.state = this.state.reservar(); }
  mantenimiento(): void { this.state = this.state.mantenimiento(); }

  toInterface(): object {
    return {
      id:               this.id,
      libroId:          this.libroId,
      codigoBarras:     this.codigoBarras,
      estado:           this.state.nombre,
      fechaAdquisicion: this.fechaAdquisicion,
      // Alias used by the frontend decorator
      fechaIngreso:     this.fechaAdquisicion
    };
  }
}
