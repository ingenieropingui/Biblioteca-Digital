// views/CatalogoView.ts – Book catalog (MVC View)
import { BaseView }      from "./BaseView";
import { i18n }          from "../i18n";
import { LibroInterface } from "../models";
import { buildLibroCard } from "../decorators/LibroDecorator";
import { auth }           from "../services/AuthStore";

const GENEROS = ["FICCION","TECNOLOGIA","CLASICO","CIENCIA","HISTORIA","ARTE","FILOSOFIA","GENERAL"];

export class CatalogoView extends BaseView {
  constructor() { super("app-main"); }

  render(): void {
    const rol    = auth.user?.rol ?? null;
    const canAdd = rol === "BIBLIOTECARIO" || rol === "ADMIN";

    this.container.innerHTML = `
      <section class="catalogo-section py-4" aria-labelledby="catalogo-heading">
        <div class="container-fluid px-4">

          <!-- Header -->
          <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
            <h2 id="catalogo-heading" class="h3 mb-0 font-display" data-i18n="catalog.title"></h2>
            ${canAdd
              ? `<button id="btn-add-book" class="btn btn-success fw-semibold">
                   ＋ <span data-i18n="book.addBook"></span>
                 </button>`
              : ""}
          </div>

          <!-- Search -->
          <div class="search-panel card shadow-sm mb-4" role="search">
            <div class="card-body">
              <div class="row g-2 align-items-end">
                <div class="col-12 col-md-3">
                  <label for="q-titulo" class="form-label small fw-semibold">Título</label>
                  <input type="search" id="q-titulo" class="form-control"
                         placeholder="Buscar por título…"/>
                </div>
                <div class="col-6 col-md-2">
                  <label for="q-autor" class="form-label small fw-semibold">Autor</label>
                  <input type="text" id="q-autor" class="form-control" placeholder="Autor…"/>
                </div>
                <div class="col-6 col-md-2">
                  <label for="q-genero" class="form-label small fw-semibold">Género</label>
                  <select id="q-genero" class="form-select">
                    <option value="">-- Todos --</option>
                    ${GENEROS.map(g => `<option value="${g}">${g}</option>`).join("")}
                  </select>
                </div>
                <div class="col-6 col-md-2">
                  <label for="q-isbn" class="form-label small fw-semibold">ISBN</label>
                  <input type="text" id="q-isbn" class="form-control" placeholder="ISBN…"/>
                </div>
                <div class="col-6 col-md-2 d-flex flex-column justify-content-end">
                  <div class="form-check mb-2">
                    <input type="checkbox" id="q-disponible" class="form-check-input"/>
                    <label for="q-disponible" class="form-check-label small">Solo disponibles</label>
                  </div>
                </div>
              </div>
              <div class="d-flex gap-2 mt-3">
                <button id="btn-search" class="btn btn-primary px-4">
                  🔍 Buscar
                </button>
                <button id="btn-clear" class="btn btn-outline-secondary">
                  ✖ Limpiar
                </button>
              </div>
            </div>
          </div>

          <!-- Results grid -->
          <div id="libros-results" aria-live="polite"></div>

          <!-- Pagination -->
          <nav id="pagination-wrapper" class="mt-4 d-none" aria-label="Paginación">
            <div class="d-flex justify-content-center align-items-center gap-3 flex-wrap">
              <button id="btn-prev" class="btn btn-outline-primary">← Anterior</button>
              <span id="pagination-info" class="text-muted small"></span>
              <button id="btn-next" class="btn btn-outline-primary">Siguiente →</button>
            </div>
          </nav>
        </div>
      </section>

      <!-- ── Book Detail Modal ───────────────────────────────── -->
      <div class="modal fade" id="libro-modal" tabindex="-1"
           aria-labelledby="libro-modal-title" aria-modal="true" role="dialog">
        <div class="modal-dialog modal-lg modal-dialog-scrollable">
          <div class="modal-content">
            <div class="modal-header" style="background:var(--color-primary)">
              <h5 class="modal-title text-white font-display" id="libro-modal-title">Detalles</h5>
              <button type="button" class="btn-close btn-close-white"
                      data-bs-dismiss="modal" aria-label="Cerrar"></button>
            </div>
            <div class="modal-body" id="libro-modal-body">
              <div class="text-center py-4">
                <div class="spinner-border text-primary" role="status"></div>
              </div>
            </div>
            <div class="modal-footer" id="libro-modal-footer">
              <button type="button" class="btn btn-secondary"
                      data-bs-dismiss="modal">Cerrar</button>
            </div>
          </div>
        </div>
      </div>

      <!-- ── Add / Edit Book Modal ──────────────────────────── -->
      <div class="modal fade" id="book-form-modal" tabindex="-1"
           aria-labelledby="book-form-title" aria-modal="true" role="dialog">
        <div class="modal-dialog modal-lg">
          <div class="modal-content">
            <div class="modal-header" style="background:var(--color-primary)">
              <h5 class="modal-title text-white font-display" id="book-form-title">Libro</h5>
              <button type="button" class="btn-close btn-close-white"
                      data-bs-dismiss="modal" aria-label="Cerrar"></button>
            </div>
            <div class="modal-body">
              <div id="book-form-alert" class="alert alert-danger d-none"
                   role="alert" aria-live="polite"></div>
              <div class="row g-3">
                <div class="col-md-8">
                  <label for="bf-titulo" class="form-label fw-semibold">
                    Título <span class="text-danger">*</span>
                  </label>
                  <input type="text" id="bf-titulo" class="form-control"
                         placeholder="Título del libro" required/>
                </div>
                <div class="col-md-4">
                  <label for="bf-isbn" class="form-label fw-semibold">
                    ISBN <span class="text-danger">*</span>
                  </label>
                  <input type="text" id="bf-isbn" class="form-control"
                         placeholder="978-x-xx-xxxxxx-x" required/>
                </div>
                <div class="col-md-6">
                  <label for="bf-autor" class="form-label fw-semibold">
                    Autor <span class="text-danger">*</span>
                  </label>
                  <input type="text" id="bf-autor" class="form-control"
                         placeholder="Nombre del autor" required/>
                </div>
                <div class="col-md-3">
                  <label for="bf-genero" class="form-label fw-semibold">Género</label>
                  <select id="bf-genero" class="form-select">
                    ${GENEROS.map(g => `<option value="${g}">${g}</option>`).join("")}
                  </select>
                </div>
                <div class="col-md-3">
                  <label for="bf-copias" class="form-label fw-semibold">
                    Ejemplares
                  </label>
                  <input type="number" id="bf-copias" class="form-control"
                         value="1" min="1" max="99"/>
                  <small class="text-muted">Solo al crear</small>
                </div>
                <div class="col-12">
                  <label for="bf-sinopsis" class="form-label fw-semibold">Sinopsis</label>
                  <textarea id="bf-sinopsis" class="form-control" rows="3"
                            placeholder="Descripción del libro…"></textarea>
                </div>
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary"
                      data-bs-dismiss="modal">Cancelar</button>
              <button type="button" id="btn-save-book" class="btn btn-primary fw-semibold">
                💾 Guardar
              </button>
            </div>
          </div>
        </div>
      </div>`;

    i18n.applyToDOM();
  }

