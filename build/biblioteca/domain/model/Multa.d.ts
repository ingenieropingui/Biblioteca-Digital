import { MultaEstado } from "./enums/MultaEstado";
export declare class Multa {
    private readonly id;
    private readonly prestamoId;
    private readonly miembroId;
    private monto;
    private diasRetraso;
    private estado;
    private fechaPago?;
    constructor(id: string, prestamoId: string, miembroId: string, monto: number, diasRetraso: number, estado?: MultaEstado);
    getId(): string;
    getPrestamoId(): string;
    getMiembroId(): string;
    getMonto(): number;
    getEstado(): MultaEstado;
    estaPagada(): boolean;
    pagar(): void;
    calcular(): number;
    toInterface(): object;
}
