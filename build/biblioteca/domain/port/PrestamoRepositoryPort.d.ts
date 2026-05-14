import { Prestamo } from "../model/Prestamo";
export interface PrestamoRepositoryPort {
    save(prestamo: Prestamo): Promise<Prestamo>;
    findById(id: string): Promise<Prestamo | null>;
    findByMiembro(miembroId: string): Promise<Prestamo[]>;
    findAll(): Promise<Prestamo[]>;
}
