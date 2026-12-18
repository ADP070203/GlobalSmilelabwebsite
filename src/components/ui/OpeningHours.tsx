"use client";

import { useEffect, useState } from "react";
import { TimeRange } from "./TimeRange";

/**
 * Opening hours table. After hydration the row for today (in the practice's
 * time zone) gets the mint dot and weight 600, so the marker is not colour
 * alone. The server render has no marker, so the page stays static.
 */
export function OpeningHours({
  rows,
  caption,
  todayLabel,
}: {
  rows: { label: string; days: readonly number[]; opens: string; closes: string; spoken: string }[];
  caption: string;
  todayLabel: string;
}) {
  const [today, setToday] = useState<number | null>(null);

  useEffect(() => {
    const read = () => {
      const name = new Intl.DateTimeFormat("en-GB", {
        weekday: "short",
        timeZone: "Europe/Brussels",
      }).format(new Date());
      const index = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(name);
      setToday(index + 1);
    };
    read();
    const timer = window.setInterval(read, 10 * 60 * 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <table className="hours t-body">
      <caption className="sr-only">{caption}</caption>
      <tbody>
        {rows.map((row) => {
          const isToday = today !== null && row.days.includes(today);
          return (
            <tr key={row.label} data-today={isToday}>
              <th scope="row">
                {row.label}
                {isToday && <span className="sr-only"> ({todayLabel})</span>}
              </th>
              <td>
                <TimeRange opens={row.opens} closes={row.closes} spoken={row.spoken} />
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
