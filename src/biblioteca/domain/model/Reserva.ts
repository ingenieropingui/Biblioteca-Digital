import { ReservaEstado } from "./enums/ReservaEstado";

export class Reserva {
  constructor(
    private readonly id:       string,
    private readonly libroId:  string,
    private readonly miembroId: string,
    private fechaReserva:      Date          = new Date(),
    private estado:            ReservaEstado = ReservaEstado.ACTIVA,
    private notificado:        boolean       = false
  ) {}

  getId():        string { return this.id; }
  getLibroId():   string { return this.libroId; }
  getMiembroId(): string { return this.miembroId; }
  getEstado():    ReservaEstado { return this.estado; }
  isNotificado(): boolean { return this.notificado; }

  notificar(): void {
    this.notificado = true;
    this.estado = ReservaEstado.NOTIFICADA;
  }

  cancelar(): void { this.estado = ReservaEstado.CANCELADA; }

  toInterface(): object {
    return {
      id:             this.id,
      libroId:        this.libroId,
      miembroId:      this.miembroId,
      fechaReserva:   this.fechaReserva,
      fechaSolicitud: this.fechaReserva,   // alias for frontend
      estado:         this.estado,
      notificado:     this.notificado
    };
  }
}
