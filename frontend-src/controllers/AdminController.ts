// controllers/AdminController.ts – Admin panel (popularity report + members)
import { AdminView } from "../views/AdminView";
import { api }       from "../services/ApiService";

export class AdminController {
  private view = new AdminView();

  async showAdmin(): Promise<void> {
    this.view.render();
    await Promise.all([this.loadPopularity(), this.loadMembers()]);
    this.attachAddMemberEvent();
  }

  private async loadPopularity(): Promise<void> {
    try {
      const data = await api.getReportePopularidad();
      this.view.renderPopularity(data);
    } catch {
      const el = document.getElementById("popularity-table");
      if (el) el.innerHTML = `<div class="p-3 text-danger">Error al cargar reporte.</div>`;
    }
  }

  private async loadMembers(): Promise<void> {
    try {
      const miembros = await api.getMiembros();
      this.view.renderMembers(miembros);
    } catch {
      const el = document.getElementById("members-table");
      if (el) el.innerHTML = `<div class="p-3 text-danger">Error al cargar miembros.</div>`;
    }
  }

  private attachAddMemberEvent(): void {
    document.getElementById("btn-add-member")?.addEventListener("click", () => {
      const modal = new (window as any).bootstrap.Modal(
        document.getElementById("member-modal")!
      );
      modal.show();
    });

    document.getElementById("btn-save-member")?.addEventListener("click", async () => {
      const nombre   = (document.getElementById("m-name")  as HTMLInputElement).value.trim();
      const email    = (document.getElementById("m-email") as HTMLInputElement).value.trim();
      const password = (document.getElementById("m-pass")  as HTMLInputElement).value;
      const tipo     = (document.getElementById("m-type")  as HTMLSelectElement).value;
      const alertEl  = document.getElementById("member-alert")!;

      if (!nombre || !email || !password) {
        alertEl.textContent = "Todos los campos son requeridos.";
        alertEl.classList.remove("d-none");
        return;
      }
      try {
        await api.createMiembro({ nombre, email, password, tipo });
        (window as any).bootstrap.Modal
          .getInstance(document.getElementById("member-modal")!)?.hide();
        this.view.showToast("✅ Miembro registrado exitosamente.", "success");
        this.loadMembers();
      } catch (e: unknown) {
        alertEl.textContent = e instanceof Error ? e.message : "Error al guardar.";
        alertEl.classList.remove("d-none");
      }
    });
  }
}
