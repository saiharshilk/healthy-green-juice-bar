const tones = {
  carrot: "bg-carrot text-ink",
  chlorophyll: "bg-chlorophyll text-ink",
  beet: "bg-beet text-paper",
  paper: "bg-paper text-ink",
} as const;

/** Rotated printed sticker badge. */
export function Sticker({
  children,
  tone = "carrot",
  rotate = -6,
  className = "",
}: {
  children: React.ReactNode;
  tone?: keyof typeof tones;
  rotate?: number;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3.5 py-1.5 font-mono text-[12px] font-bold tracking-tight shadow-[2px_3px_0_var(--ink)] ring-2 ring-ink ${tones[tone]} ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </span>
  );
}
