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
    bloqueado?: boolean;
}
export interface PrestamoInterface {
    id: string;
    miembroId: string;
    ejemplarId: string;
    bibliotecarioId: string;
    fechaSolicitud: string;
    fechaLimite: string;
    fechaDevolucion?: string;
    estado: string;
    libroTitulo?: string;
    miembroNombre?: string;
}
export interface MultaInterface {
    id: string;
    prestamoId: string;
    miembroId: string;
    monto: number;
    estado: string;
    fechaGeneracion: string;
    fechaPago?: string;
}
export interface ReservaInterface {
    id: string;
    miembroId: string;
    libroId: string;
    fechaSolicitud: string;
    estado: string;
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
