import { useEffect, useState } from "react";
import { Award, Briefcase, Download, ExternalLink, X } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";
import { translations } from "@/data/translations";
import { siteConfig } from "@/data/siteConfig";
import { asset } from "@/lib/assets";

export default function ProfileSection() {
  const { locale } = useLocale();
  const t = translations[locale];
  const [activeCert, setActiveCert] = useState(null);

  useEffect(() => {
    if (!activeCert) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActiveCert(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeCert]);

  return (
    <section id="profile" className="border-b border-[var(--line)] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-14 space-y-3">
          <div className="flex items-center gap-2.5 text-xs font-semibold ltr:tracking-widest text-[var(--accent)] uppercase">
            <span className="font-mono-num">{t.profile.chapter}</span>
            <span className="h-px w-6 bg-[var(--accent)]" />
            <span>{t.profile.eyebrow}</span>
          </div>
          <h2 className="max-w-3xl text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
            {t.profile.title}
          </h2>
        </div>

        {/* Portrait and capabilities */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Portrait Stage */}
          <div className="lg:col-span-5">
            <div className="profile-portrait relative isolate mx-auto aspect-[4/5] max-w-[380px] overflow-hidden rounded-[2rem] border border-[var(--line)] shadow-[var(--shadow-editorial)]">
              <img
                src={asset("portrait-cutout.webp")}
                alt={t.brandName}
                width="900"
                height="812"
                className="absolute left-1/2 top-[-1%] w-[170%] max-w-none -translate-x-[48%]"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#080d1c] via-[#080d1c]/65 to-transparent" />
              <ul dir="ltr" className="absolute inset-x-0 bottom-[6%] flex items-center justify-center gap-[0.65em] text-[clamp(10px,3cqw,12px)] font-semibold text-white">
                {t.profile.floatingChips.map((chip) => (
                  <li key={chip} className="flex items-center gap-[0.65em] before:size-[3px] before:rounded-full before:bg-indigo-300 first:before:hidden">
                    {chip}
                  </li>
                ))}
              </ul>
            </div>

            {/* CV Actions */}
            <div className="mx-auto mt-5 flex max-w-[380px] flex-col gap-2.5 sm:flex-row">
              <a
                href={siteConfig.cvDriveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-4 py-3 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{t.profile.cvDriveBtn}</span>
              </a>
              <a
                href={asset(siteConfig.localCvPath)}
                download
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
              >
                <Download className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>{t.profile.cvBtn}</span>
              </a>
            </div>
          </div>

          {/* Bio + Numbered Capabilities */}
          <div className="space-y-10 lg:col-span-7">
            <p className="text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              {t.profile.bio}{" "}
              <a href={`https://elsersy-dev.ahmedelsersy101.workers.dev/?lang=${locale}`} className="text-[var(--accent)] font-semibold underline underline-offset-4">
                {locale === "ar" ? "زيارة موقع Elsersy Labs" : "Visit Elsersy Labs"} ↗
              </a>
            </p>

            {/* 6 Numbered Capabilities */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--ink)]">
                {t.profile.capabilitiesTitle}
              </h3>
              <div className="grid grid-cols-1 divide-y divide-[var(--line)] rounded-3xl border border-[var(--line)] bg-[var(--surface)] sm:grid-cols-2 sm:divide-y-0">
                {t.profile.capabilities.map((cap, idx) => (
                  <div
                    key={cap.num}
                    className={`space-y-1.5 p-5 ${
                      idx >= 2 ? "sm:border-t sm:border-[var(--line)]" : ""
                    } ${idx % 2 === 1 ? "sm:border-s sm:border-[var(--line)]" : ""}`}
                  >
                    <span className="font-mono-num text-xs font-bold text-[var(--accent)]">
                      {cap.num}
                    </span>
                    <h4 className="text-sm font-bold text-[var(--ink)]">{cap.title}</h4>
                    <p className="text-xs leading-relaxed text-[var(--muted)]">{cap.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Experience & Certificates Split */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-[var(--line)] pt-12 lg:grid-cols-12">
          {/* Experience Timeline */}
          <div className="space-y-5 lg:col-span-6">
            <div className="flex items-center gap-2 text-sm font-bold text-[var(--ink)]">
              <Briefcase className="h-4 w-4 text-[var(--accent)]" />
              <h3>{t.profile.experienceTitle}</h3>
            </div>
            <div className="space-y-4">
              {t.profile.experiences.map((exp) => (
                <div
                  key={exp.role}
                  className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-base font-bold text-[var(--ink)]">{exp.role}</h4>
                    <span className="font-mono-num text-xs font-semibold text-[var(--accent)]">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[var(--muted)]">
                    {exp.org} · {exp.location}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                    {exp.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Certificates Grid */}
          <div className="space-y-5 lg:col-span-6">
            <div className="flex items-center gap-2 text-sm font-bold text-[var(--ink)]">
              <Award className="h-4 w-4 text-[var(--emerald)]" />
              <h3>{t.profile.certsTitle}</h3>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {t.profile.certs.map((cert) => (
                <button
                  key={cert.title}
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 text-start transition-all hover:border-[var(--accent)] cursor-pointer"
                >
                  <div>
                    <div className="mb-3 aspect-[16/10] overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--bg)]">
                      <img
                        src={asset(cert.image)}
                        alt={cert.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <h4 className="text-sm font-bold text-[var(--ink)] leading-snug">
                      {cert.title}
                    </h4>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[11px] text-[var(--muted)]">
                    <span>{cert.date}</span>
                    <span className="font-semibold text-[var(--accent)]">{t.profile.viewCert}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Certificate Lightbox */}
      {activeCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveCert(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h4 className="text-base font-bold text-[var(--ink)]">{activeCert.title}</h4>
                <p className="text-xs text-[var(--muted)]">
                  {activeCert.issuer} · {activeCert.date}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label={t.modal.close}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src={asset(activeCert.image)}
              alt={activeCert.title}
              className="w-full rounded-2xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}

