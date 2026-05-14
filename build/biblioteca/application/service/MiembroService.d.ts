import { Miembro } from "../../domain/model/Miembro";
import { MiembroRepositoryPort } from "../../domain/port/MiembroRepositoryPort";
export declare class MiembroService {
    private readonly repo;
    constructor(repo: MiembroRepositoryPort);
    registrar(m: Miembro): Promise<Miembro>;
    listarTodos(): Promise<Miembro[]>;
    obtenerPorId(id: string): Promise<Miembro>;
}
