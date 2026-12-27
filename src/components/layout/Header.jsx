import { useState } from "react";
import { Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { MonogramMark } from "@/components/brand/BrandSignature";
import { useTheme } from "@/hooks/useTheme";
import { useLocale } from "@/hooks/useLocale";
import { translations } from "@/data/translations";
import { buildWhatsappUrl, siteConfig } from "@/data/siteConfig";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const { locale, toggleLocale } = useLocale();
  const t = translations[locale];

  const scrollTo = (id) => {
    setMenuOpen(false);
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--glass)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Brand Monogram & Wordmark */}
        <button
          type="button"
          onClick={() => scrollTo("top")}
          className="group flex items-center gap-3 text-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] rounded-xl cursor-pointer"
        >
          <MonogramMark className="h-9 w-9 transition-transform duration-300 group-hover:scale-105" />
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-[var(--ink)] sm:text-base">
              {t.brandName}
            </span>
            <span className="hidden text-[11px] font-medium text-[var(--muted)] sm:block">
              {t.brandRole}
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {t.nav.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className="group flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium text-[var(--muted)] transition-colors hover:bg-[var(--surface-alt)] hover:text-[var(--ink)] cursor-pointer"
            >
              <span className="font-mono-num text-[11px] text-[var(--accent)] opacity-75">
                0{idx + 1}
              </span>
              <span>{item.label}</span>
            </button>
          ))}
          <a href={`${siteConfig.companyUrl}?lang=${locale}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-[var(--ink)] hover:text-[var(--accent)]"><span>Elsersy Labs</span><ArrowUpRight className="h-3.5 w-3.5" /></a>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={t.langToggleAria}
            className="inline-flex h-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] cursor-pointer"
          >
            {t.langToggle}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? t.themeLight : t.themeDark}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] cursor-pointer"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={buildWhatsappUrl(t.hero.whatsappIntro)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
          >
            <span>{locale === "ar" ? "تواصل الآن" : "Let's Talk"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] lg:hidden cursor-pointer"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-[var(--line)] bg-[var(--surface)] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {t.nav.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-alt)] cursor-pointer"
              >
                <span>{item.label}</span>
                <span className="font-mono-num text-xs text-[var(--muted)]">0{idx + 1}</span>
              </button>
            ))}
            <a href={`${siteConfig.companyUrl}?lang=${locale}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-[var(--ink)] hover:text-[var(--accent)]"><span>Elsersy Labs</span><ArrowUpRight className="h-3.5 w-3.5" /></a>
        </nav>
        </div>
      )}
    </header>
  );
}
