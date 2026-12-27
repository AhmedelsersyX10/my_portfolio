import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";
import { translations } from "@/data/translations";
import { buildWhatsappUrl } from "@/data/siteConfig";
import { asset } from "@/lib/assets";

export default function ProjectCaseStudyModal({ project, onClose }) {
  const { locale, isRtl } = useLocale();
  const t = translations[locale];
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    setSlide(0);
  }, [project?.id, locale]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  const images = [project.banner[locale], ...(project.screens[locale] || [])].filter(
    (img, idx, arr) => img && arr.indexOf(img) === idx
  );
  const currentImg = images[slide] || images[0];
  const PrevIcon = isRtl ? ArrowRight : ArrowLeft;
  const NextIcon = isRtl ? ArrowLeft : ArrowRight;

  const whatsappText =
    locale === "ar"
      ? `مرحباً أحمد، شاهدت دراسة حالة تطبيق "${project.name.ar}" في البورتفوليو وأود مناقشة بناء تطبيق مشابه.`
      : `Hi Ahmed, I checked the "${project.name.en}" case study and would like to build a similar app.`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="thin-scroll relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[var(--line)] bg-[var(--surface)]/95 px-5 py-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3.5">
            <img
              src={asset(project.icon)}
              alt=""
              className="h-11 w-11 rounded-xl border border-[var(--line)] object-cover"
            />
            <div>
              <span
                className="font-mono-num text-[11px] font-bold uppercase"
                style={{ color: project.accent }}
              >
                CASE STUDY · {project.number}
              </span>
              <h3 id="case-study-title" className="text-lg font-bold text-[var(--ink)] sm:text-xl">
                {project.name[locale]}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.modal.close}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="space-y-8 p-5 sm:p-8">
          {/* Interactive Gallery */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                {t.modal.gallery} ({images.length} {t.modal.screensUnit})
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSlide((prev) => (prev - 1 + images.length) % images.length)}
                  aria-label={t.modal.prevScreen}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--accent)] cursor-pointer"
                >
                  <PrevIcon className="h-4 w-4" />
                </button>
                <span className="font-mono-num text-xs text-[var(--muted)]">
                  {String(slide + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => setSlide((prev) => (prev + 1) % images.length)}
                  aria-label={t.modal.nextScreen}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--accent)] cursor-pointer"
                >
                  <NextIcon className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Active Preview Stage */}
            <div className="flex h-[320px] items-center justify-center overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--bg)] p-4 sm:h-[430px]">
              <img
                src={asset(currentImg)}
                alt={`${project.name[locale]} ${slide + 1}`}
                className="max-h-full max-w-full rounded-2xl object-contain shadow-lg"
              />
            </div>

            {/* Thumbnail Strip */}
            {images.length > 1 && (
              <div className="thin-scroll flex gap-2.5 overflow-x-auto pb-1">
                {images.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setSlide(idx)}
                    className={`h-16 w-14 shrink-0 overflow-hidden rounded-xl border-2 transition-all cursor-pointer ${
                      slide === idx
                        ? "border-[var(--accent)] opacity-100"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={asset(img)} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Engineering Challenge & Solution */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)]/60 p-5">
              <h4 className="mb-2 text-sm font-bold text-[var(--ink)]">{t.modal.challenge}</h4>
              <p className="text-sm leading-relaxed text-[var(--muted)]">
                {project.challenge[locale]}
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)]/60 p-5">
              <h4 className="mb-2 text-sm font-bold text-[var(--ink)]">{t.modal.solution}</h4>
              <p className="text-sm leading-relaxed text-[var(--muted)]">
                {project.solution[locale]}
              </p>
            </div>
          </div>

          {/* Highlights & Metrics */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              <h4 className="text-sm font-bold text-[var(--ink)]">{t.modal.highlights}</h4>
              <ul className="space-y-2.5">
                {project.highlights[locale].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--ink)]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: project.accent }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 pt-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[var(--line)] bg-[var(--surface-alt)] px-3 py-1 font-mono-num text-xs font-medium text-[var(--ink)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <h4 className="text-sm font-bold text-[var(--ink)]">{t.modal.metrics}</h4>
              <div className="grid grid-cols-3 gap-2.5">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label.en}
                    className="rounded-2xl border border-[var(--line)] bg-[var(--bg)]/60 p-3 text-center"
                  >
                    <div className="font-mono-num text-base font-bold text-[var(--ink)]">
                      {metric.value}
                    </div>
                    <div className="mt-1 text-[11px] text-[var(--muted)]">
                      {metric.label[locale]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom CTAs */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-5">
            <a
              href={buildWhatsappUrl(whatsappText)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
            >
              <span>{t.modal.startSimilar}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            {project.storeUrl ? (
              <a
                href={project.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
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
          </div>
        </div>
      </div>
    </div>
  );
}

