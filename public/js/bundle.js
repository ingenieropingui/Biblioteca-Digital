"use strict";
(() => {
  // fe-tmp/i18n/es.js
  var es = {
    // Nav
    "nav.catalog": "Cat\xE1logo",
    "nav.myLoans": "Mis Pr\xE9stamos",
    "nav.fines": "Multas",
    "nav.loans": "Pr\xE9stamos",
    "nav.reports": "Reportes",
    "nav.members": "Miembros",
    "nav.logout": "Cerrar Sesi\xF3n",
    "nav.login": "Iniciar Sesi\xF3n",
    "nav.register": "Registrarse",
    "nav.profile": "Perfil",
    "nav.admin": "Administraci\xF3n",
    // Auth
    "auth.login": "Iniciar Sesi\xF3n",
    "auth.register": "Registrarse",
    "auth.email": "Correo Electr\xF3nico",
    "auth.password": "Contrase\xF1a",
    "auth.name": "Nombre Completo",
    "auth.type": "Tipo de Miembro",
    "auth.type.student": "Estudiante",
    "auth.type.teacher": "Docente",
    "auth.loginBtn": "Entrar",
    "auth.registerBtn": "Crear Cuenta",
    "auth.noAccount": "\xBFNo tienes cuenta?",
    "auth.hasAccount": "\xBFYa tienes cuenta?",
    "auth.loggingIn": "Iniciando sesi\xF3n\u2026",
    // Catalog
    "catalog.title": "Cat\xE1logo de Libros",
    "catalog.search": "Buscar libros\u2026",
    "catalog.filterAuthor": "Filtrar por autor",
    "catalog.filterGenre": "Filtrar por g\xE9nero",
    "catalog.filterISBN": "ISBN",
    "catalog.onlyAvailable": "Solo disponibles",
    "catalog.searchBtn": "Buscar",
    "catalog.clearBtn": "Limpiar",
    "catalog.noResults": "No se encontraron libros con esos criterios.",
    "catalog.loading": "Cargando cat\xE1logo\u2026",
    "catalog.page": "P\xE1gina",
    "catalog.of": "de",
    "catalog.prev": "Anterior",
    "catalog.next": "Siguiente",
    // Book
    "book.available": "Disponibles",
    "book.loaned": "Prestados",
    "book.copies": "ejemplar(es)",
    "book.genre": "G\xE9nero",
    "book.isbn": "ISBN",
    "book.author": "Autor",
    "book.synopsis": "Sinopsis",
    "book.requestLoan": "Solicitar Pr\xE9stamo",
    "book.reserve": "Reservar",
    "book.badgeNew": "Nuevo Ingreso",
    "book.badgeLast": "\xA1\xDAltimo Ejemplar!",
    "book.details": "Ver Detalles",
    "book.edit": "Editar",
    "book.delete": "Eliminar",
    "book.addBook": "Agregar Libro",
    "book.saveBook": "Guardar Libro",
    "book.title": "T\xEDtulo",
    "book.copies_field": "N\xFAmero de Ejemplares",
    "book.barcode": "C\xF3digo de Barras",
    // Loans
    "loans.title": "Mis Pr\xE9stamos",
    "loans.book": "Libro",
    "loans.status": "Estado",
    "loans.dateReq": "Fecha Solicitud",
    "loans.dateDue": "Fecha L\xEDmite",
    "loans.dateRet": "Fecha Devoluci\xF3n",
    "loans.action": "Acci\xF3n",
    "loans.noLoans": "No tienes pr\xE9stamos activos.",
    "loans.history": "Historial Completo",
    "loans.active": "Activos",
    "loans.pendingPickup": "Pendiente Retiro",
    "loans.loaned": "Prestado",
    "loans.returned": "Devuelto",
    "loans.all": "Todos",
    "loans.confirmBtn": "Confirmar Entrega",
    "loans.returnBtn": "Registrar Devoluci\xF3n",
    "loans.member": "Miembro",
    "loans.copy": "Ejemplar",
    // Fines
    "fines.title": "Mis Multas",
    "fines.amount": "Monto",
    "fines.reason": "Raz\xF3n",
    "fines.status": "Estado",
    "fines.payBtn": "Pagar Multa",
    "fines.pending": "Pendiente",
    "fines.paid": "Pagada",
    "fines.noFines": "No tienes multas pendientes.",
    "fines.blocked": "Tu cuenta est\xE1 bloqueada por multas pendientes.",
    // Admin
    "admin.popularity": "Reporte de Popularidad",
    "admin.rank": "#",
    "admin.bookTitle": "T\xEDtulo",
    "admin.loans": "Pr\xE9stamos",
    "admin.members": "Gesti\xF3n de Miembros",
    "admin.addMember": "Agregar Miembro",
    // Status
    "status.PENDIENTE_RETIRO": "Pendiente Retiro",
    "status.PRESTADO": "Prestado",
    "status.DEVUELTO": "Devuelto",
    "status.DISPONIBLE": "Disponible",
    "status.RESERVADO": "Reservado",
    "status.EN_MANTENIMIENTO": "En Mantenimiento",
    // Misc
    "misc.confirm": "\xBFEst\xE1s seguro?",
    "misc.cancel": "Cancelar",
    "misc.save": "Guardar",
    "misc.close": "Cerrar",
    "misc.loading": "Cargando\u2026",
    "misc.error": "Error",
    "misc.success": "\xC9xito",
    "misc.dark": "Modo Oscuro",
    "misc.light": "Modo Claro",
    "nav.reservas": "Reservas",
    "misc.lang": "English",
    "misc.welcome": "Bienvenido,"
  };

  // fe-tmp/i18n/en.js
  var en = {
    "nav.catalog": "Catalog",
    "nav.myLoans": "My Loans",
    "nav.fines": "Fines",
    "nav.loans": "Loans",
    "nav.reports": "Reports",
    "nav.members": "Members",
    "nav.logout": "Logout",
    "nav.login": "Login",
    "nav.register": "Register",
    "nav.profile": "Profile",
    "nav.admin": "Administration",
    "auth.login": "Login",
    "auth.register": "Create Account",
    "auth.email": "Email Address",
    "auth.password": "Password",
    "auth.name": "Full Name",
    "auth.type": "Member Type",
    "auth.type.student": "Student",
    "auth.type.teacher": "Teacher",
    "auth.loginBtn": "Sign In",
    "auth.registerBtn": "Create Account",
    "auth.noAccount": "Don't have an account?",
    "auth.hasAccount": "Already have an account?",
    "auth.loggingIn": "Signing in\u2026",
    "catalog.title": "Book Catalog",
    "catalog.search": "Search books\u2026",
    "catalog.filterAuthor": "Filter by author",
    "catalog.filterGenre": "Filter by genre",
    "catalog.filterISBN": "ISBN",
    "catalog.onlyAvailable": "Available only",
    "catalog.searchBtn": "Search",
    "catalog.clearBtn": "Clear",
    "catalog.noResults": "No books found matching those criteria.",
    "catalog.loading": "Loading catalog\u2026",
    "catalog.page": "Page",
    "catalog.of": "of",
    "catalog.prev": "Previous",
    "catalog.next": "Next",
    "book.available": "Available",
    "book.loaned": "Loaned",
    "book.copies": "copy(ies)",
    "book.genre": "Genre",
    "book.isbn": "ISBN",
    "book.author": "Author",
    "book.synopsis": "Synopsis",
    "book.requestLoan": "Request Loan",
    "book.reserve": "Reserve",
    "book.badgeNew": "New Arrival",
    "book.badgeLast": "Last Copy!",
    "book.details": "View Details",
    "book.edit": "Edit",
    "book.delete": "Delete",
    "book.addBook": "Add Book",
    "book.saveBook": "Save Book",
    "book.title": "Title",
    "book.copies_field": "Number of Copies",
    "book.barcode": "Barcode",
    "loans.title": "My Loans",
    "loans.book": "Book",
    "loans.status": "Status",
    "loans.dateReq": "Request Date",
    "loans.dateDue": "Due Date",
    "loans.dateRet": "Return Date",
    "loans.action": "Action",
    "loans.noLoans": "You have no active loans.",
    "loans.history": "Full History",
    "loans.active": "Active",
    "loans.pendingPickup": "Pending Pickup",
    "loans.loaned": "Loaned",
    "loans.returned": "Returned",
    "loans.all": "All",
    "loans.confirmBtn": "Confirm Pickup",
    "loans.returnBtn": "Register Return",
    "loans.member": "Member",
    "loans.copy": "Copy",
    "fines.title": "My Fines",
    "fines.amount": "Amount",
    "fines.reason": "Reason",
    "fines.status": "Status",
    "fines.payBtn": "Pay Fine",
    "fines.pending": "Pending",
    "fines.paid": "Paid",
    "fines.noFines": "You have no pending fines.",
    "fines.blocked": "Your account is blocked due to unpaid fines.",
    "admin.popularity": "Popularity Report",
    "admin.rank": "#",
    "admin.bookTitle": "Title",
    "admin.loans": "Loans",
    "admin.members": "Member Management",
    "admin.addMember": "Add Member",
    "status.PENDIENTE_RETIRO": "Pending Pickup",
    "status.PRESTADO": "Loaned",
    "status.DEVUELTO": "Returned",
    "status.DISPONIBLE": "Available",
    "status.RESERVADO": "Reserved",
    "status.EN_MANTENIMIENTO": "Under Maintenance",
    "misc.confirm": "Are you sure?",
    "misc.cancel": "Cancel",
    "misc.save": "Save",
    "misc.close": "Close",
    "misc.loading": "Loading\u2026",
    "misc.error": "Error",
    "misc.success": "Success",
    "misc.dark": "Dark Mode",
    "misc.light": "Light Mode",
    "nav.reservas": "Reservations",
    "misc.lang": "Espa\xF1ol",
    "misc.welcome": "Welcome,"
  };

  // fe-tmp/i18n/index.js
  var I18nService = class _I18nService {
    constructor() {
      this.lang = "es";
      this.translations = { es, en };
    }
    static getInstance() {
      if (!_I18nService.instance)
        _I18nService.instance = new _I18nService();
      return _I18nService.instance;
    }
    setLang(lang) {
      this.lang = lang;
      localStorage.setItem("biblioteca_lang", lang);
      document.documentElement.lang = lang;
      this.applyToDOM();
    }
    getLang() {
      return this.lang;
    }
    t(key) {
      return this.translations[this.lang][key] ?? key;
    }
    init() {
      const saved = localStorage.getItem("biblioteca_lang");
      if (saved && (saved === "es" || saved === "en"))
        this.lang = saved;
      document.documentElement.lang = this.lang;
    }
    toggle() {
      this.setLang(this.lang === "es" ? "en" : "es");
    }
    applyToDOM() {
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        el.textContent = this.t(key);
      });
      document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        el.placeholder = this.t(key);
      });
    }
  };
  var i18n = I18nService.getInstance();

  // fe-tmp/services/AuthStore.js
  var AuthStore = class _AuthStore {
    constructor() {
      this._user = null;
      this._token = null;
    }
    static getInstance() {
      if (!_AuthStore.instance)
        _AuthStore.instance = new _AuthStore();
      return _AuthStore.instance;
    }
    init() {
      this._token = localStorage.getItem("biblioteca_token");
      const raw = localStorage.getItem("biblioteca_user");
      this._user = raw ? JSON.parse(raw) : null;
    }
    setSession(token, user) {
      this._token = token;
      this._user = user;
      localStorage.setItem("biblioteca_token", token);
      localStorage.setItem("biblioteca_user", JSON.stringify(user));
    }
    clear() {
      this._token = null;
      this._user = null;
      localStorage.removeItem("biblioteca_token");
      localStorage.removeItem("biblioteca_user");
    }
    get user() {
      return this._user;
    }
    get token() {
      return this._token;
    }
    get isLoggedIn() {
      return !!this._token && !!this._user;
    }
    get isMiembro() {
      return this._user?.rol === "MIEMBRO";
    }
    get isBibliotecario() {
      return this._user?.rol === "BIBLIOTECARIO";
    }
    get isAdmin() {
      return this._user?.rol === "ADMIN";
    }
    get isStaff() {
      return this.isBibliotecario || this.isAdmin;
    }
  };
  var auth = AuthStore.getInstance();

  // fe-tmp/views/NavbarView.js
  var NavbarView = class {
    render(activePage) {
      const navbar = document.getElementById("app-navbar");
      const user = auth.user;
      navbar.innerHTML = `
      <nav class="navbar navbar-expand-lg navbar-dark sticky-top"
           style="background: var(--color-primary);"
           role="navigation" aria-label="Navegaci\xF3n principal">
        <div class="container-fluid px-3">

          <!-- Brand -->
          <a class="navbar-brand fw-bold font-display d-flex align-items-center gap-2"
             href="#" data-page="catalog" aria-label="Biblioteca Digital \u2013 Inicio">
            <span aria-hidden="true">\u{1F4DA}</span>
            <span class="d-none d-sm-inline">Biblioteca Digital</span>
          </a>

          <!-- Mobile toggler -->
          <button class="navbar-toggler" type="button"
                  data-bs-toggle="collapse" data-bs-target="#nav-collapse"
                  aria-controls="nav-collapse" aria-expanded="false"
                  aria-label="Alternar navegaci\xF3n">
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
                      type="button" aria-label="Cambiar tema" title="Cambiar tema">\u{1F319}</button>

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
      const btn = document.getElementById("btn-theme");
      if (btn)
        btn.textContent = document.documentElement.dataset["bsTheme"] === "dark" ? "\u2600\uFE0F" : "\u{1F319}";
    }
    buildNavLinks(active) {
      const rol = auth.user?.rol;
      let items = this.link("catalog", active, "\u{1F50D}", "nav.catalog");
      if (!auth.user)
        return items;
      if (rol === "MIEMBRO") {
        items += this.link("my-loans", active, "\u{1F4CB}", "nav.myLoans");
        items += this.link("reservas", active, "\u{1F4CC}", "nav.reservas");
        items += this.link("fines", active, "\u{1F4B0}", "nav.fines");
      }
      if (rol === "BIBLIOTECARIO" || rol === "ADMIN") {
        items += this.link("loans", active, "\u{1F4CB}", "nav.loans");
        items += this.link("fines", active, "\u{1F4B0}", "nav.fines");
        items += this.link("admin", active, "\u2699\uFE0F", "nav.admin");
      }
      return items;
    }
    link(page, active, icon, key) {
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
    buildGuestMenu(active) {
      return `
      <a class="btn btn-sm btn-outline-light${active === "login" ? " active" : ""}"
         href="#" data-page="login" aria-label="Iniciar sesi\xF3n">
        <span data-i18n="nav.login"></span>
      </a>
      <a class="btn btn-sm btn-light${active === "register" ? " active" : ""}"
         href="#" data-page="register" aria-label="Registrarse">
        <span data-i18n="nav.register"></span>
      </a>`;
    }
    buildUserMenu(user, active) {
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

      <!-- LOGOUT \u2013 always visible, no dropdown needed -->
      <button id="btn-logout"
              class="btn btn-sm btn-danger fw-semibold"
              type="button"
              aria-label="${i18n.t("nav.logout")}">
        \u{1F6AA} <span class="d-none d-md-inline" data-i18n="nav.logout"></span>
      </button>`;
    }
    esc(s) {
      return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
  };

  // fe-tmp/views/BaseView.js
  var BaseView = class {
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
        <span aria-hidden="true">\u26A0\uFE0F</span>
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
        return "\u2014";
      return new Date(iso).toLocaleDateString(i18n.getLang() === "es" ? "es-CO" : "en-US", {
        year: "numeric",
        month: "short",
        day: "numeric"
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
        PAGADA: "success"
      };
      const color = map[estado] ?? "secondary";
      return `<span class="badge bg-${color}">${i18n.t("status." + estado) || estado}</span>`;
    }
  };

  // fe-tmp/views/AuthView.js
  var LoginView = class extends BaseView {
    constructor() {
      super("app-main");
    }
    render() {
      this.container.innerHTML = `
      <div class="auth-wrapper d-flex align-items-center justify-content-center min-vh-80 py-5">
        <div class="auth-card card shadow-lg border-0" style="width: 420px; max-width: 95vw;">
          <div class="card-header text-center py-4" style="background: var(--color-primary);">
            <h1 class="h3 mb-0 text-white fw-bold font-display" aria-label="Biblioteca Digital">
              \u{1F4DA} Biblioteca Digital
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
  };
  var RegisterView = class extends BaseView {
    constructor() {
      super("app-main");
    }
    render() {
      this.container.innerHTML = `
      <div class="auth-wrapper d-flex align-items-center justify-content-center min-vh-80 py-5">
        <div class="auth-card card shadow-lg border-0" style="width: 460px; max-width: 95vw;">
          <div class="card-header text-center py-4" style="background: var(--color-primary);">
            <h1 class="h3 mb-0 text-white fw-bold font-display">\u{1F4DA} Biblioteca Digital</h1>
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
      document.querySelectorAll("option[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        el.textContent = i18n.t(key);
      });
    }
  };

  // fe-tmp/services/ApiService.js
  var API_BASE = "";
  var ApiService = class _ApiService {
    static getInstance() {
      if (!_ApiService.instance)
        _ApiService.instance = new _ApiService();
      return _ApiService.instance;
    }
    getToken() {
      return localStorage.getItem("biblioteca_token");
    }
    headers() {
      const h = { "Content-Type": "application/json" };
      const t = this.getToken();
      if (t)
        h["Authorization"] = `Bearer ${t}`;
      return h;
    }
    async request(method, path, body) {
      const res = await fetch(`${API_BASE}${path}`, {
        method,
        headers: this.headers(),
        body: body !== void 0 ? JSON.stringify(body) : void 0
      });
      const data = await res.json();
      if (!res.ok)
        throw new Error(data.error ?? `HTTP ${res.status}`);
      return data;
    }
    // ── Auth ──────────────────────────────────────────────────────────────
    login(email, password) {
      return this.request("POST", "/auth/login", { email, password });
    }
    // ── Libros ───────────────────────────────────────────────────────────
    getLibros(params = {}) {
      const qs = Object.entries(params).filter(([, v]) => v !== void 0 && v !== "" && v !== false).map(([k, v]) => `${k}=${encodeURIComponent(String(v))}`).join("&");
      return this.request("GET", `/libros${qs ? "?" + qs : ""}`);
    }
    getLibro(id) {
      return this.request("GET", `/libros/${id}`);
    }
    createLibro(data) {
      return this.request("POST", "/libros", data);
    }
    updateLibro(id, data) {
      return this.request("PUT", `/libros/${id}`, data);
    }
    deleteLibro(id) {
      return this.request("DELETE", `/libros/${id}`);
    }
    // ── Préstamos ─────────────────────────────────────────────────────────
    getPrestamos(page = 1, limit = 50) {
      return this.request("GET", `/prestamos?page=${page}&limit=${limit}`);
    }
    /** Miembro solicita préstamo – solo necesita ejemplarId */
    createPrestamo(miembroId, ejemplarId) {
      return this.request("POST", "/prestamos", { miembroId, ejemplarId });
    }
    confirmarPrestamo(id) {
      return this.request("PATCH", `/prestamos/${id}/confirmar`);
    }
    devolverPrestamo(id) {
      return this.request("PATCH", `/prestamos/${id}/devolucion`);
    }
    getMiembroPrestamos(miembroId) {
      return this.request("GET", `/miembros/${miembroId}/prestamos`);
    }
    // ── Reservas ──────────────────────────────────────────────────────────
    createReserva(miembroId, libroId) {
      return this.request("POST", "/reservas", { miembroId, libroId });
    }
    getMiembroReservas(miembroId) {
      return this.request("GET", `/miembros/${miembroId}/reservas`);
    }
    cancelarReserva(id) {
      return this.request("DELETE", `/reservas/${id}`);
    }
    // ── Miembros ──────────────────────────────────────────────────────────
    getMiembros() {
      return this.request("GET", "/miembros");
    }
    getMiembro(id) {
      return this.request("GET", `/miembros/${id}`);
    }
    createMiembro(data) {
      return this.request("POST", "/miembros", data);
    }
    // ── Multas ────────────────────────────────────────────────────────────
    getMiembroMultas(miembroId) {
      return this.request("GET", `/miembros/${miembroId}/multas`);
    }
    getAllMultas() {
      return this.request("GET", "/multas");
    }
    pagarMulta(id) {
      return this.request("PATCH", `/multas/${id}/pagar`);
    }
    // ── Reportes ──────────────────────────────────────────────────────────
    getReportePopularidad() {
      return this.request("GET", "/reportes/popularidad");
    }
  };
  var api = ApiService.getInstance();

  // fe-tmp/controllers/AuthController.js
  var AuthController = class {
    constructor() {
      this.loginView = new LoginView();
      this.registerView = new RegisterView();
    }
    showLogin() {
      this.loginView.render();
      const btnLogin = document.getElementById("btn-login");
      const goReg = document.getElementById("go-register");
      const alert = document.getElementById("login-alert");
      const doLogin = async () => {
        const email = document.getElementById("login-email").value.trim();
        const pass = document.getElementById("login-pass").value;
        if (!email || !pass) {
          this.showAlert(alert, "Email y contrase\xF1a son requeridos");
          return;
        }
        btnLogin.setAttribute("disabled", "true");
        btnLogin.textContent = "\u2026";
        try {
          const res = await api.login(email, pass);
          auth.setSession(res.token, res.usuario);
          Router.navigate("catalog");
        } catch (e) {
          const msg = e instanceof Error ? e.message : "Error al iniciar sesi\xF3n";
          this.showAlert(alert, msg);
          btnLogin.removeAttribute("disabled");
          btnLogin.textContent = "Entrar";
        }
      };
      btnLogin.addEventListener("click", doLogin);
      document.getElementById("login-pass").addEventListener("keydown", (e) => {
        if (e.key === "Enter")
          doLogin();
      });
      goReg.addEventListener("click", (e) => {
        e.preventDefault();
        Router.navigate("register");
      });
    }
    showRegister() {
      this.registerView.render();
      const btn = document.getElementById("btn-register");
      const alert = document.getElementById("reg-alert");
      btn.addEventListener("click", async () => {
        const nombre = document.getElementById("reg-name").value.trim();
        const email = document.getElementById("reg-email").value.trim();
        const password = document.getElementById("reg-pass").value;
        const tipo = document.getElementById("reg-type").value;
        if (!nombre || !email || !password) {
          this.showAlert(alert, "Todos los campos son requeridos");
          return;
        }
        btn.setAttribute("disabled", "true");
        try {
          await api.createMiembro({ nombre, email, password, tipo });
          const res = await api.login(email, password);
          auth.setSession(res.token, res.usuario);
          Router.navigate("catalog");
        } catch (e) {
          const msg = e instanceof Error ? e.message : "Error al registrarse";
          this.showAlert(alert, msg);
          btn.removeAttribute("disabled");
        }
      });
      document.getElementById("go-login").addEventListener("click", (e) => {
        e.preventDefault();
        Router.navigate("login");
      });
    }
    showAlert(el, msg) {
      el.textContent = msg;
      el.classList.remove("d-none");
    }
  };

  // fe-tmp/decorators/LibroDecorator.js
  var LibroCardBase = class {
    render(libro) {
      const avail = libro.disponibles;
      const availClass = avail === 0 ? "text-danger" : avail === 1 ? "text-warning" : "text-success";
      return `
      <div class="libro-card card h-100 shadow-sm" data-id="${libro.id}" role="article" tabindex="0"
           aria-label="${libro.titulo} by ${libro.autor}">
        <div class="card-badge-container"></div>
        <div class="card-body d-flex flex-column p-3">
          <div class="libro-cover mb-3" aria-hidden="true">
            <span class="libro-icon">${this.genreIcon(libro.genero)}</span>
            <span class="libro-genre-label">${libro.genero}</span>
          </div>
          <h5 class="card-title libro-titulo">${this.esc(libro.titulo)}</h5>
          <p class="card-text text-muted libro-autor"><em>${this.esc(libro.autor)}</em></p>
          <p class="card-text small mb-1"><strong>${i18n.t("book.isbn")}:</strong> ${this.esc(libro.isbn)}</p>
          <p class="card-text small mb-2 ${availClass}">
            <strong>${i18n.t("book.available")}:</strong> ${avail} ${i18n.t("book.copies")}
          </p>
          <p class="card-text small libro-sinopsis flex-grow-1">${this.esc(libro.sinopsis.substring(0, 100))}${libro.sinopsis.length > 100 ? "\u2026" : ""}</p>
          <div class="libro-actions mt-3 d-flex gap-2 flex-wrap" role="group" aria-label="Acciones del libro">
            <button class="btn btn-primary btn-sm btn-details flex-grow-1" data-id="${libro.id}"
                    aria-label="${i18n.t("book.details")} ${libro.titulo}">
              ${i18n.t("book.details")}
            </button>
          </div>
        </div>
      </div>`;
    }
    getBadges(_libro) {
      return [];
    }
    genreIcon(genero) {
      const icons = {
        FICCION: "\u{1F4DA}",
        TECNOLOGIA: "\u{1F4BB}",
        CLASICO: "\u{1F3DB}\uFE0F",
        CIENCIA: "\u{1F52C}",
        HISTORIA: "\u{1F4DC}",
        ARTE: "\u{1F3A8}",
        FILOSOFIA: "\u{1F9E0}",
        GENERAL: "\u{1F4D6}"
      };
      return icons[genero] ?? "\u{1F4D6}";
    }
    esc(s) {
      return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
  };
  var LibroDecorator = class {
    constructor(wrapped) {
      this.wrapped = wrapped;
    }
    render(libro) {
      return this.wrapped.render(libro);
    }
    getBadges(libro) {
      return this.wrapped.getBadges(libro);
    }
  };
  var NuevoIngresoDecorator = class extends LibroDecorator {
    getBadges(libro) {
      const badges = this.wrapped.getBadges(libro);
      const isNew = libro.ejemplares.some((ej) => {
        if (!ej.fechaIngreso)
          return false;
        const dias = (Date.now() - new Date(ej.fechaIngreso).getTime()) / (1e3 * 60 * 60 * 24);
        return dias <= 30;
      });
      if (isNew)
        badges.push(`<span class="badge bg-success libro-badge badge-new" aria-label="${i18n.t("book.badgeNew")}">${i18n.t("book.badgeNew")}</span>`);
      return badges;
    }
  };
  var UltimoEjemplarDecorator = class extends LibroDecorator {
    getBadges(libro) {
      const badges = this.wrapped.getBadges(libro);
      if (libro.disponibles === 1) {
        badges.push(`<span class="badge bg-warning text-dark libro-badge badge-last" aria-label="${i18n.t("book.badgeLast")}">${i18n.t("book.badgeLast")}</span>`);
      }
      return badges;
    }
  };
  var RoleActionsDecorator = class extends LibroDecorator {
    constructor(wrapped, rol, miembroId) {
      super(wrapped);
      this.rol = rol;
      this.miembroId = miembroId;
    }
    render(libro) {
      let html = this.wrapped.render(libro);
      const actions = this.buildActions(libro);
      if (actions) {
        html = html.replace(/<\/div>\s*<\/div>\s*<\/div>$/, `${actions}</div></div></div>`);
      }
      return html;
    }
    buildActions(libro) {
      if (!this.rol)
        return "";
      if (this.rol === "MIEMBRO") {
        return libro.disponibles > 0 ? `<button class="btn btn-success btn-sm btn-loan flex-grow-1" data-id="${libro.id}" data-titulo="${libro.titulo}"
              aria-label="${i18n.t("book.requestLoan")} ${libro.titulo}">${i18n.t("book.requestLoan")}</button>` : `<button class="btn btn-outline-secondary btn-sm btn-reserve flex-grow-1" data-id="${libro.id}"
              aria-label="${i18n.t("book.reserve")} ${libro.titulo}">${i18n.t("book.reserve")}</button>`;
      }
      if (this.rol === "BIBLIOTECARIO" || this.rol === "ADMIN") {
        return `
        <button class="btn btn-warning btn-sm btn-edit" data-id="${libro.id}" aria-label="${i18n.t("book.edit")}">${i18n.t("book.edit")}</button>
        <button class="btn btn-danger btn-sm btn-delete" data-id="${libro.id}" aria-label="${i18n.t("book.delete")}">${i18n.t("book.delete")}</button>`;
      }
      return "";
    }
  };
  function buildLibroCard(rol, miembroId) {
    let card = new LibroCardBase();
    card = new NuevoIngresoDecorator(card);
    card = new UltimoEjemplarDecorator(card);
    card = new RoleActionsDecorator(card, rol, miembroId);
    return card;
  }

  // fe-tmp/views/CatalogoView.js
  var GENEROS = ["FICCION", "TECNOLOGIA", "CLASICO", "CIENCIA", "HISTORIA", "ARTE", "FILOSOFIA", "GENERAL"];
  var CatalogoView = class extends BaseView {
    constructor() {
      super("app-main");
    }
    render() {
      const rol = auth.user?.rol ?? null;
      const canAdd = rol === "BIBLIOTECARIO" || rol === "ADMIN";
      this.container.innerHTML = `
      <section class="catalogo-section py-4" aria-labelledby="catalogo-heading">
        <div class="container-fluid px-4">

          <!-- Header -->
          <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
            <h2 id="catalogo-heading" class="h3 mb-0 font-display" data-i18n="catalog.title"></h2>
            ${canAdd ? `<button id="btn-add-book" class="btn btn-success fw-semibold">
                   \uFF0B <span data-i18n="book.addBook"></span>
                 </button>` : ""}
          </div>

          <!-- Search -->
          <div class="search-panel card shadow-sm mb-4" role="search">
            <div class="card-body">
              <div class="row g-2 align-items-end">
                <div class="col-12 col-md-3">
                  <label for="q-titulo" class="form-label small fw-semibold">T\xEDtulo</label>
                  <input type="search" id="q-titulo" class="form-control"
                         placeholder="Buscar por t\xEDtulo\u2026"/>
                </div>
                <div class="col-6 col-md-2">
                  <label for="q-autor" class="form-label small fw-semibold">Autor</label>
                  <input type="text" id="q-autor" class="form-control" placeholder="Autor\u2026"/>
                </div>
                <div class="col-6 col-md-2">
                  <label for="q-genero" class="form-label small fw-semibold">G\xE9nero</label>
                  <select id="q-genero" class="form-select">
                    <option value="">-- Todos --</option>
                    ${GENEROS.map((g) => `<option value="${g}">${g}</option>`).join("")}
                  </select>
                </div>
                <div class="col-6 col-md-2">
                  <label for="q-isbn" class="form-label small fw-semibold">ISBN</label>
                  <input type="text" id="q-isbn" class="form-control" placeholder="ISBN\u2026"/>
                </div>
                <div class="col-6 col-md-2 d-flex flex-column justify-content-end">
                  <div class="form-check mb-2">
                    <input type="checkbox" id="q-disponible" class="form-check-input"/>
                    <label for="q-disponible" class="form-check-label small">Solo disponibles</label>
                  </div>
                </div>
              </div>
              <div class="d-flex gap-2 mt-3">
                <button id="btn-search" class="btn btn-primary px-4">
                  \u{1F50D} Buscar
                </button>
                <button id="btn-clear" class="btn btn-outline-secondary">
                  \u2716 Limpiar
                </button>
              </div>
            </div>
          </div>

          <!-- Results grid -->
          <div id="libros-results" aria-live="polite"></div>

          <!-- Pagination -->
          <nav id="pagination-wrapper" class="mt-4 d-none" aria-label="Paginaci\xF3n">
            <div class="d-flex justify-content-center align-items-center gap-3 flex-wrap">
              <button id="btn-prev" class="btn btn-outline-primary">\u2190 Anterior</button>
              <span id="pagination-info" class="text-muted small"></span>
              <button id="btn-next" class="btn btn-outline-primary">Siguiente \u2192</button>
            </div>
          </nav>
        </div>
      </section>

      <!-- \u2500\u2500 Book Detail Modal \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->
      <div class="modal fade" id="libro-modal" tabindex="-1"
           aria-labelledby="libro-modal-title" aria-modal="true" role="dialog">
        <div class="modal-dialog modal-lg modal-dialog-scrollable">
          <div class="modal-content">
            <div class="modal-header" style="background:var(--color-primary)">
              <h5 class="modal-title text-white font-display" id="libro-modal-title">Detalles</h5>
              <button type="button" class="btn-close btn-close-white"
                      data-bs-dismiss="modal" aria-label="Cerrar"></button>
            </div>
            <div class="modal-body" id="libro-modal-body">
              <div class="text-center py-4">
                <div class="spinner-border text-primary" role="status"></div>
              </div>
            </div>
            <div class="modal-footer" id="libro-modal-footer">
              <button type="button" class="btn btn-secondary"
                      data-bs-dismiss="modal">Cerrar</button>
            </div>
          </div>
        </div>
      </div>

      <!-- \u2500\u2500 Add / Edit Book Modal \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->
      <div class="modal fade" id="book-form-modal" tabindex="-1"
           aria-labelledby="book-form-title" aria-modal="true" role="dialog">
        <div class="modal-dialog modal-lg">
          <div class="modal-content">
            <div class="modal-header" style="background:var(--color-primary)">
              <h5 class="modal-title text-white font-display" id="book-form-title">Libro</h5>
              <button type="button" class="btn-close btn-close-white"
                      data-bs-dismiss="modal" aria-label="Cerrar"></button>
            </div>
            <div class="modal-body">
              <div id="book-form-alert" class="alert alert-danger d-none"
                   role="alert" aria-live="polite"></div>
              <div class="row g-3">
                <div class="col-md-8">
                  <label for="bf-titulo" class="form-label fw-semibold">
                    T\xEDtulo <span class="text-danger">*</span>
                  </label>
                  <input type="text" id="bf-titulo" class="form-control"
                         placeholder="T\xEDtulo del libro" required/>
                </div>
                <div class="col-md-4">
                  <label for="bf-isbn" class="form-label fw-semibold">
                    ISBN <span class="text-danger">*</span>
                  </label>
                  <input type="text" id="bf-isbn" class="form-control"
                         placeholder="978-x-xx-xxxxxx-x" required/>
                </div>
                <div class="col-md-6">
                  <label for="bf-autor" class="form-label fw-semibold">
                    Autor <span class="text-danger">*</span>
                  </label>
                  <input type="text" id="bf-autor" class="form-control"
                         placeholder="Nombre del autor" required/>
                </div>
                <div class="col-md-3">
                  <label for="bf-genero" class="form-label fw-semibold">G\xE9nero</label>
                  <select id="bf-genero" class="form-select">
                    ${GENEROS.map((g) => `<option value="${g}">${g}</option>`).join("")}
                  </select>
                </div>
                <div class="col-md-3">
                  <label for="bf-copias" class="form-label fw-semibold">
                    Ejemplares
                  </label>
                  <input type="number" id="bf-copias" class="form-control"
                         value="1" min="1" max="99"/>
                  <small class="text-muted">Solo al crear</small>
                </div>
                <div class="col-12">
                  <label for="bf-sinopsis" class="form-label fw-semibold">Sinopsis</label>
                  <textarea id="bf-sinopsis" class="form-control" rows="3"
                            placeholder="Descripci\xF3n del libro\u2026"></textarea>
                </div>
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary"
                      data-bs-dismiss="modal">Cancelar</button>
              <button type="button" id="btn-save-book" class="btn btn-primary fw-semibold">
                \u{1F4BE} Guardar
              </button>
            </div>
          </div>
        </div>
      </div>`;
      i18n.applyToDOM();
    }
    // ── Render book grid ─────────────────────────────────────────
    renderBooks(libros, total, page, pages) {
      const container = document.getElementById("libros-results");
      const paginationWrap = document.getElementById("pagination-wrapper");
      const paginationInfo = document.getElementById("pagination-info");
      const btnPrev = document.getElementById("btn-prev");
      const btnNext = document.getElementById("btn-next");
      if (libros.length === 0) {
        container.innerHTML = `
        <div class="text-center py-5 text-muted" role="status">
          <div style="font-size:3rem" aria-hidden="true">\u{1F4ED}</div>
          <p class="mt-2">No se encontraron libros con esos criterios.</p>
        </div>`;
        paginationWrap.classList.add("d-none");
        return;
      }
      const rol = auth.user?.rol ?? null;
      const builder = buildLibroCard(rol, auth.user?.id ?? null);
      const grid = document.createElement("div");
      grid.className = "row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-xl-4 g-3";
      grid.setAttribute("role", "list");
      libros.forEach((libro) => {
        const col = document.createElement("div");
        col.className = "col";
        col.setAttribute("role", "listitem");
        col.innerHTML = builder.render(libro);
        const bc = col.querySelector(".card-badge-container");
        if (bc)
          bc.innerHTML = builder.getBadges(libro).join(" ");
        grid.appendChild(col);
      });
      container.innerHTML = "";
      container.appendChild(grid);
      if (pages > 1) {
        paginationWrap.classList.remove("d-none");
        paginationInfo.textContent = `P\xE1gina ${page} de ${pages} \xB7 ${total} libro${total !== 1 ? "s" : ""}`;
        btnPrev.disabled = page <= 1;
        btnNext.disabled = page >= pages;
      } else {
        paginationWrap.classList.add("d-none");
      }
    }
    // ── Render book detail inside modal ──────────────────────────
    renderBookDetail(libro) {
      const title = document.getElementById("libro-modal-title");
      const body = document.getElementById("libro-modal-body");
      const footer = document.getElementById("libro-modal-footer");
      const rol = auth.user?.rol ?? null;
      const disp = libro.disponibles ?? libro.copiasDisponibles ?? 0;
      title.textContent = libro.titulo;
      body.innerHTML = `
      <div class="row g-4">
        <!-- Cover column -->
        <div class="col-md-4 text-center">
          <div class="libro-cover-large mb-3" aria-hidden="true">
            <span style="font-size:5rem">${this.genreIcon(libro.genero)}</span>
          </div>
          <span class="badge fs-6 px-3 py-2" style="background:var(--color-accent)">
            ${this.esc(libro.genero)}
          </span>
        </div>
        <!-- Info column -->
        <div class="col-md-8">
          <dl class="row g-2 mb-0">
            <dt class="col-4 text-muted small">Autor</dt>
            <dd class="col-8 mb-0 fw-semibold">${this.esc(libro.autor)}</dd>
            <dt class="col-4 text-muted small">ISBN</dt>
            <dd class="col-8 mb-0"><code>${this.esc(libro.isbn)}</code></dd>
            <dt class="col-4 text-muted small">Disponibles</dt>
            <dd class="col-8 mb-0">
              <strong class="${disp > 0 ? "text-success" : "text-danger"}">
                ${disp}
              </strong>
              <span class="text-muted">/ ${libro.ejemplares?.length ?? 0} ejemplar(es)</span>
            </dd>
          </dl>
          <hr/>
          <h6 class="fw-bold">Sinopsis</h6>
          <p class="text-muted">${this.esc(libro.sinopsis || "Sin sinopsis disponible.")}</p>

          ${libro.ejemplares?.length ? `<h6 class="fw-bold mt-3">Ejemplares</h6>
               <ul class="list-group list-group-flush small">
                 ${libro.ejemplares.map((ej) => `
                   <li class="list-group-item d-flex justify-content-between align-items-center py-2">
                     <span>\u{1F4CB} <code>${this.esc(ej.codigoBarras)}</code></span>
                     ${this.statusBadge(ej.estado)}
                   </li>`).join("")}
               </ul>` : ""}
        </div>
      </div>`;
      const parts = [
        `<button type="button" class="btn btn-secondary"
               data-bs-dismiss="modal">Cerrar</button>`
      ];
      if (rol === "MIEMBRO") {
        if (disp > 0) {
          const avail = libro.ejemplares?.find((e) => e.estado === "DISPONIBLE");
          if (avail) {
            parts.push(`
            <button type="button" id="modal-btn-loan"
                    class="btn btn-success fw-semibold"
                    data-ejemplar="${avail.id}"
                    data-titulo="${this.esc(libro.titulo)}">
              \u{1F4DA} Solicitar Pr\xE9stamo
            </button>`);
          }
        } else {
          parts.push(`
          <button type="button" id="modal-btn-reserve"
                  class="btn btn-warning fw-semibold text-dark"
                  data-libro="${libro.id}"
                  data-titulo="${this.esc(libro.titulo)}">
            \u{1F4CC} Reservar (sin stock)
          </button>`);
        }
      }
      if (rol === "BIBLIOTECARIO" || rol === "ADMIN") {
        parts.push(`
        <button type="button" id="modal-btn-edit"
                class="btn btn-outline-primary fw-semibold"
                data-id="${libro.id}">
          \u270F\uFE0F Editar libro
        </button>`);
      }
      footer.innerHTML = parts.join("\n");
    }
    // ── Fill edit form ───────────────────────────────────────────
    fillEditForm(libro, isNew) {
      const titleEl = document.getElementById("book-form-title");
      titleEl.textContent = isNew ? "\u2795 Agregar Libro" : "\u270F\uFE0F Editar Libro";
      document.getElementById("bf-titulo").value = isNew ? "" : libro.titulo;
      document.getElementById("bf-isbn").value = isNew ? "" : libro.isbn;
      document.getElementById("bf-autor").value = isNew ? "" : libro.autor;
      document.getElementById("bf-genero").value = isNew ? "GENERAL" : libro.genero;
      document.getElementById("bf-sinopsis").value = isNew ? "" : libro.sinopsis;
      document.getElementById("bf-copias").value = "1";
      const copiasRow = document.getElementById("bf-copias").closest(".col-md-3");
      if (copiasRow)
        copiasRow.style.display = isNew ? "" : "none";
      const alertEl = document.getElementById("book-form-alert");
      alertEl.classList.add("d-none");
      alertEl.textContent = "";
    }
    genreIcon(genero) {
      const m = {
        FICCION: "\u{1F4DA}",
        TECNOLOGIA: "\u{1F4BB}",
        CLASICO: "\u{1F3DB}\uFE0F",
        CIENCIA: "\u{1F52C}",
        HISTORIA: "\u{1F4DC}",
        ARTE: "\u{1F3A8}",
        FILOSOFIA: "\u{1F9E0}",
        GENERAL: "\u{1F4D6}"
      };
      return m[genero] ?? "\u{1F4D6}";
    }
  };

  // fe-tmp/controllers/LibroController.js
  var LibroController = class {
    constructor() {
      this.view = new CatalogoView();
      this.currentPage = 1;
      this.filter = {};
      this.editingId = null;
    }
    showCatalog() {
      this.view.render();
      this.bindSearch();
      this.bindPagination();
      document.getElementById("btn-add-book")?.addEventListener("click", () => this.openBookForm(null));
      document.getElementById("libros-results").addEventListener("click", (e) => this.onGridClick(e));
      document.getElementById("libro-modal").addEventListener("click", (e) => this.onDetailModalClick(e));
      document.getElementById("btn-save-book").addEventListener("click", () => this.saveBook());
      this.loadBooks();
    }
    // ── Data loading ─────────────────────────────────────────────
    async loadBooks() {
      const results = document.getElementById("libros-results");
      if (results) {
        results.innerHTML = `<div class="text-center py-5">
           <div class="spinner-border text-primary" role="status">
             <span class="visually-hidden">Cargando\u2026</span>
           </div>
         </div>`;
      }
      try {
        const res = await api.getLibros({
          ...this.filter,
          page: this.currentPage,
          limit: 12
        });
        this.view.renderBooks(res.data, res.total, res.page, res.pages);
      } catch (e) {
        this.view.showError(e instanceof Error ? e.message : "Error al cargar libros");
      }
    }
    // ── Search bindings ──────────────────────────────────────────
    bindSearch() {
      const searchBtn = document.getElementById("btn-search");
      const clearBtn = document.getElementById("btn-clear");
      searchBtn.addEventListener("click", () => this.doSearch());
      clearBtn.addEventListener("click", () => this.clearSearch());
      ["q-titulo", "q-autor", "q-isbn"].forEach((id) => {
        document.getElementById(id)?.addEventListener("keydown", (e) => {
          if (e.key === "Enter")
            this.doSearch();
        });
      });
    }
    doSearch() {
      const titulo = document.getElementById("q-titulo").value.trim();
      const autor = document.getElementById("q-autor").value.trim();
      const genero = document.getElementById("q-genero").value;
      const isbn = document.getElementById("q-isbn").value.trim();
      const disponible = document.getElementById("q-disponible").checked;
      this.filter = {
        ...titulo ? { titulo } : {},
        ...autor ? { autor } : {},
        ...genero ? { genero } : {},
        ...isbn ? { isbn } : {},
        ...disponible ? { disponible: true } : {}
      };
      this.currentPage = 1;
      this.loadBooks();
    }
    clearSearch() {
      document.getElementById("q-titulo").value = "";
      document.getElementById("q-autor").value = "";
      document.getElementById("q-genero").value = "";
      document.getElementById("q-isbn").value = "";
      document.getElementById("q-disponible").checked = false;
      this.filter = {};
      this.currentPage = 1;
      this.loadBooks();
    }
    // ── Pagination ───────────────────────────────────────────────
    bindPagination() {
      document.getElementById("btn-prev").addEventListener("click", () => {
        if (this.currentPage > 1) {
          this.currentPage--;
          this.loadBooks();
        }
      });
      document.getElementById("btn-next").addEventListener("click", () => {
        this.currentPage++;
        this.loadBooks();
      });
    }
    // ── Grid click delegation ────────────────────────────────────
    onGridClick(e) {
      const btn = e.target.closest("button");
      if (!btn)
        return;
      const id = btn.dataset["id"] ?? "";
      const titulo = btn.dataset["titulo"] ?? "";
      if (btn.classList.contains("btn-details"))
        this.showDetail(id);
      else if (btn.classList.contains("btn-loan"))
        this.requestLoan(id, titulo);
      else if (btn.classList.contains("btn-reserve"))
        this.requestReserve(id, titulo);
      else if (btn.classList.contains("btn-edit"))
        this.openBookForm(id);
      else if (btn.classList.contains("btn-delete"))
        this.deleteBook(id);
    }
    // ── Detail modal delegation ──────────────────────────────────
    onDetailModalClick(e) {
      const btn = e.target.closest("button");
      if (!btn)
        return;
      if (btn.id === "modal-btn-loan") {
        const ejemplarId = btn.dataset["ejemplar"];
        const titulo = btn.dataset["titulo"] ?? "";
        this.performLoan(ejemplarId, titulo);
        const modalEl = document.getElementById("libro-modal");
        window.bootstrap.Modal.getInstance(modalEl)?.hide();
      }
      if (btn.id === "modal-btn-reserve") {
        const libroId = btn.dataset["libro"];
        const titulo = btn.dataset["titulo"] ?? "";
        this.performReserve(libroId, titulo);
        const modalEl = document.getElementById("libro-modal");
        window.bootstrap.Modal.getInstance(modalEl)?.hide();
      }
      if (btn.id === "modal-btn-edit") {
        const id = btn.dataset["id"];
        const modalEl = document.getElementById("libro-modal");
        const instance = window.bootstrap.Modal.getInstance(modalEl);
        if (instance) {
          modalEl.addEventListener("hidden.bs.modal", () => this.openBookForm(id), { once: true });
          instance.hide();
        } else {
          this.openBookForm(id);
        }
      }
    }
    // ── Show detail modal ────────────────────────────────────────
    async showDetail(id) {
      if (!id)
        return;
      const modalEl = document.getElementById("libro-modal");
      const modal = window.bootstrap.Modal.getOrCreateInstance(modalEl);
      modal.show();
      try {
        const libro = await api.getLibro(id);
        this.view.renderBookDetail(libro);
      } catch (e) {
        const body = document.getElementById("libro-modal-body");
        body.innerHTML = `<div class="alert alert-danger">
        Error al cargar detalles: ${e instanceof Error ? e.message : "Error"}
      </div>`;
      }
    }
    // ── Loan ─────────────────────────────────────────────────────
    async requestLoan(libroId, titulo) {
      if (!auth.isLoggedIn) {
        Router.navigate("login");
        return;
      }
      try {
        const libro = await api.getLibro(libroId);
        const avail = libro.ejemplares.find((ej) => ej.estado === "DISPONIBLE");
        if (!avail) {
          this.view.showToast("Sin ejemplares disponibles. Us\xE1 el bot\xF3n 'Ver Detalles' para reservar.", "warning");
          return;
        }
        await this.performLoan(avail.id, titulo);
      } catch (e) {
        this.view.showToast(e instanceof Error ? e.message : "Error", "danger");
      }
    }
    async performLoan(ejemplarId, titulo) {
      if (!auth.user) {
        Router.navigate("login");
        return;
      }
      try {
        await api.createPrestamo(auth.user.id, ejemplarId);
        this.view.showToast(`\u2705 Pr\xE9stamo de "${titulo}" solicitado.
Retir\xE1 el libro con el bibliotecario.`, "success");
        this.loadBooks();
      } catch (e) {
        const msg = e instanceof Error ? e.message : "Error al solicitar pr\xE9stamo";
        this.view.showToast(`\u26D4 ${msg}`, "danger");
      }
    }
    // ── Reserve ──────────────────────────────────────────────────
    async requestReserve(libroId, titulo) {
      if (!auth.isLoggedIn) {
        Router.navigate("login");
        return;
      }
      await this.performReserve(libroId, titulo);
    }
    async performReserve(libroId, titulo) {
      if (!auth.user) {
        Router.navigate("login");
        return;
      }
      try {
        await api.createReserva(auth.user.id, libroId);
        this.view.showToast(`\u{1F4CC} Reserva de "${titulo}" registrada. Te avisamos cuando haya disponibilidad.`, "info");
      } catch (e) {
        const msg = e instanceof Error ? e.message : "Error al reservar";
        this.view.showToast(`\u26D4 ${msg}`, "danger");
      }
    }
    // ── Book form (create / edit) ─────────────────────────────────
    openBookForm(libroId) {
      this.editingId = libroId;
      if (libroId) {
        api.getLibro(libroId).then((libro) => {
          this.view.fillEditForm(libro, false);
          this.showBookFormModal();
        }).catch(() => {
          this.view.showToast("No se pudo cargar el libro para editar.", "danger");
        });
      } else {
        this.view.fillEditForm({}, true);
        this.showBookFormModal();
      }
    }
    showBookFormModal() {
      const modalEl = document.getElementById("book-form-modal");
      const modal = window.bootstrap.Modal.getOrCreateInstance(modalEl);
      modal.show();
    }
    async saveBook() {
      const titulo = document.getElementById("bf-titulo").value.trim();
      const isbn = document.getElementById("bf-isbn").value.trim();
      const autor = document.getElementById("bf-autor").value.trim();
      const genero = document.getElementById("bf-genero").value;
      const sinopsis = document.getElementById("bf-sinopsis").value.trim();
      const copias = parseInt(document.getElementById("bf-copias").value) || 1;
      const alertEl = document.getElementById("book-form-alert");
      alertEl.classList.add("d-none");
      if (!titulo || !isbn || !autor) {
        alertEl.textContent = "T\xEDtulo, ISBN y autor son campos obligatorios.";
        alertEl.classList.remove("d-none");
        return;
      }
      const saveBtn = document.getElementById("btn-save-book");
      saveBtn.disabled = true;
      saveBtn.textContent = "Guardando\u2026";
      try {
        if (this.editingId) {
          await api.updateLibro(this.editingId, { titulo, isbn, autor, genero, sinopsis });
          this.view.showToast(`\u2705 Libro "${titulo}" actualizado correctamente.`, "success");
        } else {
          const ejemplares = Array.from({ length: copias }, (_, i) => ({
            codigoBarras: `COD-${Date.now()}-${String(i + 1).padStart(3, "0")}`
          }));
          await api.createLibro({ titulo, autor, isbn, genero, sinopsis, ejemplares });
          this.view.showToast(`\u2705 Libro "${titulo}" creado con ${copias} ejemplar(es).`, "success");
        }
        const modalEl = document.getElementById("book-form-modal");
        window.bootstrap.Modal.getInstance(modalEl)?.hide();
        this.editingId = null;
        this.loadBooks();
      } catch (e) {
        alertEl.textContent = e instanceof Error ? e.message : "Error al guardar el libro.";
        alertEl.classList.remove("d-none");
      } finally {
        saveBtn.disabled = false;
        saveBtn.textContent = "\u{1F4BE} Guardar";
      }
    }
    // ── Delete ───────────────────────────────────────────────────
    async deleteBook(id) {
      if (!confirm("\xBFEliminar este libro del sistema? Esta acci\xF3n no se puede deshacer."))
        return;
      try {
        await api.deleteLibro(id);
        this.view.showToast("\u{1F4D5} Libro eliminado del sistema.", "success");
        this.loadBooks();
      } catch (e) {
        this.view.showToast(e instanceof Error ? e.message : "Error al eliminar", "danger");
      }
    }
  };

  // fe-tmp/views/PrestamosView.js
  var MisPrestamoView = class extends BaseView {
    constructor() {
      super("app-main");
    }
    render() {
      const isStaff = auth.isStaff;
      this.container.innerHTML = `
      <section class="py-4" aria-labelledby="loans-heading">
        <div class="container-fluid px-4">
          <h2 id="loans-heading" class="h3 mb-4 font-display" data-i18n="${isStaff ? "nav.loans" : "nav.myLoans"}"></h2>

          <ul class="nav nav-tabs mb-4" role="tablist" aria-label="Filtro de pr\xE9stamos">
            <li class="nav-item" role="presentation">
              <button class="nav-link active" data-filter="ALL" role="tab" aria-selected="true">
                <span data-i18n="loans.all"></span>
              </button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" data-filter="PENDIENTE_RETIRO" role="tab" aria-selected="false">
                <span data-i18n="loans.pendingPickup"></span>
              </button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" data-filter="PRESTADO" role="tab" aria-selected="false">
                <span data-i18n="loans.loaned"></span>
              </button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" data-filter="DEVUELTO" role="tab" aria-selected="false">
                <span data-i18n="loans.returned"></span>
              </button>
            </li>
          </ul>

          <div id="loans-table" aria-live="polite" role="region" aria-label="Lista de pr\xE9stamos">
            <div class="text-center py-5 text-muted">
              <div class="spinner-border" role="status"></div>
            </div>
          </div>
        </div>
      </section>`;
      i18n.applyToDOM();
    }
    renderPrestamos(prestamos, filter) {
      const tableContainer = document.getElementById("loans-table");
      const filtered = filter === "ALL" ? prestamos : prestamos.filter((p) => p.estado === filter);
      const isStaff = auth.isStaff;
      if (filtered.length === 0) {
        tableContainer.innerHTML = `
        <div class="empty-state text-center py-5" role="status">
          <div aria-hidden="true" class="empty-icon">\u{1F4ED}</div>
          <p class="text-muted mt-2" data-i18n="loans.noLoans"></p>
        </div>`;
        i18n.applyToDOM();
        return;
      }
      tableContainer.innerHTML = `
      <div class="table-responsive rounded-3 border">
        <table class="table table-hover align-middle mb-0" aria-label="${i18n.t("loans.title")}">
          <thead>
            <tr>
              ${isStaff ? `<th scope="col"><span data-i18n="loans.member"></span></th>` : ""}
              <th scope="col"><span data-i18n="loans.book"></span></th>
              <th scope="col"><span data-i18n="loans.status"></span></th>
              <th scope="col"><span data-i18n="loans.dateReq"></span></th>
              <th scope="col"><span data-i18n="loans.dateDue"></span></th>
              <th scope="col"><span data-i18n="loans.dateRet"></span></th>
              ${isStaff ? `<th scope="col"><span data-i18n="loans.action"></span></th>` : ""}
            </tr>
          </thead>
          <tbody>
            ${filtered.map((p) => this.renderRow(p, isStaff)).join("")}
          </tbody>
        </table>
      </div>`;
      i18n.applyToDOM();
    }
    renderRow(p, isStaff) {
      const overdue = this.isOverdue(p);
      return `
      <tr data-id="${p.id}">
        ${isStaff ? `<td><small class="text-muted fw-semibold">${this.esc(p.miembroNombre ?? p.miembroId.substring(0, 8) + "\u2026")}</small></td>` : ""}
        <td>
          <div class="fw-semibold">${this.esc(p.libroTitulo ?? "\u2014")}</div>
          ${p.libroAutor ? `<small class="text-muted">${this.esc(p.libroAutor)}</small>` : ""}
        </td>
        <td>${this.statusBadge(p.estado)}</td>
        <td><small>${this.fmtDate(p.fechaSolicitud)}</small></td>
        <td class="${overdue ? "text-danger fw-bold" : ""}">
          <small>${this.fmtDate(p.fechaDevEstimada)}</small>
          ${overdue ? ' <span aria-label="Vencido" title="Vencido">\u26A0\uFE0F</span>' : ""}
        </td>
        <td><small>${this.fmtDate(p.fechaDevReal)}</small></td>
        ${isStaff ? `<td>${this.staffActions(p)}</td>` : ""}
      </tr>`;
    }
    staffActions(p) {
      if (p.estado === "PENDIENTE_RETIRO")
        return `<button class="btn btn-sm btn-success btn-confirm" data-id="${p.id}"
                aria-label="${i18n.t("loans.confirmBtn")}">${i18n.t("loans.confirmBtn")}</button>`;
      if (p.estado === "PRESTADO")
        return `<button class="btn btn-sm btn-warning btn-return" data-id="${p.id}"
                aria-label="${i18n.t("loans.returnBtn")}">${i18n.t("loans.returnBtn")}</button>`;
      return `<span class="text-muted small">\u2014</span>`;
    }
    isOverdue(p) {
      if (p.estado === "DEVUELTO" || !p.fechaDevEstimada)
        return false;
      return new Date(p.fechaDevEstimada) < /* @__PURE__ */ new Date();
    }
  };
  var MultasView = class extends BaseView {
    constructor() {
      super("app-main");
    }
    render() {
      this.container.innerHTML = `
      <section class="py-4" aria-labelledby="fines-heading">
        <div class="container-fluid px-4">
          <h2 id="fines-heading" class="h3 mb-4 font-display" data-i18n="fines.title"></h2>
          <div id="fines-blocked-alert" class="alert alert-danger d-none mb-4" role="alert" aria-live="polite">
            <strong>\u26A0\uFE0F</strong> <span data-i18n="fines.blocked"></span>
          </div>
          <div id="fines-table" aria-live="polite" role="region">
            <div class="text-center py-5">
              <div class="spinner-border text-warning" role="status"></div>
            </div>
          </div>
        </div>
      </section>`;
      i18n.applyToDOM();
    }
    renderMultas(multas, bloqueado = false) {
      if (bloqueado) {
        document.getElementById("fines-blocked-alert").classList.remove("d-none");
      }
      const tableContainer = document.getElementById("fines-table");
      if (multas.length === 0) {
        tableContainer.innerHTML = `
        <div class="empty-state text-center py-5" role="status">
          <div aria-hidden="true" class="empty-icon">\u2705</div>
          <p class="text-muted mt-2" data-i18n="fines.noFines"></p>
        </div>`;
        i18n.applyToDOM();
        return;
      }
      const isStaff = auth.isStaff;
      tableContainer.innerHTML = `
      <div class="table-responsive rounded-3 border">
        <table class="table table-hover align-middle mb-0" aria-label="${i18n.t("fines.title")}">
          <thead>
            <tr>
              ${isStaff ? `<th scope="col"><span data-i18n="loans.member"></span></th>` : ""}
              <th scope="col">Pr\xE9stamo</th>
              <th scope="col"><span data-i18n="fines.amount"></span></th>
              <th scope="col">D\xEDas retraso</th>
              <th scope="col"><span data-i18n="fines.status"></span></th>
              <th scope="col">Fecha</th>
              <th scope="col"><span data-i18n="loans.action"></span></th>
            </tr>
          </thead>
          <tbody>
            ${multas.map((m) => `
              <tr data-id="${m.id}">
                ${isStaff ? `<td><small class="fw-semibold">${this.esc(m.miembroNombre ?? m.miembroId.substring(0, 8) + "\u2026")}</small></td>` : ""}
                <td><code class="small">${m.prestamoId.substring(0, 8)}\u2026</code></td>
                <td><strong class="text-danger">$${m.monto.toLocaleString("es-CO")}</strong></td>
                <td><span class="badge bg-danger">${m.diasRetraso ?? 0} d\xEDas</span></td>
                <td>${this.statusBadge(m.estado)}</td>
                <td><small>${this.fmtDate(m.fechaPago ?? "")}</small></td>
                <td>
                  ${m.estado === "PENDIENTE" && isStaff ? `<button class="btn btn-sm btn-success btn-pay-fine" data-id="${m.id}">${i18n.t("fines.payBtn")}</button>` : `<span class="text-muted small">\u2014</span>`}
                </td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>`;
      i18n.applyToDOM();
    }
  };
  var ReservasView = class extends BaseView {
    constructor() {
      super("app-main");
    }
    render() {
      this.container.innerHTML = `
      <section class="py-4" aria-labelledby="reservas-heading">
        <div class="container-fluid px-4">
          <h2 id="reservas-heading" class="h3 mb-4 font-display">\u{1F4CC} Mis Reservas</h2>
          <div id="reservas-table" aria-live="polite" role="region">
            <div class="text-center py-5">
              <div class="spinner-border text-info" role="status"></div>
            </div>
          </div>
        </div>
      </section>`;
    }
    renderReservas(reservas) {
      const container = document.getElementById("reservas-table");
      if (reservas.length === 0) {
        container.innerHTML = `
        <div class="empty-state text-center py-5" role="status">
          <div class="empty-icon" aria-hidden="true">\u{1F4CC}</div>
          <p class="text-muted mt-2">No tienes reservas activas.</p>
        </div>`;
        return;
      }
      container.innerHTML = `
      <div class="table-responsive rounded-3 border">
        <table class="table table-hover align-middle mb-0" aria-label="Mis reservas">
          <thead>
            <tr>
              <th scope="col">Libro</th>
              <th scope="col">Estado</th>
              <th scope="col">Fecha solicitud</th>
              <th scope="col">Acci\xF3n</th>
            </tr>
          </thead>
          <tbody>
            ${reservas.map((r) => `
              <tr data-id="${r.id}">
                <td><strong>${this.esc(r.libroTitulo ?? r.libroId)}</strong></td>
                <td>${this.statusBadge(r.estado)}</td>
                <td><small>${this.fmtDate(r.fechaSolicitud)}</small></td>
                <td>
                  ${r.estado === "ACTIVA" ? `<button class="btn btn-sm btn-outline-danger btn-cancel-reserva" data-id="${r.id}">
                        Cancelar reserva
                      </button>` : `<span class="text-muted small">\u2014</span>`}
                </td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>`;
    }
  };

  // fe-tmp/views/PerfilView.js
  var PerfilView = class extends BaseView {
    constructor() {
      super("app-main");
    }
    render() {
      const user = auth.user;
      const rolLabel = {
        MIEMBRO: "Miembro",
        BIBLIOTECARIO: "Bibliotecario",
        ADMIN: "Administrador"
      };
      this.container.innerHTML = `
      <section class="py-4" aria-labelledby="perfil-heading">
        <div class="container-fluid px-4">
          <h2 id="perfil-heading" class="h3 mb-4 font-display">\u{1F464} Mi Perfil</h2>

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
                            aria-label="Cerrar sesi\xF3n">
                      \u{1F6AA} Cerrar Sesi\xF3n
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Stats + History -->
            <div class="col-12 col-lg-8">
              <!-- Alert for blocked member -->
              <div id="perfil-blocked-alert" class="alert alert-danger d-none mb-3" role="alert">
                <strong>\u26A0\uFE0F Cuenta bloqueada:</strong> Ten\xE9s multas pendientes. Acercate al bibliotecario para regularizar tu situaci\xF3n.
              </div>

              <!-- Stats row -->
              <div class="row g-3 mb-4" id="perfil-stats">
                <div class="col-6 col-md-3">
                  <div class="card text-center border-0 shadow-sm stat-card">
                    <div class="card-body py-3">
                      <div class="stat-number text-primary" id="stat-prestamos">\u2014</div>
                      <div class="stat-label">Pr\xE9stamos activos</div>
                    </div>
                  </div>
                </div>
                <div class="col-6 col-md-3">
                  <div class="card text-center border-0 shadow-sm stat-card">
                    <div class="card-body py-3">
                      <div class="stat-number text-success" id="stat-devueltos">\u2014</div>
                      <div class="stat-label">Libros devueltos</div>
                    </div>
                  </div>
                </div>
                <div class="col-6 col-md-3">
                  <div class="card text-center border-0 shadow-sm stat-card">
                    <div class="card-body py-3">
                      <div class="stat-number text-warning" id="stat-reservas">\u2014</div>
                      <div class="stat-label">Reservas activas</div>
                    </div>
                  </div>
                </div>
                <div class="col-6 col-md-3">
                  <div class="card text-center border-0 shadow-sm stat-card">
                    <div class="card-body py-3">
                      <div class="stat-number text-danger" id="stat-multas">\u2014</div>
                      <div class="stat-label">Multas pendientes</div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Recent loans -->
              <div class="card shadow-sm mb-3">
                <div class="card-header fw-semibold" style="background: var(--color-primary); color: #fff;">
                  \u{1F4CB} Historial de Pr\xE9stamos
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
                  \u{1F4CC} Mis Reservas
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
                  \u{1F4B0} Multas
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
    renderStats(prestamos, reservas, multas, miembro) {
      const activos = prestamos.filter((p) => p.estado === "PRESTADO" || p.estado === "PENDIENTE_RETIRO").length;
      const devueltos = prestamos.filter((p) => p.estado === "DEVUELTO").length;
      const reservasActivas = reservas.filter((r) => r.estado === "ACTIVA").length;
      const multasPend = multas.filter((m) => m.estado === "PENDIENTE").length;
      const set = (id, val) => {
        const el = document.getElementById(id);
        if (el)
          el.textContent = String(val);
      };
      set("stat-prestamos", activos);
      set("stat-devueltos", devueltos);
      set("stat-reservas", reservasActivas);
      set("stat-multas", multasPend);
      if (miembro?.multaPendiente || miembro?.estado === "bloqueado") {
        document.getElementById("perfil-blocked-alert")?.classList.remove("d-none");
      }
    }
    renderPrestamosRecientes(prestamos) {
      const el = document.getElementById("perfil-prestamos-list");
      if (!el)
        return;
      if (!prestamos.length) {
        el.innerHTML = `<p class="text-muted text-center p-3 small">Sin historial de pr\xE9stamos.</p>`;
        return;
      }
      const recent = prestamos.slice(0, 10);
      el.innerHTML = `
      <ul class="list-group list-group-flush">
        ${recent.map((p) => `
          <li class="list-group-item d-flex justify-content-between align-items-center gap-2">
            <div class="overflow-hidden">
              <div class="fw-semibold text-truncate small">${this.esc(p.libroTitulo ?? "Libro")}</div>
              <small class="text-muted">${this.fmtDate(p.fechaSolicitud)}</small>
            </div>
            ${this.statusBadge(p.estado)}
          </li>`).join("")}
      </ul>`;
    }
    renderReservas(reservas) {
      const el = document.getElementById("perfil-reservas-list");
      if (!el)
        return;
      if (!reservas.length) {
        el.innerHTML = `<p class="text-muted text-center p-3 small">Sin reservas activas.</p>`;
        return;
      }
      el.innerHTML = `
      <ul class="list-group list-group-flush">
        ${reservas.map((r) => `
          <li class="list-group-item d-flex justify-content-between align-items-center gap-2">
            <div>
              <div class="fw-semibold small">${this.esc(r.libroTitulo ?? r.libroId)}</div>
              <small class="text-muted">${this.fmtDate(r.fechaSolicitud)}</small>
            </div>
            <div class="d-flex align-items-center gap-2">
              ${this.statusBadge(r.estado)}
              ${r.estado === "ACTIVA" ? `<button class="btn btn-sm btn-outline-danger btn-cancel-reserva" data-id="${r.id}">\u2715</button>` : ""}
            </div>
          </li>`).join("")}
      </ul>`;
    }
    renderMultas(multas) {
      const el = document.getElementById("perfil-multas-list");
      if (!el)
        return;
      if (!multas.length) {
        el.innerHTML = `<p class="text-muted text-center p-3 small">\u2705 Sin multas pendientes.</p>`;
        return;
      }
      el.innerHTML = `
      <ul class="list-group list-group-flush">
        ${multas.map((m) => `
          <li class="list-group-item d-flex justify-content-between align-items-center gap-2" data-id="${m.id}">
            <div>
              <div class="fw-semibold small text-danger">$${m.monto.toLocaleString("es-CO")}</div>
              <small class="text-muted">${m.diasRetraso ?? 0} d\xEDas de retraso \xB7 ${this.fmtDate(m.fechaPago ?? "")}</small>
            </div>
            ${this.statusBadge(m.estado)}
          </li>`).join("")}
      </ul>`;
    }
  };

  // fe-tmp/controllers/PrestamoController.js
  var PrestamoController = class {
    constructor() {
      this.view = new MisPrestamoView();
      this.prestamos = [];
      this.currentFilter = "ALL";
    }
    async showMisPrestamos() {
      this.view.render();
      await this.loadPrestamos();
      this.attachTabEvents();
      this.attachActionEvents();
    }
    async showAllPrestamos() {
      this.view.render();
      await this.loadAllPrestamos();
      this.attachTabEvents();
      this.attachActionEvents();
    }
    async loadPrestamos() {
      if (!auth.user)
        return;
      try {
        this.prestamos = await api.getMiembroPrestamos(auth.user.id);
        this.view.renderPrestamos(this.prestamos, this.currentFilter);
        this.attachActionEvents();
      } catch (e) {
        this.view.showError(e instanceof Error ? e.message : "Error al cargar pr\xE9stamos");
      }
    }
    async loadAllPrestamos() {
      try {
        const res = await api.getPrestamos(1, 100);
        this.prestamos = res.data;
        this.view.renderPrestamos(this.prestamos, this.currentFilter);
        this.attachActionEvents();
      } catch (e) {
        this.view.showError(e instanceof Error ? e.message : "Error al cargar pr\xE9stamos");
      }
    }
    attachTabEvents() {
      document.querySelectorAll("[data-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          document.querySelectorAll("[data-filter]").forEach((b) => {
            b.classList.remove("active");
            b.setAttribute("aria-selected", "false");
          });
          const el = btn;
          el.classList.add("active");
          el.setAttribute("aria-selected", "true");
          this.currentFilter = el.dataset["filter"];
          this.view.renderPrestamos(this.prestamos, this.currentFilter);
          this.attachActionEvents();
        });
      });
    }
    attachActionEvents() {
      document.querySelectorAll(".btn-confirm").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset["id"];
          try {
            await api.confirmarPrestamo(id);
            this.view.showToast("\u2705 Pr\xE9stamo confirmado. Libro entregado al miembro.", "success");
            auth.isStaff ? this.loadAllPrestamos() : this.loadPrestamos();
          } catch (e) {
            this.view.showToast(e instanceof Error ? e.message : "Error", "danger");
          }
        });
      });
      document.querySelectorAll(".btn-return").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset["id"];
          try {
            await api.devolverPrestamo(id);
            this.view.showToast("\u{1F4DA} Devoluci\xF3n registrada exitosamente.", "success");
            auth.isStaff ? this.loadAllPrestamos() : this.loadPrestamos();
          } catch (e) {
            this.view.showToast(e instanceof Error ? e.message : "Error", "danger");
          }
        });
      });
    }
  };
  var MultaController = class {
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
        this.view.renderMultas(multas, miembro.multaPendiente === true || miembro.estado === "bloqueado");
        this.attachPayEvents();
      } catch (e) {
        this.view.showError(e instanceof Error ? e.message : "Error al cargar multas");
      }
    }
    async showAllMultas() {
      this.view.render();
      try {
        const multas = await api.getAllMultas();
        this.view.renderMultas(multas, false);
        this.attachPayEvents();
      } catch (e) {
        this.view.showError(e instanceof Error ? e.message : "Error al cargar multas");
      }
    }
    attachPayEvents() {
      document.querySelectorAll(".btn-pay-fine").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset["id"];
          try {
            await api.pagarMulta(id);
            this.view.showToast("\u2705 Multa pagada. La cuenta del miembro ha sido desbloqueada si no quedan multas.", "success");
            auth.isStaff ? this.showAllMultas() : this.showMultas();
          } catch (e) {
            this.view.showToast(e instanceof Error ? e.message : "Error", "danger");
          }
        });
      });
    }
  };
  var ReservaController = class {
    constructor() {
      this.view = new ReservasView();
    }
    async showReservas() {
      this.view.render();
      if (!auth.user)
        return;
      try {
        const reservas = await api.getMiembroReservas(auth.user.id);
        this.view.renderReservas(reservas);
        this.attachCancelEvents();
      } catch (e) {
        this.view.showError(e instanceof Error ? e.message : "Error al cargar reservas");
      }
    }
    attachCancelEvents() {
      document.querySelectorAll(".btn-cancel-reserva").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset["id"];
          try {
            await api.cancelarReserva(id);
            this.view.showToast("Reserva cancelada.", "info");
            this.showReservas();
          } catch (e) {
            this.view.showToast(e instanceof Error ? e.message : "Error", "danger");
          }
        });
      });
    }
  };
  var PerfilController = class {
    constructor() {
      this.view = new PerfilView();
    }
    async showPerfil() {
      this.view.render();
      if (!auth.user)
        return;
      const uid = auth.user.id;
      document.getElementById("btn-logout-perfil")?.addEventListener("click", () => {
        auth.clear();
        window.location.hash = "#login";
        window.location.reload();
      });
      try {
        const [prestamos, multas] = await Promise.all([
          api.getMiembroPrestamos(uid),
          api.getMiembroMultas(uid)
        ]);
        let reservas = [];
        let miembro = null;
        if (auth.isMiembro) {
          try {
            reservas = await api.getMiembroReservas(uid);
          } catch {
          }
          try {
            miembro = await api.getMiembro(uid);
          } catch {
          }
        }
        this.view.renderStats(prestamos, reservas, multas, miembro);
        this.view.renderPrestamosRecientes(prestamos);
        if (auth.isMiembro) {
          this.view.renderReservas(reservas);
        }
        this.view.renderMultas(multas);
        document.querySelectorAll(".btn-cancel-reserva").forEach((btn) => {
          btn.addEventListener("click", async () => {
            const id = btn.dataset["id"];
            try {
              await api.cancelarReserva(id);
              this.view.showToast("Reserva cancelada.", "info");
              this.showPerfil();
            } catch (e) {
              this.view.showToast(e instanceof Error ? e.message : "Error", "danger");
            }
          });
        });
      } catch (e) {
        this.view.showError(e instanceof Error ? e.message : "Error al cargar perfil");
      }
    }
  };

  // fe-tmp/views/AdminView.js
  var AdminView = class extends BaseView {
    constructor() {
      super("app-main");
    }
    render() {
      this.container.innerHTML = `
      <section class="py-4" aria-labelledby="admin-heading">
        <div class="container-fluid px-4">
          <h2 id="admin-heading" class="h3 mb-4 font-display" data-i18n="nav.admin"></h2>

          <div class="row g-4">
            <!-- Popularity Report -->
            <div class="col-12 col-lg-6">
              <div class="card shadow-sm h-100">
                <div class="card-header fw-semibold" style="background: var(--color-primary); color: white;">
                  \u{1F4CA} <span data-i18n="admin.popularity"></span>
                </div>
                <div class="card-body p-0">
                  <div id="popularity-table" aria-live="polite">
                    <div class="text-center p-4 text-muted"><p data-i18n="misc.loading"></p></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Members -->
            <div class="col-12 col-lg-6">
              <div class="card shadow-sm h-100">
                <div class="card-header d-flex justify-content-between align-items-center"
                     style="background: var(--color-primary); color: white;">
                  <span>\u{1F465} <span data-i18n="admin.members"></span></span>
                  <button id="btn-add-member" class="btn btn-sm btn-light">
                    \uFF0B <span data-i18n="admin.addMember"></span>
                  </button>
                </div>
                <div class="card-body p-0">
                  <div id="members-table" aria-live="polite">
                    <div class="text-center p-4 text-muted"><p data-i18n="misc.loading"></p></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Add Member Modal -->
      <div class="modal fade" id="member-modal" tabindex="-1" role="dialog" aria-labelledby="member-modal-title">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header" style="background: var(--color-primary);">
              <h5 class="modal-title text-white" id="member-modal-title" data-i18n="admin.addMember"></h5>
              <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"
                      aria-label="${i18n.t("misc.close")}"></button>
            </div>
            <div class="modal-body">
              <div id="member-alert" class="alert alert-danger d-none" role="alert" aria-live="polite"></div>
              <div class="mb-3">
                <label for="m-name" class="form-label" data-i18n="auth.name"></label>
                <input type="text" id="m-name" class="form-control" required aria-required="true"/>
              </div>
              <div class="mb-3">
                <label for="m-email" class="form-label" data-i18n="auth.email"></label>
                <input type="email" id="m-email" class="form-control" required aria-required="true"/>
              </div>
              <div class="mb-3">
                <label for="m-pass" class="form-label" data-i18n="auth.password"></label>
                <input type="password" id="m-pass" class="form-control" required aria-required="true"/>
              </div>
              <div class="mb-3">
                <label for="m-type" class="form-label" data-i18n="auth.type"></label>
                <select id="m-type" class="form-select">
                  <option value="ESTUDIANTE">${i18n.t("auth.type.student")}</option>
                  <option value="DOCENTE">${i18n.t("auth.type.teacher")}</option>
                </select>
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal" data-i18n="misc.cancel"></button>
              <button type="button" id="btn-save-member" class="btn btn-primary" data-i18n="misc.save"></button>
            </div>
          </div>
        </div>
      </div>`;
      i18n.applyToDOM();
    }
    renderPopularity(data) {
      const container = document.getElementById("popularity-table");
      if (!data.length) {
        container.innerHTML = `<div class="text-center p-4 text-muted">Sin datos disponibles</div>`;
        return;
      }
      container.innerHTML = `
      <table class="table table-sm table-hover mb-0" aria-label="${i18n.t("admin.popularity")}">
        <thead>
          <tr>
            <th scope="col" data-i18n="admin.rank"></th>
            <th scope="col" data-i18n="admin.bookTitle"></th>
            <th scope="col" data-i18n="admin.loans"></th>
          </tr>
        </thead>
        <tbody>
          ${data.map((row, i) => `
            <tr>
              <td class="fw-bold">${i + 1}</td>
              <td>
                <div>${this.esc(row.titulo)}</div>
                <small class="text-muted">${this.esc(row.autor)}</small>
              </td>
              <td>
                <span class="badge rounded-pill" style="background: var(--color-accent)">
                  ${row.totalPrestamos}
                </span>
              </td>
            </tr>`).join("")}
        </tbody>
      </table>`;
      i18n.applyToDOM();
    }
    renderMembers(miembros) {
      const container = document.getElementById("members-table");
      if (!miembros.length) {
        container.innerHTML = `<div class="text-center p-4 text-muted">Sin miembros registrados</div>`;
        return;
      }
      container.innerHTML = `
      <div class="table-responsive">
        <table class="table table-sm table-hover mb-0" aria-label="${i18n.t("admin.members")}">
          <thead>
            <tr>
              <th scope="col">Nombre</th>
              <th scope="col">Email</th>
              <th scope="col">Tipo</th>
              <th scope="col">Rol</th>
            </tr>
          </thead>
          <tbody>
            ${miembros.map((m) => `
              <tr>
                <td>${this.esc(m.nombre)}</td>
                <td><small>${this.esc(m.email)}</small></td>
                <td><span class="badge bg-secondary">${m.tipo ?? "\u2014"}</span></td>
                <td><span class="badge" style="background: var(--color-primary)">${m.rol}</span></td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>`;
    }
  };

  // fe-tmp/controllers/AdminController.js
  var AdminController = class {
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
      } catch {
        const el = document.getElementById("popularity-table");
        if (el)
          el.innerHTML = `<div class="p-3 text-danger">Error al cargar reporte.</div>`;
      }
    }
    async loadMembers() {
      try {
        const miembros = await api.getMiembros();
        this.view.renderMembers(miembros);
      } catch {
        const el = document.getElementById("members-table");
        if (el)
          el.innerHTML = `<div class="p-3 text-danger">Error al cargar miembros.</div>`;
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
          alertEl.textContent = "Todos los campos son requeridos.";
          alertEl.classList.remove("d-none");
          return;
        }
        try {
          await api.createMiembro({ nombre, email, password, tipo });
          window.bootstrap.Modal.getInstance(document.getElementById("member-modal"))?.hide();
          this.view.showToast("\u2705 Miembro registrado exitosamente.", "success");
          this.loadMembers();
        } catch (e) {
          alertEl.textContent = e instanceof Error ? e.message : "Error al guardar.";
          alertEl.classList.remove("d-none");
        }
      });
    }
  };

  // fe-tmp/app.js
  var VALID_PAGES = [
    "catalog",
    "login",
    "register",
    "perfil",
    "my-loans",
    "loans",
    "reservas",
    "fines",
    "admin"
  ];
  var Router = class _Router {
    static navigate(page) {
      const p = VALID_PAGES.includes(page) ? page : "catalog";
      _Router.current = p;
      window.location.hash = `#${p}`;
      _Router.render(p);
    }
    static render(page) {
      const protected_ = ["my-loans", "loans", "reservas", "fines", "admin", "perfil"];
      if (protected_.includes(page) && !auth.isLoggedIn) {
        _Router.navigate("login");
        return;
      }
      if (page === "admin" && !auth.isStaff) {
        _Router.navigate("catalog");
        return;
      }
      if (page === "loans" && !auth.isStaff) {
        _Router.navigate("my-loans");
        return;
      }
      if (page === "reservas" && !auth.isMiembro) {
        _Router.navigate("catalog");
        return;
      }
      _Router.navbar.render(page);
      _Router.attachGlobalNav();
      _Router.dispatchPage(page);
    }
    static dispatchPage(page) {
      switch (page) {
        case "login":
          new AuthController().showLogin();
          break;
        case "register":
          new AuthController().showRegister();
          break;
        case "catalog":
          new LibroController().showCatalog();
          break;
        case "my-loans":
          new PrestamoController().showMisPrestamos();
          break;
        case "loans":
          new PrestamoController().showAllPrestamos();
          break;
        case "reservas":
          new ReservaController().showReservas();
          break;
        case "fines":
          auth.isStaff ? new MultaController().showAllMultas() : new MultaController().showMultas();
          break;
        case "admin":
          new AdminController().showAdmin();
          break;
        case "perfil":
          new PerfilController().showPerfil();
          break;
        default:
          new LibroController().showCatalog();
      }
    }
    static attachGlobalNav() {
      document.querySelectorAll("[data-page]").forEach((el) => {
        el.addEventListener("click", (e) => {
          e.preventDefault();
          _Router.navigate(el.dataset["page"]);
        });
      });
      document.getElementById("btn-logout")?.addEventListener("click", (e) => {
        e.preventDefault();
        auth.clear();
        _Router.navigate("login");
      });
      document.getElementById("btn-theme")?.addEventListener("click", () => {
        const html = document.documentElement;
        const dark = html.dataset["bsTheme"] === "dark";
        html.dataset["bsTheme"] = dark ? "light" : "dark";
        const btn = document.getElementById("btn-theme");
        btn.textContent = dark ? "\u{1F319}" : "\u2600\uFE0F";
        localStorage.setItem("biblioteca_theme", dark ? "light" : "dark");
      });
      document.getElementById("btn-lang")?.addEventListener("click", () => {
        i18n.toggle();
        _Router.render(_Router.current);
      });
      const themeBtn = document.getElementById("btn-theme");
      if (themeBtn) {
        themeBtn.textContent = document.documentElement.dataset["bsTheme"] === "dark" ? "\u2600\uFE0F" : "\u{1F319}";
      }
    }
  };
  Router.navbar = new NavbarView();
  Router.current = "catalog";
  function bootstrap() {
    i18n.init();
    auth.init();
    const saved = localStorage.getItem("biblioteca_theme") ?? "light";
    document.documentElement.dataset["bsTheme"] = saved;
    const hash = window.location.hash.replace("#", "");
    const start = VALID_PAGES.includes(hash) ? hash : "catalog";
    Router.render(start);
  }
  window.addEventListener("hashchange", () => {
    const hash = window.location.hash.replace("#", "");
    if (VALID_PAGES.includes(hash))
      Router.render(hash);
  });
  document.addEventListener("DOMContentLoaded", bootstrap);
})();
