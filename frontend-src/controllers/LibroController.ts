// controllers/LibroController.ts – Catalog MVC controller
import { CatalogoView }   from "../views/CatalogoView";
import { api }            from "../services/ApiService";
import { auth }           from "../services/AuthStore";
import { Router }         from "../app";

export class LibroController {
  private view         = new CatalogoView();
  private currentPage  = 1;
  private filter: Record<string, string | boolean | undefined> = {};
  // Remember book id being edited
  private editingId: string | null = null;

  showCatalog(): void {
    this.view.render();
    this.bindSearch();
    this.bindPagination();

    // Add book button (staff only)
    document.getElementById("btn-add-book")
      ?.addEventListener("click", () => this.openBookForm(null));

    // Book grid — delegated event handler
    document.getElementById("libros-results")!
      .addEventListener("click", e => this.onGridClick(e));

    // Detail modal actions — use event delegation on the modal itself
    document.getElementById("libro-modal")!
      .addEventListener("click", e => this.onDetailModalClick(e));

    // Save book button
    document.getElementById("btn-save-book")!
      .addEventListener("click", () => this.saveBook());

    this.loadBooks();
  }

  // ── Data loading ─────────────────────────────────────────────
  private async loadBooks(): Promise<void> {
    const results = document.getElementById("libros-results");
    if (results) {
      results.innerHTML =
        `<div class="text-center py-5">
           <div class="spinner-border text-primary" role="status">
             <span class="visually-hidden">Cargando…</span>
           </div>
         </div>`;
    }
    try {
      const res = await api.getLibros({
        ...this.filter,
        page:  this.currentPage,
        limit: 12
      });
      this.view.renderBooks(res.data, res.total, res.page, res.pages);
    } catch (e: unknown) {
      this.view.showError(e instanceof Error ? e.message : "Error al cargar libros");
    }
  }

  // ── Search bindings ──────────────────────────────────────────
  private bindSearch(): void {
    const searchBtn = document.getElementById("btn-search")!;
    const clearBtn  = document.getElementById("btn-clear")!;

    searchBtn.addEventListener("click", () => this.doSearch());
    clearBtn.addEventListener("click",  () => this.clearSearch());

    // Enter key on text inputs
    ["q-titulo", "q-autor", "q-isbn"].forEach(id => {
      document.getElementById(id)
        ?.addEventListener("keydown", e => {
          if ((e as KeyboardEvent).key === "Enter") this.doSearch();
        });
    });
  }

  private doSearch(): void {
    const titulo    = (document.getElementById("q-titulo")    as HTMLInputElement).value.trim();
    const autor     = (document.getElementById("q-autor")     as HTMLInputElement).value.trim();
    const genero    = (document.getElementById("q-genero")    as HTMLSelectElement).value;
    const isbn      = (document.getElementById("q-isbn")      as HTMLInputElement).value.trim();
    const disponible = (document.getElementById("q-disponible") as HTMLInputElement).checked;

    this.filter = {
      ...(titulo     ? { titulo }     : {}),
      ...(autor      ? { autor }      : {}),
      ...(genero     ? { genero }     : {}),
      ...(isbn       ? { isbn }       : {}),
      ...(disponible ? { disponible: true } : {}),
    };
    this.currentPage = 1;
    this.loadBooks();
  }

  private clearSearch(): void {
    (document.getElementById("q-titulo")     as HTMLInputElement).value    = "";
    (document.getElementById("q-autor")      as HTMLInputElement).value    = "";
    (document.getElementById("q-genero")     as HTMLSelectElement).value   = "";
    (document.getElementById("q-isbn")       as HTMLInputElement).value    = "";
    (document.getElementById("q-disponible") as HTMLInputElement).checked  = false;
    this.filter      = {};
    this.currentPage = 1;
    this.loadBooks();
  }

  // ── Pagination ───────────────────────────────────────────────
  private bindPagination(): void {
    document.getElementById("btn-prev")!.addEventListener("click", () => {
      if (this.currentPage > 1) { this.currentPage--; this.loadBooks(); }
    });
    document.getElementById("btn-next")!.addEventListener("click", () => {
      this.currentPage++;
      this.loadBooks();
    });
  }

