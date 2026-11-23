import { site } from "@/content/site";

function Run({ hidden }: { hidden?: boolean }) {
  // Repeat so one run is always wider than a 1440px screen.
  const items = [...site.ticker, ...site.ticker];
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <li key={i} className="flex items-center gap-2.5 whitespace-nowrap px-6">
          <span>{t}</span>
          <span className="text-chlorophyll">▲</span>
        </li>
      ))}
    </ul>
  );
}

/** Fruit market ticker. Every arrow is up. Pauses on hover. */
export function Ticker() {
  return (
    <section
      aria-label="Popular drinks ticker"
      className="ticker relative flex h-11 items-center overflow-hidden border-b-2 border-ink bg-ink font-mono text-[13px] font-medium tracking-wide text-paper"
    >
      <span className="relative z-10 flex h-full shrink-0 items-center bg-chlorophyll px-3.5 font-bold text-ink">
        FRUIT MKT
      </span>
      <div className="ticker-track flex w-max">
        <Run />
        <Run hidden />
      </div>
    </section>
  );
}
