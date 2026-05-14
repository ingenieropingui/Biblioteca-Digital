import { Libro }              from "../../domain/model/Libro";
import { LibroFilter }        from "../../domain/port/LibroFilter";
import { LibroRepositoryPort } from "../../domain/port/LibroRepositoryPort";

export class LibroService {
  constructor(private readonly repo: LibroRepositoryPort) {}

  async registrar(libro: Libro): Promise<Libro>         { return this.repo.save(libro); }
  async obtenerPorId(id: string): Promise<Libro | null>  { return this.repo.findById(id); }
  async eliminar(id: string): Promise<void>              { return this.repo.delete(id); }

  async buscar(filter: LibroFilter): Promise<Libro[]> {
    const todos = await this.repo.findAll();
    return todos.filter(l => {
      if (filter.titulo    && !l.getTitulo().toLowerCase().includes(filter.titulo.toLowerCase()))  return false;
      if (filter.autor     && !l.getAutor().toLowerCase().includes(filter.autor.toLowerCase()))    return false;
      if (filter.isbn      && l.getIsbn() !== filter.isbn)                                        return false;
      if (filter.genero    && l.getGenero().toLowerCase() !== filter.genero.toLowerCase())         return false;
      if (filter.disponible === true  && l.getCopiasDisponibles() === 0) return false;
      if (filter.disponible === false && l.getCopiasDisponibles()  >  0) return false;
      return true;
    });
  }

  async actualizar(id: string, datos: Partial<{ titulo: string; autor: string; isbn: string; genero: string; sinopsis: string }>): Promise<Libro> {
    const libro = await this.repo.findById(id);
    if (!libro) throw new Error(`Libro '${id}' no encontrado`);
    if (datos.titulo   !== undefined) libro.setTitulo(datos.titulo);
    if (datos.autor    !== undefined) libro.setAutor(datos.autor);
    if (datos.isbn     !== undefined) libro.setIsbn(datos.isbn);
    if (datos.genero   !== undefined) libro.setGenero(datos.genero);
    if (datos.sinopsis !== undefined) libro.setSinopsis(datos.sinopsis);
    return this.repo.save(libro);
  }

  async obtenerLibroPorEjemplar(ejemplarId: string): Promise<Libro | null> {
    // Retorna el libro que contiene el ejemplar dado (el libro en mem. ya tiene sus ejemplares)
    const todos = await this.repo.findAll();
    for (const libro of todos) {
      const inf = libro.toInterface() as any;
      if (Array.isArray(inf.ejemplares) && inf.ejemplares.some((e: any) => e.id === ejemplarId)) {
        return libro;
      }
    }
    return null;
  }
}
