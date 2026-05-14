import { Persona } from "./Persona";
export declare class Administrador extends Persona {
    private nivelAcceso;
    constructor(id: string, nombre: string, email: string, password: string, nivelAcceso: number);
    getNivel(): number;
    gestionarPolitica(): void;
    generarReporte(): void;
    toInterface(): object;
}
