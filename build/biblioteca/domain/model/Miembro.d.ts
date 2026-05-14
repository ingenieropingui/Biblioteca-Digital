import { Persona } from "./Persona";
import { TipoMiembro } from "./enums/TipoMiembro";
import { NullObject } from "../../../shared/domain/NullObject";
export declare class Miembro extends Persona implements NullObject {
    private tipo;
    private estado;
    private multaPendiente;
    constructor(id: string, nombre: string, email: string, password: string, tipo: TipoMiembro, estado?: string, multaPendiente?: boolean);
    getTipo(): TipoMiembro;
    getEstado(): string;
    tieneMulta(): boolean;
    puedePedir(): boolean;
    bloquear(): void;
    activar(): void;
    setMulta(v: boolean): void;
    isNull(): boolean;
    toInterface(): object;
}
