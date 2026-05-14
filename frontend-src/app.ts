// app.ts – SPA Router (MVC)
import { i18n }  from "./i18n";
import { auth }  from "./services/AuthStore";
import { NavbarView } from "./views/NavbarView";
import { AuthController }     from "./controllers/AuthController";
import { LibroController }    from "./controllers/LibroController";
import { PrestamoController, MultaController, ReservaController, PerfilController }
                              from "./controllers/PrestamoController";
import { AdminController }    from "./controllers/AdminController";

type Page =
  | "catalog" | "login" | "register" | "perfil"
  | "my-loans" | "loans" | "reservas" | "fines" | "admin";

const VALID_PAGES: Page[] = [
  "catalog","login","register","perfil",
  "my-loans","loans","reservas","fines","admin"
];

export class Router {
  private static navbar = new NavbarView();
  private static current: Page = "catalog";

  static navigate(page: string): void {
    const p = VALID_PAGES.includes(page as Page) ? (page as Page) : "catalog";
    Router.current = p;
    window.location.hash = `#${p}`;
    Router.render(p);
  }

  static render(page: Page): void {
    // Redirect if protected and not logged in
    const protected_: Page[] = ["my-loans","loans","reservas","fines","admin","perfil"];
    if (protected_.includes(page) && !auth.isLoggedIn) {
      Router.navigate("login"); return;
    }
    // Role guards
    if (page === "admin"  && !auth.isStaff)   { Router.navigate("catalog"); return; }
    if (page === "loans"  && !auth.isStaff)   { Router.navigate("my-loans"); return; }
    if (page === "reservas" && !auth.isMiembro) { Router.navigate("catalog"); return; }

    Router.navbar.render(page);
    Router.attachGlobalNav();
    Router.dispatchPage(page);
  }

  private static dispatchPage(page: Page): void {
    switch (page) {
      case "login":    new AuthController().showLogin();                break;
      case "register": new AuthController().showRegister();             break;
      case "catalog":  new LibroController().showCatalog();             break;
      case "my-loans": new PrestamoController().showMisPrestamos();     break;
      case "loans":    new PrestamoController().showAllPrestamos();     break;
      case "reservas": new ReservaController().showReservas();          break;
      case "fines":
        auth.isStaff
          ? new MultaController().showAllMultas()
          : new MultaController().showMultas();
        break;
      case "admin":    new AdminController().showAdmin();               break;
      case "perfil":   new PerfilController().showPerfil();             break;
      default:         new LibroController().showCatalog();
    }
  }

  private static attachGlobalNav(): void {
    // All [data-page] links
    document.querySelectorAll("[data-page]").forEach(el => {
      el.addEventListener("click", e => {
        e.preventDefault();
        Router.navigate((el as HTMLElement).dataset["page"]!);
      });
    });

    // Logout
    document.getElementById("btn-logout")?.addEventListener("click", e => {
      e.preventDefault();
      auth.clear();
      Router.navigate("login");
    });

    // Theme toggle
    document.getElementById("btn-theme")?.addEventListener("click", () => {
      const html = document.documentElement;
      const dark = html.dataset["bsTheme"] === "dark";
      html.dataset["bsTheme"] = dark ? "light" : "dark";
      const btn = document.getElementById("btn-theme")!;
      btn.textContent = dark ? "🌙" : "☀️";
      localStorage.setItem("biblioteca_theme", dark ? "light" : "dark");
    });

    // Language toggle
    document.getElementById("btn-lang")?.addEventListener("click", () => {
      i18n.toggle();
      Router.render(Router.current);
    });

    // Sync moon/sun icon
    const themeBtn = document.getElementById("btn-theme");
    if (themeBtn) {
      themeBtn.textContent =
        document.documentElement.dataset["bsTheme"] === "dark" ? "☀️" : "🌙";
    }
  }
}

function bootstrap(): void {
  i18n.init();
  auth.init();

  // Restore theme preference
  const saved = localStorage.getItem("biblioteca_theme") ?? "light";
  document.documentElement.dataset["bsTheme"] = saved;

  // Parse hash route
  const hash = window.location.hash.replace("#", "") as Page;
  const start = VALID_PAGES.includes(hash) ? hash : "catalog";
  Router.render(start);
}

window.addEventListener("hashchange", () => {
  const hash = window.location.hash.replace("#", "") as Page;
  if (VALID_PAGES.includes(hash)) Router.render(hash);
});

document.addEventListener("DOMContentLoaded", bootstrap);
