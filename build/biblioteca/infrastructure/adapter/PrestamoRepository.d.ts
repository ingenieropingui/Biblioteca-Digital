import { Prestamo } from "../../domain/model/Prestamo";
import { PrestamoRepositoryPort } from "../../domain/port/PrestamoRepositoryPort";
export declare class PrestamoRepository implements PrestamoRepositoryPort {
    private readonly store;
    save(p: Prestamo): Promise<Prestamo>;
    findById(id: string): Promise<Prestamo | null>;
    findByMiembro(miembroId: string): Promise<Prestamo[]>;
    findAll(): Promise<Prestamo[]>;
}
