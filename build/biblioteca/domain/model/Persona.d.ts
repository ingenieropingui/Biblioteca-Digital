export declare abstract class Persona {
    protected readonly id: string;
    protected nombre: string;
    protected email: string;
    protected password: string;
    protected creadoEn: Date;
    constructor(id: string, nombre: string, email: string, password: string, // SHA-256 hash
    creadoEn?: Date);
    getId(): string;
    getEmail(): string;
    getNombre(): string;
    getPasswordHash(): string;
    toInterface(): object;
}
