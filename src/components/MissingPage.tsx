import React from "react";
import { homePath } from "../lib/routes";

export default function MissingPage({ lang }: { lang: "en" | "fa" }) {
  const isFa = lang === "fa";
  return (
    <section className="pt-32 pb-16 px-4" data-testid="missing-page">
      <div className="max-w-xl mx-auto text-center">
        <p className="font-mono text-xs text-[#e2a15c]">404</p>
        <h1 className="mt-3 font-display text-3xl text-[#f6f0e6]">
          {isFa ? "این صفحه پیدا نشد" : "This page was not found"}
        </h1>
        <a href={homePath(lang)} className="btn-primary mt-6 px-4 py-2.5 font-mono text-xs">
          {isFa ? "بازگشت به خانه" : "Back home"}
        </a>
      </div>
    </section>
  );
}
