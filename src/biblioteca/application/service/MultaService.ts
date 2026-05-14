import { Multa }               from "../../domain/model/Multa";
import { MultaRepositoryPort } from "../../domain/port/MultaRepositoryPort";

export class MultaService {
  constructor(private readonly repo: MultaRepositoryPort) {}

  async crear(multa: Multa): Promise<Multa> {
    return this.repo.save(multa);
  }

  async pagar(multaId: string): Promise<Multa> {
    const multa = await this.repo.findById(multaId);
    if (!multa) throw new Error(`Multa ${multaId} no encontrada`);
    if (multa.estaPagada()) throw new Error(`Multa ${multaId} ya fue pagada`);
    multa.pagar();
    return this.repo.save(multa);
  }

  async obtenerPorMiembro(miembroId: string): Promise<Multa[]> {
    return this.repo.findByMiembro(miembroId);
  }

  async listarTodas(): Promise<Multa[]> {
    return this.repo.findAll();
  }
}
