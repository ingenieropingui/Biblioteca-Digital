class AuthStore {
    constructor() {
        this._user = null;
        this._token = null;
    }
    static getInstance() {
        if (!AuthStore.instance)
            AuthStore.instance = new AuthStore();
        return AuthStore.instance;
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
    get user() { return this._user; }
    get token() { return this._token; }
    get isLoggedIn() { return !!this._token && !!this._user; }
    get isMiembro() { return this._user?.rol === "MIEMBRO"; }
    get isBibliotecario() { return this._user?.rol === "BIBLIOTECARIO"; }
    get isAdmin() { return this._user?.rol === "ADMIN"; }
    get isStaff() { return this.isBibliotecario || this.isAdmin; }
}
export const auth = AuthStore.getInstance();
//# sourceMappingURL=AuthStore.js.map