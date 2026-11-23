import { getItem, site } from "@/content/site";
import type { ImageManifest } from "@/lib/images";
import { ImageSlot } from "./ImageSlot";
import { Reveal } from "./motion";
import { SectionHeading } from "./SectionHeading";
import { Banana, Blueberry, Pineapple, Strawberry, KiwiSlice, KaleLeaf } from "./illustrations/Produce";
import { AcaiBowl, ToGoCup } from "./illustrations/Vessels";

const CATEGORY_LABEL = {
  remedies: "Fresh juice",
  smoothies: "Shake / smoothie",
  protein: "Protein shake",
  bowls: "Açaí bowl",
} as const;

/** Per-card art direction: background block + illustration. */
const ART: Record<string, { bg: string; span: string; art: React.ReactNode }> = {
  "almond-bliss": {
    bg: "bg-kale",
    span: "md:col-span-7",
    art: (
      <>
        <KiwiSlice className="absolute right-[8%] top-[8%] w-[16%] rotate-12" />
        <Blueberry className="absolute left-[10%] top-[14%] w-[6%]" />
        <AcaiBowl variant="bliss" bowl="#9b1d3a" className="absolute bottom-[16%] left-1/2 h-[66%] w-auto -translate-x-1/2" />
      </>
    ),
  },
  "mean-green-shake": {
    bg: "bg-chlorophyll",
    span: "md:col-span-5",
    art: (
      <>
        <KaleLeaf className="absolute left-[8%] top-[10%] w-[22%] -rotate-[18deg]" />
        <ToGoCup drink="#2f6b3c" name="Mean Green" className="absolute bottom-[10%] left-1/2 h-[86%] w-auto -translate-x-1/2" />
      </>
    ),
  },
  "pink-colada": {
    bg: "bg-beet",
    span: "md:col-span-5",
    art: (
      <>
        <Pineapple className="absolute right-[8%] top-[8%] w-[16%] rotate-12" />
        <Banana className="absolute left-[6%] top-[16%] w-[26%] -rotate-12" />
        <ToGoCup drink="#ef9fb2" straw="#f28c28" name="Pink Colada" className="absolute bottom-[10%] left-1/2 h-[86%] w-auto -translate-x-1/2" />
      </>
    ),
  },
  "nutella-bowl": {
    bg: "bg-carrot",
    span: "md:col-span-7",
    art: (
      <>
        <Strawberry className="absolute left-[10%] top-[10%] w-[10%] -rotate-12" />
        <Banana className="absolute right-[8%] top-[12%] w-[20%] rotate-6" />
        <AcaiBowl variant="nutella" bowl="#1f4d2b" className="absolute bottom-[16%] left-1/2 h-[66%] w-auto -translate-x-1/2" />
      </>
    ),
  },
};

export function PopularPicks({ images }: { images: ImageManifest }) {
  const { popularPicks } = site;
  return (
    <section aria-labelledby="picks-title" className="mx-auto max-w-[1320px] px-4 pb-20 pt-14 md:px-8 md:pb-28 md:pt-16">
      <SectionHeading id="picks-title" title={popularPicks.heading} intro={popularPicks.intro} />
      <ul className="grid gap-5 md:grid-cols-12 md:gap-6">
        {popularPicks.items.map((pick, i) => {
          const item = getItem(pick.menuId);
          const art = ART[pick.menuId];
          if (!item || !art) return null;
          const img = site.images[pick.image as keyof typeof site.images];
          return (
            <li key={pick.menuId} className={art.span}>
              <Reveal index={i} className="h-full">
                <article className={`group relative flex h-full flex-col overflow-hidden rounded-[20px] border-2 border-ink ${art.bg}`}>
                  <div className="relative min-h-[270px] flex-1 md:min-h-[340px]">
                  <ImageSlot
                    src={images[pick.image as keyof ImageManifest]}
                    alt={img.alt}
                    sizes="(min-width: 768px) 55vw, 100vw"
                    className="absolute inset-0"
                    fallback={art.art}
                  />
                  </div>
                  <div className="peel relative z-10 mx-4 -mt-6 mb-4 bg-paper p-5 rule-double [--rule-shadow:3px_4px_0_var(--ink)] md:mx-5 md:mb-5 md:max-w-[440px] md:p-6">
                    <p className="font-mono text-[12px] text-beet">{CATEGORY_LABEL[item.category]}</p>
                    <h3 className="mt-1 font-display text-[2rem] leading-none text-kale md:text-[2.4rem]">{item.name}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-ink/85">{pick.blurb}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
