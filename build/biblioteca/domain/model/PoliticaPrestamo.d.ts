export declare class PoliticaPrestamo {
    private readonly id;
    private duracionDias;
    private multaPorDia;
    private maxPrestamos;
    private activa;
    constructor(id: string, duracionDias: number, multaPorDia: number, maxPrestamos: number, activa?: boolean);
    getId(): string;
    getDuracion(): number;
    getMultaPorDia(): number;
    getMax(): number;
    esActiva(): boolean;
    calcularMulta(diasRetraso: number): number;
    activar(): void;
    desactivar(): void;
    toInterface(): object;
}
