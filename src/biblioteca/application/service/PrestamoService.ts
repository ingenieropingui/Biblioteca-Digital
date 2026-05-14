import { Prestamo }              from "../../domain/model/Prestamo";
import { PrestamoRepositoryPort } from "../../domain/port/PrestamoRepositoryPort";
import { PrestamoEstado }        from "../../domain/model/enums/PrestamoEstado";

export class PrestamoService {
  constructor(private readonly repo: PrestamoRepositoryPort) {}

  async crear(prestamo: Prestamo): Promise<Prestamo> { return this.repo.save(prestamo); }

  async obtenerPorId(id: string): Promise<Prestamo | null> { return this.repo.findById(id); }

  async obtenerPorMiembro(miembroId: string): Promise<Prestamo[]> {
    return this.repo.findByMiembro(miembroId);
  }

  async confirmar(prestamoId: string): Promise<Prestamo> {
    const prestamo = await this.repo.findById(prestamoId);
    if (!prestamo) throw new Error(`Préstamo ${prestamoId} no encontrado`);
    if (prestamo.getEstado() !== PrestamoEstado.PENDIENTE_RETIRO)
      throw new Error(`El préstamo no está en estado PENDIENTE_RETIRO`);
    prestamo.confirmar();
    return this.repo.save(prestamo);
  }

  async devolver(prestamoId: string): Promise<Prestamo> {
    const prestamo = await this.repo.findById(prestamoId);
    if (!prestamo) throw new Error(`Préstamo ${prestamoId} no encontrado`);
    prestamo.devolver();
    return this.repo.save(prestamo);
  }

  async listarTodos(): Promise<Prestamo[]> { return this.repo.findAll(); }
}
