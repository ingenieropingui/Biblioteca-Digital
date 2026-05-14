import { Miembro }              from "../../domain/model/Miembro";
import { NullMiembro }          from "../../domain/model/NullMiembro";
import { MiembroRepositoryPort } from "../../domain/port/MiembroRepositoryPort";

export class MiembroService {
  constructor(private readonly repo: MiembroRepositoryPort) {}

  async registrar(m: Miembro): Promise<Miembro>  { return this.repo.save(m); }
  async listarTodos(): Promise<Miembro[]>         { return this.repo.findAll(); }

  async obtenerPorId(id: string): Promise<Miembro> {
    return (await this.repo.findById(id)) ?? new NullMiembro();
  }
}
