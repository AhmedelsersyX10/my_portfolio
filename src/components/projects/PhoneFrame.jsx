import { asset } from "@/lib/assets";

export default function PhoneFrame({ project, locale, screenIndex = 0 }) {
  const screens = project.screens?.[locale] || [];
  const activeScreen = screens[screenIndex] || screens[0] || project.banner?.[locale];

  return (
    <div className="relative mx-auto flex justify-center">
      {/* Subtle Ambient Glow */}
      <div
        className="pointer-events-none absolute inset-4 rounded-[2.5rem] blur-2xl opacity-45"
        style={{ backgroundColor: project.accent }}
      />

      {/* Clean Showcase Frame preserving exact store card proportions */}
      <div className="relative overflow-hidden rounded-[2rem] border-[4px] border-[#1B1B22]/90 bg-[#111116] shadow-[0_28px_60px_-15px_rgba(0,0,0,0.45)] dark:border-white/15">
        <img
          key={`${project.id}-${locale}-${screenIndex}`}
          src={asset(activeScreen)}
          alt={`${project.name[locale]} screen ${screenIndex + 1}`}
          className="animate-stage-in block h-[450px] w-auto max-w-full object-contain sm:h-[500px]"
          loading="lazy"
        />
      </div>
    </div>
  );
}
