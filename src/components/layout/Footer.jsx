import { MessageCircle } from "lucide-react";
import { MonogramMark } from "@/components/brand/BrandSignature";
import { useLocale } from "@/hooks/useLocale";
import { translations } from "@/data/translations";
import { buildWhatsappUrl, siteConfig } from "@/data/siteConfig";

export default function Footer() {
  const { locale } = useLocale();
  const t = translations[locale];

  return (
    <>
      <footer className="border-t border-[var(--line)] bg-[var(--surface)]/60 pb-20 pt-7 sm:py-7">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs text-[var(--muted)] sm:flex-row sm:px-6 lg:px-10">
          <div className="flex items-center gap-3">
            <MonogramMark className="h-7 w-7" />
            <span className="font-medium text-[var(--ink)]">{t.footer.rights}</span>
          </div>
          <a href={`${siteConfig.companyUrl}?lang=${locale}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--ink)] hover:underline">{locale === "ar" ? "موقع الشركة · Elsersy Labs" : "Company · Elsersy Labs"} ↗</a>
          <span>{t.footer.tagline}</span>
        </div>
      </footer>

      {/* Persistent Subtle Floating WhatsApp Action */}
      <a
        href={buildWhatsappUrl(t.contact.whatsappDefaultText)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.contact.whatsappBtn}
        className="fixed bottom-5 end-5 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#0E9F6E] text-white shadow-xl transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E9F6E]"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
    </>
  );
}
