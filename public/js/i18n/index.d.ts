type Lang = "es" | "en";
declare class I18nService {
    private static instance;
    private lang;
    private translations;
    static getInstance(): I18nService;
    setLang(lang: Lang): void;
    getLang(): Lang;
    t(key: string): string;
    init(): void;
    toggle(): void;
    applyToDOM(): void;
}
export declare const i18n: I18nService;
export {};
