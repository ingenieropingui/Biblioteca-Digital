import { Multa }               from "../../domain/model/Multa";
import { MultaRepositoryPort } from "../../domain/port/MultaRepositoryPort";

export class MultaRepository implements MultaRepositoryPort {
  private readonly store: Map<string, Multa> = new Map();

  async save(m: Multa): Promise<Multa> { this.store.set(m.getId(), m); return m; }
  async findById(id: string): Promise<Multa | null> { return this.store.get(id) ?? null; }
  async findByMiembro(miembroId: string): Promise<Multa[]> {
    return Array.from(this.store.values()).filter(m => m.getMiembroId() === miembroId);
  }
  async findAll(): Promise<Multa[]> { return Array.from(this.store.values()); }
}
