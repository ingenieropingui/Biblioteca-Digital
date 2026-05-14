// views/NavbarView.ts – Dynamic navbar with always-visible logout
import { i18n }  from "../i18n";
import { auth }  from "../services/AuthStore";

export class NavbarView {
  render(activePage: string): void {
    const navbar = document.getElementById("app-navbar")!;
    const user   = auth.user;

    navbar.innerHTML = `
      <nav class="navbar navbar-expand-lg navbar-dark sticky-top"
           style="background: var(--color-primary);"
           role="navigation" aria-label="Navegación principal">
        <div class="container-fluid px-3">

          <!-- Brand -->
          <a class="navbar-brand fw-bold font-display d-flex align-items-center gap-2"
             href="#" data-page="catalog" aria-label="Biblioteca Digital – Inicio">
            <span aria-hidden="true">📚</span>
            <span class="d-none d-sm-inline">Biblioteca Digital</span>
          </a>

          <!-- Mobile toggler -->
          <button class="navbar-toggler" type="button"
                  data-bs-toggle="collapse" data-bs-target="#nav-collapse"
                  aria-controls="nav-collapse" aria-expanded="false"
                  aria-label="Alternar navegación">
            <span class="navbar-toggler-icon"></span>
          </button>

          <div class="collapse navbar-collapse" id="nav-collapse">
            <!-- Left nav links -->
            <ul class="navbar-nav me-auto mb-2 mb-lg-0" role="menubar">
              ${this.buildNavLinks(activePage)}
            </ul>

            <!-- Right controls -->
            <div class="d-flex align-items-center gap-2 mb-2 mb-lg-0">

              <!-- Theme toggle -->
              <button id="btn-theme" class="btn btn-sm btn-outline-light"
                      type="button" aria-label="Cambiar tema" title="Cambiar tema">🌙</button>

              <!-- Language toggle -->
              <button id="btn-lang" class="btn btn-sm btn-outline-light"
                      type="button" aria-label="Cambiar idioma">
                <span data-i18n="misc.lang"></span>
              </button>

              ${user ? this.buildUserMenu(user, activePage) : this.buildGuestMenu(activePage)}
            </div>
          </div>
        </div>
      </nav>`;

    i18n.applyToDOM();

    // Sync theme icon after render
    const btn = document.getElementById("btn-theme");
    if (btn) btn.textContent =
      document.documentElement.dataset["bsTheme"] === "dark" ? "☀️" : "🌙";
  }

  private buildNavLinks(active: string): string {
    const rol = auth.user?.rol;
    let items  = this.link("catalog", active, "🔍", "nav.catalog");
    if (!auth.user) return items;

    if (rol === "MIEMBRO") {
      items += this.link("my-loans", active, "📋", "nav.myLoans");
      items += this.link("reservas", active, "📌", "nav.reservas");
      items += this.link("fines",    active, "💰", "nav.fines");
    }
    if (rol === "BIBLIOTECARIO" || rol === "ADMIN") {
      items += this.link("loans",  active, "📋", "nav.loans");
      items += this.link("fines",  active, "💰", "nav.fines");
      items += this.link("admin",  active, "⚙️", "nav.admin");
    }
    return items;
  }

  private link(page: string, active: string, icon: string, key: string): string {
    const isActive = active === page;
    return `
      <li class="nav-item" role="none">
        <a class="nav-link${isActive ? " active" : ""}" href="#" data-page="${page}"
           role="menuitem" aria-current="${isActive ? "page" : "false"}">
          <span aria-hidden="true">${icon}</span>
          <span class="ms-1" data-i18n="${key}"></span>
        </a>
      </li>`;
  }

  private buildGuestMenu(active: string): string {
    return `
      <a class="btn btn-sm btn-outline-light${active === "login" ? " active" : ""}"
         href="#" data-page="login" aria-label="Iniciar sesión">
        <span data-i18n="nav.login"></span>
      </a>
      <a class="btn btn-sm btn-light${active === "register" ? " active" : ""}"
         href="#" data-page="register" aria-label="Registrarse">
        <span data-i18n="nav.register"></span>
      </a>`;
  }

  private buildUserMenu(user: NonNullable<typeof auth.user>, active: string): string {
    return `
      <!-- Profile button -->
      <a class="btn btn-sm btn-outline-light d-flex align-items-center gap-2${active === "perfil" ? " active" : ""}"
         href="#" data-page="perfil" aria-label="Mi perfil"
         title="${this.esc(user.nombre)}">
        <span class="user-avatar-sm" aria-hidden="true">
          ${user.nombre.charAt(0).toUpperCase()}
        </span>
        <span class="d-none d-md-inline small fw-semibold">
          ${this.esc(user.nombre.split(" ")[0])}
        </span>
      </a>

      <!-- LOGOUT – always visible, no dropdown needed -->
      <button id="btn-logout"
              class="btn btn-sm btn-danger fw-semibold"
              type="button"
              aria-label="${i18n.t("nav.logout")}">
        🚪 <span class="d-none d-md-inline" data-i18n="nav.logout"></span>
      </button>`;
  }

  private esc(s: string): string {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }
}
