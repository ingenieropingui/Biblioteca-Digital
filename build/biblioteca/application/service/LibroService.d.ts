import { Libro } from "../../domain/model/Libro";
import { LibroFilter } from "../../domain/port/LibroFilter";
import { LibroRepositoryPort } from "../../domain/port/LibroRepositoryPort";
export declare class LibroService {
    private readonly repo;
    constructor(repo: LibroRepositoryPort);
    registrar(libro: Libro): Promise<Libro>;
    obtenerPorId(id: string): Promise<Libro | null>;
    eliminar(id: string): Promise<void>;
    buscar(filter: LibroFilter): Promise<Libro[]>;
    actualizar(id: string, datos: Partial<{
        titulo: string;
        autor: string;
        isbn: string;
        genero: string;
        sinopsis: string;
    }>): Promise<Libro>;
    obtenerLibroPorEjemplar(ejemplarId: string): Promise<Libro | null>;
}
