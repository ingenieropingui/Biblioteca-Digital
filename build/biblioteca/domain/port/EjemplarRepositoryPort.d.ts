import { Ejemplar } from "../model/Ejemplar";
export interface EjemplarRepositoryPort {
    save(ejemplar: Ejemplar): Promise<Ejemplar>;
    findById(id: string): Promise<Ejemplar | null>;
    findByLibro(libroId: string): Promise<Ejemplar[]>;
}
