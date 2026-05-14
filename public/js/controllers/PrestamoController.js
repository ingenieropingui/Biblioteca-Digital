// controllers/PrestamoController.ts
import { MisPrestamoView } from "../views/PrestamosView";
import { api } from "../services/ApiService";
import { auth } from "../services/AuthStore";
export class PrestamoController {
    constructor() {
        this.view = new MisPrestamoView();
        this.prestamos = [];
        this.currentFilter = "ALL";
    }
    async showMisPrestamos() {
        this.view.render();
        await this.loadPrestamos();
        this.attachTabEvents();
        this.attachActionEvents();
    }
    async showAllPrestamos() {
        this.view.render();
        await this.loadAllPrestamos();
        this.attachTabEvents();
        this.attachActionEvents();
    }
    async loadPrestamos() {
        if (!auth.user)
            return;
        try {
            this.prestamos = await api.getMiembroPrestamos(auth.user.id);
            // Enrich with book titles (best effort)
            await this.enrichWithTitles();
            this.view.renderPrestamos(this.prestamos, this.currentFilter);
        }
        catch (e) {
            const msg = e instanceof Error ? e.message : "Error al cargar préstamos";
            this.view.showError(msg);
        }
    }
    async loadAllPrestamos() {
        try {
            const res = await api.getPrestamos(1, 100);
            this.prestamos = res.data;
            await this.enrichWithTitles();
            this.view.renderPrestamos(this.prestamos, this.currentFilter);
        }
        catch (e) {
            const msg = e instanceof Error ? e.message : "Error al cargar préstamos";
            this.view.showError(msg);
        }
    }
    async enrichWithTitles() {
        // Try to enrich loan data with book titles via libro search
        try {
            const librosRes = await api.getLibros({ limit: 200 });
            const libroMap = new Map(librosRes.data.flatMap(l => l.ejemplares.map(ej => [ej.id, l.titulo])));
            const miembroRes = auth.isStaff ? await api.getMiembros() : null;
            const miembroMap = new Map(miembroRes?.map(m => [m.id, m.nombre]) ?? []);
            this.prestamos = this.prestamos.map(p => ({
                ...p,
                libroTitulo: libroMap.get(p.ejemplarId) ?? "Libro desconocido",
                miembroNombre: miembroMap.get(p.miembroId) ?? p.miembroId.substring(0, 8) + "…"
            }));
        }
        catch {
            // Silently fail enrichment
        }
    }
    attachTabEvents() {
        document.querySelectorAll("[data-filter]").forEach(btn => {
            btn.addEventListener("click", (e) => {
                document.querySelectorAll("[data-filter]").forEach(b => {
                    b.classList.remove("active");
                    b.setAttribute("aria-selected", "false");
                });
                const el = e.currentTarget;
                el.classList.add("active");
                el.setAttribute("aria-selected", "true");
                this.currentFilter = el.dataset["filter"];
                this.view.renderPrestamos(this.prestamos, this.currentFilter);
                this.attachActionEvents();
            });
        });
    }
    attachActionEvents() {
        document.querySelectorAll(".btn-confirm").forEach(btn => {
            btn.addEventListener("click", async () => {
                const id = btn.dataset["id"];
                try {
                    await api.confirmarPrestamo(id);
                    this.view.showToast("Préstamo confirmado", "success");
                    auth.isStaff ? this.loadAllPrestamos() : this.loadPrestamos();
                }
                catch (e) {
                    const msg = e instanceof Error ? e.message : "Error";
                    this.view.showToast(msg, "danger");
                }
            });
        });
        document.querySelectorAll(".btn-return").forEach(btn => {
            btn.addEventListener("click", async () => {
                const id = btn.dataset["id"];
                try {
                    await api.devolverPrestamo(id);
                    this.view.showToast("Devolución registrada", "success");
                    auth.isStaff ? this.loadAllPrestamos() : this.loadPrestamos();
                }
                catch (e) {
                    const msg = e instanceof Error ? e.message : "Error";
                    this.view.showToast(msg, "danger");
                }
            });
        });
    }
}
//# sourceMappingURL=PrestamoController.js.map