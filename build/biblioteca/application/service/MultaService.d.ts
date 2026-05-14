import { Multa } from "../../domain/model/Multa";
import { MultaRepositoryPort } from "../../domain/port/MultaRepositoryPort";
export declare class MultaService {
    private readonly repo;
    constructor(repo: MultaRepositoryPort);
    crear(multa: Multa): Promise<Multa>;
    pagar(multaId: string): Promise<Multa>;
    obtenerPorMiembro(miembroId: string): Promise<Multa[]>;
    listarTodas(): Promise<Multa[]>;
}
