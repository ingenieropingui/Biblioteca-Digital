import { Reserva } from "../model/Reserva";
export interface ReservaRepositoryPort {
    save(reserva: Reserva): Promise<Reserva>;
    findById(id: string): Promise<Reserva | null>;
    findByMiembro(miembroId: string): Promise<Reserva[]>;
}
