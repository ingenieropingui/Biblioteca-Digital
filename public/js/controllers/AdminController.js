// controllers/MultaController.ts
import { MultasView } from "../views/PrestamosView";
import { api } from "../services/ApiService";
import { auth } from "../services/AuthStore";
export class MultaController {
    constructor() {
        this.view = new MultasView();
    }
    async showMultas() {
        this.view.render();
        if (!auth.user)
            return;
        try {
            const multas = await api.getMiembroMultas(auth.user.id);
            const miembro = await api.getMiembro(auth.user.id);
            const bloqueado = miembro.bloqueado === true;
            this.view.renderMultas(multas, bloqueado);
            this.attachPayEvents();
        }
        catch (e) {
            const msg = e instanceof Error ? e.message : "Error al cargar multas";
            this.view.showError(msg);
        }
    }
    async showAllMultas() {
        this.view.render();
        try {
            // For staff: get all members then their fines
            const miembros = await api.getMiembros();
            const allMultas = [];
            for (const m of miembros.slice(0, 20)) {
                const multas = await api.getMiembroMultas(m.id);
                allMultas.push(...multas);
            }
            this.view.renderMultas(allMultas, false);
            this.attachPayEvents();
        }
        catch (e) {
            const msg = e instanceof Error ? e.message : "Error al cargar multas";
            this.view.showError(msg);
        }
    }
    attachPayEvents() {
        document.querySelectorAll(".btn-pay-fine").forEach(btn => {
            btn.addEventListener("click", async () => {
                const id = btn.dataset["id"];
                try {
                    await api.pagarMulta(id);
                    this.view.showToast("Multa marcada como pagada", "success");
                    auth.isStaff ? this.showAllMultas() : this.showMultas();
                }
                catch (e) {
                    const msg = e instanceof Error ? e.message : "Error";
                    this.view.showToast(msg, "danger");
                }
            });
        });
    }
}
// controllers/AdminController.ts
import { AdminView } from "../views/AdminView";
export class AdminController {
    constructor() {
        this.view = new AdminView();
    }
    async showAdmin() {
        this.view.render();
        await Promise.all([this.loadPopularity(), this.loadMembers()]);
        this.attachAddMemberEvent();
    }
    async loadPopularity() {
        try {
            const data = await api.getReportePopularidad();
            this.view.renderPopularity(data);
        }
        catch {
            const el = document.getElementById("popularity-table");
            if (el)
                el.innerHTML = `<div class="p-3 text-danger">Error al cargar reporte</div>`;
        }
    }
    async loadMembers() {
        try {
            const miembros = await api.getMiembros();
            this.view.renderMembers(miembros);
        }
        catch {
            const el = document.getElementById("members-table");
            if (el)
                el.innerHTML = `<div class="p-3 text-danger">Error al cargar miembros</div>`;
        }
    }
    attachAddMemberEvent() {
        document.getElementById("btn-add-member")?.addEventListener("click", () => {
            const modal = new window.bootstrap.Modal(document.getElementById("member-modal"));
            modal.show();
        });
        document.getElementById("btn-save-member")?.addEventListener("click", async () => {
            const nombre = document.getElementById("m-name").value.trim();
            const email = document.getElementById("m-email").value.trim();
            const password = document.getElementById("m-pass").value;
            const tipo = document.getElementById("m-type").value;
            const alertEl = document.getElementById("member-alert");
            if (!nombre || !email || !password) {
                alertEl.textContent = "Todos los campos son requeridos";
                alertEl.classList.remove("d-none");
                return;
            }
            try {
                await api.createMiembro({ nombre, email, password, tipo });
                window.bootstrap.Modal.getInstance(document.getElementById("member-modal"))?.hide();
                this.view.showToast("Miembro registrado exitosamente", "success");
                this.loadMembers();
            }
            catch (e) {
                const msg = e instanceof Error ? e.message : "Error al guardar";
                alertEl.textContent = msg;
                alertEl.classList.remove("d-none");
            }
        });
    }
}
//# sourceMappingURL=AdminController.js.map