import { orderHref, orderIsExternal, site } from "@/content/site";
import type { ImageManifest } from "@/lib/images";
import { ImageSlot } from "./ImageSlot";
import { BagIcon, PinIcon } from "./Icons";
import { Drift } from "./motion";
import { Sticker } from "./Sticker";
import { Beet, Carrot, Ginger, KaleLeaf, KiwiSlice, Mango } from "./illustrations/Produce";
import { AcaiBowl, Bottle } from "./illustrations/Vessels";

const stickerTones = ["carrot", "chlorophyll", "paper", "beet"] as const;

export function Hero({ images }: { images: ImageManifest }) {
  const { hero } = site;
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-4 pb-6 pt-8 md:px-8 md:pt-14 lg:grid-cols-12 lg:gap-6 lg:pb-20">
        {/* Copy */}
        <div className="relative z-10 lg:col-span-7 lg:pt-6">
          <p className="mb-6 inline-flex items-center gap-3 font-mono text-[12.5px] text-kale">
            <span className="rounded-sm bg-kale px-2 py-0.5 font-bold text-paper">★ {site.rating.value}</span>
            {site.rating.count} Google reviews
          </p>
          <h1
            id="hero-title"
            className="max-w-[11ch] font-display text-[clamp(3.25rem,9.2vw,7.6rem)] leading-[0.9] tracking-[-0.02em] text-kale"
          >
            {hero.headline}
          </h1>
          <p className="mt-7 max-w-[34ch] text-[1.15rem] leading-relaxed text-ink/85 md:text-[1.3rem]">
            {hero.subline}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={orderHref}
              {...(orderIsExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex h-14 items-center gap-2.5 rounded-full bg-kale px-7 text-[1.05rem] font-semibold text-paper shadow-[4px_4px_0_var(--ink)] transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 hover:bg-beet hover:shadow-[6px_6px_0_var(--ink)]"
            >
              <BagIcon className="size-5" />
              {hero.primaryCta}
            </a>
            <a
              href={site.links.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center gap-2.5 rounded-full border-2 border-ink bg-paper px-7 text-[1.05rem] font-semibold text-ink transition-colors duration-200 hover:bg-carrot"
            >
              <PinIcon className="size-5" />
              {hero.secondaryCta}
            </a>
          </div>
          <p className="mt-6 font-mono text-[12.5px] text-ink/75">
            {site.address.street} · {site.address.corner} · {site.pricePerPerson}
          </p>
        </div>

        {/* Composition: bottle + bowl on a flat kale block, produce drifting */}
        <div className="hero-in relative mx-auto aspect-[5/6] w-full max-w-[520px] lg:col-span-5 lg:max-w-none">
          <div className="absolute inset-x-[6%] bottom-[4%] top-[10%] rounded-[44%_44%_14px_14px/30%_30%_14px_14px] bg-kale" />
          <div className="absolute inset-x-[6%] bottom-[4%] h-[24%] rounded-b-[14px] border-t-2 border-ink bg-paper-deep" />

          <Drift distance={40} className="absolute left-[-2%] top-[6%] w-[19%]">
            <KaleLeaf className="w-full -rotate-12" />
          </Drift>
          <Drift distance={36} className="absolute right-[0%] top-[5%] w-[17%]">
            <KiwiSlice className="w-full" />
          </Drift>
          <Drift distance={70} className="absolute right-[-3%] top-[44%] w-[11%]">
            <Carrot className="w-full rotate-[22deg]" />
          </Drift>
          <Drift distance={55} className="absolute left-[2%] top-[42%] w-[13%]">
            <Beet className="w-full -rotate-6" />
          </Drift>

          <ImageSlot
            src={images.heroBottle}
            alt={site.images.heroBottle.alt}
            sizes="(min-width: 1024px) 26vw, 60vw"
            priority
            className="absolute left-[24%] top-[6%] aspect-[4/7] w-[48%] rounded-[18px]"
            fallback={<Bottle juice="#5fa83a" className="h-full w-full drop-shadow-[6px_8px_0_rgba(15,26,18,0.35)]" />}
          />

          <ImageSlot
            src={images.heroBowl}
            alt={site.images.heroBowl.alt}
            sizes="(min-width: 1024px) 22vw, 50vw"
            className="absolute bottom-[2%] left-[2%] aspect-[26/19] w-[52%] rounded-[14px]"
            fallback={<AcaiBowl variant="bliss" bowl="#9b1d3a" className="h-full w-full" />}
          />

          <Drift distance={30} className="absolute bottom-[8%] right-[4%] w-[22%]">
            <Mango className="w-full" />
          </Drift>
          <Drift distance={20} className="absolute bottom-[0%] right-[28%] w-[16%]">
            <Ginger className="w-full" />
          </Drift>

          {/* Stickers */}
          <div className="pointer-events-none absolute inset-0">
            <Sticker tone={stickerTones[0]} rotate={-9} className="absolute left-[2%] top-[27%]">
              {site.stickers[0]}
            </Sticker>
            <Sticker tone={stickerTones[1]} rotate={7} className="absolute right-[0%] top-[22%]">
              {site.stickers[1]}
            </Sticker>
            <Sticker tone={stickerTones[2]} rotate={-4} className="absolute bottom-[34%] right-[2%]">
              {site.stickers[2]}
            </Sticker>
            <Sticker tone={stickerTones[3]} rotate={8} className="absolute bottom-[30%] left-[4%]">
              {site.stickers[3]}
            </Sticker>
          </div>
        </div>
      </div>
    </section>
  );
}
