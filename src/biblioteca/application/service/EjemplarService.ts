import { Ejemplar }               from "../../domain/model/Ejemplar";
import { EjemplarRepositoryPort } from "../../domain/port/EjemplarRepositoryPort";

export class EjemplarService {
  constructor(private readonly repo: EjemplarRepositoryPort) {}

  async registrar(ejemplar: Ejemplar): Promise<Ejemplar> {
    return this.repo.save(ejemplar);
  }

  async obtenerPorId(id: string): Promise<Ejemplar | null> {
    return this.repo.findById(id);
  }

  async obtenerPorLibro(libroId: string): Promise<Ejemplar[]> {
    return this.repo.findByLibro(libroId);
  }

  async actualizar(ejemplar: Ejemplar): Promise<Ejemplar> {
    return this.repo.save(ejemplar);
  }
}
