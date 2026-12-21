import React, { useEffect, useState } from "react";

const fmt = () =>
  new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Tehran" }).format(new Date());

/** Local time in Tehran. Rendered after mount so the prerendered HTML stays time-independent. */
export default function IstanbulClock({ lang }: { lang: "en" | "fa" }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="font-mono text-[11px] text-slate-300 tabular-nums" dir="ltr" title="Asia/Tehran">
      {lang === "fa" ? "تهران" : "Tehran"} {time || "--:--"}
    </span>
  );
}
