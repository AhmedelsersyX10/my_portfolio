export function MonogramMark({ className = "w-9 h-9" }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="45"
        height="45"
        rx="12"
        className="fill-[var(--surface)] stroke-[var(--line)]"
        strokeWidth="1.5"
      />
      <path
        d="M12.5 33.5L19.8 15L27 33.5M15.4 27.6H24.2"
        className="stroke-[var(--ink)]"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M30.5 15H37M30.5 24.2H35.8M30.5 33.5H37M30.5 15V33.5"
        className="stroke-[var(--accent)]"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="37.5" cy="10.5" r="2.1" className="fill-[var(--emerald)]" />
    </svg>
  );
}

export function ArabicSignature({ className = "", inverted = false, size = "hero" }) {
  const sizeClass =
    size === "hero"
      ? "text-[2.85rem] sm:text-6xl lg:text-[4.25rem]"
      : "text-3xl sm:text-4xl";

  return (
    <div className={`inline-flex flex-col items-start ${className}`} dir="rtl">
      <span
        className={`font-calligraphy font-bold leading-[1.22] ${sizeClass} ${
          inverted ? "text-white" : "text-[var(--ink)]"
        }`}
      >
        أحمد السرسى
      </span>
      <svg
        viewBox="0 0 380 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="mt-1 w-52 sm:w-72 h-auto"
        aria-hidden="true"
      >
        <path
          d="M372 10C305 5 185 4 86 14C48 18 24 14 10 8"
          className={inverted ? "stroke-white/80" : "stroke-[var(--accent)]"}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="14" cy="21" r="4.2" className="fill-[var(--emerald)]" />
        <circle
          cx="30"
          cy="22"
          r="2.5"
          className={inverted ? "fill-white/65" : "fill-[var(--accent)]"}
        />
      </svg>
    </div>
  );
}
