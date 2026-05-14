import { LoginResponse, LibroInterface, MiembroInterface, PrestamoInterface, MultaInterface } from "../models";
declare class ApiService {
    private static instance;
    static getInstance(): ApiService;
    private getToken;
    private headers;
    private request;
    login(email: string, password: string): Promise<LoginResponse>;
    getLibros(params?: Record<string, string | boolean | number | undefined>): Promise<{
        data: LibroInterface[];
        total: number;
        page: number;
        pages: number;
    }>;
    getLibro(id: string): Promise<LibroInterface>;
    createLibro(data: {
        titulo: string;
        autor: string;
        isbn: string;
        genero: string;
        sinopsis: string;
        ejemplares: {
            codigoBarras: string;
        }[];
    }): Promise<LibroInterface>;
    updateLibro(id: string, data: Partial<LibroInterface>): Promise<LibroInterface>;
    deleteLibro(id: string): Promise<{
        message: string;
    }>;
    getPrestamos(page?: number, limit?: number): Promise<{
        data: PrestamoInterface[];
        total: number;
        page: number;
        pages: number;
    }>;
    createPrestamo(miembroId: string, ejemplarId: string, bibliotecarioId: string): Promise<PrestamoInterface>;
    confirmarPrestamo(id: string): Promise<PrestamoInterface>;
    devolverPrestamo(id: string): Promise<{
        message: string;
    }>;
    getMiembroPrestamos(miembroId: string): Promise<PrestamoInterface[]>;
    getMiembros(): Promise<MiembroInterface[]>;
    getMiembro(id: string): Promise<MiembroInterface>;
    createMiembro(data: {
        nombre: string;
        email: string;
        password: string;
        tipo: string;
    }): Promise<MiembroInterface>;
    getMiembroMultas(miembroId: string): Promise<MultaInterface[]>;
    pagarMulta(id: string): Promise<{
        message: string;
    }>;
    getReportePopularidad(): Promise<Array<{
        libroId: string;
        titulo: string;
        autor: string;
        totalPrestamos: number;
    }>>;
}
export declare const api: ApiService;
export {};
