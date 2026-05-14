type Page = "catalog" | "login" | "register" | "my-loans" | "loans" | "fines" | "admin";
/** Singleton Router */
export declare class Router {
    private static navbar;
    private static currentPage;
    static navigate(page: Page | string): void;
    static render(page: Page): void;
    private static renderPage;
    private static attachNavEvents;
}
export {};
