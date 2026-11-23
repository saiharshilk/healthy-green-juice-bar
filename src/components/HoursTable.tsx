"use client";

import { useEffect, useState } from "react";
import { site, type DayKey } from "@/content/site";
import { DAY_NAMES, WEEK_ORDER, formatTime, zonedNow } from "@/lib/hours";

/** Weekly hours; today's row is highlighted (New York time). */
export function HoursTable() {
  const [today, setToday] = useState<DayKey | null>(null);
  useEffect(() => setToday(zonedNow(site.timezone).day), []);

  return (
    <table className="w-full max-w-md border-collapse font-mono text-[14px]">
      <caption className="sr-only">Opening hours</caption>
      <tbody>
        {WEEK_ORDER.map((d) => {
          const h = site.hours[d];
          const isToday = d === today;
          return (
            <tr
              key={d}
              className={`border-b border-ink/20 ${isToday ? "bg-kale text-paper" : ""}`}
              aria-current={isToday ? "date" : undefined}
            >
              <th scope="row" className="py-2.5 pl-3 text-left font-medium">
                {DAY_NAMES[d]}
                {isToday && <span className="ml-2 rounded-sm bg-chlorophyll px-1.5 py-0.5 text-[11px] font-bold text-ink">Today</span>}
              </th>
              <td className="py-2.5 pr-3 text-right">
                {h ? `${formatTime(h.open)} – ${formatTime(h.close)}` : "Closed"}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
