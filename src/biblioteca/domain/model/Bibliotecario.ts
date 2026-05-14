import { Persona } from "./Persona";

export class Bibliotecario extends Persona {
  constructor(
    id:       string,
    nombre:   string,
    email:    string,
    password: string,
    private turno: string
  ) {
    super(id, nombre, email, password);
  }

  getTurno(): string { return this.turno; }

  registrarPrestamo(): string {
    return `Préstamo registrado por ${this.nombre} (turno: ${this.turno})`;
  }

  registrarDevolucion(): void {
    console.log(`Devolución registrada por ${this.nombre}`);
  }

  toInterface(): object {
    return { ...super.toInterface(), turno: this.turno };
  }
}
