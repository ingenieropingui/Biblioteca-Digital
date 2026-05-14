const API_BASE = "http://localhost:3000";
class ApiService {
    static getInstance() {
        if (!ApiService.instance)
            ApiService.instance = new ApiService();
        return ApiService.instance;
    }
    getToken() {
        return localStorage.getItem("biblioteca_token");
    }
    headers(json = true) {
        const h = {};
        if (json)
            h["Content-Type"] = "application/json";
        const token = this.getToken();
        if (token)
            h["Authorization"] = `Bearer ${token}`;
        return h;
    }
    async request(method, path, body) {
        const res = await fetch(`${API_BASE}${path}`, {
            method,
            headers: this.headers(),
            body: body ? JSON.stringify(body) : undefined,
        });
        const data = await res.json();
        if (!res.ok)
            throw new Error(data.error ?? `HTTP ${res.status}`);
        return data;
    }
    // ── Auth ──────────────────────────────────────────────────────
    login(email, password) {
        return this.request("POST", "/auth/login", { email, password });
    }
    // ── Libros ───────────────────────────────────────────────────
    getLibros(params = {}) {
        const qs = Object.entries(params)
            .filter(([, v]) => v !== undefined && v !== "" && v !== null)
            .map(([k, v]) => `${k}=${encodeURIComponent(String(v))}`)
            .join("&");
        return this.request("GET", `/libros${qs ? "?" + qs : ""}`);
    }
    getLibro(id) {
        return this.request("GET", `/libros/${id}`);
    }
    createLibro(data) {
        return this.request("POST", "/libros", data);
    }
    updateLibro(id, data) {
        return this.request("PUT", `/libros/${id}`, data);
    }
    deleteLibro(id) {
        return this.request("DELETE", `/libros/${id}`);
    }
    // ── Préstamos ─────────────────────────────────────────────────
    getPrestamos(page = 1, limit = 20) {
        return this.request("GET", `/prestamos?page=${page}&limit=${limit}`);
    }
    createPrestamo(miembroId, ejemplarId, bibliotecarioId) {
        return this.request("POST", "/prestamos", { miembroId, ejemplarId, bibliotecarioId });
    }
    confirmarPrestamo(id) {
        return this.request("PATCH", `/prestamos/${id}/confirmar`);
    }
    devolverPrestamo(id) {
        return this.request("PATCH", `/prestamos/${id}/devolucion`);
    }
    getMiembroPrestamos(miembroId) {
        return this.request("GET", `/miembros/${miembroId}/prestamos`);
    }
    // ── Miembros ──────────────────────────────────────────────────
    getMiembros() {
        return this.request("GET", "/miembros");
    }
    getMiembro(id) {
        return this.request("GET", `/miembros/${id}`);
    }
    createMiembro(data) {
        return this.request("POST", "/miembros", data);
    }
    // ── Multas ────────────────────────────────────────────────────
    getMiembroMultas(miembroId) {
        return this.request("GET", `/miembros/${miembroId}/multas`);
    }
    pagarMulta(id) {
        return this.request("PATCH", `/multas/${id}/pagar`);
    }
    // ── Reportes ──────────────────────────────────────────────────
    getReportePopularidad() {
        return this.request("GET", "/reportes/popularidad");
    }
}
export const api = ApiService.getInstance();
//# sourceMappingURL=ApiService.js.map