import { Prestamo }              from "../../domain/model/Prestamo";
import { PrestamoRepositoryPort } from "../../domain/port/PrestamoRepositoryPort";

export class PrestamoRepository implements PrestamoRepositoryPort {
  private readonly store: Map<string, Prestamo> = new Map();

  async save(p: Prestamo): Promise<Prestamo>  { this.store.set(p.getId(), p); return p; }
  async findById(id: string): Promise<Prestamo | null> { return this.store.get(id) ?? null; }
  async findByMiembro(miembroId: string): Promise<Prestamo[]> {
    return Array.from(this.store.values()).filter(p => p.getMiembroId() === miembroId);
  }
  async findAll(): Promise<Prestamo[]> { return Array.from(this.store.values()); }
}
