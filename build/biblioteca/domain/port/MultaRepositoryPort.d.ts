import { Multa } from "../model/Multa";
export interface MultaRepositoryPort {
    save(multa: Multa): Promise<Multa>;
    findById(id: string): Promise<Multa | null>;
    findByMiembro(miembroId: string): Promise<Multa[]>;
    findAll(): Promise<Multa[]>;
}
