// views/PrestamosView.ts – Loans view for members and librarians
import { BaseView } from "./BaseView";
import { i18n } from "../i18n";
import { auth } from "../services/AuthStore";
export class MisPrestamoView extends BaseView {
    constructor() { super("app-main"); }
    render() {
        this.container.innerHTML = `
      <section class="py-4" aria-labelledby="loans-heading">
        <div class="container-fluid px-4">
          <h2 id="loans-heading" class="h3 mb-4 font-display" data-i18n="loans.title"></h2>

          <!-- Filter tabs -->
          <ul class="nav nav-tabs mb-4" role="tablist" aria-label="Filtro de préstamos">
            <li class="nav-item" role="presentation">
              <button class="nav-link active" id="tab-all" data-filter="ALL" role="tab"
                      aria-selected="true" aria-controls="loans-table">
                <span data-i18n="loans.all"></span>
              </button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" id="tab-active" data-filter="PRESTADO" role="tab"
                      aria-selected="false">
                <span data-i18n="loans.loaned"></span>
              </button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" id="tab-pending" data-filter="PENDIENTE_RETIRO" role="tab"
                      aria-selected="false">
                <span data-i18n="loans.pendingPickup"></span>
              </button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" id="tab-returned" data-filter="DEVUELTO" role="tab"
                      aria-selected="false">
                <span data-i18n="loans.returned"></span>
              </button>
            </li>
          </ul>

          <div id="loans-table" aria-live="polite">
            <div class="text-center py-5 text-muted"><p data-i18n="misc.loading"></p></div>
          </div>
        </div>
      </section>`;
        i18n.applyToDOM();
    }
    renderPrestamos(prestamos, filter) {
        const tableContainer = document.getElementById("loans-table");
        const filtered = filter === "ALL" ? prestamos : prestamos.filter(p => p.estado === filter);
        const isStaff = auth.isStaff;
        if (filtered.length === 0) {
            tableContainer.innerHTML = `
        <div class="text-center py-5 text-muted" role="status">
          <div aria-hidden="true" style="font-size:3rem">📭</div>
          <p data-i18n="loans.noLoans"></p>
        </div>`;
            i18n.applyToDOM();
            return;
        }
        tableContainer.innerHTML = `
      <div class="table-responsive">
        <table class="table table-hover align-middle" aria-label="${i18n.t('loans.title')}">
          <thead class="table-dark">
            <tr>
              ${isStaff ? `<th scope="col" data-i18n="loans.member"></th>` : ""}
              <th scope="col" data-i18n="loans.book"></th>
              <th scope="col" data-i18n="loans.copy"></th>
              <th scope="col" data-i18n="loans.status"></th>
              <th scope="col" data-i18n="loans.dateReq"></th>
              <th scope="col" data-i18n="loans.dateDue"></th>
              <th scope="col" data-i18n="loans.dateRet"></th>
              ${isStaff ? `<th scope="col" data-i18n="loans.action"></th>` : ""}
            </tr>
          </thead>
          <tbody>
            ${filtered.map(p => this.renderRow(p, isStaff)).join("")}
          </tbody>
        </table>
      </div>`;
        i18n.applyToDOM();
    }
    renderRow(p, isStaff) {
        const actions = isStaff ? this.staffActions(p) : "";
        return `
      <tr data-id="${p.id}">
        ${isStaff ? `<td><small class="text-muted">${this.esc(p.miembroNombre ?? p.miembroId)}</small></td>` : ""}
        <td>
          <strong>${this.esc(p.libroTitulo ?? "—")}</strong>
        </td>
        <td><code>${this.esc(p.ejemplarId.substring(0, 8))}…</code></td>
        <td>${this.statusBadge(p.estado)}</td>
        <td><time datetime="${p.fechaSolicitud}">${this.fmtDate(p.fechaSolicitud)}</time></td>
        <td>
          <time datetime="${p.fechaLimite}" class="${this.isOverdue(p) ? 'text-danger fw-bold' : ''}">
            ${this.fmtDate(p.fechaLimite)}
          </time>
        </td>
        <td><time datetime="${p.fechaDevolucion ?? ''}">${this.fmtDate(p.fechaDevolucion)}</time></td>
        ${isStaff ? `<td>${actions}</td>` : ""}
      </tr>`;
    }
    staffActions(p) {
        if (p.estado === "PENDIENTE_RETIRO") {
            return `<button class="btn btn-sm btn-success btn-confirm" data-id="${p.id}"
                aria-label="${i18n.t('loans.confirmBtn')}">${i18n.t("loans.confirmBtn")}</button>`;
        }
        if (p.estado === "PRESTADO") {
            return `<button class="btn btn-sm btn-warning btn-return" data-id="${p.id}"
                aria-label="${i18n.t('loans.returnBtn')}">${i18n.t("loans.returnBtn")}</button>`;
        }
        return `<span class="text-muted small">—</span>`;
    }
    isOverdue(p) {
        if (p.estado === "DEVUELTO")
            return false;
        return new Date(p.fechaLimite) < new Date();
    }
}
export class MultasView extends BaseView {
    constructor() { super("app-main"); }
    render() {
        this.container.innerHTML = `
      <section class="py-4" aria-labelledby="fines-heading">
        <div class="container-fluid px-4">
          <h2 id="fines-heading" class="h3 mb-4 font-display" data-i18n="fines.title"></h2>
          <div id="fines-blocked-alert" class="alert alert-danger d-none" role="alert"
               aria-live="polite" data-i18n="fines.blocked"></div>
          <div id="fines-table" aria-live="polite">
            <div class="text-center py-5 text-muted"><p data-i18n="misc.loading"></p></div>
          </div>
        </div>
      </section>`;
        i18n.applyToDOM();
    }
    renderMultas(multas, bloqueado = false) {
        const blockedAlert = document.getElementById("fines-blocked-alert");
        const tableContainer = document.getElementById("fines-table");
        if (bloqueado)
            blockedAlert.classList.remove("d-none");
        if (multas.length === 0) {
            tableContainer.innerHTML = `
        <div class="text-center py-5 text-muted" role="status">
          <div aria-hidden="true" style="font-size:3rem">✅</div>
          <p data-i18n="fines.noFines"></p>
        </div>`;
            i18n.applyToDOM();
            return;
        }
        tableContainer.innerHTML = `
      <div class="table-responsive">
        <table class="table table-hover align-middle" aria-label="${i18n.t('fines.title')}">
          <thead class="table-dark">
            <tr>
              <th scope="col">ID</th>
              <th scope="col" data-i18n="fines.amount"></th>
              <th scope="col" data-i18n="fines.reason"></th>
              <th scope="col" data-i18n="fines.status"></th>
              <th scope="col" data-i18n="loans.dateReq"></th>
              ${auth.isStaff ? `<th scope="col" data-i18n="loans.action"></th>` : ""}
            </tr>
          </thead>
          <tbody>
            ${multas.map(m => `
              <tr data-id="${m.id}">
                <td><code>${m.id.substring(0, 8)}…</code></td>
                <td><strong class="text-danger">$${m.monto.toLocaleString()}</strong></td>
                <td><small>Devolución tardía (Préstamo: <code>${m.prestamoId.substring(0, 8)}…</code>)</small></td>
                <td>${this.statusBadge(m.estado)}</td>
                <td><time datetime="${m.fechaGeneracion}">${this.fmtDate(m.fechaGeneracion)}</time></td>
                ${auth.isStaff && m.estado === "PENDIENTE"
            ? `<td><button class="btn btn-sm btn-success btn-pay-fine" data-id="${m.id}"
                              aria-label="${i18n.t('fines.payBtn')}">${i18n.t("fines.payBtn")}</button></td>`
            : auth.isStaff ? "<td>—</td>" : ""}
              </tr>`).join("")}
          </tbody>
        </table>
      </div>`;
        i18n.applyToDOM();
    }
}
//# sourceMappingURL=PrestamosView.js.map