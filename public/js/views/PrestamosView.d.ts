import { BaseView } from "./BaseView";
import { PrestamoInterface, MultaInterface } from "../models";
export declare class MisPrestamoView extends BaseView {
    constructor();
    render(): void;
    renderPrestamos(prestamos: PrestamoInterface[], filter: string): void;
    private renderRow;
    private staffActions;
    private isOverdue;
}
export declare class MultasView extends BaseView {
    constructor();
    render(): void;
    renderMultas(multas: MultaInterface[], bloqueado?: boolean): void;
}
