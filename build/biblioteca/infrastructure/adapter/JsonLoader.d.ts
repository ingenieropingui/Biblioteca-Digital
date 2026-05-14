import { BibliotecaUseCasePort } from "../../domain/port/BibliotecaUseCasePort";
import { BibliotecarioRepository } from "./BibliotecarioRepository";
import { MultaRepository } from "./MultaRepository";
import { PrestamoRepository } from "./PrestamoRepository";
import { EjemplarRepository } from "./EjemplarRepository";
export declare class JsonLoader {
    private readonly dbPath;
    constructor(relativePath?: string);
    private load;
    seed(useCase: BibliotecaUseCasePort, bibRepoRef: BibliotecarioRepository, multaRepo?: MultaRepository, prestamoRepo?: PrestamoRepository, _ejemplarRepo?: EjemplarRepository): Promise<void>;
}
