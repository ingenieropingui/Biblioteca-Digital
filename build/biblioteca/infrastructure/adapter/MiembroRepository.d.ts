import { Miembro } from "../../domain/model/Miembro";
import { MiembroRepositoryPort } from "../../domain/port/MiembroRepositoryPort";
export declare class MiembroRepository implements MiembroRepositoryPort {
    private readonly store;
    save(m: Miembro): Promise<Miembro>;
    findById(id: string): Promise<Miembro | null>;
    findByEmail(email: string): Promise<Miembro | null>;
    findAll(): Promise<Miembro[]>;
}
