import { Libro }      from "../model/Libro";
import { Ejemplar }  from "../model/Ejemplar";
import { Miembro }   from "../model/Miembro";
import { Prestamo }  from "../model/Prestamo";
import { Reserva }   from "../model/Reserva";
import { Multa }     from "../model/Multa";
import { LibroFilter } from "./LibroFilter";

export interface Paginacion { page: number; limit: number; }
export interface Pagina<T>  { data: T[]; total: number; page: number; pages: number; }

export interface BibliotecaUseCasePort {
  // Auth
  login(email: string, password: string): Promise<{ token: string; rol: string; id: string }>;

  // Libros (CRUD completo)
  registrarLibro(libro: Libro): Promise<Libro>;
  buscarLibros(filter: LibroFilter, pag?: PaginacionIn): Promise<Libro[]>;
  obtenerLibroPorId(id: string): Promise<Libro | null>;
  actualizarLibro(id: string, datos: Partial<{ titulo: string; autor: string; isbn: string; genero: string; sinopsis: string }>): Promise<Libro>;
  eliminarLibro(id: string): Promise<void>;

  // Ejemplares
  registrarEjemplar(ejemplar: Ejemplar): Promise<Ejemplar>;

  // Miembros
  registrarMiembro(miembro: Miembro): Promise<Miembro>;
  obtenerMiembro(id: string): Promise<Miembro>;
  listarMiembros(): Promise<Miembro[]>;

  // Préstamos
  solicitarPrestamo(miembroId: string, ejemplarId: string, bibliotecarioId: string): Promise<Prestamo>;
  confirmarPrestamo(prestamoId: string): Promise<Prestamo>;
  devolverLibro(prestamoId: string): Promise<void>;
  obtenerPrestamosPorMiembro(miembroId: string): Promise<Prestamo[]>;
  listarPrestamos(): Promise<Prestamo[]>;

  // Reservas
  reservarLibro(miembroId: string, libroId: string): Promise<Reserva>;
  cancelarReserva(reservaId: string): Promise<void>;
  obtenerReservasPorMiembro(miembroId: string): Promise<Reserva[]>;

  // Multas
  pagarMulta(multaId: string): Promise<void>;
  obtenerMultasPorMiembro(miembroId: string): Promise<Multa[]>;
  listarTodasMultas(): Promise<Multa[]>;

  // Reportes
  reportePopularidad(): Promise<{ libroId: string; titulo: string; totalPrestamos: number }[]>;
}

// alias
export type PaginacionIn = PaginacionPagina;
interface PaginacionPagina { page?: number; limit?: number; }
