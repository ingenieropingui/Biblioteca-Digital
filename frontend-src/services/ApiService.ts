// services/ApiService.ts – HTTP client with JWT (relative URL, same origin)
import { LoginResponse, LibroInterface, MiembroInterface, PrestamoInterface, MultaInterface, ReservaInterface } from "../models";

const API_BASE = ""; // Same origin – backend serves frontend

class ApiService {
  private static instance: ApiService;
  static getInstance(): ApiService {
    if (!ApiService.instance) ApiService.instance = new ApiService();
    return ApiService.instance;
  }

  private getToken(): string | null { return localStorage.getItem("biblioteca_token"); }

  private headers(): HeadersInit {
    const h: Record<string, string> = { "Content-Type": "application/json" };
    const t = this.getToken();
    if (t) h["Authorization"] = `Bearer ${t}`;
    return h;
  }

  private async request<T>(method: string, path: string, body?: unknown): Promise<T> {
    const res = await fetch(`${API_BASE}${path}`, {
      method,
      headers: this.headers(),
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error ?? `HTTP ${res.status}`);
    return data as T;
  }

  // ── Auth ──────────────────────────────────────────────────────────────
  login(email: string, password: string): Promise<LoginResponse> {
    return this.request("POST", "/auth/login", { email, password });
  }

  // ── Libros ───────────────────────────────────────────────────────────
  getLibros(params: Record<string, string | boolean | number | undefined> = {}): Promise<{
    data: LibroInterface[]; total: number; page: number; pages: number;
  }> {
    const qs = Object.entries(params)
      .filter(([, v]) => v !== undefined && v !== "" && v !== false)
      .map(([k, v]) => `${k}=${encodeURIComponent(String(v))}`).join("&");
    return this.request("GET", `/libros${qs ? "?" + qs : ""}`);
  }

  getLibro(id: string): Promise<LibroInterface> { return this.request("GET", `/libros/${id}`); }

  createLibro(data: { titulo: string; autor: string; isbn: string; genero: string; sinopsis: string; ejemplares: { codigoBarras: string }[] }): Promise<LibroInterface> {
    return this.request("POST", "/libros", data);
  }

  updateLibro(id: string, data: Partial<LibroInterface>): Promise<LibroInterface> {
    return this.request("PUT", `/libros/${id}`, data);
  }

  deleteLibro(id: string): Promise<{ message: string }> {
    return this.request("DELETE", `/libros/${id}`);
  }

  // ── Préstamos ─────────────────────────────────────────────────────────
  getPrestamos(page = 1, limit = 50): Promise<{ data: PrestamoInterface[]; total: number; page: number; pages: number }> {
    return this.request("GET", `/prestamos?page=${page}&limit=${limit}`);
  }

  /** Miembro solicita préstamo – solo necesita ejemplarId */
  createPrestamo(miembroId: string, ejemplarId: string): Promise<PrestamoInterface> {
    return this.request("POST", "/prestamos", { miembroId, ejemplarId });
  }

  confirmarPrestamo(id: string): Promise<PrestamoInterface> {
    return this.request("PATCH", `/prestamos/${id}/confirmar`);
  }

  devolverPrestamo(id: string): Promise<{ message: string }> {
    return this.request("PATCH", `/prestamos/${id}/devolucion`);
  }

  getMiembroPrestamos(miembroId: string): Promise<PrestamoInterface[]> {
    return this.request("GET", `/miembros/${miembroId}/prestamos`);
  }

  // ── Reservas ──────────────────────────────────────────────────────────
  createReserva(miembroId: string, libroId: string): Promise<ReservaInterface> {
    return this.request("POST", "/reservas", { miembroId, libroId });
  }

  getMiembroReservas(miembroId: string): Promise<ReservaInterface[]> {
    return this.request("GET", `/miembros/${miembroId}/reservas`);
  }

  cancelarReserva(id: string): Promise<{ message: string }> {
    return this.request("DELETE", `/reservas/${id}`);
  }

  // ── Miembros ──────────────────────────────────────────────────────────
  getMiembros(): Promise<MiembroInterface[]> { return this.request("GET", "/miembros"); }
  getMiembro(id: string): Promise<MiembroInterface> { return this.request("GET", `/miembros/${id}`); }
  createMiembro(data: { nombre: string; email: string; password: string; tipo: string }): Promise<MiembroInterface> {
    return this.request("POST", "/miembros", data);
  }

  // ── Multas ────────────────────────────────────────────────────────────
  getMiembroMultas(miembroId: string): Promise<MultaInterface[]> {
    return this.request("GET", `/miembros/${miembroId}/multas`);
  }
  getAllMultas(): Promise<MultaInterface[]> { return this.request("GET", "/multas"); }
  pagarMulta(id: string): Promise<{ message: string }> {
    return this.request("PATCH", `/multas/${id}/pagar`);
  }

  // ── Reportes ──────────────────────────────────────────────────────────
  getReportePopularidad(): Promise<Array<{ libroId: string; titulo: string; autor: string; totalPrestamos: number }>> {
    return this.request("GET", "/reportes/popularidad");
  }
}

export const api = ApiService.getInstance();
