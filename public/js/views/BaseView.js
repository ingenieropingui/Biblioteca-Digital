// views/BaseView.ts – Abstract base for all views (MVC pattern)
import { i18n } from "../i18n";
export class BaseView {
    constructor(containerId) {
        const el = document.getElementById(containerId);
        if (!el)
            throw new Error(`Container #${containerId} not found`);
        this.container = el;
    }
    clear() {
        this.container.innerHTML = "";
    }
    showLoading(msg) {
        this.container.innerHTML = `
      <div class="d-flex justify-content-center align-items-center py-5">
        <div class="text-center">
          <div class="spinner-border text-primary mb-3" role="status" aria-label="Cargando">
            <span class="visually-hidden">${i18n.t("misc.loading")}</span>
          </div>
          <p class="text-muted">${msg ?? i18n.t("misc.loading")}</p>
        </div>
      </div>`;
    }
    showError(msg) {
        this.container.innerHTML = `
      <div class="alert alert-danger d-flex align-items-center gap-2 m-3" role="alert">
        <span aria-hidden="true">⚠️</span>
        <span>${this.esc(msg)}</span>
      </div>`;
    }
    showToast(msg, type = "success") {
        const toastEl = document.getElementById("app-toast");
        const toastBody = document.getElementById("app-toast-body");
        if (!toastEl || !toastBody)
            return;
        toastBody.textContent = msg;
        toastEl.className = `toast align-items-center text-bg-${type} border-0`;
        const bsToast = new window.bootstrap.Toast(toastEl, { delay: 3500 });
        bsToast.show();
    }
    esc(s) {
        return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
    fmtDate(iso) {
        if (!iso)
            return "—";
        return new Date(iso).toLocaleDateString(i18n.getLang() === "es" ? "es-CO" : "en-US", {
            year: "numeric", month: "short", day: "numeric"
        });
    }
    statusBadge(estado) {
        const map = {
            PENDIENTE_RETIRO: "warning",
            PRESTADO: "primary",
            DEVUELTO: "success",
            DISPONIBLE: "success",
            RESERVADO: "info",
            EN_MANTENIMIENTO: "secondary",
            PENDIENTE: "warning",
            PAGADA: "success",
        };
        const color = map[estado] ?? "secondary";
        return `<span class="badge bg-${color}">${i18n.t("status." + estado) || estado}</span>`;
    }
}
//# sourceMappingURL=BaseView.js.map