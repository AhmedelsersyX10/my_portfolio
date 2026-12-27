import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, FileText, Sparkles } from "lucide-react";
import { ArabicSignature } from "@/components/brand/BrandSignature";
import { useLocale } from "@/hooks/useLocale";
import { translations } from "@/data/translations";
import { buildWhatsappUrl, siteConfig } from "@/data/siteConfig";
import { asset } from "@/lib/assets";

function AnimatedCounter({ target, prefix = "", suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setCount(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1100;
          const start = performance.now();
          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="font-mono-num">
      {prefix}
      {count.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

export default function HeroSection() {
  const { locale, isRtl } = useLocale();
  const t = translations[locale];

  const scrollToBlueprint = () => {
    const el = document.getElementById("blueprint");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="top" className="relative overflow-hidden border-b border-[var(--line)]">
      {/* Subtle Ambient Aurora Backdrop */}
      <div className="aurora-backdrop pointer-events-none absolute inset-0 opacity-90" />

      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 lg:px-10 lg:pb-16 lg:pt-12">
        {/* Top Editorial Micro-Eyebrow Strip */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4 text-[11px] font-semibold tracking-[0.14em] text-[var(--muted)] uppercase">
          <a className="font-mono-num hover:underline" href={`${siteConfig.companyUrl}?lang=${locale}`}>{t.hero.eyebrowStart} ↗</a>
          <span className="font-mono-num text-[var(--accent)]">{t.hero.eyebrowEnd}</span>
        </div>

        {/* Main Split Hero */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Copy Column */}
          <div className="space-y-7 lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-1.5 text-xs font-medium text-[var(--ink)] shadow-[var(--shadow-card)]">
              <span className="h-2 w-2 rounded-full bg-[var(--emerald)] animate-pulse" />
              <span>{t.hero.availability}</span>
            </div>

            {isRtl ? (
              <div className="space-y-3">
                <ArabicSignature size="hero" />
                <h1 className="text-xl font-semibold text-[var(--muted)] sm:text-2xl">
                  {t.hero.subtitle}
                </h1>
              </div>
            ) : (
              <div className="space-y-3">
                <h1 className="font-editorial text-5xl font-bold tracking-tight text-[var(--ink)] sm:text-6xl lg:text-7xl leading-[1.04]">
                  Ahmed <span className="italic font-medium text-[var(--accent)]">Elsersy</span>
                </h1>
                <p className="text-xl font-medium text-[var(--muted)] sm:text-2xl">
                  {t.hero.subtitle}
                </p>
              </div>
            )}

            <p className="max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              {t.hero.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href={buildWhatsappUrl(t.hero.whatsappIntro)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3.5 text-sm font-semibold text-[var(--bg)] shadow-[var(--shadow-editorial)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={siteConfig.cvDriveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-6 py-3.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface-alt)]"
              >
                <FileText className="h-4 w-4 text-[var(--accent)]" />
                <span>{t.hero.secondaryCta}</span>
              </a>
            </div>

            <a href={`${siteConfig.companyUrl}?lang=${locale}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 font-semibold text-sm text-[var(--ink)] hover:border-[var(--accent)]">
              <img src={asset("elsersy-labs.svg")} alt="" className="h-8 w-8" />
              <span>{locale === "ar" ? "الموقع الرسمي لشركتي Elsersy Labs" : "Visit my company · Elsersy Labs"}</span>
              <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" />
            </a>
            {/* Interactive Blueprint Teaser */}
            <div>
              <button
                type="button"
                onClick={scrollToBlueprint}
                className="group inline-flex items-center gap-2.5 rounded-full border border-[var(--line)] bg-[var(--surface)]/80 px-4 py-2 text-xs font-medium text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)] cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>{t.hero.teaser}</span>
                <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
              </button>
            </div>
          </div>

          {/* Visual Portrait Card Column */}
          <div className="lg:col-span-5">
            <div className="group relative mx-auto max-w-[400px]">
              {/* Back decorative frame */}
              <div className="absolute -inset-3 rounded-[2.4rem] border border-[var(--line)] opacity-70" />

              <div className="relative overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] p-3 shadow-[var(--shadow-editorial)]">
                {/* Camera Viewfinder / Studio Status Header */}
                <div className="mb-2.5 flex items-center justify-between px-2 pt-1 text-[11px] font-mono-num text-[var(--muted)]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink)]">
                    <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
                    STUDIO · FLUTTER
                  </span>
                  <span>v2026.12</span>
                </div>

                {/* Portrait Image (Grayscale -> Color on Hover like ataallaart.com) */}
                <div className="relative aspect-[4/4.6] overflow-hidden rounded-[1.5rem] bg-[var(--surface-alt)]">
                  <img
                    src={asset("portrait-hero.webp")}
                    alt={t.brandName}
                    className="h-full w-full object-cover object-top grayscale transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />

                  {/* Floating Specialty Badges inside Frame */}
                  <div className="absolute inset-x-3 bottom-3 flex flex-wrap gap-1.5">
                    {t.hero.badges.map((badge) => (
                      <span
                        key={badge}
                        className="rounded-full border border-white/25 bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Column Hairline Stats Strip */}
        <div className="mt-14 grid grid-cols-1 divide-y divide-[var(--line)] rounded-3xl border border-[var(--line)] bg-[var(--surface)]/90 backdrop-blur-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0 rtl:sm:divide-x-reverse">
          {t.hero.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className="flex flex-col justify-between gap-2 px-6 py-6 sm:px-8 sm:py-7"
            >
              <div className="flex items-baseline justify-between">
                <span className="text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
                  <AnimatedCounter
                    target={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </span>
                <span className="font-mono-num text-xs text-[var(--muted)]">
                  0{idx + 1}
                </span>
              </div>
              <p className="text-sm font-medium text-[var(--muted)]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

