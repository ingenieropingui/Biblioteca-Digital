// controllers/PrestamoController.ts – Loans, Fines, Reservations
import { MisPrestamoView }  from "../views/PrestamosView";
import { MultasView }       from "../views/PrestamosView";
import { ReservasView }     from "../views/PrestamosView";
import { PerfilView }       from "../views/PerfilView";
import { api }              from "../services/ApiService";
import { auth }             from "../services/AuthStore";
import { PrestamoInterface } from "../models";

export class PrestamoController {
  private view     = new MisPrestamoView();
  private prestamos: PrestamoInterface[] = [];
  private currentFilter = "ALL";

  async showMisPrestamos(): Promise<void> {
    this.view.render();
    await this.loadPrestamos();
    this.attachTabEvents();
    this.attachActionEvents();
  }

  async showAllPrestamos(): Promise<void> {
    this.view.render();
    await this.loadAllPrestamos();
    this.attachTabEvents();
    this.attachActionEvents();
  }

  private async loadPrestamos(): Promise<void> {
    if (!auth.user) return;
    try {
      this.prestamos = await api.getMiembroPrestamos(auth.user.id);
      this.view.renderPrestamos(this.prestamos, this.currentFilter);
      this.attachActionEvents();
    } catch (e: unknown) {
      this.view.showError(e instanceof Error ? e.message : "Error al cargar préstamos");
    }
  }

  private async loadAllPrestamos(): Promise<void> {
    try {
      const res = await api.getPrestamos(1, 100);
      this.prestamos = res.data;
      this.view.renderPrestamos(this.prestamos, this.currentFilter);
      this.attachActionEvents();
    } catch (e: unknown) {
      this.view.showError(e instanceof Error ? e.message : "Error al cargar préstamos");
    }
  }

  private attachTabEvents(): void {
    document.querySelectorAll("[data-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-filter]").forEach(b => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        const el = btn as HTMLElement;
        el.classList.add("active");
        el.setAttribute("aria-selected", "true");
        this.currentFilter = el.dataset["filter"]!;
        this.view.renderPrestamos(this.prestamos, this.currentFilter);
        this.attachActionEvents();
      });
    });
  }

  private attachActionEvents(): void {
    document.querySelectorAll(".btn-confirm").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = (btn as HTMLElement).dataset["id"]!;
        try {
          await api.confirmarPrestamo(id);
          this.view.showToast("✅ Préstamo confirmado. Libro entregado al miembro.", "success");
          auth.isStaff ? this.loadAllPrestamos() : this.loadPrestamos();
        } catch (e: unknown) {
          this.view.showToast(e instanceof Error ? e.message : "Error", "danger");
        }
      });
    });

    document.querySelectorAll(".btn-return").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = (btn as HTMLElement).dataset["id"]!;
        try {
          await api.devolverPrestamo(id);
          this.view.showToast("📚 Devolución registrada exitosamente.", "success");
          auth.isStaff ? this.loadAllPrestamos() : this.loadPrestamos();
        } catch (e: unknown) {
          this.view.showToast(e instanceof Error ? e.message : "Error", "danger");
        }
      });
    });
  }
}

export class MultaController {
  private view = new MultasView();

  async showMultas(): Promise<void> {
    this.view.render();
    if (!auth.user) return;
    try {
      const multas  = await api.getMiembroMultas(auth.user.id);
      const miembro = await api.getMiembro(auth.user.id);
      this.view.renderMultas(multas, (miembro as any).multaPendiente === true || (miembro as any).estado === "bloqueado");
      this.attachPayEvents();
    } catch (e: unknown) {
      this.view.showError(e instanceof Error ? e.message : "Error al cargar multas");
    }
  }

  async showAllMultas(): Promise<void> {
    this.view.render();
    try {
      const multas = await api.getAllMultas();
      this.view.renderMultas(multas, false);
      this.attachPayEvents();
    } catch (e: unknown) {
      this.view.showError(e instanceof Error ? e.message : "Error al cargar multas");
    }
  }

  private attachPayEvents(): void {
    document.querySelectorAll(".btn-pay-fine").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = (btn as HTMLElement).dataset["id"]!;
        try {
          await api.pagarMulta(id);
          this.view.showToast("✅ Multa pagada. La cuenta del miembro ha sido desbloqueada si no quedan multas.", "success");
          auth.isStaff ? this.showAllMultas() : this.showMultas();
        } catch (e: unknown) {
          this.view.showToast(e instanceof Error ? e.message : "Error", "danger");
        }
      });
    });
  }
}

export class ReservaController {
  private view = new ReservasView();

  async showReservas(): Promise<void> {
    this.view.render();
    if (!auth.user) return;
    try {
      const reservas = await api.getMiembroReservas(auth.user.id);
      this.view.renderReservas(reservas);
      this.attachCancelEvents();
    } catch (e: unknown) {
      this.view.showError(e instanceof Error ? e.message : "Error al cargar reservas");
    }
  }

  private attachCancelEvents(): void {
    document.querySelectorAll(".btn-cancel-reserva").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = (btn as HTMLElement).dataset["id"]!;
        try {
          await api.cancelarReserva(id);
          this.view.showToast("Reserva cancelada.", "info");
          this.showReservas();
        } catch (e: unknown) {
          this.view.showToast(e instanceof Error ? e.message : "Error", "danger");
        }
      });
    });
  }
}

export class PerfilController {
  private view = new PerfilView();

  async showPerfil(): Promise<void> {
    this.view.render();
    if (!auth.user) return;

    const uid = auth.user.id;

    // Attach logout
    document.getElementById("btn-logout-perfil")?.addEventListener("click", () => {
      auth.clear();
      // Reload to login
      window.location.hash = "#login";
      window.location.reload();
    });

    // Load all data concurrently
    try {
      const [prestamos, multas] = await Promise.all([
        api.getMiembroPrestamos(uid),
        api.getMiembroMultas(uid),
      ]);

      let reservas: any[] = [];
      let miembro: any = null;

      if (auth.isMiembro) {
        try { reservas = await api.getMiembroReservas(uid); } catch { /* ignore */ }
        try { miembro  = await api.getMiembro(uid); } catch { /* ignore */ }
      }

      this.view.renderStats(prestamos, reservas, multas, miembro);
      this.view.renderPrestamosRecientes(prestamos);
      if (auth.isMiembro) {
        this.view.renderReservas(reservas);
      }
      this.view.renderMultas(multas);

      // Attach cancel reserva events
      document.querySelectorAll(".btn-cancel-reserva").forEach(btn => {
        btn.addEventListener("click", async () => {
          const id = (btn as HTMLElement).dataset["id"]!;
          try {
            await api.cancelarReserva(id);
            this.view.showToast("Reserva cancelada.", "info");
            this.showPerfil();
          } catch (e: unknown) {
            this.view.showToast(e instanceof Error ? e.message : "Error", "danger");
          }
        });
      });

    } catch (e: unknown) {
      this.view.showError(e instanceof Error ? e.message : "Error al cargar perfil");
    }
  }
}