  // ── Render book grid ─────────────────────────────────────────
  renderBooks(libros: LibroInterface[], total: number, page: number, pages: number): void {
    const container        = document.getElementById("libros-results")!;
    const paginationWrap   = document.getElementById("pagination-wrapper")!;
    const paginationInfo   = document.getElementById("pagination-info")!;
    const btnPrev          = document.getElementById("btn-prev") as HTMLButtonElement;
    const btnNext          = document.getElementById("btn-next") as HTMLButtonElement;

    if (libros.length === 0) {
      container.innerHTML = `
        <div class="text-center py-5 text-muted" role="status">
          <div style="font-size:3rem" aria-hidden="true">📭</div>
          <p class="mt-2">No se encontraron libros con esos criterios.</p>
        </div>`;
      paginationWrap.classList.add("d-none");
      return;
    }

    const rol     = auth.user?.rol ?? null;
    const builder = buildLibroCard(rol, auth.user?.id ?? null);
    const grid    = document.createElement("div");
    grid.className = "row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-xl-4 g-3";
    grid.setAttribute("role", "list");

    libros.forEach(libro => {
      const col = document.createElement("div");
      col.className = "col";
      col.setAttribute("role", "listitem");
      col.innerHTML = builder.render(libro);

      const bc = col.querySelector(".card-badge-container");
      if (bc) bc.innerHTML = builder.getBadges(libro).join(" ");

      grid.appendChild(col);
    });

    container.innerHTML = "";
    container.appendChild(grid);

    if (pages > 1) {
      paginationWrap.classList.remove("d-none");
      paginationInfo.textContent =
        `Página ${page} de ${pages} · ${total} libro${total !== 1 ? "s" : ""}`;
      btnPrev.disabled = page <= 1;
      btnNext.disabled = page >= pages;
    } else {
      paginationWrap.classList.add("d-none");
    }
  }

