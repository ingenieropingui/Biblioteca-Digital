// views/PerfilView.ts – Profile page for all roles (member & librarian)
import { BaseView } from "./BaseView";
import { i18n }    from "../i18n";
import { auth }    from "../services/AuthStore";
import { MiembroInterface, PrestamoInterface, MultaInterface, ReservaInterface } from "../models";

export class PerfilView extends BaseView {
  constructor() { super("app-main"); }

  render(): void {
    const user = auth.user!;
    const rolLabel: Record<string, string> = {
      MIEMBRO: "Miembro", BIBLIOTECARIO: "Bibliotecario", ADMIN: "Administrador"
    };

    this.container.innerHTML = `
      <section class="py-4" aria-labelledby="perfil-heading">
        <div class="container-fluid px-4">
          <h2 id="perfil-heading" class="h3 mb-4 font-display">👤 Mi Perfil</h2>

          <div class="row g-4">
            <!-- Profile card -->
            <div class="col-12 col-lg-4">
              <div class="card shadow-sm h-100">
                <div class="card-body text-center py-5">
                  <div class="perfil-avatar mx-auto mb-3" aria-hidden="true">
                    ${user.nombre.charAt(0).toUpperCase()}
                  </div>
                  <h3 class="h5 fw-bold mb-1">${this.esc(user.nombre)}</h3>
                  <p class="text-muted mb-2 small">${this.esc(user.email)}</p>
                  <span class="badge fs-6 mb-3" style="background: var(--color-primary)">
                    ${rolLabel[user.rol] ?? user.rol}
                  </span>
                  ${user.tipo ? `<br><span class="badge bg-secondary mb-3">${user.tipo}</span>` : ""}

                  <div class="d-grid gap-2 mt-4">
                    <button id="btn-logout-perfil" class="btn btn-danger"
                            aria-label="Cerrar sesión">
                      🚪 Cerrar Sesión
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Stats + History -->
            <div class="col-12 col-lg-8">
              <!-- Alert for blocked member -->
              <div id="perfil-blocked-alert" class="alert alert-danger d-none mb-3" role="alert">
                <strong>⚠️ Cuenta bloqueada:</strong> Tenés multas pendientes. Acercate al bibliotecario para regularizar tu situación.
              </div>

              <!-- Stats row -->
              <div class="row g-3 mb-4" id="perfil-stats">
                <div class="col-6 col-md-3">
                  <div class="card text-center border-0 shadow-sm stat-card">
                    <div class="card-body py-3">
                      <div class="stat-number text-primary" id="stat-prestamos">—</div>
                      <div class="stat-label">Préstamos activos</div>
                    </div>
                  </div>
                </div>
                <div class="col-6 col-md-3">
                  <div class="card text-center border-0 shadow-sm stat-card">
                    <div class="card-body py-3">
                      <div class="stat-number text-success" id="stat-devueltos">—</div>
                      <div class="stat-label">Libros devueltos</div>
                    </div>
                  </div>
                </div>
                <div class="col-6 col-md-3">
                  <div class="card text-center border-0 shadow-sm stat-card">
                    <div class="card-body py-3">
                      <div class="stat-number text-warning" id="stat-reservas">—</div>
                      <div class="stat-label">Reservas activas</div>
                    </div>
                  </div>
                </div>
                <div class="col-6 col-md-3">
                  <div class="card text-center border-0 shadow-sm stat-card">
                    <div class="card-body py-3">
                      <div class="stat-number text-danger" id="stat-multas">—</div>
                      <div class="stat-label">Multas pendientes</div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Recent loans -->
              <div class="card shadow-sm mb-3">
                <div class="card-header fw-semibold" style="background: var(--color-primary); color: #fff;">
                  📋 Historial de Préstamos
                </div>
                <div class="card-body p-0" id="perfil-prestamos-list">
                  <div class="text-center p-4 text-muted">
                    <div class="spinner-border spinner-border-sm" role="status"></div>
                  </div>
                </div>
              </div>

              <!-- Reservas activas (solo miembro) -->
              ${auth.isMiembro ? `
              <div class="card shadow-sm mb-3">
                <div class="card-header fw-semibold" style="background: var(--color-accent); color: #fff;">
                  📌 Mis Reservas
                </div>
                <div class="card-body p-0" id="perfil-reservas-list">
                  <div class="text-center p-4 text-muted">
                    <div class="spinner-border spinner-border-sm" role="status"></div>
                  </div>
                </div>
              </div>` : ""}

              <!-- Multas -->
              <div class="card shadow-sm">
                <div class="card-header fw-semibold bg-warning text-dark">
                  💰 Multas
                </div>
                <div class="card-body p-0" id="perfil-multas-list">
                  <div class="text-center p-4 text-muted">
                    <div class="spinner-border spinner-border-sm" role="status"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>`;
    i18n.applyToDOM();
  }

