import { ReservaEstado } from "./enums/ReservaEstado";
export declare class Reserva {
    private readonly id;
    private readonly libroId;
    private readonly miembroId;
    private fechaReserva;
    private estado;
    private notificado;
    constructor(id: string, libroId: string, miembroId: string, fechaReserva?: Date, estado?: ReservaEstado, notificado?: boolean);
    getId(): string;
    getLibroId(): string;
    getMiembroId(): string;
    getEstado(): ReservaEstado;
    isNotificado(): boolean;
    notificar(): void;
    cancelar(): void;
    toInterface(): object;
}