  // ── Grid click delegation ────────────────────────────────────
  private onGridClick(e: Event): void {
    const btn = (e.target as HTMLElement).closest("button") as HTMLButtonElement | null;
    if (!btn) return;
    const id    = btn.dataset["id"] ?? "";
    const titulo = btn.dataset["titulo"] ?? "";

    if (btn.classList.contains("btn-details"))  this.showDetail(id);
    else if (btn.classList.contains("btn-loan"))    this.requestLoan(id, titulo);
    else if (btn.classList.contains("btn-reserve")) this.requestReserve(id, titulo);
    else if (btn.classList.contains("btn-edit"))    this.openBookForm(id);
    else if (btn.classList.contains("btn-delete"))  this.deleteBook(id);
  }

  // ── Detail modal delegation ──────────────────────────────────
  private onDetailModalClick(e: Event): void {
    const btn = (e.target as HTMLElement).closest("button") as HTMLButtonElement | null;
    if (!btn) return;

    if (btn.id === "modal-btn-loan") {
      const ejemplarId = btn.dataset["ejemplar"]!;
      const titulo     = btn.dataset["titulo"]  ?? "";
      this.performLoan(ejemplarId, titulo);
      // Close modal
      const modalEl = document.getElementById("libro-modal")!;
      (window as any).bootstrap.Modal.getInstance(modalEl)?.hide();
    }

    if (btn.id === "modal-btn-reserve") {
      const libroId = btn.dataset["libro"]!;
      const titulo  = btn.dataset["titulo"] ?? "";
      this.performReserve(libroId, titulo);
      const modalEl = document.getElementById("libro-modal")!;
      (window as any).bootstrap.Modal.getInstance(modalEl)?.hide();
    }

    if (btn.id === "modal-btn-edit") {
      const id = btn.dataset["id"]!;
      // Close detail modal, then open edit form
      const modalEl = document.getElementById("libro-modal")!;
      const instance = (window as any).bootstrap.Modal.getInstance(modalEl);
      if (instance) {
        modalEl.addEventListener("hidden.bs.modal", () => this.openBookForm(id), { once: true });
        instance.hide();
      } else {
        this.openBookForm(id);
      }
    }
  }

  // ── Show detail modal ────────────────────────────────────────
  private async showDetail(id: string): Promise<void> {
    if (!id) return;
    // Open modal first with spinner, then load data
    const modalEl = document.getElementById("libro-modal")!;
    const modal   = (window as any).bootstrap.Modal.getOrCreateInstance(modalEl);
    modal.show();

    try {
      const libro = await api.getLibro(id);
      this.view.renderBookDetail(libro);
    } catch (e: unknown) {
      const body = document.getElementById("libro-modal-body")!;
      body.innerHTML = `<div class="alert alert-danger">
        Error al cargar detalles: ${e instanceof Error ? e.message : "Error"}
      </div>`;
    }
  }

  // ── Loan ─────────────────────────────────────────────────────
  private async requestLoan(libroId: string, titulo: string): Promise<void> {
    if (!auth.isLoggedIn) { Router.navigate("login"); return; }
    try {
      const libro = await api.getLibro(libroId);
      const avail = libro.ejemplares.find(ej => ej.estado === "DISPONIBLE");
      if (!avail) {
        this.view.showToast(
          "Sin ejemplares disponibles. Usá el botón 'Ver Detalles' para reservar.", "warning"
        );
        return;
      }
      await this.performLoan(avail.id, titulo);
    } catch (e: unknown) {
      this.view.showToast(e instanceof Error ? e.message : "Error", "danger");
    }
  }

  async performLoan(ejemplarId: string, titulo: string): Promise<void> {
    if (!auth.user) { Router.navigate("login"); return; }
    try {
      await api.createPrestamo(auth.user.id, ejemplarId);
      this.view.showToast(
        `✅ Préstamo de "${titulo}" solicitado.\nRetirá el libro con el bibliotecario.`,
        "success"
      );
      this.loadBooks();
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Error al solicitar préstamo";
      this.view.showToast(`⛔ ${msg}`, "danger");
    }
  }

