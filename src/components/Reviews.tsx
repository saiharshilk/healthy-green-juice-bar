import { fullAddress, site } from "@/content/site";
import { Reveal } from "./motion";
import { SectionHeading } from "./SectionHeading";

const LAYOUT = [
  { rotate: -1.2, align: "md:mr-auto" },
  { rotate: 0.9, align: "md:ml-auto" },
  { rotate: -0.6, align: "md:mx-auto" },
];

/** Real Google reviews, quoted exactly, printed as prescription slips. */
export function Reviews() {
  const { reviews } = site;
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="on-dark overflow-hidden bg-beet">
      <div className="mx-auto max-w-[1320px] px-4 py-20 md:px-8 md:py-28">
        <SectionHeading id="reviews-title" title={reviews.heading} intro={reviews.intro} tone="dark" />
        <ul className="flex flex-col gap-10 md:gap-14">
          {reviews.items.map((r, i) => {
            const l = LAYOUT[i % LAYOUT.length];
            return (
              <li key={r.name} className={`w-full max-w-[820px] ${l.align}`}>
                <Reveal index={0}>
                  <figure
                    className="relative bg-paper px-6 pb-6 pt-5 text-ink shadow-[6px_8px_0_rgba(15,26,18,0.45)] md:px-10 md:pb-8 md:pt-7"
                    style={{ transform: `rotate(${l.rotate}deg)` }}
                  >
                    <div className="flex items-start justify-between gap-4 border-b-2 border-ink pb-3">
                      <span className="font-display text-[3rem] leading-none text-beet" aria-hidden>
                        Rx
                      </span>
                      <p className="text-right font-mono text-[11.5px] leading-snug text-ink/80">
                        {site.name}
                        <br />
                        {fullAddress}
                      </p>
                    </div>
                    <p className="mt-3 font-mono text-[12.5px]">
                      For: <span className="font-bold">{r.name}</span>
                    </p>
                    <blockquote className="mt-4">
                      <p className="font-display text-[clamp(1.5rem,3.4vw,2.35rem)] leading-[1.18] text-kale">
                        &ldquo;{r.quote}&rdquo;
                      </p>
                    </blockquote>
                    <figcaption className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-ink pt-4 font-mono text-[12.5px]">
                      <span>
                        {r.name}, <span className="text-beet">Google review</span>
                      </span>
                      <a
                        href={site.links.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-2 underline-offset-4 hover:text-beet"
                      >
                        See all {site.rating.count} on Google Maps
                      </a>
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
