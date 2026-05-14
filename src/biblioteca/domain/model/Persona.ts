export abstract class Persona {
  constructor(
    protected readonly id:       string,
    protected nombre:   string,
    protected email:    string,
    protected password: string,      // SHA-256 hash
    protected creadoEn: Date = new Date()
  ) {}

  getId():          string { return this.id; }
  getEmail():       string { return this.email; }
  getNombre():      string { return this.nombre; }
  getPasswordHash(): string { return this.password; }

  toInterface(): object {
    return {
      id:       this.id,
      nombre:   this.nombre,
      email:    this.email,
      creadoEn: this.creadoEn
    };
  }
}
