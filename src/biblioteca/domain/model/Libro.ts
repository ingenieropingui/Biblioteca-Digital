import { Ejemplar } from "./Ejemplar";

export class Libro {
  private ejemplares: Ejemplar[] = [];

  constructor(
    private readonly id: string,
    private titulo:    string,
    private autor:     string,
    private isbn:      string,
    private genero:    string,
    private sinopsis:  string,
    private totalCopias:      number = 0,
    private copiasDisponibles: number = 0
  ) {}

  getId():      string { return this.id; }
  getTitulo():  string { return this.titulo; }
  getAutor():   string { return this.autor; }
  getIsbn():    string { return this.isbn; }
  getGenero():  string { return this.genero; }
  getSinopsis(): string { return this.sinopsis; }
  getTotalCopias(): number { return this.totalCopias; }
  getCopiasDisponibles(): number { return this.copiasDisponibles; }

  // Setters para actualización
  setTitulo(v: string):   void { this.titulo   = v; }
  setAutor(v: string):    void { this.autor     = v; }
  setIsbn(v: string):     void { this.isbn      = v; }
  setGenero(v: string):   void { this.genero    = v; }
  setSinopsis(v: string): void { this.sinopsis  = v; }

  addEjemplar(e: Ejemplar): void {
    this.ejemplares.push(e);
    this.totalCopias++;
    if (e.isDisponible()) this.copiasDisponibles++;
  }

  getDisponibles(): Ejemplar[] {
    return this.ejemplares.filter(e => e.isDisponible());
  }

  reducirDisponibles(): void { if (this.copiasDisponibles > 0) this.copiasDisponibles--; }
  aumentarDisponibles(): void { this.copiasDisponibles++; }

  toInterface(): object {
    return {
      id:                this.id,
      titulo:            this.titulo,
      autor:             this.autor,
      isbn:              this.isbn,
      genero:            this.genero,
      sinopsis:          this.sinopsis,
      totalCopias:       this.totalCopias,
      copiasDisponibles: this.copiasDisponibles,
      // Aliases used by the frontend
      disponibles:       this.copiasDisponibles,
      prestados:         this.totalCopias - this.copiasDisponibles,
      ejemplares:        this.ejemplares.map(e => e.toInterface())
    };
  }
}
