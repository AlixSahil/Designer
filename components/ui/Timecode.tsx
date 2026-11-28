"use client";

import { useEffect, useState } from "react";

/** Running SMPTE-style timecode at 24 fps, measured from page load. */
export function Timecode({ className = "" }: { className?: string }) {
  const [tc, setTc] = useState("00:00:00:00");
  useEffect(() => {
    const start = performance.now();
    const id = setInterval(() => {
      const f = Math.floor(((performance.now() - start) / 1000) * 24);
      const ff = f % 24, s = Math.floor(f / 24) % 60, m = Math.floor(f / 1440) % 60, h = Math.floor(f / 86400);
      setTc([h, m, s, ff].map((n) => String(n).padStart(2, "0")).join(":"));
    }, 1000 / 24);
    return () => clearInterval(id);
  }, []);
  return <span className={`tabular-nums ${className}`}>{tc}</span>;
}

/** Live local time for the designer's time zone. */
export function LocalTime({ timeZone, className = "" }: { timeZone: string; className?: string }) {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, [timeZone]);
  return <span className={`tabular-nums ${className}`}>{time}</span>;
}
