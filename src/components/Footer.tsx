import { fullAddress, site } from "@/content/site";
import { NAV } from "@/lib/nav";

export function Footer() {
  return (
    <footer className="on-dark overflow-hidden bg-kale text-paper">
      <div className="mx-auto max-w-[1320px] px-4 pb-10 pt-16 md:px-8 md:pt-24">
        <p
          aria-hidden
          className="font-display text-[clamp(3rem,13.4vw,12.4rem)] leading-[0.82] tracking-[-0.03em]"
        >
          Healthy Green
        </p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6 border-b border-paper/30 pb-10">
          <p className="font-display text-[clamp(1.6rem,4vw,3rem)] leading-none text-chlorophyll">
            Juice Bar
          </p>
          <p className="max-w-[24ch] text-[1.1rem] text-paper/90 sm:text-right">{site.tagline}</p>
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-3">
          <div>
            <h2 className="sr-only">{site.name}</h2>
            <address className="not-italic leading-relaxed">
              {fullAddress}
              <br />
              <span className="text-paper/80">{site.address.corner}</span>
              <br />
              <a href={`tel:${site.phone.tel}`} className="mt-2 inline-block font-mono text-[1.1rem] underline underline-offset-4 hover:text-carrot">
                {site.phone.display}
              </a>
            </address>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-2 text-[15px]">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="hover:text-carrot">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="text-[15px] text-paper/85 md:text-right">
            <p>{site.paymentNote}.</p>
            <p>To go only. No indoor seating.</p>
          </div>
        </div>

        <p className="mt-14 font-mono text-[12px] text-paper/70">
          © {new Date().getFullYear()} {site.name} · {site.footer.credit}
        </p>
      </div>
    </footer>
  );
}
