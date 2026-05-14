import { LibroInterface } from "../models";
/** Base component interface */
export interface ILibroCard {
    render(libro: LibroInterface): string;
    getBadges(libro: LibroInterface): string[];
}
/** Concrete base component */
export declare class LibroCardBase implements ILibroCard {
    render(libro: LibroInterface): string;
    getBadges(_libro: LibroInterface): string[];
    private genreIcon;
    protected esc(s: string): string;
}
/** Abstract Decorator */
declare abstract class LibroDecorator implements ILibroCard {
    protected wrapped: ILibroCard;
    constructor(wrapped: ILibroCard);
    render(libro: LibroInterface): string;
    getBadges(libro: LibroInterface): string[];
}
/** Decorator: "Nuevo Ingreso" – book added less than 30 days ago */
export declare class NuevoIngresoDecorator extends LibroDecorator {
    getBadges(libro: LibroInterface): string[];
}
/** Decorator: "Último Ejemplar" – only one available copy left */
export declare class UltimoEjemplarDecorator extends LibroDecorator {
    getBadges(libro: LibroInterface): string[];
}
/** Decorator: Show action buttons based on role */
export declare class RoleActionsDecorator extends LibroDecorator {
    private readonly rol;
    private readonly miembroId;
    constructor(wrapped: ILibroCard, rol: string | null, miembroId: string | null);
    render(libro: LibroInterface): string;
    private buildActions;
}
/** Factory: builds the decorated card based on context */
export declare function buildLibroCard(rol: string | null, miembroId: string | null): ILibroCard;
export {};
