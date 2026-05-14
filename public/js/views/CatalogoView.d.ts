import { BaseView } from "./BaseView";
import { LibroInterface } from "../models";
export declare class CatalogoView extends BaseView {
    constructor();
    render(): void;
    renderBooks(libros: LibroInterface[], total: number, page: number, pages: number): void;
    renderBookDetail(libro: LibroInterface): void;
    private genreIcon;
}
