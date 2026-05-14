export declare class PrestamoController {
    private view;
    private prestamos;
    private currentFilter;
    showMisPrestamos(): Promise<void>;
    showAllPrestamos(): Promise<void>;
    private loadPrestamos;
    private loadAllPrestamos;
    private enrichWithTitles;
    private attachTabEvents;
    private attachActionEvents;
}
