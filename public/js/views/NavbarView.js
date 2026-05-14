// views/NavbarView.ts – Dynamic navigation based on role (MVC - View)
import { i18n } from "../i18n";
import { auth } from "../services/AuthStore";
export class NavbarView {
    render(activePage) {
        const navbar = document.getElementById("app-navbar");
        const user = auth.user;
        const navItems = this.buildNavItems(activePage);
        const rightItems = this.buildRightItems(user);
        navbar.innerHTML = `
      <nav class="navbar navbar-expand-lg navbar-dark sticky-top" style="background: var(--color-primary);"
           role="navigation" aria-label="Navegación principal">
        <div class="container-fluid px-3">
          <!-- Brand -->
          <a class="navbar-brand fw-bold font-display d-flex align-items-center gap-2"
             href="#" id="nav-brand" aria-label="Biblioteca Digital - Inicio">
            <span aria-hidden="true">📚</span>
            <span class="d-none d-sm-inline">Biblioteca Digital</span>
          </a>

          <!-- Toggler -->
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                  data-bs-target="#nav-collapse" aria-controls="nav-collapse"
                  aria-expanded="false" aria-label="Alternar navegación">
            <span class="navbar-toggler-icon"></span>
          </button>

          <!-- Nav links -->
          <div class="collapse navbar-collapse" id="nav-collapse">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0" role="menubar">
              ${navItems}
            </ul>

            <!-- Right side -->
            <ul class="navbar-nav align-items-lg-center gap-1 mb-2 mb-lg-0">
              ${rightItems}
            </ul>
          </div>
        </div>
      </nav>`;
        i18n.applyToDOM();
    }
    buildNavItems(active) {
        const user = auth.user;
        const rol = user?.rol;
        const link = (page, key, icon) => {
            const isActive = active === page;
            return `
        <li class="nav-item" role="none">
          <a class="nav-link${isActive ? " active" : ""}" href="#" data-page="${page}"
             role="menuitem" aria-current="${isActive ? "page" : "false"}">
            <span aria-hidden="true">${icon}</span>
            <span data-i18n="${key}" class="ms-1"></span>
          </a>
        </li>`;
        };
        if (!user) {
            return link("catalog", "nav.catalog", "🔍");
        }
        let items = link("catalog", "nav.catalog", "🔍");
        if (rol === "MIEMBRO") {
            items += link("my-loans", "nav.myLoans", "📋");
            items += link("fines", "nav.fines", "💰");
        }
        if (rol === "BIBLIOTECARIO" || rol === "ADMIN") {
            items += link("loans", "nav.loans", "📋");
            items += link("fines", "nav.fines", "💰");
            items += link("admin", "nav.admin", "⚙️");
        }
        return items;
    }
    buildRightItems(user) {
        // Theme toggle
        const themeBtn = `
      <li class="nav-item">
        <button id="btn-theme" class="btn btn-sm btn-outline-light" type="button"
                aria-label="Cambiar tema" title="${i18n.t('misc.dark')}">
          🌙
        </button>
      </li>`;
        // Lang toggle
        const langBtn = `
      <li class="nav-item">
        <button id="btn-lang" class="btn btn-sm btn-outline-light" type="button"
                aria-label="Cambiar idioma">
          <span data-i18n="misc.lang"></span>
        </button>
      </li>`;
        if (!user) {
            return `
        ${themeBtn}
        ${langBtn}
        <li class="nav-item">
          <a class="nav-link" href="#" data-page="login" role="menuitem">
            <span data-i18n="nav.login"></span>
          </a>
        </li>
        <li class="nav-item">
          <a class="btn btn-sm btn-light ms-1" href="#" data-page="register" role="menuitem">
            <span data-i18n="nav.register"></span>
          </a>
        </li>`;
        }
        return `
      ${themeBtn}
      ${langBtn}
      <li class="nav-item dropdown">
        <a class="nav-link dropdown-toggle d-flex align-items-center gap-1" href="#"
           data-bs-toggle="dropdown" aria-expanded="false" aria-haspopup="true"
           id="user-dropdown" aria-label="Menú de usuario">
          <span class="user-avatar" aria-hidden="true">
            ${user.nombre.charAt(0).toUpperCase()}
          </span>
          <span class="d-none d-lg-inline">${this.esc(user.nombre.split(" ")[0])}</span>
        </a>
        <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="user-dropdown">
          <li><span class="dropdown-item-text small text-muted">
            ${i18n.t("misc.welcome")} <strong>${this.esc(user.nombre)}</strong>
          </span></li>
          <li><span class="dropdown-item-text small">
            <span class="badge" style="background: var(--color-primary)">${user.rol}</span>
          </span></li>
          <li><hr class="dropdown-divider"></li>
          <li>
            <a class="dropdown-item text-danger" href="#" id="btn-logout" role="menuitem"
               aria-label="${i18n.t('nav.logout')}">
              🚪 <span data-i18n="nav.logout"></span>
            </a>
          </li>
        </ul>
      </li>`;
    }
    esc(s) {
        return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
}
//# sourceMappingURL=NavbarView.js.map