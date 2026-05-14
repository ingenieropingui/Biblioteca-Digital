import { AuthPayload } from "../models";
declare class AuthStore {
    private static instance;
    private _user;
    private _token;
    static getInstance(): AuthStore;
    init(): void;
    setSession(token: string, user: AuthPayload): void;
    clear(): void;
    get user(): AuthPayload | null;
    get token(): string | null;
    get isLoggedIn(): boolean;
    get isMiembro(): boolean;
    get isBibliotecario(): boolean;
    get isAdmin(): boolean;
    get isStaff(): boolean;
}
export declare const auth: AuthStore;
export {};
