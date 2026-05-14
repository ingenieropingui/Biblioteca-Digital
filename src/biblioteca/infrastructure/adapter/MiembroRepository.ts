import { Miembro }              from "../../domain/model/Miembro";
import { MiembroRepositoryPort } from "../../domain/port/MiembroRepositoryPort";

export class MiembroRepository implements MiembroRepositoryPort {
  private readonly store: Map<string, Miembro> = new Map();

  async save(m: Miembro): Promise<Miembro> { this.store.set(m.getId(), m); return m; }
  async findById(id: string): Promise<Miembro | null> { return this.store.get(id) ?? null; }
  async findByEmail(email: string): Promise<Miembro | null> {
    for (const m of this.store.values()) if (m.getEmail() === email) return m;
    return null;
  }
  async findAll(): Promise<Miembro[]> { return Array.from(this.store.values()); }
}
