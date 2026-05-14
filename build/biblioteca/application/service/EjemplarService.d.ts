import { Ejemplar } from "../../domain/model/Ejemplar";
import { EjemplarRepositoryPort } from "../../domain/port/EjemplarRepositoryPort";
export declare class EjemplarService {
    private readonly repo;
    constructor(repo: EjemplarRepositoryPort);
    registrar(ejemplar: Ejemplar): Promise<Ejemplar>;
    obtenerPorId(id: string): Promise<Ejemplar | null>;
    obtenerPorLibro(libroId: string): Promise<Ejemplar[]>;
    actualizar(ejemplar: Ejemplar): Promise<Ejemplar>;
}
