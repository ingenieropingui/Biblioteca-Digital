// views/CatalogoView.ts – Book catalog with search, pagination, decorator badges
import { BaseView } from "./BaseView";
import { i18n } from "../i18n";
import { buildLibroCard } from "../decorators/LibroDecorator";
import { auth } from "../services/AuthStore";
export class CatalogoView extends BaseView {
    constructor() { super("app-main"); }
    render() {
        const rol = auth.user?.rol ?? null;
        const canAdd = rol === "BIBLIOTECARIO" || rol === "ADMIN";
        this.container.innerHTML = `
      <section class="catalogo-section py-4" aria-labelledby="catalogo-heading">
        <div class="container-fluid px-4">

          <!-- Header -->
          <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
            <h2 id="catalogo-heading" class="h3 mb-0 font-display" data-i18n="catalog.title"></h2>
            ${canAdd ? `<button id="btn-add-book" class="btn btn-success" aria-label="${i18n.t('book.addBook')}">
              ＋ <span data-i18n="book.addBook"></span></button>` : ""}
          </div>

          <!-- Search & Filters -->
          <div class="search-panel card shadow-sm mb-4" role="search" aria-label="Búsqueda de libros">
            <div class="card-body">
              <div class="row g-2">
                <div class="col-12 col-md-4">
                  <label for="q-titulo" class="form-label visually-hidden" data-i18n="catalog.search"></label>
                  <input type="search" id="q-titulo" class="form-control"
                         data-i18n-placeholder="catalog.search" aria-label="${i18n.t('catalog.search')}"/>
                </div>
                <div class="col-6 col-md-2">
                  <label for="q-autor" class="form-label visually-hidden" data-i18n="catalog.filterAuthor"></label>
                  <input type="text" id="q-autor" class="form-control"
                         data-i18n-placeholder="catalog.filterAuthor" aria-label="${i18n.t('catalog.filterAuthor')}"/>
                </div>
                <div class="col-6 col-md-2">
                  <label for="q-genero" class="form-label visually-hidden" data-i18n="catalog.filterGenre"></label>
                  <select id="q-genero" class="form-select" aria-label="${i18n.t('catalog.filterGenre')}">
                    <option value="">${i18n.t("catalog.filterGenre")}</option>
                    ${["FICCION", "TECNOLOGIA", "CLASICO", "CIENCIA", "HISTORIA", "ARTE", "FILOSOFIA", "GENERAL"]
            .map(g => `<option value="${g}">${g}</option>`).join("")}
                  </select>
                </div>
                <div class="col-6 col-md-2">
                  <label for="q-isbn" class="form-label visually-hidden" data-i18n="catalog.filterISBN"></label>
                  <input type="text" id="q-isbn" class="form-control"
                         data-i18n-placeholder="catalog.filterISBN" aria-label="${i18n.t('catalog.filterISBN')}"/>
                </div>
                <div class="col-6 col-md-2 d-flex align-items-center gap-2">
                  <div class="form-check mb-0">
                    <input type="checkbox" id="q-disponible" class="form-check-input" aria-label="${i18n.t('catalog.onlyAvailable')}"/>
                    <label for="q-disponible" class="form-check-label small" data-i18n="catalog.onlyAvailable"></label>
                  </div>
                </div>
              </div>
              <div class="d-flex gap-2 mt-3">
                <button id="btn-search" class="btn btn-primary px-4" aria-label="${i18n.t('catalog.searchBtn')}">
                  🔍 <span data-i18n="catalog.searchBtn"></span>
                </button>
                <button id="btn-clear" class="btn btn-outline-secondary" aria-label="${i18n.t('catalog.clearBtn')}">
                  ✖ <span data-i18n="catalog.clearBtn"></span>
                </button>
              </div>
            </div>
          </div>

          <!-- Results -->
          <div id="libros-results" aria-live="polite" aria-label="Resultados del catálogo">
            <div class="text-center py-5 text-muted">
              <p data-i18n="catalog.loading"></p>
            </div>
          </div>

          <!-- Pagination -->
          <nav id="pagination-wrapper" class="mt-4 d-none" aria-label="Paginación del catálogo">
            <div class="d-flex justify-content-center align-items-center gap-3 flex-wrap">
              <button id="btn-prev" class="btn btn-outline-primary" aria-label="${i18n.t('catalog.prev')}">
                ← <span data-i18n="catalog.prev"></span>
              </button>
              <span id="pagination-info" class="text-muted" aria-live="polite"></span>
              <button id="btn-next" class="btn btn-outline-primary" aria-label="${i18n.t('catalog.next')}">
                <span data-i18n="catalog.next"></span> →
              </button>
            </div>
          </nav>
        </div>
      </section>

      <!-- Book Detail Modal -->
      <div class="modal fade" id="libro-modal" tabindex="-1" role="dialog" aria-labelledby="libro-modal-title">
        <div class="modal-dialog modal-lg">
          <div class="modal-content">
            <div class="modal-header" style="background: var(--color-primary);">
              <h5 class="modal-title text-white font-display" id="libro-modal-title"></h5>
              <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"
                      aria-label="${i18n.t('misc.close')}"></button>
            </div>
            <div class="modal-body" id="libro-modal-body"></div>
            <div class="modal-footer" id="libro-modal-footer"></div>
          </div>
        </div>
      </div>

      <!-- Add/Edit Book Modal -->
      <div class="modal fade" id="book-form-modal" tabindex="-1" role="dialog" aria-labelledby="book-form-title">
        <div class="modal-dialog modal-lg">
          <div class="modal-content">
            <div class="modal-header" style="background: var(--color-primary);">
              <h5 class="modal-title text-white font-display" id="book-form-title" data-i18n="book.addBook"></h5>
              <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"
                      aria-label="${i18n.t('misc.close')}"></button>
            </div>
            <div class="modal-body">
              <div id="book-form-alert" class="alert alert-danger d-none" role="alert" aria-live="polite"></div>
              <div class="row g-3">
                <div class="col-md-8">
                  <label for="bf-titulo" class="form-label" data-i18n="book.title"></label>
                  <input type="text" id="bf-titulo" class="form-control" required aria-required="true"/>
                </div>
                <div class="col-md-4">
                  <label for="bf-isbn" class="form-label" data-i18n="book.isbn"></label>
                  <input type="text" id="bf-isbn" class="form-control" required aria-required="true"/>
                </div>
                <div class="col-md-6">
                  <label for="bf-autor" class="form-label" data-i18n="book.author"></label>
                  <input type="text" id="bf-autor" class="form-control" required aria-required="true"/>
                </div>
                <div class="col-md-3">
                  <label for="bf-genero" class="form-label" data-i18n="book.genre"></label>
                  <select id="bf-genero" class="form-select">
                    ${["FICCION", "TECNOLOGIA", "CLASICO", "CIENCIA", "HISTORIA", "ARTE", "FILOSOFIA", "GENERAL"]
            .map(g => `<option value="${g}">${g}</option>`).join("")}
                  </select>
                </div>
                <div class="col-md-3">
                  <label for="bf-copias" class="form-label" data-i18n="book.copies_field"></label>
                  <input type="number" id="bf-copias" class="form-control" value="1" min="1" max="99"/>
                </div>
                <div class="col-12">
                  <label for="bf-sinopsis" class="form-label" data-i18n="book.synopsis"></label>
                  <textarea id="bf-sinopsis" class="form-control" rows="3"></textarea>
                </div>
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal" data-i18n="misc.cancel"></button>
              <button type="button" id="btn-save-book" class="btn btn-primary" data-i18n="book.saveBook"></button>
            </div>
          </div>
        </div>
      </div>`;
        i18n.applyToDOM();
    }
    renderBooks(libros, total, page, pages) {
        const container = document.getElementById("libros-results");
        const paginationWrapper = document.getElementById("pagination-wrapper");
        const paginationInfo = document.getElementById("pagination-info");
        const btnPrev = document.getElementById("btn-prev");
        const btnNext = document.getElementById("btn-next");
        if (libros.length === 0) {
            container.innerHTML = `
        <div class="text-center py-5 text-muted" role="status">
          <div class="mb-3" aria-hidden="true" style="font-size:3rem">📭</div>
          <p data-i18n="catalog.noResults"></p>
        </div>`;
            i18n.applyToDOM();
            paginationWrapper.classList.add("d-none");
            return;
        }
        const rol = auth.user?.rol ?? null;
        const miembroId = auth.user?.id ?? null;
        const cardBuilder = buildLibroCard(rol, miembroId);
        const grid = document.createElement("div");
        grid.className = "row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-xl-4 g-3";
        grid.setAttribute("role", "list");
        grid.setAttribute("aria-label", "Lista de libros");
        libros.forEach(libro => {
            const col = document.createElement("div");
            col.className = "col";
            col.setAttribute("role", "listitem");
            const cardHtml = cardBuilder.render(libro);
            col.innerHTML = cardHtml;
            // Inject badges
            const badgeContainer = col.querySelector(".card-badge-container");
            if (badgeContainer) {
                const badges = cardBuilder.getBadges(libro);
                badgeContainer.innerHTML = badges.join(" ");
            }
            grid.appendChild(col);
        });
        container.innerHTML = "";
        container.appendChild(grid);
        // Pagination
        if (pages > 1) {
            paginationWrapper.classList.remove("d-none");
            paginationInfo.textContent = `${i18n.t("catalog.page")} ${page} ${i18n.t("catalog.of")} ${pages} (${total} libros)`;
            btnPrev.disabled = page <= 1;
            btnNext.disabled = page >= pages;
        }
        else {
            paginationWrapper.classList.add("d-none");
        }
    }
    renderBookDetail(libro) {
        const body = document.getElementById("libro-modal-body");
        const footer = document.getElementById("libro-modal-footer");
        const title = document.getElementById("libro-modal-title");
        const rol = auth.user?.rol ?? null;
        title.textContent = libro.titulo;
        body.innerHTML = `
      <div class="row g-3">
        <div class="col-md-4 text-center">
          <div class="libro-cover-large mb-3" aria-hidden="true">
            <span style="font-size:5rem">${this.genreIcon(libro.genero)}</span>
          </div>
          <span class="badge fs-6" style="background:var(--color-accent)">${libro.genero}</span>
        </div>
        <div class="col-md-8">
          <dl class="row mb-0">
            <dt class="col-sm-3">${i18n.t("book.author")}</dt>
            <dd class="col-sm-9">${this.esc(libro.autor)}</dd>
            <dt class="col-sm-3">${i18n.t("book.isbn")}</dt>
            <dd class="col-sm-9"><code>${this.esc(libro.isbn)}</code></dd>
            <dt class="col-sm-3">${i18n.t("book.available")}</dt>
            <dd class="col-sm-9">
              <strong class="${libro.disponibles > 0 ? "text-success" : "text-danger"}">
                ${libro.disponibles}
              </strong> / ${libro.ejemplares.length} ${i18n.t("book.copies")}
            </dd>
          </dl>
          <hr/>
          <h6>${i18n.t("book.synopsis")}</h6>
          <p class="text-muted">${this.esc(libro.sinopsis)}</p>
          <h6 class="mt-3">Ejemplares</h6>
          <ul class="list-group list-group-flush small">
            ${libro.ejemplares.map(ej => `
              <li class="list-group-item d-flex justify-content-between">
                <span>📋 ${this.esc(ej.codigoBarras)}</span>
                ${this.statusBadge(ej.estado)}
              </li>`).join("")}
          </ul>
        </div>
      </div>`;
        // Footer actions
        let footerHtml = `<button type="button" class="btn btn-secondary" data-bs-dismiss="modal"
                               data-i18n="misc.close"></button>`;
        if (rol === "MIEMBRO" && libro.disponibles > 0) {
            const firstAvail = libro.ejemplares.find(e => e.estado === "DISPONIBLE");
            if (firstAvail) {
                footerHtml += `<button type="button" id="modal-btn-loan"
          class="btn btn-success" data-ejemplar="${firstAvail.id}" data-titulo="${libro.titulo}">
          ${i18n.t("book.requestLoan")}</button>`;
            }
        }
        else if (rol === "MIEMBRO" && libro.disponibles === 0) {
            footerHtml += `<button type="button" id="modal-btn-reserve"
        class="btn btn-outline-warning" data-libro="${libro.id}">
        ${i18n.t("book.reserve")}</button>`;
        }
        footer.innerHTML = footerHtml;
        i18n.applyToDOM();
    }
    genreIcon(genero) {
        const icons = {
            FICCION: "📚", TECNOLOGIA: "💻", CLASICO: "🏛️", CIENCIA: "🔬",
            HISTORIA: "📜", ARTE: "🎨", FILOSOFIA: "🧠", GENERAL: "📖"
        };
        return icons[genero] ?? "📖";
    }
}
//# sourceMappingURL=CatalogoView.js.map