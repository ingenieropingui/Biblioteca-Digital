import { PrestamoRepository } from "../adapter/PrestamoRepository";
import { MultaRepository } from "../adapter/MultaRepository";
import { EjemplarRepository } from "../adapter/EjemplarRepository";
import { BibliotecarioRepository } from "../adapter/BibliotecarioRepository";
import { BibliotecaUseCasePort } from "../../domain/port/BibliotecaUseCasePort";
export declare let bibRepo: BibliotecarioRepository;
export declare let multaRepo: MultaRepository;
export declare let prestamoRepo: PrestamoRepository;
export declare let ejemplarRepo: EjemplarRepository;
export declare class BibliotecaFactory {
    static create(): BibliotecaUseCasePort;
}
