export class PoliticaPrestamo {
  constructor(
    private readonly id:    string,
    private duracionDias:   number,
    private multaPorDia:    number,
    private maxPrestamos:   number,
    private activa:         boolean = true
  ) {}

  getId():          string  { return this.id; }
  getDuracion():    number  { return this.duracionDias; }
  getMultaPorDia(): number  { return this.multaPorDia; }
  getMax():         number  { return this.maxPrestamos; }
  esActiva():       boolean { return this.activa; }

  calcularMulta(diasRetraso: number): number {
    return Math.max(0, diasRetraso) * this.multaPorDia;
  }

  activar():    void { this.activa = true; }
  desactivar(): void { this.activa = false; }

  toInterface(): object {
    return {
      id:           this.id,
      duracionDias: this.duracionDias,
      multaPorDia:  this.multaPorDia,
      maxPrestamos: this.maxPrestamos,
      activa:       this.activa
    };
  }
}
