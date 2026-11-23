import { site } from "@/content/site";
import { Reveal } from "./motion";

export function HowItWorks() {
  const { heading, steps } = site.howItWorks;
  return (
    <section aria-labelledby="how-title" className="border-y-2 border-ink bg-carrot text-ink">
      <div className="mx-auto max-w-[1320px] px-4 py-16 md:px-8 md:py-20">
        <h2 id="how-title" className="max-w-[18ch] font-display text-[clamp(2.2rem,5vw,3.75rem)] leading-[0.95]">
          {heading}
        </h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-0">
          {steps.map((s, i) => (
            <li key={s.title} className="relative md:pr-10">
              <Reveal index={i}>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[2.75rem] font-bold leading-none" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {i < steps.length - 1 && (
                    <span aria-hidden className="hidden h-0.5 flex-1 bg-ink md:block" />
                  )}
                </div>
                <h3 className="mt-4 font-display text-[1.9rem] leading-tight">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </h3>
                <p className="mt-1.5 max-w-[30ch] text-[1.02rem] leading-relaxed">{s.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
