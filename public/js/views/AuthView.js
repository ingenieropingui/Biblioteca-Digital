// views/AuthView.ts – Login and Register views
import { BaseView } from "./BaseView";
import { i18n } from "../i18n";
export class LoginView extends BaseView {
    constructor() { super("app-main"); }
    render() {
        this.container.innerHTML = `
      <div class="auth-wrapper d-flex align-items-center justify-content-center min-vh-80 py-5">
        <div class="auth-card card shadow-lg border-0" style="width: 420px; max-width: 95vw;">
          <div class="card-header text-center py-4" style="background: var(--color-primary);">
            <h1 class="h3 mb-0 text-white fw-bold font-display" aria-label="Biblioteca Digital">
              📚 Biblioteca Digital
            </h1>
          </div>
          <div class="card-body p-4">
            <h2 class="h5 mb-4 text-center" data-i18n="auth.login"></h2>
            <div id="login-alert" class="alert alert-danger d-none" role="alert" aria-live="polite"></div>
            <div class="mb-3">
              <label for="login-email" class="form-label" data-i18n="auth.email"></label>
              <input type="email" id="login-email" class="form-control" autocomplete="email"
                     data-i18n-placeholder="auth.email" required aria-required="true"/>
            </div>
            <div class="mb-4">
              <label for="login-pass" class="form-label" data-i18n="auth.password"></label>
              <input type="password" id="login-pass" class="form-control" autocomplete="current-password"
                     data-i18n-placeholder="auth.password" required aria-required="true"/>
            </div>
            <button id="btn-login" class="btn btn-primary w-100 py-2 fw-semibold" type="button">
              <span data-i18n="auth.loginBtn"></span>
            </button>
          </div>
          <div class="card-footer text-center py-3 bg-transparent">
            <small class="text-muted">
              <span data-i18n="auth.noAccount"></span>
              <a href="#" id="go-register" class="ms-1 text-decoration-none fw-semibold"
                 data-i18n="auth.register" aria-label="Ir a registro"></a>
            </small>
          </div>
        </div>
      </div>`;
        i18n.applyToDOM();
    }
}
export class RegisterView extends BaseView {
    constructor() { super("app-main"); }
    render() {
        this.container.innerHTML = `
      <div class="auth-wrapper d-flex align-items-center justify-content-center min-vh-80 py-5">
        <div class="auth-card card shadow-lg border-0" style="width: 460px; max-width: 95vw;">
          <div class="card-header text-center py-4" style="background: var(--color-primary);">
            <h1 class="h3 mb-0 text-white fw-bold font-display">📚 Biblioteca Digital</h1>
          </div>
          <div class="card-body p-4">
            <h2 class="h5 mb-4 text-center" data-i18n="auth.register"></h2>
            <div id="reg-alert" class="alert alert-danger d-none" role="alert" aria-live="polite"></div>
            <div class="mb-3">
              <label for="reg-name" class="form-label" data-i18n="auth.name"></label>
              <input type="text" id="reg-name" class="form-control" autocomplete="name" required aria-required="true"/>
            </div>
            <div class="mb-3">
              <label for="reg-email" class="form-label" data-i18n="auth.email"></label>
              <input type="email" id="reg-email" class="form-control" autocomplete="email" required aria-required="true"/>
            </div>
            <div class="mb-3">
              <label for="reg-pass" class="form-label" data-i18n="auth.password"></label>
              <input type="password" id="reg-pass" class="form-control" autocomplete="new-password" required aria-required="true"/>
            </div>
            <div class="mb-4">
              <label for="reg-type" class="form-label" data-i18n="auth.type"></label>
              <select id="reg-type" class="form-select" aria-required="true">
                <option value="ESTUDIANTE" data-i18n="auth.type.student"></option>
                <option value="DOCENTE" data-i18n="auth.type.teacher"></option>
              </select>
            </div>
            <button id="btn-register" class="btn btn-primary w-100 py-2 fw-semibold" type="button">
              <span data-i18n="auth.registerBtn"></span>
            </button>
          </div>
          <div class="card-footer text-center py-3 bg-transparent">
            <small class="text-muted">
              <span data-i18n="auth.hasAccount"></span>
              <a href="#" id="go-login" class="ms-1 text-decoration-none fw-semibold"
                 data-i18n="auth.login" aria-label="Ir a login"></a>
            </small>
          </div>
        </div>
      </div>`;
        i18n.applyToDOM();
        // Apply options translation manually
        document.querySelectorAll("option[data-i18n]").forEach(el => {
            const key = el.getAttribute("data-i18n");
            el.textContent = i18n.t(key);
        });
    }
}
//# sourceMappingURL=AuthView.js.map