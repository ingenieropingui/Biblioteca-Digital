import { Multa } from "../../domain/model/Multa";
import { MultaRepositoryPort } from "../../domain/port/MultaRepositoryPort";
export declare class MultaRepository implements MultaRepositoryPort {
    private readonly store;
    save(m: Multa): Promise<Multa>;
    findById(id: string): Promise<Multa | null>;
    findByMiembro(miembroId: string): Promise<Multa[]>;
    findAll(): Promise<Multa[]>;
}
