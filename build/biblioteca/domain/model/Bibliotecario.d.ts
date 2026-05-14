import { Persona } from "./Persona";
export declare class Bibliotecario extends Persona {
    private turno;
    constructor(id: string, nombre: string, email: string, password: string, turno: string);
    getTurno(): string;
    registrarPrestamo(): string;
    registrarDevolucion(): void;
    toInterface(): object;
}
