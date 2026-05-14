import { Libro } from "../../domain/model/Libro";
import { LibroFilter } from "../../domain/port/LibroFilter";
import { LibroRepositoryPort } from "../../domain/port/LibroRepositoryPort";
export declare class LibroRepository implements LibroRepositoryPort {
    private readonly store;
    save(libro: Libro): Promise<Libro>;
    findById(id: string): Promise<Libro | null>;
    findAll(_filter?: LibroFilter): Promise<Libro[]>;
    delete(id: string): Promise<void>;
}
