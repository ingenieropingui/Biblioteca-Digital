export declare abstract class BaseView {
    protected container: HTMLElement;
    constructor(containerId: string);
    abstract render(): void;
    protected clear(): void;
    showLoading(msg?: string): void;
    showError(msg: string): void;
    showToast(msg: string, type?: "success" | "danger" | "warning" | "info"): void;
    protected esc(s: string): string;
    protected fmtDate(iso?: string): string;
    protected statusBadge(estado: string): string;
}
