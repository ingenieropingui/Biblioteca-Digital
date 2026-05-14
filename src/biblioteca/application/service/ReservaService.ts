import { Reserva }               from "../../domain/model/Reserva";
import { ReservaRepositoryPort } from "../../domain/port/ReservaRepositoryPort";

export class ReservaService {
  constructor(private readonly repo: ReservaRepositoryPort) {}

  async crear(reserva: Reserva): Promise<Reserva> {
    return this.repo.save(reserva);
  }

  async cancelar(reservaId: string): Promise<Reserva> {
    const reserva = await this.repo.findById(reservaId);
    if (!reserva) throw new Error(`Reserva ${reservaId} no encontrada`);
    reserva.cancelar();
    return this.repo.save(reserva);
  }

  async obtenerPorMiembro(miembroId: string): Promise<Reserva[]> {
    return this.repo.findByMiembro(miembroId);
  }
}
