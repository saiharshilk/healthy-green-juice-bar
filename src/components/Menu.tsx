"use client";

import { AnimatePresence, m } from "framer-motion";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { site, type CategoryId } from "@/content/site";
import { priceRows } from "@/lib/format";
import { SectionHeading } from "./SectionHeading";

const { categories, items } = site.menu;

/** Nav links #smoothies / #bowls land here and open the matching tab. */
const HASH_TO_TAB: Record<string, CategoryId> = {
  "#menu": "remedies",
  "#smoothies": "smoothies",
  "#bowls": "bowls",
};

export function Menu() {
  const [active, setActive] = useState<CategoryId>("remedies");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stripRef = useRef<HTMLDivElement>(null);

  // Keep the active tab visible in the horizontally scrolling strip on phones.
  useEffect(() => {
    const strip = stripRef.current;
    const tab = tabRefs.current[categories.findIndex((c) => c.id === active)];
    if (strip && tab) strip.scrollTo({ left: Math.max(0, tab.offsetLeft - strip.offsetLeft - 8) });
  }, [active]);

  useEffect(() => {
    const sync = () => {
      const tab = HASH_TO_TAB[window.location.hash];
      if (tab) setActive(tab);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const idx = categories.findIndex((c) => c.id === active);
    let next = idx;
    if (e.key === "ArrowRight") next = (idx + 1) % categories.length;
    else if (e.key === "ArrowLeft") next = (idx - 1 + categories.length) % categories.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = categories.length - 1;
    else return;
    e.preventDefault();
    setActive(categories[next].id);
    tabRefs.current[next]?.focus();
  };

  const current = categories.find((c) => c.id === active)!;
  const list = items.filter((i) => i.category === active);

  return (
    <section id="menu" aria-labelledby="menu-title" className="relative">
      {/* Anchors for the nav */}
      <span id="smoothies" className="absolute top-0" aria-hidden />
      <span id="bowls" className="absolute top-0" aria-hidden />

      <div className="mx-auto max-w-[1320px] px-4 py-20 md:px-8 md:py-28">
        <SectionHeading id="menu-title" title={site.menu.heading} intro={site.menu.intro} />

        <div className="rounded-[6px] bg-paper p-4 pt-5 rule-double [--rule-shadow:6px_6px_0_var(--kale)] sm:p-8 md:p-12">
          <div
            ref={stripRef}
            role="tablist"
            aria-label="Menu categories"
            onKeyDown={onKey}
            className="-mx-1 flex snap-x gap-1.5 overflow-x-auto px-1 pb-2 [scrollbar-width:none]"
          >
            {categories.map((c, i) => {
              const selected = c.id === active;
              return (
                <button
                  key={c.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${c.id}`}
                  type="button"
                  aria-selected={selected}
                  aria-controls="menu-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(c.id)}
                  className={`relative shrink-0 snap-start rounded-full px-4 py-2.5 font-mono text-[13.5px] font-medium transition-colors ${
                    selected ? "text-paper" : "text-ink hover:text-beet"
                  }`}
                >
                  {selected && (
                    <m.span
                      layoutId="menu-tab-pill"
                      className="absolute inset-0 rounded-full bg-kale"
                      transition={{ type: "spring", stiffness: 500, damping: 40 }}
                    />
                  )}
                  <span className="relative">{c.label}</span>
                </button>
              );
            })}
          </div>

          <div
            id="menu-panel"
            role="tabpanel"
            aria-labelledby={`tab-${active}`}
            tabIndex={0}
            className="mt-6 border-t-2 border-ink pt-6"
          >
            <AnimatePresence mode="wait" initial={false}>
              <m.p
                key={current.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="mb-6 max-w-[62ch] text-[15px] text-ink/80"
              >
                {current.note}
              </m.p>
            </AnimatePresence>

            <m.ul layout className="grid gap-x-12 md:grid-cols-2">
              <AnimatePresence mode="popLayout" initial={false}>
                {list.map((item) => {
                  const rows = priceRows(item.sizes, item.price, site.showPrices);
                  return (
                    <m.li
                      layout
                      key={item.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
                      className="border-b border-dashed border-ink/40 py-5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h3 className="font-display text-[1.75rem] leading-tight text-kale">{item.name}</h3>
                        {rows && (
                          <p className="font-mono text-[13px] text-ink/80">
                            {rows.map((r, i) => (
                              <span key={i} className="whitespace-nowrap">
                                {i > 0 && <span aria-hidden> / </span>}
                                {r.size}
                                {r.price && <span className="ml-1 text-beet">{r.price}</span>}
                              </span>
                            ))}
                          </p>
                        )}
                      </div>
                      {item.ingredients.length > 0 && (
                        <p className="mt-1.5 text-[15px] leading-relaxed text-ink/85">
                          {item.ingredients.join(", ")}
                        </p>
                      )}
                      {item.toppings && item.toppings.length > 0 && (
                        <p className="mt-1 text-[15px] leading-relaxed text-ink/85">
                          <span className="font-mono text-[12.5px] text-beet">Topped with </span>
                          {item.toppings.join(", ")}
                        </p>
                      )}
                    </m.li>
                  );
                })}
              </AnimatePresence>
            </m.ul>
          </div>
        </div>
      </div>
    </section>
  );
}
