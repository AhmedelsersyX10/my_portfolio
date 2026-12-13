import { useMemo, useState } from "react";
import { ArrowUpRight, Check, Copy, Layers, Sparkles } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";
import { translations } from "@/data/translations";
import {
  appCategories,
  capabilityOptions,
  generateBlueprint,
  scaleOptions,
} from "@/data/blueprintData";
import { projectsData } from "@/data/projectsData";
import { buildWhatsappUrl } from "@/data/siteConfig";
import { asset } from "@/lib/assets";

export default function ProjectBlueprintSection({ onOpenCaseStudy }) {
  const { locale } = useLocale();
  const t = translations[locale];

  const [categoryId, setCategoryId] = useState("islamic");
  const [featureIds, setFeatureIds] = useState(["offline", "bilingual", "store"]);
  const [scaleId, setScaleId] = useState("production");
  const [copied, setCopied] = useState(false);

  const toggleFeature = (id) => {
    setFeatureIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const blueprint = useMemo(
    () => generateBlueprint(categoryId, featureIds, scaleId, locale),
    [categoryId, featureIds, scaleId, locale]
  );

  const refApp = projectsData.find((p) => p.id === blueprint.refAppId) || projectsData[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(blueprint.briefText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback not critical
    }
  };

  return (
    <section id="blueprint" className="border-b border-[var(--line)] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-12 space-y-3">
          <div className="flex items-center gap-2.5 text-xs font-semibold ltr:tracking-widest text-[var(--accent)] uppercase">
            <span className="font-mono-num">{t.blueprint.chapter}</span>
            <span className="h-px w-6 bg-[var(--accent)]" />
            <span>{t.blueprint.eyebrow}</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
            {t.blueprint.title}
          </h2>
          <p className="max-w-3xl text-base text-[var(--muted)] sm:text-lg">
            {t.blueprint.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="space-y-8 rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8 lg:col-span-7">
            {/* Step 1: App Category */}
            <div className="space-y-3.5">
              <h3 className="text-sm font-bold text-[var(--ink)]">{t.blueprint.step1Title}</h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {appCategories.map((cat) => {
                  const active = categoryId === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategoryId(cat.id)}
                      className={`rounded-2xl border p-4 text-start transition-all cursor-pointer ${
                        active
                          ? "border-[var(--accent)] bg-[var(--accent-soft)] shadow-sm"
                          : "border-[var(--line)] bg-[var(--bg)]/50 hover:border-[var(--accent)]/50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-[var(--ink)]">
                          {cat.title[locale]}
                        </span>
                        <span
                          className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                            active
                              ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                              : "border-[var(--line)]"
                          }`}
                        >
                          {active && <Check className="h-2.5 w-2.5" />}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-[var(--muted)]">{cat.subtitle[locale]}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Technical Capabilities */}
            <div className="space-y-3.5">
              <h3 className="text-sm font-bold text-[var(--ink)]">{t.blueprint.step2Title}</h3>
              <div className="flex flex-wrap gap-2.5">
                {capabilityOptions.map((opt) => {
                  const active = featureIds.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggleFeature(opt.id)}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                        active
                          ? "border-transparent bg-[var(--ink)] text-[var(--bg)]"
                          : "border-[var(--line)] bg-[var(--bg)]/60 text-[var(--ink)] hover:border-[var(--accent)]"
                      }`}
                    >
                      {active && <Check className="h-3.5 w-3.5 text-[var(--emerald)]" />}
                      <span>{opt.label[locale]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Build Scale */}
            <div className="space-y-3.5">
              <h3 className="text-sm font-bold text-[var(--ink)]">{t.blueprint.step3Title}</h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {scaleOptions.map((sc) => {
                  const active = scaleId === sc.id;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setScaleId(sc.id)}
                      className={`rounded-2xl border p-3.5 text-start transition-all cursor-pointer ${
                        active
                          ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                          : "border-[var(--line)] bg-[var(--bg)]/50 hover:border-[var(--accent)]/50"
                      }`}
                    >
                      <div className="text-xs font-bold text-[var(--ink)]">{sc.label[locale]}</div>
                      <div className="font-mono-num mt-1 text-xs font-semibold text-[var(--accent)]">
                        {sc.timeline[locale]}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Output Column */}
          <div className="flex flex-col justify-between gap-6 rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[var(--shadow-editorial)] sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[var(--accent)] uppercase tracking-wider">
                  <Sparkles className="h-4 w-4" />
                  <span>{t.blueprint.outputEyebrow}</span>
                </div>
                <span className="font-mono-num rounded-full bg-[var(--emerald-soft)] px-3 py-1 text-xs font-bold text-[var(--emerald)]">
                  {blueprint.scale.timeline[locale]}
                </span>
              </div>

              {/* Architecture */}
              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-[var(--muted)]">
                  {t.blueprint.archLabel}
                </span>
                <p className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3 font-mono-num text-xs font-semibold text-[var(--ink)] leading-relaxed">
                  {blueprint.architecture}
                </p>
                <p className="text-xs text-[var(--muted)]">{blueprint.scale.testingNote[locale]}</p>
              </div>

              {/* Proven Stack */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-[var(--muted)]">
                  {t.blueprint.stackLabel}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {blueprint.stack.map((pkg) => (
                    <span
                      key={pkg}
                      className="rounded-full border border-[var(--line)] bg-[var(--surface-alt)] px-2.5 py-1 font-mono-num text-[11px] font-medium text-[var(--ink)]"
                    >
                      {pkg}
                    </span>
                  ))}
                </div>
              </div>

              {/* Roadmap */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-[var(--muted)]">
                  {t.blueprint.phasesLabel}
                </span>
                <ul className="space-y-1.5">
                  {blueprint.phases.map((phase) => (
                    <li
                      key={phase}
                      className="rounded-xl border border-[var(--line)] bg-[var(--bg)]/70 px-3 py-2 text-xs font-medium text-[var(--ink)]"
                    >
                      {phase}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Reference App Proof */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-[var(--muted)]">
                  {t.blueprint.referenceLabel}
                </span>
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={asset(refApp.icon)}
                      alt=""
                      className="h-10 w-10 rounded-xl border border-[var(--line)] object-cover"
                    />
                    <div>
                      <p className="text-xs font-bold text-[var(--ink)]">{refApp.name[locale]}</p>
                      <p className="text-[11px] text-[var(--muted)]">{refApp.metrics[0]?.value} · {refApp.metrics[0]?.label[locale]}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(refApp)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-[11px] font-semibold text-[var(--ink)] hover:border-[var(--accent)] cursor-pointer"
                  >
                    <Layers className="h-3 w-3 text-[var(--accent)]" />
                    <span>{t.blueprint.viewRefApp}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-2.5 border-t border-[var(--line)] pt-5 sm:flex-row">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg)] px-4 py-3 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] cursor-pointer"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-[var(--emerald)]" />
                ) : (
                  <Copy className="h-4 w-4 text-[var(--muted)]" />
                )}
                <span>{copied ? t.blueprint.copiedBtn : t.blueprint.copyBtn}</span>
              </button>

              <a
                href={buildWhatsappUrl(blueprint.briefText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
              >
                <span>{t.blueprint.whatsappBtn}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
