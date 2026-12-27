import { useState } from "react";
import { ArrowUpRight, Layers } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";
import { translations } from "@/data/translations";
import { projectsData } from "@/data/projectsData";
import { siteConfig } from "@/data/siteConfig";
import { asset } from "@/lib/assets";

export default function ProjectsCatalogSection({ onOpenCaseStudy }) {
  const { locale } = useLocale();
  const t = translations[locale];
  const [filter, setFilter] = useState("all");

  const visibleProjects =
    filter === "all"
      ? projectsData
      : projectsData.filter((item) => item.category === filter);

  return (
    <section id="catalog" className="border-b border-[var(--line)] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header & Category Filter Pills */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 text-xs font-semibold ltr:tracking-widest text-[var(--accent)] uppercase">
              <span className="font-mono-num">{t.catalog.chapter}</span>
              <span className="h-px w-6 bg-[var(--accent)]" />
              <span>{t.catalog.eyebrow}</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
              {t.catalog.title}
            </h2>
            <p className="max-w-2xl text-base text-[var(--muted)]">
              {t.catalog.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {t.catalog.filters.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                    active
                      ? "border-transparent bg-[var(--ink)] text-[var(--bg)]"
                      : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--ink)]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Grid */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-[var(--line)] bg-[var(--surface)] transition-all duration-300 hover:border-[var(--accent)]/50 hover:shadow-[var(--shadow-editorial)]"
            >
              {/* Banner Preview */}
              <div
                onClick={() => onOpenCaseStudy(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpenCaseStudy(project);
                  }
                }}
                className="relative aspect-[16/9] cursor-pointer overflow-hidden border-b border-[var(--line)] bg-[var(--surface-alt)]"
              >
                <img
                  src={asset(project.banner[locale])}
                  alt={project.name[locale]}
                  loading="lazy"
                  className={`h-full w-full ${project.banner[locale].startsWith("studio/") ? "object-contain" : "object-cover"} transition-transform duration-700 group-hover:scale-[1.03]`}
                />
                <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                  <span className="font-mono-num rounded-full border border-white/25 bg-black/55 px-3 py-1 text-xs font-bold text-white backdrop-blur-md">
                    {project.number}
                  </span>
                  <img
                    src={asset(project.icon)}
                    alt=""
                    className="h-11 w-11 rounded-xl border border-white/30 bg-white object-cover shadow-lg"
                  />
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-[var(--ink)] sm:text-2xl">
                    {project.name[locale]}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                    {project.summary[locale]}
                  </p>
                </div>

                <div className="space-y-5">
                  {/* Verified Metrics Strip */}
                  <div className="grid grid-cols-3 divide-x divide-[var(--line)] rounded-2xl border border-[var(--line)] bg-[var(--bg)]/60 py-2.5 text-center rtl:divide-x-reverse">
                    {project.metrics.map((metric) => (
                      <div key={metric.label.en} className="px-2">
                        <div className="font-mono-num text-sm font-bold text-[var(--ink)]">
                          {metric.value}
                        </div>
                        <div className="text-[11px] text-[var(--muted)]">
                          {metric.label[locale]}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Stack Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--line)] bg-[var(--surface-alt)] px-2.5 py-0.5 font-mono-num text-[11px] font-medium text-[var(--ink)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a href={`${siteConfig.companyUrl}${project.id === "athir" ? "atheer" : project.id}/?lang=${locale}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:underline">{locale === "ar" ? "صفحة المشروع الرسمية" : "Official project page"} <ArrowUpRight className="h-4 w-4" /></a>
                  {/* Footer Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-4">
                    <button
                      type="button"
                      onClick={() => onOpenCaseStudy(project)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ink)] transition-colors hover:text-[var(--accent)] cursor-pointer"
                    >
                      <Layers className="h-4 w-4 text-[var(--accent)]" />
                      <span>{t.catalog.caseStudyBtn}</span>
                    </button>

                    {project.storeUrl ? (
                      <a
                        href={project.storeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                        style={{ backgroundColor: project.accent }}
                      >
                        <span>
                          {project.storeType === "play"
                            ? t.catalog.liveBtnPlay
                            : t.catalog.liveBtnWeb}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="inline-flex rounded-full border px-4 py-2 text-sm font-semibold">
                        {project.storeType === "client" ? t.stage.client : t.stage.testing}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

