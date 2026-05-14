// controllers/LibroController.ts – Manages catalog interactions
import { CatalogoView } from "../views/CatalogoView";
import { api } from "../services/ApiService";
import { auth } from "../services/AuthStore";
import { Router } from "../app";
export class LibroController {
    constructor() {
        this.view = new CatalogoView();
        this.currentPage = 1;
        this.currentFilter = {};
    }
    showCatalog() {
        this.view.render();
        // Events: search
        document.getElementById("btn-search").addEventListener("click", () => this.doSearch());
        document.getElementById("btn-clear").addEventListener("click", () => this.clearSearch());
        // Enter key
        ["q-titulo", "q-autor", "q-isbn"].forEach(id => {
            document.getElementById(id)?.addEventListener("keydown", (e) => {
                if (e.key === "Enter")
                    this.doSearch();
            });
        });
        // Pagination
        document.getElementById("btn-prev").addEventListener("click", () => {
            if (this.currentPage > 1) {
                this.currentPage--;
                this.loadBooks();
            }
        });
        document.getElementById("btn-next").addEventListener("click", () => {
            this.currentPage++;
            this.loadBooks();
        });
        // Add book (staff)
        document.getElementById("btn-add-book")?.addEventListener("click", () => {
            this.openBookForm(null);
        });
        // Delegate card events
        document.getElementById("libros-results").addEventListener("click", (e) => {
            const target = e.target;
            const btn = target.closest("button");
            if (!btn)
                return;
            const id = btn.dataset["id"];
            if (btn.classList.contains("btn-details"))
                this.showDetail(id);
            else if (btn.classList.contains("btn-loan"))
                this.requestLoan(id, btn.dataset["titulo"] ?? "");
            else if (btn.classList.contains("btn-reserve"))
                this.reserve(id);
            else if (btn.classList.contains("btn-edit"))
                this.openBookForm(id);
            else if (btn.classList.contains("btn-delete"))
                this.deleteBook(id);
        });
        // Load initial books
        this.loadBooks();
    }
    async loadBooks() {
        const results = document.getElementById("libros-results");
        if (results)
            results.innerHTML = `<div class="text-center py-5 text-muted"><div class="spinner-border" role="status"></div></div>`;
        try {
            const res = await api.getLibros({ ...this.currentFilter, page: this.currentPage, limit: 12 });
            this.view.renderBooks(res.data, res.total, res.page, res.pages);
            this.attachModalEvents();
        }
        catch (e) {
            const msg = e instanceof Error ? e.message : "Error al cargar libros";
            this.view.showError(msg);
        }
    }
    doSearch() {
        const titulo = document.getElementById("q-titulo")?.value.trim() || undefined;
        const autor = document.getElementById("q-autor")?.value.trim() || undefined;
        const genero = document.getElementById("q-genero")?.value || undefined;
        const isbn = document.getElementById("q-isbn")?.value.trim() || undefined;
        const disponible = document.getElementById("q-disponible")?.checked || undefined;
        this.currentFilter = { titulo, autor, genero, isbn, disponible };
        this.currentPage = 1;
        this.loadBooks();
    }
    clearSearch() {
        ["q-titulo", "q-autor", "q-isbn"].forEach(id => {
            const el = document.getElementById(id);
            if (el)
                el.value = "";
        });
        document.getElementById("q-genero").value = "";
        document.getElementById("q-disponible").checked = false;
        this.currentFilter = {};
        this.currentPage = 1;
        this.loadBooks();
    }
    async showDetail(id) {
        try {
            const libro = await api.getLibro(id);
            this.view.renderBookDetail(libro);
            const modal = new window.bootstrap.Modal(document.getElementById("libro-modal"));
            modal.show();
            this.attachLoanModalEvents(libro);
        }
        catch (e) {
            const msg = e instanceof Error ? e.message : "Error";
            this.view.showToast(msg, "danger");
        }
    }
    attachLoanModalEvents(libro) {
        document.getElementById("modal-btn-loan")?.addEventListener("click", async (e) => {
            const ejemplarId = e.target.dataset["ejemplar"];
            await this.performLoan(ejemplarId, libro.titulo);
        });
        document.getElementById("modal-btn-reserve")?.addEventListener("click", async () => {
            this.view.showToast("Reserva registrada. Se te notificará cuando haya disponibilidad.", "info");
        });
    }
    async requestLoan(libroId, titulo) {
        try {
            const libro = await api.getLibro(libroId);
            const firstAvail = libro.ejemplares.find(e => e.estado === "DISPONIBLE");
            if (!firstAvail) {
                this.view.showToast("No hay ejemplares disponibles", "warning");
                return;
            }
            await this.performLoan(firstAvail.id, titulo);
        }
        catch (e) {
            const msg = e instanceof Error ? e.message : "Error";
            this.view.showToast(msg, "danger");
        }
    }
    async performLoan(ejemplarId, titulo) {
        if (!auth.user) {
            Router.navigate("login");
            return;
        }
        try {
            await api.createPrestamo(auth.user.id, ejemplarId, auth.user.id);
            this.view.showToast(`Préstamo de "${titulo}" solicitado exitosamente`, "success");
            // Close modal if open
            const modalEl = document.getElementById("libro-modal");
            if (modalEl) {
                const modal = window.bootstrap.Modal.getInstance(modalEl);
                modal?.hide();
            }
            this.loadBooks();
        }
        catch (e) {
            const msg = e instanceof Error ? e.message : "Error al solicitar préstamo";
            this.view.showToast(msg, "danger");
        }
    }
    reserve(_libroId) {
        this.view.showToast("Reserva solicitada. Recibirás una notificación.", "info");
    }
    openBookForm(libroId) {
        document.getElementById("book-form-modal").dataset["editId"] = libroId ?? "";
        if (libroId) {
            api.getLibro(libroId).then(libro => {
                document.getElementById("bf-titulo").value = libro.titulo;
                document.getElementById("bf-isbn").value = libro.isbn;
                document.getElementById("bf-autor").value = libro.autor;
                document.getElementById("bf-genero").value = libro.genero;
                document.getElementById("bf-sinopsis").value = libro.sinopsis;
                document.getElementById("bf-copias").value = String(libro.ejemplares.length);
            }).catch(() => { });
        }
        const modal = new window.bootstrap.Modal(document.getElementById("book-form-modal"));
        modal.show();
        document.getElementById("btn-save-book").onclick = () => this.saveBook(libroId);
    }
    async saveBook(editId) {
        const titulo = document.getElementById("bf-titulo").value.trim();
        const isbn = document.getElementById("bf-isbn").value.trim();
        const autor = document.getElementById("bf-autor").value.trim();
        const genero = document.getElementById("bf-genero").value;
        const sinopsis = document.getElementById("bf-sinopsis").value.trim();
        const copias = parseInt(document.getElementById("bf-copias").value) || 1;
        const alertEl = document.getElementById("book-form-alert");
        if (!titulo || !isbn || !autor) {
            alertEl.textContent = "Título, ISBN y autor son requeridos";
            alertEl.classList.remove("d-none");
            return;
        }
        try {
            if (editId) {
                await api.updateLibro(editId, { titulo, isbn, autor, genero, sinopsis });
            }
            else {
                const ejemplares = Array.from({ length: copias }, (_, i) => ({
                    codigoBarras: `COD-${Date.now()}-${i + 1}`
                }));
                await api.createLibro({ titulo, autor, isbn, genero, sinopsis, ejemplares });
            }
            const modalEl = document.getElementById("book-form-modal");
            window.bootstrap.Modal.getInstance(modalEl)?.hide();
            this.view.showToast("Libro guardado exitosamente", "success");
            this.loadBooks();
        }
        catch (e) {
            const msg = e instanceof Error ? e.message : "Error al guardar";
            alertEl.textContent = msg;
            alertEl.classList.remove("d-none");
        }
    }
    async deleteBook(id) {
        if (!confirm("¿Eliminar este libro?"))
            return;
        try {
            await api.deleteLibro(id);
            this.view.showToast("Libro eliminado", "success");
            this.loadBooks();
        }
        catch (e) {
            const msg = e instanceof Error ? e.message : "Error al eliminar";
            this.view.showToast(msg, "danger");
        }
    }
    attachModalEvents() {
        // handled by delegation above
    }
}
//# sourceMappingURL=LibroController.js.map