"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Libro = void 0;
class Libro {
    constructor(id, titulo, autor, isbn, genero, sinopsis, totalCopias = 0, copiasDisponibles = 0) {
        this.id = id;
        this.titulo = titulo;
        this.autor = autor;
        this.isbn = isbn;
        this.genero = genero;
        this.sinopsis = sinopsis;
        this.totalCopias = totalCopias;
        this.copiasDisponibles = copiasDisponibles;
        this.ejemplares = [];
    }
    getId() { return this.id; }
    getTitulo() { return this.titulo; }
    getAutor() { return this.autor; }
    getIsbn() { return this.isbn; }
    getGenero() { return this.genero; }
    getSinopsis() { return this.sinopsis; }
    getTotalCopias() { return this.totalCopias; }
    getCopiasDisponibles() { return this.copiasDisponibles; }
    // Setters para actualización
    setTitulo(v) { this.titulo = v; }
    setAutor(v) { this.autor = v; }
    setIsbn(v) { this.isbn = v; }
    setGenero(v) { this.genero = v; }
    setSinopsis(v) { this.sinopsis = v; }
    addEjemplar(e) {
        this.ejemplares.push(e);
        this.totalCopias++;
        if (e.isDisponible())
            this.copiasDisponibles++;
    }
    getDisponibles() {
        return this.ejemplares.filter(e => e.isDisponible());
    }
    reducirDisponibles() { if (this.copiasDisponibles > 0)
        this.copiasDisponibles--; }
    aumentarDisponibles() { this.copiasDisponibles++; }
    toInterface() {
        return {
            id: this.id,
            titulo: this.titulo,
            autor: this.autor,
            isbn: this.isbn,
            genero: this.genero,
            sinopsis: this.sinopsis,
            totalCopias: this.totalCopias,
            copiasDisponibles: this.copiasDisponibles,
            // Aliases used by the frontend
            disponibles: this.copiasDisponibles,
            prestados: this.totalCopias - this.copiasDisponibles,
            ejemplares: this.ejemplares.map(e => e.toInterface())
        };
    }
}
exports.Libro = Libro;
//# sourceMappingURL=Libro.js.map