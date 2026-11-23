"use client";

import { AnimatePresence, m } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { orderHref, orderIsExternal, site } from "@/content/site";
import { BagIcon, CloseIcon, MenuIcon, PhoneIcon, PinIcon } from "./Icons";
import { OpenBadge } from "./OpenBadge";

import { NAV } from "@/lib/nav";

const ext = (external: boolean) => (external ? { target: "_blank", rel: "noopener noreferrer" } : {});

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`flex flex-col leading-none ${className}`}>
      <span className="font-display text-[1.55rem] tracking-tight">Healthy Green</span>
      <span className="mt-0.5 font-mono text-[10px] tracking-[0.18em]">JUICE BAR · 30 JOHN ST</span>
    </span>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Hide the nav row while scrolling down; the call/order bar always stays.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 160 && y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      toggleRef.current?.focus();
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[200] focus:bg-carrot focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>

      {/* Slim sticky bar: status, call, directions, order. Always one tap away. */}
      <div className="sticky top-0 z-50 h-[var(--topbar-h)] bg-ink text-paper">
        <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between gap-2 px-4 md:px-8">
          <div className="flex min-w-0 items-center gap-5">
            <OpenBadge compact />
            <span className="hidden font-mono text-[12.5px] text-paper/75 lg:inline">
              {site.address.corner} · {site.address.neighborhood}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <a
              href={`tel:${site.phone.tel}`}
              className="inline-flex h-9 min-w-9 items-center justify-center gap-2 rounded-full px-2 font-mono text-[12.5px] hover:text-carrot"
              aria-label={`Call ${site.phone.display}`}
            >
              <PhoneIcon className="size-[18px]" />
              <span className="hidden sm:inline">{site.phone.display}</span>
            </a>
            <a
              href={site.links.directionsUrl}
              {...ext(true)}
              className="inline-flex h-9 min-w-9 items-center justify-center gap-2 rounded-full px-2 font-mono text-[12.5px] hover:text-carrot"
              aria-label="Get directions (opens Google Maps)"
            >
              <PinIcon className="size-[18px]" />
              <span className="hidden md:inline">Directions</span>
            </a>
            <a
              href={orderHref}
              {...ext(orderIsExternal)}
              className="ml-1 inline-flex h-8 items-center gap-1.5 rounded-full bg-carrot px-3.5 text-[13px] font-semibold text-ink transition-colors hover:bg-chlorophyll"
            >
              <BagIcon className="size-4" />
              Order
            </a>
          </div>
        </div>
      </div>

      {/* Nav row, tucks under the bar while scrolling down */}
      <nav
        aria-label="Main"
        className={`sticky top-[var(--topbar-h)] z-40 border-b-2 border-ink bg-paper transition-transform duration-300 ${
          hidden && !open ? "-translate-y-full" : ""
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-4 md:px-8">
          <a href="#top" className="text-kale">
            <Wordmark />
          </a>
          <ul className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="rounded-full px-3.5 py-2 text-[15px] font-medium text-ink transition-colors hover:bg-kale hover:text-paper"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex h-11 items-center gap-2 rounded-full border-2 border-ink px-4 text-[15px] font-semibold md:hidden"
          >
            <MenuIcon className="size-5" />
            Menu
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="on-dark fixed inset-0 z-[90] flex flex-col bg-kale text-paper md:hidden"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <div className="flex h-[var(--topbar-h)] items-center justify-between bg-ink px-4">
              <OpenBadge />
            </div>
            <div className="flex h-16 items-center justify-between px-4">
              <Wordmark />
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-11 items-center gap-2 rounded-full border-2 border-paper px-4 text-[15px] font-semibold"
              >
                <CloseIcon className="size-5" />
                Close
              </button>
            </div>
            <ul className="flex flex-1 flex-col justify-center gap-1 px-6">
              {NAV.map((n, i) => (
                <m.li
                  key={n.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i + 0.05, duration: 0.3 }}
                >
                  <a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="block py-2 font-display text-[2.6rem] leading-tight hover:text-chlorophyll"
                  >
                    {n.label}
                  </a>
                </m.li>
              ))}
            </ul>
            <div className="grid grid-cols-3 gap-2 border-t border-paper/25 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <a href={`tel:${site.phone.tel}`} className="flex flex-col items-center gap-1 rounded-xl border-2 border-paper/40 py-3 text-sm font-semibold">
                <PhoneIcon className="size-5" /> Call
              </a>
              <a href={site.links.directionsUrl} {...ext(true)} className="flex flex-col items-center gap-1 rounded-xl border-2 border-paper/40 py-3 text-sm font-semibold">
                <PinIcon className="size-5" /> Directions
              </a>
              <a href={orderHref} {...ext(orderIsExternal)} className="flex flex-col items-center gap-1 rounded-xl bg-carrot py-3 text-sm font-semibold text-ink">
                <BagIcon className="size-5" /> Order
              </a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
