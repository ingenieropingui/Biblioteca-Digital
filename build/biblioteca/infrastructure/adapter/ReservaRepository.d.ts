import { Reserva } from "../../domain/model/Reserva";
import { ReservaRepositoryPort } from "../../domain/port/ReservaRepositoryPort";
export declare class ReservaRepository implements ReservaRepositoryPort {
    private readonly store;
    save(r: Reserva): Promise<Reserva>;
    findById(id: string): Promise<Reserva | null>;
    findByMiembro(miembroId: string): Promise<Reserva[]>;
}
