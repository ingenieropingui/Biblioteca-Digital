import { PrestamoEstado } from "./enums/PrestamoEstado";
export declare class Prestamo {
    private readonly id;
    private readonly ejemplarId;
    private readonly miembroId;
    private readonly bibId;
    private fechaSolicitud;
    private fechaRetiro?;
    private fechaDevEstimada?;
    private estado;
    private fechaDevReal?;
    constructor(id: string, ejemplarId: string, miembroId: string, bibId: string, fechaSolicitud?: Date, fechaRetiro?: Date | undefined, fechaDevEstimada?: Date | undefined, estado?: PrestamoEstado);
    getId(): string;
    getEjemplarId(): string;
    getMiembroId(): string;
    getBibId(): string;
    getEstado(): PrestamoEstado;
    getFechaDevEstimada(): Date | undefined;
    getFechaDevReal(): Date | undefined;
    confirmar(): void;
    devolver(): void;
    marcarVencido(): void;
    estaVencido(): boolean;
    diasRetraso(): number;
    toInterface(): object;
}
