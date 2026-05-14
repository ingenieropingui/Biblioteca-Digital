// controllers/AuthController.ts – Handles login/register
import { LoginView, RegisterView } from "../views/AuthView";
import { api } from "../services/ApiService";
import { auth } from "../services/AuthStore";
import { Router } from "../app";
export class AuthController {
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
                this.showAlert(alert, "Email y contraseña son requeridos");
                return;
            }
            btnLogin.setAttribute("disabled", "true");
            btnLogin.textContent = "…";
            try {
                const res = await api.login(email, pass);
                auth.setSession(res.token, res.usuario);
                Router.navigate("catalog");
            }
            catch (e) {
                const msg = e instanceof Error ? e.message : "Error al iniciar sesión";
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
        goReg.addEventListener("click", (e) => { e.preventDefault(); Router.navigate("register"); });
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
                // Auto-login
                const res = await api.login(email, password);
                auth.setSession(res.token, res.usuario);
                Router.navigate("catalog");
            }
            catch (e) {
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
}
//# sourceMappingURL=AuthController.js.map