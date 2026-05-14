import { Ejemplar } from "../../domain/model/Ejemplar";
import { EjemplarRepositoryPort } from "../../domain/port/EjemplarRepositoryPort";
export declare class EjemplarRepository implements EjemplarRepositoryPort {
    private readonly store;
    save(e: Ejemplar): Promise<Ejemplar>;
    findById(id: string): Promise<Ejemplar | null>;
    findByLibro(libroId: string): Promise<Ejemplar[]>;
}
