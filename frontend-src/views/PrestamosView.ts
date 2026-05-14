// views/PrestamosView.ts – Loans, Fines and Reservations views
import { BaseView } from "./BaseView";
import { i18n } from "../i18n";
import { PrestamoInterface, MultaInterface, ReservaInterface } from "../models";
import { auth } from "../services/AuthStore";

// ── Mis Préstamos ─────────────────────────────────────────────────────────
export class MisPrestamoView extends BaseView {
  constructor() { super("app-main"); }

  render(): void {
    const isStaff = auth.isStaff;
    this.container.innerHTML = `
      <section class="py-4" aria-labelledby="loans-heading">
        <div class="container-fluid px-4">
          <h2 id="loans-heading" class="h3 mb-4 font-display" data-i18n="${isStaff ? 'nav.loans' : 'nav.myLoans'}"></h2>

          <ul class="nav nav-tabs mb-4" role="tablist" aria-label="Filtro de préstamos">
            <li class="nav-item" role="presentation">
              <button class="nav-link active" data-filter="ALL" role="tab" aria-selected="true">
                <span data-i18n="loans.all"></span>
              </button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" data-filter="PENDIENTE_RETIRO" role="tab" aria-selected="false">
                <span data-i18n="loans.pendingPickup"></span>
              </button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" data-filter="PRESTADO" role="tab" aria-selected="false">
                <span data-i18n="loans.loaned"></span>
              </button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" data-filter="DEVUELTO" role="tab" aria-selected="false">
                <span data-i18n="loans.returned"></span>
              </button>
            </li>
          </ul>

          <div id="loans-table" aria-live="polite" role="region" aria-label="Lista de préstamos">
            <div class="text-center py-5 text-muted">
              <div class="spinner-border" role="status"></div>
            </div>
          </div>
        </div>
      </section>`;
    i18n.applyToDOM();
  }

  renderPrestamos(prestamos: PrestamoInterface[], filter: string): void {
    const tableContainer = document.getElementById("loans-table")!;
    const filtered = filter === "ALL" ? prestamos : prestamos.filter(p => p.estado === filter);
    const isStaff  = auth.isStaff;

    if (filtered.length === 0) {
      tableContainer.innerHTML = `
        <div class="empty-state text-center py-5" role="status">
          <div aria-hidden="true" class="empty-icon">📭</div>
          <p class="text-muted mt-2" data-i18n="loans.noLoans"></p>
        </div>`;
      i18n.applyToDOM();
      return;
    }

    tableContainer.innerHTML = `
      <div class="table-responsive rounded-3 border">
        <table class="table table-hover align-middle mb-0" aria-label="${i18n.t('loans.title')}">
          <thead>
            <tr>
              ${isStaff ? `<th scope="col"><span data-i18n="loans.member"></span></th>` : ""}
              <th scope="col"><span data-i18n="loans.book"></span></th>
              <th scope="col"><span data-i18n="loans.status"></span></th>
              <th scope="col"><span data-i18n="loans.dateReq"></span></th>
              <th scope="col"><span data-i18n="loans.dateDue"></span></th>
              <th scope="col"><span data-i18n="loans.dateRet"></span></th>
              ${isStaff ? `<th scope="col"><span data-i18n="loans.action"></span></th>` : ""}
            </tr>
          </thead>
          <tbody>
            ${filtered.map(p => this.renderRow(p, isStaff)).join("")}
          </tbody>
        </table>
      </div>`;
    i18n.applyToDOM();
  }

  private renderRow(p: PrestamoInterface, isStaff: boolean): string {
    const overdue = this.isOverdue(p);
    return `
      <tr data-id="${p.id}">
        ${isStaff ? `<td><small class="text-muted fw-semibold">${this.esc(p.miembroNombre ?? p.miembroId.substring(0,8)+"…")}</small></td>` : ""}
        <td>
          <div class="fw-semibold">${this.esc(p.libroTitulo ?? "—")}</div>
          ${p.libroAutor ? `<small class="text-muted">${this.esc(p.libroAutor)}</small>` : ""}
        </td>
        <td>${this.statusBadge(p.estado)}</td>
        <td><small>${this.fmtDate(p.fechaSolicitud)}</small></td>
        <td class="${overdue ? "text-danger fw-bold" : ""}">
          <small>${this.fmtDate(p.fechaDevEstimada)}</small>
          ${overdue ? ' <span aria-label="Vencido" title="Vencido">⚠️</span>' : ""}
        </td>
        <td><small>${this.fmtDate(p.fechaDevReal)}</small></td>
        ${isStaff ? `<td>${this.staffActions(p)}</td>` : ""}
      </tr>`;
  }

  private staffActions(p: PrestamoInterface): string {
    if (p.estado === "PENDIENTE_RETIRO")
      return `<button class="btn btn-sm btn-success btn-confirm" data-id="${p.id}"
                aria-label="${i18n.t('loans.confirmBtn')}">${i18n.t("loans.confirmBtn")}</button>`;
    if (p.estado === "PRESTADO")
      return `<button class="btn btn-sm btn-warning btn-return" data-id="${p.id}"
                aria-label="${i18n.t('loans.returnBtn')}">${i18n.t("loans.returnBtn")}</button>`;
    return `<span class="text-muted small">—</span>`;
  }

