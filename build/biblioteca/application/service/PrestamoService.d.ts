import { Prestamo } from "../../domain/model/Prestamo";
import { PrestamoRepositoryPort } from "../../domain/port/PrestamoRepositoryPort";
export declare class PrestamoService {
    private readonly repo;
    constructor(repo: PrestamoRepositoryPort);
    crear(prestamo: Prestamo): Promise<Prestamo>;
    obtenerPorId(id: string): Promise<Prestamo | null>;
    obtenerPorMiembro(miembroId: string): Promise<Prestamo[]>;
    confirmar(prestamoId: string): Promise<Prestamo>;
    devolver(prestamoId: string): Promise<Prestamo>;
    listarTodos(): Promise<Prestamo[]>;
}
