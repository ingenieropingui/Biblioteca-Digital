// decorators/LibroDecorator.ts
// Implements the Decorator pattern as required by section 6.5.5
// Dynamically adds visual badges to book cards without modifying the base component

import { LibroInterface, EjemplarInterface } from "../models";
import { i18n } from "../i18n";

/** Base component interface */
export interface ILibroCard {
  render(libro: LibroInterface): string;
  getBadges(libro: LibroInterface): string[];
}

/** Concrete base component */
export class LibroCardBase implements ILibroCard {
  render(libro: LibroInterface): string {
    const avail = libro.disponibles;
    const availClass = avail === 0 ? "text-danger" : avail === 1 ? "text-warning" : "text-success";
    return `
      <div class="libro-card card h-100 shadow-sm" data-id="${libro.id}" role="article" tabindex="0"
           aria-label="${libro.titulo} by ${libro.autor}">
        <div class="card-badge-container"></div>
        <div class="card-body d-flex flex-column p-3">
          <div class="libro-cover mb-3" aria-hidden="true">
            <span class="libro-icon">${this.genreIcon(libro.genero)}</span>
            <span class="libro-genre-label">${libro.genero}</span>
          </div>
          <h5 class="card-title libro-titulo">${this.esc(libro.titulo)}</h5>
          <p class="card-text text-muted libro-autor"><em>${this.esc(libro.autor)}</em></p>
          <p class="card-text small mb-1"><strong>${i18n.t("book.isbn")}:</strong> ${this.esc(libro.isbn)}</p>
          <p class="card-text small mb-2 ${availClass}">
            <strong>${i18n.t("book.available")}:</strong> ${avail} ${i18n.t("book.copies")}
          </p>
          <p class="card-text small libro-sinopsis flex-grow-1">${this.esc(libro.sinopsis.substring(0, 100))}${libro.sinopsis.length > 100 ? "…" : ""}</p>
          <div class="libro-actions mt-3 d-flex gap-2 flex-wrap" role="group" aria-label="Acciones del libro">
            <button class="btn btn-primary btn-sm btn-details flex-grow-1" data-id="${libro.id}"
                    aria-label="${i18n.t('book.details')} ${libro.titulo}">
              ${i18n.t("book.details")}
            </button>
          </div>
        </div>
      </div>`;
  }

  getBadges(_libro: LibroInterface): string[] { return []; }

  private genreIcon(genero: string): string {
    const icons: Record<string, string> = {
      FICCION: "📚", TECNOLOGIA: "💻", CLASICO: "🏛️", CIENCIA: "🔬",
      HISTORIA: "📜", ARTE: "🎨", FILOSOFIA: "🧠", GENERAL: "📖"
    };
    return icons[genero] ?? "📖";
  }

  protected esc(s: string): string {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
}

/** Abstract Decorator */
abstract class LibroDecorator implements ILibroCard {
  constructor(protected wrapped: ILibroCard) {}
  render(libro: LibroInterface): string { return this.wrapped.render(libro); }
  getBadges(libro: LibroInterface): string[] { return this.wrapped.getBadges(libro); }
}

/** Decorator: "Nuevo Ingreso" – book added less than 30 days ago */
export class NuevoIngresoDecorator extends LibroDecorator {
  getBadges(libro: LibroInterface): string[] {
    const badges = this.wrapped.getBadges(libro);
    // Check if any ejemplar was added recently
    const isNew = libro.ejemplares.some((ej: EjemplarInterface) => {
      if (!ej.fechaIngreso) return false;
      const dias = (Date.now() - new Date(ej.fechaIngreso).getTime()) / (1000 * 60 * 60 * 24);
      return dias <= 30;
    });
    if (isNew) badges.push(`<span class="badge bg-success libro-badge badge-new" aria-label="${i18n.t('book.badgeNew')}">${i18n.t("book.badgeNew")}</span>`);
    return badges;
  }
}

/** Decorator: "Último Ejemplar" – only one available copy left */
export class UltimoEjemplarDecorator extends LibroDecorator {
  getBadges(libro: LibroInterface): string[] {
    const badges = this.wrapped.getBadges(libro);
    if (libro.disponibles === 1) {
      badges.push(`<span class="badge bg-warning text-dark libro-badge badge-last" aria-label="${i18n.t('book.badgeLast')}">${i18n.t("book.badgeLast")}</span>`);
    }
    return badges;
  }
}

/** Decorator: Show action buttons based on role */
export class RoleActionsDecorator extends LibroDecorator {
  constructor(wrapped: ILibroCard, private readonly rol: string | null, private readonly miembroId: string | null) {
    super(wrapped);
  }

  render(libro: LibroInterface): string {
    let html = this.wrapped.render(libro);
    const actions = this.buildActions(libro);
    if (actions) {
      // Inject extra buttons after .btn-details
      html = html.replace(
        /<\/div>\s*<\/div>\s*<\/div>$/,
        `${actions}</div></div></div>`
      );
    }
    return html;
  }

  private buildActions(libro: LibroInterface): string {
    if (!this.rol) return "";
    if (this.rol === "MIEMBRO") {
      return libro.disponibles > 0
        ? `<button class="btn btn-success btn-sm btn-loan flex-grow-1" data-id="${libro.id}" data-titulo="${libro.titulo}"
              aria-label="${i18n.t('book.requestLoan')} ${libro.titulo}">${i18n.t("book.requestLoan")}</button>`
        : `<button class="btn btn-outline-secondary btn-sm btn-reserve flex-grow-1" data-id="${libro.id}"
              aria-label="${i18n.t('book.reserve')} ${libro.titulo}">${i18n.t("book.reserve")}</button>`;
    }
    if (this.rol === "BIBLIOTECARIO" || this.rol === "ADMIN") {
      return `
        <button class="btn btn-warning btn-sm btn-edit" data-id="${libro.id}" aria-label="${i18n.t('book.edit')}">${i18n.t("book.edit")}</button>
        <button class="btn btn-danger btn-sm btn-delete" data-id="${libro.id}" aria-label="${i18n.t('book.delete')}">${i18n.t("book.delete")}</button>`;
    }
    return "";
  }
}

/** Factory: builds the decorated card based on context */
export function buildLibroCard(rol: string | null, miembroId: string | null): ILibroCard {
  let card: ILibroCard = new LibroCardBase();
  card = new NuevoIngresoDecorator(card);
  card = new UltimoEjemplarDecorator(card);
  card = new RoleActionsDecorator(card, rol, miembroId);
  return card;
}
