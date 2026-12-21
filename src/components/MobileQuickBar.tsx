import React from "react";
import { homePath, switchLangPath } from "../lib/routes";
import { Download, Mail, Globe } from "lucide-react";

interface MobileQuickBarProps {
  lang: "en" | "fa";
  onToggleLang: () => void;
  onOpenCvModal: () => void;
  home?: boolean;
  path: string;
}

export default function MobileQuickBar({
  lang,
  onToggleLang,
  onOpenCvModal,
  home = false,
  path,
}: MobileQuickBarProps) {
  const scrollTo = (id: string) => {
    if (home) {
      window.location.href = `${homePath(lang)}${id}`;
      return;
    }
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] inset-x-3 z-40 lg:hidden pointer-events-auto">
      <div className="flex items-center justify-around p-1.5 rounded-2xl bg-[#09080a]/96 border border-[rgba(246,240,230,0.15)] backdrop-blur-2xl shadow-2xl shadow-black/80 font-mono text-xs">
        <button
          onClick={onOpenCvModal}
          className="group flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-[#f6f0e6] hover:text-[#e2a15c] hover:bg-white/5 active:scale-95 transition-all min-h-[48px] min-w-[72px] justify-center cursor-pointer"
        >
          <div className="flex items-center justify-center">
            <Download className="w-4 h-4 text-[#8fcfc4] transition-colors" />
          </div>
          <span className="text-[11px]">{lang === "fa" ? "رزومه" : "CV"}</span>
        </button>

        <button
          onClick={() => scrollTo("#contact")}
          className="group flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-[#f6f0e6] hover:text-[#e2a15c] hover:bg-white/5 active:scale-95 transition-all min-h-[48px] min-w-[72px] justify-center relative cursor-pointer"
        >
          <span className="relative flex items-center justify-center">
            <Mail className="w-4 h-4 text-[#e2a15c] transition-colors" />
            <span className="absolute -top-0.5 -end-0.5 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7dcea0] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7dcea0] shadow-[0_0_6px_#7dcea0]" />
            </span>
          </span>
          <span className="text-[11px]">{lang === "fa" ? "همکاری" : "Contact"}</span>
        </button>

        <a
          href={switchLangPath(path, lang === "fa" ? "en" : "fa")}
          hrefLang={lang === "fa" ? "en" : "fa"}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
            e.preventDefault();
            onToggleLang();
          }}
          className="group flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-[#f6f0e6] hover:text-[#e2a15c] hover:bg-white/5 active:scale-95 transition-all min-h-[48px] min-w-[72px] justify-center cursor-pointer"
        >
          <div className="flex items-center justify-center">
            <Globe className="w-4 h-4 text-[#e2a15c] transition-colors" />
          </div>
          <span className="text-[11px] font-bold">{lang === "fa" ? "EN" : "فا"}</span>
        </a>
      </div>
    </div>
  );
}
