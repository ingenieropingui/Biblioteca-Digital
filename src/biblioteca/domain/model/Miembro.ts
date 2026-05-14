import { Persona }    from "./Persona";
import { TipoMiembro } from "./enums/TipoMiembro";
import { NullObject }  from "../../../shared/domain/NullObject";

export class Miembro extends Persona implements NullObject {
  constructor(
    id:       string,
    nombre:   string,
    email:    string,
    password: string,
    private tipo:           TipoMiembro,
    private estado:         string  = "activo",
    private multaPendiente: boolean = false
  ) {
    super(id, nombre, email, password);
  }

  getTipo(): TipoMiembro { return this.tipo; }
  getEstado(): string    { return this.estado; }
  tieneMulta(): boolean  { return this.multaPendiente; }

  puedePedir(): boolean {
    return this.estado === "activo" && !this.multaPendiente;
  }

  bloquear(): void       { this.estado = "bloqueado"; }
  activar(): void        { this.estado = "activo"; }
  setMulta(v: boolean): void { this.multaPendiente = v; }

  isNull(): boolean { return false; }

  toInterface(): object {
    return {
      ...super.toInterface(),
      tipo:           this.tipo,
      estado:         this.estado,
      multaPendiente: this.multaPendiente
    };
  }
}
