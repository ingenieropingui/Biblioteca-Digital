// app.ts – Application Router (MVC Controller entry point)
import { i18n } from "./i18n";
import { auth } from "./services/AuthStore";
import { NavbarView } from "./views/NavbarView";
import { AuthController } from "./controllers/AuthController";
import { LibroController } from "./controllers/LibroController";
import { PrestamoController } from "./controllers/PrestamoController";
import { MultaController, AdminController } from "./controllers/AdminController";
/** Singleton Router */
export class Router {
    static navigate(page) {
        const p = page;
        Router.currentPage = p;
        window.location.hash = `#${p}`;
        Router.render(p);
    }
    static render(page) {
        Router.navbar.render(page);
        Router.attachNavEvents();
        Router.renderPage(page);
    }
    static renderPage(page) {
        // Guard: unauthenticated access
        const protectedPages = ["my-loans", "loans", "fines", "admin"];
        if (protectedPages.includes(page) && !auth.isLoggedIn) {
            Router.navigate("login");
            return;
        }
        // Guard: role-based access
        if (page === "admin" && !auth.isStaff) {
            Router.navigate("catalog");
            return;
        }
        if (page === "loans" && !auth.isStaff) {
            Router.navigate("my-loans");
            return;
        }
        const auth_ = new AuthController();
        const libro = new LibroController();
        const prestamo = new PrestamoController();
        const multa = new MultaController();
        const admin = new AdminController();
        switch (page) {
            case "login":
                auth_.showLogin();
                break;
            case "register":
                auth_.showRegister();
                break;
            case "catalog":
                libro.showCatalog();
                break;
            case "my-loans":
                prestamo.showMisPrestamos();
                break;
            case "loans":
                prestamo.showAllPrestamos();
                break;
            case "fines":
                auth.isStaff ? multa.showAllMultas() : multa.showMultas();
                break;
            case "admin":
                admin.showAdmin();
                break;
            default: libro.showCatalog();
        }
    }
    static attachNavEvents() {
        // Nav links
        document.querySelectorAll("[data-page]").forEach(el => {
            el.addEventListener("click", (e) => {
                e.preventDefault();
                const page = el.dataset["page"];
                Router.navigate(page);
            });
        });
        // Logout
        document.getElementById("btn-logout")?.addEventListener("click", (e) => {
            e.preventDefault();
            auth.clear();
            Router.navigate("login");
        });
        // Theme toggle
        document.getElementById("btn-theme")?.addEventListener("click", () => {
            const html = document.documentElement;
            const isDark = html.dataset["bsTheme"] === "dark";
            html.dataset["bsTheme"] = isDark ? "light" : "dark";
            const btn = document.getElementById("btn-theme");
            btn.textContent = isDark ? "🌙" : "☀️";
            btn.title = isDark ? i18n.t("misc.dark") : i18n.t("misc.light");
            localStorage.setItem("biblioteca_theme", isDark ? "light" : "dark");
        });
        // Language toggle
        document.getElementById("btn-lang")?.addEventListener("click", () => {
            i18n.toggle();
            Router.render(Router.currentPage);
        });
    }
}
Router.navbar = new NavbarView();
Router.currentPage = "catalog";
/** Bootstrap the application */
function bootstrap() {
    // Init services
    i18n.init();
    auth.init();
    // Restore theme
    const savedTheme = localStorage.getItem("biblioteca_theme") ?? "light";
    document.documentElement.dataset["bsTheme"] = savedTheme;
    // Parse hash route
    const hash = window.location.hash.replace("#", "");
    const startPage = hash && isValidPage(hash) ? hash : "catalog";
    Router.render(startPage);
}
function isValidPage(p) {
    return ["catalog", "login", "register", "my-loans", "loans", "fines", "admin"].includes(p);
}
// Handle hash changes (browser back/forward)
window.addEventListener("hashchange", () => {
    const hash = window.location.hash.replace("#", "");
    if (isValidPage(hash))
        Router.render(hash);
});
// Start
document.addEventListener("DOMContentLoaded", bootstrap);
//# sourceMappingURL=app.js.map