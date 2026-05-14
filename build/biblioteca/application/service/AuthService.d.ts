import { MiembroRepositoryPort } from "../../domain/port/MiembroRepositoryPort";
import { BibliotecarioRepository } from "../../infrastructure/adapter/BibliotecarioRepository";
export declare class AuthService {
    private readonly miembroRepo;
    private readonly bibRepo;
    constructor(miembroRepo: MiembroRepositoryPort, bibRepo: BibliotecarioRepository);
    login(email: string, password: string): Promise<{
        token: string;
        rol: string;
        id: string;
    }>;
    static hashPassword(plain: string): string;
}
