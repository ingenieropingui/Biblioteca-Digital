// services/AuthStore.ts – Session state (Singleton)
import { AuthPayload } from "../models";

class AuthStore {
  private static instance: AuthStore;
  private _user: AuthPayload | null = null;
  private _token: string | null = null;

  static getInstance(): AuthStore {
    if (!AuthStore.instance) AuthStore.instance = new AuthStore();
    return AuthStore.instance;
  }

  init(): void {
    this._token = localStorage.getItem("biblioteca_token");
    const raw = localStorage.getItem("biblioteca_user");
    this._user = raw ? JSON.parse(raw) as AuthPayload : null;
  }

  setSession(token: string, user: AuthPayload): void {
    this._token = token;
    this._user = user;
    localStorage.setItem("biblioteca_token", token);
    localStorage.setItem("biblioteca_user", JSON.stringify(user));
  }

  clear(): void {
    this._token = null;
    this._user = null;
    localStorage.removeItem("biblioteca_token");
    localStorage.removeItem("biblioteca_user");
  }

  get user(): AuthPayload | null { return this._user; }
  get token(): string | null { return this._token; }
  get isLoggedIn(): boolean { return !!this._token && !!this._user; }
  get isMiembro(): boolean { return this._user?.rol === "MIEMBRO"; }
  get isBibliotecario(): boolean { return this._user?.rol === "BIBLIOTECARIO"; }
  get isAdmin(): boolean { return this._user?.rol === "ADMIN"; }
  get isStaff(): boolean { return this.isBibliotecario || this.isAdmin; }
}

export const auth = AuthStore.getInstance();
