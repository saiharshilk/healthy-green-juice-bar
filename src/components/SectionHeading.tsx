/** Left-aligned section heading with an optional short intro. */
export function SectionHeading({
  id,
  title,
  intro,
  tone = "light",
  className = "",
}: {
  id: string;
  title: string;
  intro?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={`mb-10 max-w-3xl md:mb-14 ${className}`}>
      <h2
        id={id}
        className={`font-display text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.95] tracking-[-0.015em] ${
          dark ? "text-paper" : "text-kale"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 max-w-[52ch] text-[1.08rem] leading-relaxed ${dark ? "text-paper/85" : "text-ink/80"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
