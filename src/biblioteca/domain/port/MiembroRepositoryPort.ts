import { Miembro } from "../model/Miembro";

export interface MiembroRepositoryPort {
  save(miembro: Miembro):                 Promise<Miembro>;
  findById(id: string):                   Promise<Miembro | null>;
  findByEmail(email: string):             Promise<Miembro | null>;
  findAll():                              Promise<Miembro[]>;
}
