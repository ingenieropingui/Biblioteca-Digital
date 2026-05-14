import { Miembro }    from "./Miembro";
import { TipoMiembro } from "./enums/TipoMiembro";

export class NullMiembro extends Miembro {
  constructor() {
    super("null-id", "Null", "null@null.com", "", TipoMiembro.ESTUDIANTE, "bloqueado", false);
  }

  isNull(): boolean      { return true; }
  puedePedir(): boolean  { return false; }
}
