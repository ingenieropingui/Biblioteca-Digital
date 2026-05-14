import { EjemplarEstado } from "./enums/EjemplarEstado";
export declare class Ejemplar {
    private readonly id;
    private readonly libroId;
    private codigoBarras;
    private fechaAdquisicion;
    private state;
    constructor(id: string, libroId: string, codigoBarras: string, estado?: EjemplarEstado, fechaAdquisicion?: Date);
    getId(): string;
    getLibroId(): string;
    getCodigo(): string;
    getEstado(): EjemplarEstado;
    isDisponible(): boolean;
    prestar(): void;
    devolver(): void;
    reservar(): void;
    mantenimiento(): void;
    toInterface(): object;
}
