// i18n/index.ts – Internationalization service (Singleton)
import { es } from "./es";
import { en } from "./en";

type Lang = "es" | "en";

class I18nService {
  private static instance: I18nService;
  private lang: Lang = "es";
  private translations: Record<Lang, Record<string, string>> = { es, en };

  static getInstance(): I18nService {
    if (!I18nService.instance) I18nService.instance = new I18nService();
    return I18nService.instance;
  }

  setLang(lang: Lang): void {
    this.lang = lang;
    localStorage.setItem("biblioteca_lang", lang);
    document.documentElement.lang = lang;
    this.applyToDOM();
  }

  getLang(): Lang { return this.lang; }

  t(key: string): string {
    return this.translations[this.lang][key] ?? key;
  }

  init(): void {
    const saved = localStorage.getItem("biblioteca_lang") as Lang | null;
    if (saved && (saved === "es" || saved === "en")) this.lang = saved;
    document.documentElement.lang = this.lang;
  }

  toggle(): void {
    this.setLang(this.lang === "es" ? "en" : "es");
  }

  applyToDOM(): void {
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n")!;
      el.textContent = this.t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const key = el.getAttribute("data-i18n-placeholder")!;
      (el as HTMLInputElement).placeholder = this.t(key);
    });
  }
}

export const i18n = I18nService.getInstance();
