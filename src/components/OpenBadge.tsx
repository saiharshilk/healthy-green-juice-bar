"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { getOpenStatus, type OpenStatus } from "@/lib/hours";

/** Live open/closed badge, computed in America/New_York. Re-checks every minute. */
export function OpenBadge({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<OpenStatus | null>(null);

  useEffect(() => {
    const tick = () => setStatus(getOpenStatus(site.hours, site.timezone));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="inline-flex min-w-0 items-center gap-2 font-mono text-[11.5px] sm:text-[12.5px]" aria-live="polite">
      <span
        aria-hidden
        className={`relative inline-block size-2.5 shrink-0 rounded-full ${
          status ? (status.open ? "bg-chlorophyll" : "bg-carrot") : "bg-paper/40"
        }`}
      >
        {status?.open && (
          <span className="absolute inset-0 animate-ping rounded-full bg-chlorophyll opacity-60 motion-reduce:hidden" />
        )}
      </span>
      {status ? (
        <span className="truncate">
          {/* On narrow screens the dot + "Opens 8 AM" already says closed */}
          <span className={status.open || !compact ? "" : "max-sm:sr-only"}>
            {status.label}
            <span aria-hidden> · </span>
          </span>
          <span className="opacity-90">{status.detail}</span>
        </span>
      ) : (
        <span className="opacity-70">Checking hours…</span>
      )}
    </span>
  );
}
