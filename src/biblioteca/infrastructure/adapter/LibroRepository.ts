import { Libro }               from "../../domain/model/Libro";
import { LibroFilter }         from "../../domain/port/LibroFilter";
import { LibroRepositoryPort } from "../../domain/port/LibroRepositoryPort";

export class LibroRepository implements LibroRepositoryPort {
  private readonly store: Map<string, Libro> = new Map();

  async save(libro: Libro): Promise<Libro> {
    this.store.set(libro.getId(), libro);
    return libro;
  }

  async findById(id: string): Promise<Libro | null> {
    return this.store.get(id) ?? null;
  }

  async findAll(_filter?: LibroFilter): Promise<Libro[]> {
    return Array.from(this.store.values());
  }

  async delete(id: string): Promise<void> {
    this.store.delete(id);
  }
}
