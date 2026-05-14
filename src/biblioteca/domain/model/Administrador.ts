import { Persona } from "./Persona";

export class Administrador extends Persona {
  constructor(
    id:       string,
    nombre:   string,
    email:    string,
    password: string,
    private nivelAcceso: number
  ) {
    super(id, nombre, email, password);
  }

  getNivel(): number { return this.nivelAcceso; }

  gestionarPolitica(): void { console.log("Política actualizada por", this.nombre); }
  generarReporte(): void    { console.log("Reporte generado por", this.nombre); }

  toInterface(): object {
    return { ...super.toInterface(), nivelAcceso: this.nivelAcceso };
  }
}