  private isOverdue(p: PrestamoInterface): boolean {
    if (p.estado === "DEVUELTO" || !p.fechaDevEstimada) return false;
    return new Date(p.fechaDevEstimada) < new Date();
  }
}

// ── Multas ────────────────────────────────────────────────────────────────
export class MultasView extends BaseView {
  constructor() { super("app-main"); }

  render(): void {
    this.container.innerHTML = `
      <section class="py-4" aria-labelledby="fines-heading">
        <div class="container-fluid px-4">
          <h2 id="fines-heading" class="h3 mb-4 font-display" data-i18n="fines.title"></h2>
          <div id="fines-blocked-alert" class="alert alert-danger d-none mb-4" role="alert" aria-live="polite">
            <strong>⚠️</strong> <span data-i18n="fines.blocked"></span>
          </div>
          <div id="fines-table" aria-live="polite" role="region">
            <div class="text-center py-5">
              <div class="spinner-border text-warning" role="status"></div>
            </div>
          </div>
        </div>
      </section>`;
    i18n.applyToDOM();
  }

  renderMultas(multas: MultaInterface[], bloqueado = false): void {
    if (bloqueado) {
      document.getElementById("fines-blocked-alert")!.classList.remove("d-none");
    }
    const tableContainer = document.getElementById("fines-table")!;

    if (multas.length === 0) {
      tableContainer.innerHTML = `
        <div class="empty-state text-center py-5" role="status">
          <div aria-hidden="true" class="empty-icon">✅</div>
          <p class="text-muted mt-2" data-i18n="fines.noFines"></p>
        </div>`;
      i18n.applyToDOM();
      return;
    }

    const isStaff = auth.isStaff;
    tableContainer.innerHTML = `
      <div class="table-responsive rounded-3 border">
        <table class="table table-hover align-middle mb-0" aria-label="${i18n.t('fines.title')}">
          <thead>
            <tr>
              ${isStaff ? `<th scope="col"><span data-i18n="loans.member"></span></th>` : ""}
              <th scope="col">Préstamo</th>
              <th scope="col"><span data-i18n="fines.amount"></span></th>
              <th scope="col">Días retraso</th>
              <th scope="col"><span data-i18n="fines.status"></span></th>
              <th scope="col">Fecha</th>
              <th scope="col"><span data-i18n="loans.action"></span></th>
            </tr>
          </thead>
          <tbody>
            ${multas.map(m => `
              <tr data-id="${m.id}">
                ${isStaff ? `<td><small class="fw-semibold">${this.esc(m.miembroNombre ?? m.miembroId.substring(0,8)+"…")}</small></td>` : ""}
                <td><code class="small">${m.prestamoId.substring(0,8)}…</code></td>
                <td><strong class="text-danger">$${m.monto.toLocaleString("es-CO")}</strong></td>
                <td><span class="badge bg-danger">${m.diasRetraso ?? 0} días</span></td>
                <td>${this.statusBadge(m.estado)}</td>
                <td><small>${this.fmtDate(m.fechaPago ?? "")}</small></td>
                <td>
                  ${m.estado === "PENDIENTE" && isStaff
                    ? `<button class="btn btn-sm btn-success btn-pay-fine" data-id="${m.id}">${i18n.t("fines.payBtn")}</button>`
                    : `<span class="text-muted small">—</span>`}
                </td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>`;
    i18n.applyToDOM();
  }
}

// ── Reservas ──────────────────────────────────────────────────────────────
export class ReservasView extends BaseView {
  constructor() { super("app-main"); }

  render(): void {
    this.container.innerHTML = `
      <section class="py-4" aria-labelledby="reservas-heading">
        <div class="container-fluid px-4">
          <h2 id="reservas-heading" class="h3 mb-4 font-display">📌 Mis Reservas</h2>
          <div id="reservas-table" aria-live="polite" role="region">
            <div class="text-center py-5">
              <div class="spinner-border text-info" role="status"></div>
            </div>
          </div>
        </div>
      </section>`;
  }

  renderReservas(reservas: ReservaInterface[]): void {
    const container = document.getElementById("reservas-table")!;
    if (reservas.length === 0) {
      container.innerHTML = `
        <div class="empty-state text-center py-5" role="status">
          <div class="empty-icon" aria-hidden="true">📌</div>
          <p class="text-muted mt-2">No tienes reservas activas.</p>
        </div>`;
      return;
    }
    container.innerHTML = `
      <div class="table-responsive rounded-3 border">
        <table class="table table-hover align-middle mb-0" aria-label="Mis reservas">
          <thead>
            <tr>
              <th scope="col">Libro</th>
              <th scope="col">Estado</th>
              <th scope="col">Fecha solicitud</th>
              <th scope="col">Acción</th>
            </tr>
          </thead>
          <tbody>
            ${reservas.map(r => `
              <tr data-id="${r.id}">
                <td><strong>${this.esc(r.libroTitulo ?? r.libroId)}</strong></td>
                <td>${this.statusBadge(r.estado)}</td>
                <td><small>${this.fmtDate(r.fechaSolicitud)}</small></td>
                <td>
                  ${r.estado === "ACTIVA"
                    ? `<button class="btn btn-sm btn-outline-danger btn-cancel-reserva" data-id="${r.id}">
                        Cancelar reserva
                      </button>`
                    : `<span class="text-muted small">—</span>`}
                </td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>`;
  }
}
