import { BaseView } from "./BaseView";
import { MiembroInterface } from "../models";
export declare class AdminView extends BaseView {
    constructor();
    render(): void;
    renderPopularity(data: Array<{
        libroId: string;
        titulo: string;
        autor: string;
        totalPrestamos: number;
    }>): void;
    renderMembers(miembros: MiembroInterface[]): void;
}
