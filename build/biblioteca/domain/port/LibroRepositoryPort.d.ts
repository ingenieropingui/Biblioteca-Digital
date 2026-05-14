import { Libro } from "../model/Libro";
import { LibroFilter } from "./LibroFilter";
export interface LibroRepositoryPort {
    save(libro: Libro): Promise<Libro>;
    findById(id: string): Promise<Libro | null>;
    findAll(filter?: LibroFilter): Promise<Libro[]>;
    delete(id: string): Promise<void>;
}
