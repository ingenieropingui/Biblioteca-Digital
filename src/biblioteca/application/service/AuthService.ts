import { createHash } from "crypto";
import { MiembroRepositoryPort }  from "../../domain/port/MiembroRepositoryPort";
import { BibliotecarioRepository } from "../../infrastructure/adapter/BibliotecarioRepository";
import { signJwt }                from "../../../shared/infrastructure/JwtUtil";

function hash(plain: string): string {
  return createHash("sha256").update(plain).digest("hex");
}

export class AuthService {
  constructor(
    private readonly miembroRepo: MiembroRepositoryPort,
    private readonly bibRepo:     BibliotecarioRepository
  ) {}

  async login(email: string, password: string): Promise<{ token: string; rol: string; id: string }> {
    const hashed = hash(password);

    // Buscar primero entre miembros
    const miembro = await this.miembroRepo.findByEmail(email);
    if (miembro && miembro.getPasswordHash() === hashed) {
      const token = signJwt({ sub: miembro.getId(), email, rol: "MIEMBRO" });
      return { token, rol: "MIEMBRO", id: miembro.getId() };
    }

    // Luego entre bibliotecarios
    const bib = await this.bibRepo.findByEmail(email);
    if (bib && bib.getPasswordHash() === hashed) {
      const token = signJwt({ sub: bib.getId(), email, rol: "BIBLIOTECARIO" });
      return { token, rol: "BIBLIOTECARIO", id: bib.getId() };
    }

    throw new Error("Credenciales inválidas");
  }

  static hashPassword(plain: string): string {
    return hash(plain);
  }
}
