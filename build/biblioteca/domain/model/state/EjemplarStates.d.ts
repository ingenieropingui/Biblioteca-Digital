import { EjemplarEstado } from "../enums/EjemplarEstado";
import { EjemplarState } from "./EjemplarState";
export declare class DisponibleState implements EjemplarState {
    readonly nombre = EjemplarEstado.DISPONIBLE;
    prestar(): EjemplarState;
    reservar(): EjemplarState;
    devolver(): EjemplarState;
    mantenimiento(): EjemplarState;
    isDisponible(): boolean;
}
export declare class ReservadoState implements EjemplarState {
    readonly nombre = EjemplarEstado.RESERVADO;
    prestar(): EjemplarState;
    devolver(): EjemplarState;
    reservar(): EjemplarState;
    mantenimiento(): EjemplarState;
    isDisponible(): boolean;
}
export declare class PrestadoState implements EjemplarState {
    readonly nombre = EjemplarEstado.PRESTADO;
    prestar(): EjemplarState;
    devolver(): EjemplarState;
    reservar(): EjemplarState;
    mantenimiento(): EjemplarState;
    isDisponible(): boolean;
}
export declare class MantenimientoState implements EjemplarState {
    readonly nombre = EjemplarEstado.EN_MANTENIMIENTO;
    prestar(): EjemplarState;
    devolver(): EjemplarState;
    reservar(): EjemplarState;
    mantenimiento(): EjemplarState;
    isDisponible(): boolean;
}
export declare function estadoDesde(e: EjemplarEstado): EjemplarState;
