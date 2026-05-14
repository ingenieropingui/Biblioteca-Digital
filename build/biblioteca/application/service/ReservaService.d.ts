import { Reserva } from "../../domain/model/Reserva";
import { ReservaRepositoryPort } from "../../domain/port/ReservaRepositoryPort";
export declare class ReservaService {
    private readonly repo;
    constructor(repo: ReservaRepositoryPort);
    crear(reserva: Reserva): Promise<Reserva>;
    cancelar(reservaId: string): Promise<Reserva>;
    obtenerPorMiembro(miembroId: string): Promise<Reserva[]>;
}