  // ── Reserve ──────────────────────────────────────────────────
  private async requestReserve(libroId: string, titulo: string): Promise<void> {
    if (!auth.isLoggedIn) { Router.navigate("login"); return; }
    await this.performReserve(libroId, titulo);
  }

  async performReserve(libroId: string, titulo: string): Promise<void> {
    if (!auth.user) { Router.navigate("login"); return; }
    try {
      await api.createReserva(auth.user.id, libroId);
      this.view.showToast(
        `📌 Reserva de "${titulo}" registrada. Te avisamos cuando haya disponibilidad.`,
        "info"
      );
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Error al reservar";
      this.view.showToast(`⛔ ${msg}`, "danger");
    }
  }

  // ── Book form (create / edit) ─────────────────────────────────
  private openBookForm(libroId: string | null): void {
    this.editingId = libroId;

    if (libroId) {
      // Load existing data and populate form
      api.getLibro(libroId)
        .then(libro => {
          this.view.fillEditForm(libro, false);
          this.showBookFormModal();
        })
        .catch(() => {
          this.view.showToast("No se pudo cargar el libro para editar.", "danger");
        });
    } else {
      // New book — empty form
      this.view.fillEditForm({} as any, true);
      this.showBookFormModal();
    }
  }

  private showBookFormModal(): void {
    const modalEl = document.getElementById("book-form-modal")!;
    const modal   = (window as any).bootstrap.Modal.getOrCreateInstance(modalEl);
    modal.show();
  }

  private async saveBook(): Promise<void> {
    const titulo   = (document.getElementById("bf-titulo")    as HTMLInputElement).value.trim();
    const isbn     = (document.getElementById("bf-isbn")      as HTMLInputElement).value.trim();
    const autor    = (document.getElementById("bf-autor")     as HTMLInputElement).value.trim();
    const genero   = (document.getElementById("bf-genero")    as HTMLSelectElement).value;
    const sinopsis = (document.getElementById("bf-sinopsis")  as HTMLTextAreaElement).value.trim();
    const copias   = parseInt((document.getElementById("bf-copias") as HTMLInputElement).value) || 1;

    const alertEl = document.getElementById("book-form-alert")!;
    alertEl.classList.add("d-none");

    if (!titulo || !isbn || !autor) {
      alertEl.textContent = "Título, ISBN y autor son campos obligatorios.";
      alertEl.classList.remove("d-none");
      return;
    }

    const saveBtn = document.getElementById("btn-save-book") as HTMLButtonElement;
    saveBtn.disabled = true;
    saveBtn.textContent = "Guardando…";

    try {
      if (this.editingId) {
        // Update existing book
        await api.updateLibro(this.editingId, { titulo, isbn, autor, genero, sinopsis });
        this.view.showToast(`✅ Libro "${titulo}" actualizado correctamente.`, "success");
      } else {
        // Create new book with copies
        const ejemplares = Array.from({ length: copias }, (_, i) => ({
          codigoBarras: `COD-${Date.now()}-${String(i + 1).padStart(3, "0")}`
        }));
        await api.createLibro({ titulo, autor, isbn, genero, sinopsis, ejemplares });
        this.view.showToast(`✅ Libro "${titulo}" creado con ${copias} ejemplar(es).`, "success");
      }
      // Close modal and reload
      const modalEl = document.getElementById("book-form-modal")!;
      (window as any).bootstrap.Modal.getInstance(modalEl)?.hide();
      this.editingId = null;
      this.loadBooks();
    } catch (e: unknown) {
      alertEl.textContent = e instanceof Error ? e.message : "Error al guardar el libro.";
      alertEl.classList.remove("d-none");
    } finally {
      saveBtn.disabled = false;
      saveBtn.textContent = "💾 Guardar";
    }
  }

  // ── Delete ───────────────────────────────────────────────────
  private async deleteBook(id: string): Promise<void> {
    if (!confirm("¿Eliminar este libro del sistema? Esta acción no se puede deshacer.")) return;
    try {
      await api.deleteLibro(id);
      this.view.showToast("📕 Libro eliminado del sistema.", "success");
      this.loadBooks();
    } catch (e: unknown) {
      this.view.showToast(e instanceof Error ? e.message : "Error al eliminar", "danger");
    }
  }
}
