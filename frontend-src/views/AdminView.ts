// views/AdminView.ts – Admin and Bibliotecario panel
import { BaseView } from "./BaseView";
import { i18n } from "../i18n";
import { MiembroInterface } from "../models";

export class AdminView extends BaseView {
  constructor() { super("app-main"); }

  render(): void {
    this.container.innerHTML = `
      <section class="py-4" aria-labelledby="admin-heading">
        <div class="container-fluid px-4">
          <h2 id="admin-heading" class="h3 mb-4 font-display" data-i18n="nav.admin"></h2>

          <div class="row g-4">
            <!-- Popularity Report -->
            <div class="col-12 col-lg-6">
              <div class="card shadow-sm h-100">
                <div class="card-header fw-semibold" style="background: var(--color-primary); color: white;">
                  📊 <span data-i18n="admin.popularity"></span>
                </div>
                <div class="card-body p-0">
                  <div id="popularity-table" aria-live="polite">
                    <div class="text-center p-4 text-muted"><p data-i18n="misc.loading"></p></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Members -->
            <div class="col-12 col-lg-6">
              <div class="card shadow-sm h-100">
                <div class="card-header d-flex justify-content-between align-items-center"
                     style="background: var(--color-primary); color: white;">
                  <span>👥 <span data-i18n="admin.members"></span></span>
                  <button id="btn-add-member" class="btn btn-sm btn-light">
                    ＋ <span data-i18n="admin.addMember"></span>
                  </button>
                </div>
                <div class="card-body p-0">
                  <div id="members-table" aria-live="polite">
                    <div class="text-center p-4 text-muted"><p data-i18n="misc.loading"></p></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Add Member Modal -->
      <div class="modal fade" id="member-modal" tabindex="-1" role="dialog" aria-labelledby="member-modal-title">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header" style="background: var(--color-primary);">
              <h5 class="modal-title text-white" id="member-modal-title" data-i18n="admin.addMember"></h5>
              <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"
                      aria-label="${i18n.t('misc.close')}"></button>
            </div>
            <div class="modal-body">
              <div id="member-alert" class="alert alert-danger d-none" role="alert" aria-live="polite"></div>
              <div class="mb-3">
                <label for="m-name" class="form-label" data-i18n="auth.name"></label>
                <input type="text" id="m-name" class="form-control" required aria-required="true"/>
              </div>
              <div class="mb-3">
                <label for="m-email" class="form-label" data-i18n="auth.email"></label>
                <input type="email" id="m-email" class="form-control" required aria-required="true"/>
              </div>
              <div class="mb-3">
                <label for="m-pass" class="form-label" data-i18n="auth.password"></label>
                <input type="password" id="m-pass" class="form-control" required aria-required="true"/>
              </div>
              <div class="mb-3">
                <label for="m-type" class="form-label" data-i18n="auth.type"></label>
                <select id="m-type" class="form-select">
                  <option value="ESTUDIANTE">${i18n.t("auth.type.student")}</option>
                  <option value="DOCENTE">${i18n.t("auth.type.teacher")}</option>
                </select>
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal" data-i18n="misc.cancel"></button>
              <button type="button" id="btn-save-member" class="btn btn-primary" data-i18n="misc.save"></button>
            </div>
          </div>
        </div>
      </div>`;
    i18n.applyToDOM();
  }

  renderPopularity(data: Array<{ libroId: string; titulo: string; autor: string; totalPrestamos: number }>): void {
    const container = document.getElementById("popularity-table")!;
    if (!data.length) {
      container.innerHTML = `<div class="text-center p-4 text-muted">Sin datos disponibles</div>`;
      return;
    }
    container.innerHTML = `
      <table class="table table-sm table-hover mb-0" aria-label="${i18n.t('admin.popularity')}">
        <thead>
          <tr>
            <th scope="col" data-i18n="admin.rank"></th>
            <th scope="col" data-i18n="admin.bookTitle"></th>
            <th scope="col" data-i18n="admin.loans"></th>
          </tr>
        </thead>
        <tbody>
          ${data.map((row, i) => `
            <tr>
              <td class="fw-bold">${i + 1}</td>
              <td>
                <div>${this.esc(row.titulo)}</div>
                <small class="text-muted">${this.esc(row.autor)}</small>
              </td>
              <td>
                <span class="badge rounded-pill" style="background: var(--color-accent)">
                  ${row.totalPrestamos}
                </span>
              </td>
            </tr>`).join("")}
        </tbody>
      </table>`;
    i18n.applyToDOM();
  }

  renderMembers(miembros: MiembroInterface[]): void {
    const container = document.getElementById("members-table")!;
    if (!miembros.length) {
      container.innerHTML = `<div class="text-center p-4 text-muted">Sin miembros registrados</div>`;
      return;
    }
    container.innerHTML = `
      <div class="table-responsive">
        <table class="table table-sm table-hover mb-0" aria-label="${i18n.t('admin.members')}">
          <thead>
            <tr>
              <th scope="col">Nombre</th>
              <th scope="col">Email</th>
              <th scope="col">Tipo</th>
              <th scope="col">Rol</th>
            </tr>
          </thead>
          <tbody>
            ${miembros.map(m => `
              <tr>
                <td>${this.esc(m.nombre)}</td>
                <td><small>${this.esc(m.email)}</small></td>
                <td><span class="badge bg-secondary">${m.tipo ?? "—"}</span></td>
                <td><span class="badge" style="background: var(--color-primary)">${m.rol}</span></td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>`;
  }
}
