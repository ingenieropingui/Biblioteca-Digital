import { Bibliotecario } from "../../domain/model/Bibliotecario";

export class BibliotecarioRepository {
  private readonly store: Map<string, Bibliotecario> = new Map();

  async save(b: Bibliotecario): Promise<Bibliotecario> { this.store.set(b.getId(), b); return b; }
  async findById(id: string): Promise<Bibliotecario | null> { return this.store.get(id) ?? null; }
  async findByEmail(email: string): Promise<Bibliotecario | null> {
    for (const b of this.store.values()) if (b.getEmail() === email) return b;
    return null;
  }
  async findAll(): Promise<Bibliotecario[]> { return Array.from(this.store.values()); }
}
