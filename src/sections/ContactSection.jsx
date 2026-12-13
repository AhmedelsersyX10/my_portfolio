import {
  ArrowUpRight,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Twitter,
} from "lucide-react";
import { ArabicSignature } from "@/components/brand/BrandSignature";
import { useLocale } from "@/hooks/useLocale";
import { translations } from "@/data/translations";
import { buildMailtoComposeUrl, buildWhatsappUrl, siteConfig } from "@/data/siteConfig";

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  x: Twitter,
  instagram: Instagram,
  facebook: Facebook,
  telegram: Send,
};

export default function ContactSection() {
  const { locale, isRtl } = useLocale();
  const t = translations[locale];

  const emailSubject = locale === "ar" ? "تعاون على مشروع Flutter" : "Flutter Project Inquiry";
  const emailBody =
    locale === "ar"
      ? "مرحباً أحمد، أود التواصل معك بخصوص تطوير تطبيق."
      : "Hi Ahmed, I would like to connect regarding a Flutter project.";

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Dramatic High-Contrast Card (Dark in both modes like ataallaart.com) */}
        <div className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-[#14141C] p-8 text-white shadow-[var(--shadow-editorial)] sm:p-12 lg:p-16">
          {/* Ambient Glow inside Card */}
          <div className="pointer-events-none absolute -top-24 -end-24 h-80 w-80 rounded-full bg-[#4353E8]/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -start-24 h-80 w-80 rounded-full bg-[#0E9F6E]/20 blur-3xl" />

          <div className="relative z-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Main CTA Column */}
            <div className="space-y-7 lg:col-span-7">
              <div className="flex items-center gap-2.5 text-xs font-semibold ltr:tracking-widest text-[#8B96FF] uppercase">
                <span className="font-mono-num">{t.contact.chapter}</span>
                <span className="h-px w-6 bg-[#8B96FF]" />
                <span>{t.contact.eyebrow}</span>
              </div>

              {isRtl ? (
                <ArabicSignature inverted size="card" />
              ) : (
                <p className="font-editorial text-4xl font-bold tracking-tight text-white">
                  Ahmed <span className="italic font-medium text-[#8B96FF]">Elsersy</span>
                </p>
              )}

              <h2 className="text-2xl font-bold leading-snug text-white sm:text-4xl">
                {t.contact.title}
              </h2>

              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/85">
                <span className="h-2 w-2 rounded-full bg-[#34D399] animate-pulse" />
                <span>{t.contact.availability}</span>
              </div>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <a
                  href={buildWhatsappUrl(t.contact.whatsappDefaultText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0E9F6E] px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.contact.whatsappBtn}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href={buildMailtoComposeUrl(emailSubject, emailBody)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <Mail className="h-4 w-4 text-[#8B96FF]" />
                  <span>{t.contact.emailBtn}</span>
                </a>
              </div>
            </div>

            {/* Direct Info & Unified Socials Column */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-5">
              <div className="divide-y divide-white/10 rounded-3xl border border-white/10 bg-white/[0.04]">
                <div className="flex items-center gap-3.5 p-4">
                  <MapPin className="h-4 w-4 shrink-0 text-[#8B96FF]" />
                  <div>
                    <p className="text-[11px] text-white/60">{t.contact.locationLabel}</p>
                    <p className="text-sm font-medium text-white">{t.contact.locationValue}</p>
                  </div>
                </div>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3.5 p-4 transition-colors hover:bg-white/[0.04]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#34D399]" />
                  <div>
                    <p className="text-[11px] text-white/60">{t.contact.emailLabel}</p>
                    <p className="font-mono-num text-sm font-medium text-white">{siteConfig.email}</p>
                  </div>
                </a>
                <a
                  href={`tel:+${siteConfig.phoneRaw}`}
                  className="flex items-center gap-3.5 p-4 transition-colors hover:bg-white/[0.04]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#8B96FF]" />
                  <div>
                    <p className="text-[11px] text-white/60">{t.contact.phoneLabel}</p>
                    <p dir="ltr" className="font-mono-num text-sm font-medium text-white">
                      {siteConfig.phoneDisplay}
                    </p>
                  </div>
                </a>
              </div>

              {/* Unified AhmedelsersyX10 Socials */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-white/60">
                  <span dir="ltr" className="font-mono-num inline-block">
                    @{siteConfig.brandHandle}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                  {siteConfig.socialLinks.map((item) => {
                    const Icon = iconMap[item.id] || Github;
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.label}
                        title={item.label}
                        className="flex h-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-white/80 transition-all hover:border-[#8B96FF] hover:bg-white/10 hover:text-white"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
