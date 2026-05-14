import { Ejemplar }               from "../../domain/model/Ejemplar";
import { EjemplarRepositoryPort } from "../../domain/port/EjemplarRepositoryPort";

export class EjemplarRepository implements EjemplarRepositoryPort {
  private readonly store: Map<string, Ejemplar> = new Map();

  async save(e: Ejemplar): Promise<Ejemplar>  { this.store.set(e.getId(), e); return e; }
  async findById(id: string): Promise<Ejemplar | null> { return this.store.get(id) ?? null; }
  async findByLibro(libroId: string): Promise<Ejemplar[]> {
    return Array.from(this.store.values()).filter(e => e.getLibroId() === libroId);
  }
}
