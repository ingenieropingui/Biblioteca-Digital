import { EjemplarEstado } from "../enums/EjemplarEstado";

export interface EjemplarState {
  readonly nombre: EjemplarEstado;
  prestar():       EjemplarState;
  devolver():      EjemplarState;
  reservar():      EjemplarState;
  mantenimiento(): EjemplarState;
  isDisponible():  boolean;
}
