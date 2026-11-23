import { orderHref, orderIsExternal, site } from "@/content/site";
import type { ImageManifest } from "@/lib/images";
import { HoursTable } from "./HoursTable";
import { BagIcon, PhoneIcon, PinIcon } from "./Icons";
import { ImageSlot } from "./ImageSlot";
import { Reveal } from "./motion";
import { SectionHeading } from "./SectionHeading";
import { Storefront } from "./illustrations/Vessels";

export function FindUs({ images }: { images: ImageManifest }) {
  const { address, links } = site;
  const delivery = links.deliveryUrls.filter((d) => d.url);
  return (
    <section id="find-us" aria-labelledby="find-title" className="mx-auto max-w-[1320px] px-4 py-20 md:px-8 md:py-28">
      <SectionHeading id="find-title" title={site.findUs.heading} intro={site.findUs.intro} />
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-6">
          <address className="not-italic">
            <p className="font-display text-[clamp(2.4rem,5vw,3.6rem)] leading-none text-kale">{address.street}</p>
            <p className="mt-2 text-[1.15rem]">
              {address.city}, {address.region} {address.postalCode}
            </p>
            <ul className="mt-4 space-y-1 font-mono text-[13.5px] text-ink/85">
              <li>{address.corner}</li>
              <li>{address.transit}</li>
            </ul>
            <a
              href={`tel:${site.phone.tel}`}
              className="mt-6 inline-block font-mono text-[1.6rem] font-bold text-beet underline decoration-2 underline-offset-[6px] hover:text-kale"
            >
              {site.phone.display}
            </a>
          </address>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={links.directionsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full bg-kale px-6 font-semibold text-paper hover:bg-beet">
              <PinIcon className="size-5" /> Directions
            </a>
            <a href={`tel:${site.phone.tel}`} className="inline-flex h-12 items-center gap-2 rounded-full border-2 border-ink px-6 font-semibold hover:bg-chlorophyll">
              <PhoneIcon className="size-5" /> Call
            </a>
            <a
              href={orderHref}
              {...(orderIsExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-carrot px-6 font-semibold text-ink hover:bg-chlorophyll"
            >
              <BagIcon className="size-5" /> Order
            </a>
          </div>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Good to know">
            {site.services.map((s) => (
              <li key={s} className="rounded-full border-2 border-kale px-3 py-1 font-mono text-[12.5px] text-kale">
                {s}
              </li>
            ))}
          </ul>

          {delivery.length > 0 && (
            <p className="mt-5 text-[15px]">
              Delivery:{" "}
              {delivery.map((d, i) => (
                <span key={d.label}>
                  {i > 0 && ", "}
                  <a href={d.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-beet">
                    {d.label}
                  </a>
                </span>
              ))}
            </p>
          )}

          <h3 className="mt-12 font-display text-[1.9rem] text-kale">Hours</h3>
          <div className="mt-3">
            <HoursTable />
          </div>
        </Reveal>

        <Reveal index={1} className="flex flex-col gap-6 lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden bg-paper-deep p-[7px] rule-double lg:aspect-[5/6]">
            <iframe
              title={`Map showing ${site.name} at ${address.street}`}
              src={links.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0 grayscale-[35%]"
            />
          </div>
          {images.storefront && (
            <ImageSlot
              src={images.storefront}
              alt={site.images.storefront.alt}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="aspect-[3/2] rounded-[6px] border-2 border-ink"
              fallback={<Storefront className="h-full w-full" />}
            />
          )}
        </Reveal>
      </div>
    </section>
  );
}
