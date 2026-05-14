// models/index.ts – Frontend domain models

export interface EjemplarInterface {
  id: string;
  libroId: string;
  codigoBarras: string;
  estado: string;
  fechaIngreso?: string;
}

export interface LibroInterface {
  id: string;
  titulo: string;
  autor: string;
  isbn: string;
  genero: string;
  sinopsis: string;
  ejemplares: EjemplarInterface[];
  disponibles: number;
  prestados: number;
}

export interface MiembroInterface {
  id: string;
  nombre: string;
  email: string;
  tipo: string;
  rol: string;
  estado?: string;
  multaPendiente?: boolean;
}

export interface PrestamoInterface {
  id: string;
  miembroId: string;
  ejemplarId: string;
  bibliotecarioId: string;
  fechaSolicitud: string;
  fechaDevEstimada?: string;
  fechaRetiro?: string;
  fechaDevReal?: string;
  estado: string;
  // enriched by backend
  libroTitulo?: string;
  libroAutor?: string;
  libroId?: string;
  miembroNombre?: string;
}

export interface MultaInterface {
  id: string;
  prestamoId: string;
  miembroId: string;
  monto: number;
  diasRetraso?: number;
  estado: string;
  fechaPago?: string;
  miembroNombre?: string;
}

export interface ReservaInterface {
  id: string;
  miembroId: string;
  libroId: string;
  fechaSolicitud: string;
  estado: string;
  libroTitulo?: string;
}

export interface AuthPayload {
  id: string;
  email: string;
  nombre: string;
  rol: "MIEMBRO" | "BIBLIOTECARIO" | "ADMIN";
  tipo?: string;
}

export interface LoginResponse {
  token: string;
  usuario: AuthPayload;
}