  renderStats(prestamos: PrestamoInterface[], reservas: ReservaInterface[], multas: MultaInterface[], miembro: MiembroInterface | null): void {
    const activos   = prestamos.filter(p => p.estado === "PRESTADO" || p.estado === "PENDIENTE_RETIRO").length;
    const devueltos = prestamos.filter(p => p.estado === "DEVUELTO").length;
    const reservasActivas = reservas.filter(r => r.estado === "ACTIVA").length;
    const multasPend = multas.filter(m => m.estado === "PENDIENTE").length;

    const set = (id: string, val: number) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val);
    };
    set("stat-prestamos", activos);
    set("stat-devueltos", devueltos);
    set("stat-reservas",  reservasActivas);
    set("stat-multas",    multasPend);

    if (miembro?.multaPendiente || miembro?.estado === "bloqueado") {
      document.getElementById("perfil-blocked-alert")?.classList.remove("d-none");
    }
  }

  renderPrestamosRecientes(prestamos: PrestamoInterface[]): void {
    const el = document.getElementById("perfil-prestamos-list");
    if (!el) return;
    if (!prestamos.length) {
      el.innerHTML = `<p class="text-muted text-center p-3 small">Sin historial de préstamos.</p>`;
      return;
    }
    const recent = prestamos.slice(0, 10);
    el.innerHTML = `
      <ul class="list-group list-group-flush">
        ${recent.map(p => `
          <li class="list-group-item d-flex justify-content-between align-items-center gap-2">
            <div class="overflow-hidden">
              <div class="fw-semibold text-truncate small">${this.esc(p.libroTitulo ?? "Libro")}</div>
              <small class="text-muted">${this.fmtDate(p.fechaSolicitud)}</small>
            </div>
            ${this.statusBadge(p.estado)}
          </li>`).join("")}
      </ul>`;
  }

  renderReservas(reservas: ReservaInterface[]): void {
    const el = document.getElementById("perfil-reservas-list");
    if (!el) return;
    if (!reservas.length) {
      el.innerHTML = `<p class="text-muted text-center p-3 small">Sin reservas activas.</p>`;
      return;
    }
    el.innerHTML = `
      <ul class="list-group list-group-flush">
        ${reservas.map(r => `
          <li class="list-group-item d-flex justify-content-between align-items-center gap-2">
            <div>
              <div class="fw-semibold small">${this.esc(r.libroTitulo ?? r.libroId)}</div>
              <small class="text-muted">${this.fmtDate(r.fechaSolicitud)}</small>
            </div>
            <div class="d-flex align-items-center gap-2">
              ${this.statusBadge(r.estado)}
              ${r.estado === "ACTIVA"
                ? `<button class="btn btn-sm btn-outline-danger btn-cancel-reserva" data-id="${r.id}">✕</button>`
                : ""}
            </div>
          </li>`).join("")}
      </ul>`;
  }

  renderMultas(multas: MultaInterface[]): void {
    const el = document.getElementById("perfil-multas-list");
    if (!el) return;
    if (!multas.length) {
      el.innerHTML = `<p class="text-muted text-center p-3 small">✅ Sin multas pendientes.</p>`;
      return;
    }
    el.innerHTML = `
      <ul class="list-group list-group-flush">
        ${multas.map(m => `
          <li class="list-group-item d-flex justify-content-between align-items-center gap-2" data-id="${m.id}">
            <div>
              <div class="fw-semibold small text-danger">$${m.monto.toLocaleString("es-CO")}</div>
              <small class="text-muted">${m.diasRetraso ?? 0} días de retraso · ${this.fmtDate(m.fechaPago ?? "")}</small>
            </div>
            ${this.statusBadge(m.estado)}
          </li>`).join("")}
      </ul>`;
  }
}
