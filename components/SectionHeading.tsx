type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "dark" | "light";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "dark",
  className = "",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "mx-auto text-center" : "text-left";
  const eyebrowClass =
    theme === "dark"
      ? "border-white/10 bg-white/[0.05] text-gold"
      : "border-black/5 bg-white/70 text-ember";
  const titleClass = theme === "dark" ? "text-white" : "text-navy";
  const bodyClass = theme === "dark" ? "text-slate-300" : "text-slate-600";

  return (
    <div className={`max-w-3xl ${alignClass} ${className}`.trim()}>
      <div
        className={`inline-flex items-center gap-3 rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.34em] ${eyebrowClass}`}
      >
        <span className={`h-2 w-2 rounded-full ${theme === "dark" ? "bg-gold" : "bg-ember"}`} />
        <span>{eyebrow}</span>
      </div>
      <h2 className={`mt-5 font-[var(--font-poppins)] text-3xl font-semibold leading-tight sm:text-4xl ${titleClass}`}>{title}</h2>
      {description ? <p className={`mt-4 text-base leading-8 sm:text-lg ${bodyClass}`}>{description}</p> : null}
    </div>
  );
}
