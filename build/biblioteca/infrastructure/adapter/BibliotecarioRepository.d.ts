import { Bibliotecario } from "../../domain/model/Bibliotecario";
export declare class BibliotecarioRepository {
    private readonly store;
    save(b: Bibliotecario): Promise<Bibliotecario>;
    findById(id: string): Promise<Bibliotecario | null>;
    findByEmail(email: string): Promise<Bibliotecario | null>;
    findAll(): Promise<Bibliotecario[]>;
}
