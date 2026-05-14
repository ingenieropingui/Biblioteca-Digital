import { Reserva }               from "../../domain/model/Reserva";
import { ReservaRepositoryPort } from "../../domain/port/ReservaRepositoryPort";

export class ReservaRepository implements ReservaRepositoryPort {
  private readonly store: Map<string, Reserva> = new Map();

  async save(r: Reserva): Promise<Reserva>  { this.store.set(r.getId(), r); return r; }
  async findById(id: string): Promise<Reserva | null> { return this.store.get(id) ?? null; }
  async findByMiembro(miembroId: string): Promise<Reserva[]> {
    return Array.from(this.store.values()).filter(r => r.getMiembroId() === miembroId);
  }
}
