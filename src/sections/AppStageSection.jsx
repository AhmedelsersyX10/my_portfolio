import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import PhoneFrame from "@/components/projects/PhoneFrame";
import { useLocale } from "@/hooks/useLocale";
import { useTheme } from "@/hooks/useTheme";
import { translations } from "@/data/translations";
import { projectsData } from "@/data/projectsData";
import { asset } from "@/lib/assets";

export default function AppStageSection({ onOpenCaseStudy }) {
  const { locale, isRtl } = useLocale();
  const { isDark } = useTheme();
  const t = translations[locale];

  const [activeIndex, setActiveIndex] = useState(0);
  const [screenIndex, setScreenIndex] = useState(0);

  const project = projectsData[activeIndex];
  const screenCount = Math.min(project.screens[locale].length, 5);

  const handleSelectProject = (index) => {
    setActiveIndex(index);
    setScreenIndex(0);
  };

  const handleStep = (delta) => {
    const next = (activeIndex + delta + projectsData.length) % projectsData.length;
    handleSelectProject(next);
  };

  const stageBg = isDark ? project.stageTintDark : project.stageTintLight;
  const PrevIcon = isRtl ? ArrowRight : ArrowLeft;
  const NextIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section id="stage" className="border-b border-[var(--line)] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Chapter Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 text-xs font-semibold ltr:tracking-widest text-[var(--accent)] uppercase">
              <span className="font-mono-num">{t.stage.chapter}</span>
              <span className="h-px w-6 bg-[var(--accent)]" />
              <span>{t.stage.eyebrow}</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl lg:text-5xl">
              {t.stage.title}
            </h2>
            <p className="max-w-2xl text-base text-[var(--muted)] sm:text-lg">
              {t.stage.subtitle}
            </p>
          </div>

          {/* Project counter + Prev/Next */}
          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="font-mono-num text-sm font-semibold text-[var(--muted)]">
              <strong className="text-[var(--ink)]">{project.number}</strong> / {String(projectsData.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous App"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] cursor-pointer"
            >
              <PrevIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next App"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] cursor-pointer"
            >
              <NextIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* App Selector Pill Strip */}
        <div className="thin-scroll mb-7 flex gap-2.5 overflow-x-auto pb-2">
          {projectsData.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectProject(idx)}
                className={`inline-flex shrink-0 items-center gap-2.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                  active
                    ? "border-transparent bg-[var(--ink)] text-[var(--bg)] shadow-[var(--shadow-card)]"
                    : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--ink)]"
                }`}
              >
                <img
                  src={asset(item.icon)}
                  alt=""
                  className="h-6 w-6 rounded-lg object-cover"
                />
                <span>{item.name[locale].split("—")[0].split(":")[0].trim()}</span>
              </button>
            );
          })}
        </div>

        {/* Tinted Editorial Stage (.ap-sh equivalent) */}
        <div
          className="relative overflow-hidden rounded-[2rem] border border-[var(--line)] p-6 transition-colors duration-500 sm:p-10 lg:p-14"
          style={{ backgroundColor: stageBg }}
        >
          {/* Giant Background Watermark Typography */}
          <div
            aria-hidden="true"
            className="font-editorial pointer-events-none absolute inset-x-6 top-2 select-none truncate text-[5rem] font-bold leading-none tracking-tight opacity-[0.045] sm:text-[9rem] lg:text-[13rem]"
            style={{ color: project.accent }}
          >
            {project.watermark}
          </div>

          <div
            key={`${project.id}-${locale}`}
            className="animate-stage-in relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
          >
            {/* Info Column */}
            <div className="space-y-6 lg:col-span-7">
              <div className="flex items-center gap-4">
                <img
                  src={asset(project.icon)}
                  alt={project.name[locale]}
                  className="h-16 w-16 rounded-2xl border border-black/10 bg-white object-cover shadow-md"
                />
                <div>
                  <span
                    className="font-mono-num text-xs font-bold tracking-wider uppercase"
                    style={{ color: project.accent }}
                  >
                    APP {project.number}
                  </span>
                  <h3 className="text-2xl font-bold text-[var(--ink)] sm:text-3xl">
                    {project.name[locale]}
                  </h3>
                </div>
              </div>

              <p className="text-lg font-medium leading-relaxed text-[var(--ink)] sm:text-xl">
                {project.tagline[locale]}
              </p>

              <p className="max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                {project.summary[locale]}
              </p>

              {/* Key Highlights */}
              <ul className="space-y-2.5">
                {project.highlights[locale].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm font-medium text-[var(--ink)]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: project.accent }}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Stack Pills */}
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[var(--line)] bg-[var(--surface)]/85 px-3 py-1 font-mono-num text-xs font-medium text-[var(--ink)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {project.storeUrl ? (
                  <a
                    href={project.storeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5"
                    style={{ backgroundColor: project.accent }}
                  >
                    <span>
                      {project.storeType === "play"
                        ? t.stage.visitPlayStore
                        : t.stage.visitReleasePage}
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="inline-flex rounded-full border px-4 py-2 text-sm font-semibold">
                    {project.storeType === "client" ? t.stage.client : t.stage.testing}
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(project)}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] cursor-pointer"
                >
                  <Layers className="h-4 w-4 text-[var(--accent)]" />
                  <span>{t.stage.openCaseStudy}</span>
                </button>
              </div>
            </div>

            {/* Interactive Phone Column */}
            <div className="flex flex-col items-center gap-5 lg:col-span-5">
              <PhoneFrame project={project} locale={locale} screenIndex={screenIndex} />

              {/* Screen Step Selector Dots */}
              <div className="flex flex-col items-center gap-2">
                <span className="text-[11px] font-medium text-[var(--muted)]">
                  {t.stage.screensHint}
                </span>
                <div className="flex items-center gap-2">
                  {Array.from({ length: screenCount }, (_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setScreenIndex(idx)}
                      aria-label={`Screen ${idx + 1}`}
                      className={`h-7 min-w-7 rounded-full px-2 font-mono-num text-[11px] font-semibold transition-all cursor-pointer ${
                        screenIndex === idx
                          ? "text-white shadow-sm"
                          : "border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]"
                      }`}
                      style={
                        screenIndex === idx ? { backgroundColor: project.accent } : undefined
                      }
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

