import React from "react";
import { SEO } from "../data/seo";
import { Download, Mail, Globe } from "lucide-react";

interface MobileQuickBarProps {
  lang: "en" | "fa";
  onToggleLang: () => void;
  onOpenCvModal: () => void;
}

export default function MobileQuickBar({
  lang,
  onToggleLang,
  onOpenCvModal,
}: MobileQuickBarProps) {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] inset-x-3 z-40 lg:hidden pointer-events-auto">
      <div className="flex items-center justify-around p-1.5 rounded-2xl bg-[#090E17]/96 border border-white/15 backdrop-blur-2xl shadow-2xl shadow-black/80 font-mono text-xs">
        {/* CV Modal Trigger */}
        <button
          onClick={onOpenCvModal}
          className="group flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-slate-200 hover:text-emerald-300 hover:bg-white/5 active:scale-95 transition-all min-h-[48px] min-w-[72px] justify-center cursor-pointer"
        >
          <div className="flex items-center justify-center">
            <Download className="w-4 h-4 text-cyan-300 transition-colors" />
          </div>
          <span className="text-[11px]">{lang === "fa" ? "رزومه" : "CV"}</span>
        </button>

        {/* Contact Modal Trigger with Pulse Indicator */}
        <button
          onClick={() => scrollTo("#contact")}
          className="group flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-slate-200 hover:text-emerald-300 hover:bg-white/5 active:scale-95 transition-all min-h-[48px] min-w-[72px] justify-center relative cursor-pointer"
        >
          <span className="relative flex items-center justify-center">
            <Mail className="w-4 h-4 text-emerald-400 transition-colors" />
            <span className="absolute -top-0.5 -end-0.5 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_6px_#10b981]" />
            </span>
          </span>
          <span className="text-[11px]">{lang === "fa" ? "همکاری" : "Contact"}</span>
        </button>

        {/* Language Toggle */}
        <a
          href={SEO[lang === "fa" ? "en" : "fa"].path}
          hrefLang={lang === "fa" ? "en" : "fa"}
          onClick={(e) => {
            // Plain clicks switch in place; modified clicks open the other language's URL normally.
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
            e.preventDefault();
            onToggleLang();
          }}
          className="group flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-slate-200 hover:text-emerald-300 hover:bg-white/5 active:scale-95 transition-all min-h-[48px] min-w-[72px] justify-center cursor-pointer"
        >
          <div className="flex items-center justify-center">
            <Globe className="w-4 h-4 text-emerald-400 transition-colors" />
          </div>
          <span className="text-[11px] font-bold">{lang === "fa" ? "EN" : "فا"}</span>
        </a>
      </div>
    </div>
  );
}
