// i18n/index.ts – Internationalization service (Singleton)
import { es } from "./es";
import { en } from "./en";
class I18nService {
    constructor() {
        this.lang = "es";
        this.translations = { es, en };
    }
    static getInstance() {
        if (!I18nService.instance)
            I18nService.instance = new I18nService();
        return I18nService.instance;
    }
    setLang(lang) {
        this.lang = lang;
        localStorage.setItem("biblioteca_lang", lang);
        document.documentElement.lang = lang;
        this.applyToDOM();
    }
    getLang() { return this.lang; }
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
        document.querySelectorAll("[data-i18n]").forEach(el => {
            const key = el.getAttribute("data-i18n");
            el.textContent = this.t(key);
        });
        document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
            const key = el.getAttribute("data-i18n-placeholder");
            el.placeholder = this.t(key);
        });
    }
}
export const i18n = I18nService.getInstance();
//# sourceMappingURL=index.js.map