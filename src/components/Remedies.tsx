import { site, type MenuItem } from "@/content/site";
import { priceRows } from "@/lib/format";
import { Reveal } from "./motion";
import { SectionHeading } from "./SectionHeading";
import { Beet, Carrot, Ginger, KaleLeaf } from "./illustrations/Produce";

const ART: Record<string, React.ReactNode> = {
  "the-green": <KaleLeaf className="h-full w-full" />,
  "cold-buster": <Ginger className="h-full w-full" />,
  "acidic-stomach-juice": <Carrot className="h-full w-full rotate-12" />,
  "anemia-juice": <Beet className="h-full w-full" />,
};

/** One apothecary label: number, name, ingredients, size. */
export function RemedyLabel({ item, number }: { item: MenuItem; number: number }) {
  const rows = priceRows(item.sizes, item.price, site.showPrices);
  return (
    <article className="peel relative flex h-full flex-col bg-paper p-6 pt-5 text-ink rule-double">
      <div className="flex items-baseline justify-between border-b border-ink pb-2 font-mono text-[12px]">
        <span>Remedy</span>
        <span className="text-[1.05rem] font-bold text-beet">No. {String(number).padStart(2, "0")}</span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-3">
        <h3 className="font-display text-[2rem] leading-[0.95] text-kale">{item.name}</h3>
        <div className="size-14 shrink-0" aria-hidden>
          {ART[item.id]}
        </div>
      </div>
      {item.ingredients.length > 0 && (
        <p className="mt-4 text-[15px] leading-relaxed text-ink/85">
          <span className="sr-only">Ingredients: </span>
          {item.ingredients.join(", ")}
        </p>
      )}
      {rows && (
        <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-1 border-t border-ink pt-3 font-mono text-[13px]" aria-label="Sizes">
          {rows.map((r, i) => (
            <li key={i}>
              {r.size}
              {r.price && <span className="ml-1.5 text-beet">{r.price}</span>}
            </li>
          ))}
        </ul>
      )}
      {!rows && <div className="mt-auto" />}
    </article>
  );
}

export function Remedies() {
  const remedies = site.menu.items.filter((i) => i.category === "remedies");
  return (
    <section id="remedies" aria-labelledby="remedies-title" className="on-dark bg-kale">
      <div className="mx-auto max-w-[1320px] px-4 py-20 md:px-8 md:py-28">
        <SectionHeading id="remedies-title" title={site.remedies.heading} intro={site.remedies.intro} tone="dark" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {remedies.map((item, i) => (
            <li key={item.id} className="group">
              <Reveal index={i} className="h-full sm:[&>article]:min-h-[300px]">
                <RemedyLabel item={item} number={i + 1} />
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-[60ch] text-[13.5px] text-paper/80">
          Remedy names are the names on our menu board. They describe what&rsquo;s in the cup, not what it does.
        </p>
      </div>
    </section>
  );
}
