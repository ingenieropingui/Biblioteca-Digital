import { PrestamoEstado } from "./enums/PrestamoEstado";

export class Prestamo {
  private fechaDevReal?: Date;

  constructor(
    private readonly id:          string,
    private readonly ejemplarId:  string,
    private readonly miembroId:   string,
    private readonly bibId:       string,
    private fechaSolicitud:       Date            = new Date(),
    private fechaRetiro?:         Date,
    private fechaDevEstimada?:    Date,
    private estado:               PrestamoEstado  = PrestamoEstado.PENDIENTE_RETIRO
  ) {}

  getId():          string { return this.id; }
  getEjemplarId():  string { return this.ejemplarId; }
  getMiembroId():   string { return this.miembroId; }
  getBibId():       string { return this.bibId; }
  getEstado():      PrestamoEstado { return this.estado; }
  getFechaDevEstimada(): Date | undefined { return this.fechaDevEstimada; }
  getFechaDevReal():     Date | undefined { return this.fechaDevReal; }

  confirmar(): void {
    this.fechaRetiro = new Date();
    this.estado = PrestamoEstado.PRESTADO;
  }

  devolver(): void {
    this.fechaDevReal = new Date();
    this.estado = PrestamoEstado.DEVUELTO;
  }

  marcarVencido(): void {
    this.estado = PrestamoEstado.VENCIDO;
  }

  estaVencido(): boolean {
    if (!this.fechaDevEstimada) return false;
    const activo = this.estado === PrestamoEstado.PRESTADO || this.estado === PrestamoEstado.PENDIENTE_RETIRO;
    return activo && new Date() > this.fechaDevEstimada;
  }

  diasRetraso(): number {
    if (!this.fechaDevEstimada) return 0;
    const fin   = this.fechaDevReal ?? new Date();
    const diff  = fin.getTime() - this.fechaDevEstimada.getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }

  toInterface(): object {
    return {
      id:               this.id,
      ejemplarId:       this.ejemplarId,
      miembroId:        this.miembroId,
      bibliotecarioId:  this.bibId,
      fechaSolicitud:   this.fechaSolicitud,
      fechaRetiro:      this.fechaRetiro,
      fechaDevEstimada: this.fechaDevEstimada,
      fechaDevReal:     this.fechaDevReal,
      estado:           this.estado
    };
  }
}
