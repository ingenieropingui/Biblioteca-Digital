import { MultaEstado } from "./enums/MultaEstado";

export class Multa {
  private fechaPago?: Date;

  constructor(
    private readonly id:          string,
    private readonly prestamoId:  string,
    private readonly miembroId:   string,
    private monto:                number,
    private diasRetraso:          number,
    private estado:               MultaEstado = MultaEstado.PENDIENTE
  ) {}

  getId():         string     { return this.id; }
  getPrestamoId(): string     { return this.prestamoId; }
  getMiembroId():  string     { return this.miembroId; }
  getMonto():      number     { return this.monto; }
  getEstado():     MultaEstado { return this.estado; }
  estaPagada():    boolean    { return this.estado === MultaEstado.PAGADA; }

  pagar(): void {
    this.estado    = MultaEstado.PAGADA;
    this.fechaPago = new Date();
  }

  calcular(): number { return this.monto; }

  toInterface(): object {
    return {
      id:          this.id,
      prestamoId:  this.prestamoId,
      miembroId:   this.miembroId,
      monto:       this.monto,
      diasRetraso: this.diasRetraso,
      estado:      this.estado,
      fechaPago:   this.fechaPago
    };
  }
}