  // ── Render book detail inside modal ──────────────────────────
  renderBookDetail(libro: LibroInterface): void {
    const title  = document.getElementById("libro-modal-title")!;
    const body   = document.getElementById("libro-modal-body")!;
    const footer = document.getElementById("libro-modal-footer")!;
    const rol    = auth.user?.rol ?? null;

    // Defensive: backend may return copiasDisponibles instead of disponibles
    const disp = libro.disponibles ?? (libro as any).copiasDisponibles ?? 0;

    title.textContent = libro.titulo;

    body.innerHTML = `
      <div class="row g-4">
        <!-- Cover column -->
        <div class="col-md-4 text-center">
          <div class="libro-cover-large mb-3" aria-hidden="true">
            <span style="font-size:5rem">${this.genreIcon(libro.genero)}</span>
          </div>
          <span class="badge fs-6 px-3 py-2" style="background:var(--color-accent)">
            ${this.esc(libro.genero)}
          </span>
        </div>
        <!-- Info column -->
        <div class="col-md-8">
          <dl class="row g-2 mb-0">
            <dt class="col-4 text-muted small">Autor</dt>
            <dd class="col-8 mb-0 fw-semibold">${this.esc(libro.autor)}</dd>
            <dt class="col-4 text-muted small">ISBN</dt>
            <dd class="col-8 mb-0"><code>${this.esc(libro.isbn)}</code></dd>
            <dt class="col-4 text-muted small">Disponibles</dt>
            <dd class="col-8 mb-0">
              <strong class="${disp > 0 ? "text-success" : "text-danger"}">
                ${disp}
              </strong>
              <span class="text-muted">/ ${libro.ejemplares?.length ?? 0} ejemplar(es)</span>
            </dd>
          </dl>
          <hr/>
          <h6 class="fw-bold">Sinopsis</h6>
          <p class="text-muted">${this.esc(libro.sinopsis || "Sin sinopsis disponible.")}</p>

          ${libro.ejemplares?.length
            ? `<h6 class="fw-bold mt-3">Ejemplares</h6>
               <ul class="list-group list-group-flush small">
                 ${libro.ejemplares.map(ej => `
                   <li class="list-group-item d-flex justify-content-between align-items-center py-2">
                     <span>📋 <code>${this.esc(ej.codigoBarras)}</code></span>
                     ${this.statusBadge(ej.estado)}
                   </li>`).join("")}
               </ul>`
            : ""}
        </div>
      </div>`;

    // Build footer actions
    const parts: string[] = [
      `<button type="button" class="btn btn-secondary"
               data-bs-dismiss="modal">Cerrar</button>`
    ];

    if (rol === "MIEMBRO") {
      if (disp > 0) {
        const avail = libro.ejemplares?.find(e => e.estado === "DISPONIBLE");
        if (avail) {
          parts.push(`
            <button type="button" id="modal-btn-loan"
                    class="btn btn-success fw-semibold"
                    data-ejemplar="${avail.id}"
                    data-titulo="${this.esc(libro.titulo)}">
              📚 Solicitar Préstamo
            </button>`);
        }
      } else {
        parts.push(`
          <button type="button" id="modal-btn-reserve"
                  class="btn btn-warning fw-semibold text-dark"
                  data-libro="${libro.id}"
                  data-titulo="${this.esc(libro.titulo)}">
            📌 Reservar (sin stock)
          </button>`);
      }
    }

    if (rol === "BIBLIOTECARIO" || rol === "ADMIN") {
      parts.push(`
        <button type="button" id="modal-btn-edit"
                class="btn btn-outline-primary fw-semibold"
                data-id="${libro.id}">
          ✏️ Editar libro
        </button>`);
    }

    footer.innerHTML = parts.join("\n");
  }

  // ── Fill edit form ───────────────────────────────────────────
  fillEditForm(libro: LibroInterface, isNew: boolean): void {
    const titleEl = document.getElementById("book-form-title")!;
    titleEl.textContent = isNew ? "➕ Agregar Libro" : "✏️ Editar Libro";

    (document.getElementById("bf-titulo")   as HTMLInputElement).value      = isNew ? "" : libro.titulo;
    (document.getElementById("bf-isbn")     as HTMLInputElement).value      = isNew ? "" : libro.isbn;
    (document.getElementById("bf-autor")    as HTMLInputElement).value      = isNew ? "" : libro.autor;
    (document.getElementById("bf-genero")   as HTMLSelectElement).value     = isNew ? "GENERAL" : libro.genero;
    (document.getElementById("bf-sinopsis") as HTMLTextAreaElement).value   = isNew ? "" : libro.sinopsis;
    (document.getElementById("bf-copias")   as HTMLInputElement).value      = "1";

    const copiasRow = (document.getElementById("bf-copias") as HTMLInputElement).closest(".col-md-3") as HTMLElement;
    if (copiasRow) copiasRow.style.display = isNew ? "" : "none";

    const alertEl = document.getElementById("book-form-alert")!;
    alertEl.classList.add("d-none");
    alertEl.textContent = "";
  }

  private genreIcon(genero: string): string {
    const m: Record<string, string> = {
      FICCION:"📚",TECNOLOGIA:"💻",CLASICO:"🏛️",
      CIENCIA:"🔬",HISTORIA:"📜",ARTE:"🎨",FILOSOFIA:"🧠",GENERAL:"📖"
    };
    return m[genero] ?? "📖";
  }
}
