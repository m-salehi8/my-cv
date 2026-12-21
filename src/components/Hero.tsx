import React, { useRef, useState } from "react";
import { PROFILE, SOCIALS } from "../data/resume";
import Terminal from "./Terminal";
import TerminalTyping from "./TerminalTyping";
import IstanbulClock from "./IstanbulClock";
import AgentGraph from "./AgentGraph";
import { Download, Mail, Linkedin, Github, Send, Check } from "lucide-react";

interface HeroProps {
  lang: "en" | "fa";
  onOpenCvModal: () => void;
}

export default function Hero({ lang, onOpenCvModal }: HeroProps) {
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const handleMouse = (e: React.MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    el.style.setProperty("--mx", (e.clientX / window.innerWidth - 0.5).toFixed(3));
    el.style.setProperty("--my", (e.clientY / window.innerHeight - 0.5).toFixed(3));
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      data-testid="hero-section"
      onMouseMove={handleMouse}
      className="relative min-h-[92vh] lg:min-h-[calc(100svh-3.875rem)] flex items-center overflow-hidden pt-24 pb-[calc(8.5rem+env(safe-area-inset-bottom))] sm:pt-28 sm:pb-16 lg:pt-24 lg:pb-10"
    >
      <div
        aria-hidden="true"
        style={{ transform: "translate(calc(var(--mx, 0) * -18px), calc(var(--my, 0) * -12px))" }}
        className="hero-field absolute -inset-8 pointer-events-none opacity-50 transition-transform duration-300 ease-out"
      />

      <div aria-hidden="true" className="hero-orbit h-[420px] w-[420px] -top-24 end-[-8%] opacity-70" />
      <div aria-hidden="true" className="hero-orbit h-[260px] w-[260px] -top-8 end-[6%] opacity-40" />
      <div
        aria-hidden="true"
        className="absolute -top-28 end-[-8%] h-[420px] w-[420px] rounded-full bg-[#e2a15c]/10 blur-[140px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        style={{ transform: "translate(calc(var(--mx, 0) * -70px), calc(var(--my, 0) * -40px))" }}
        className="absolute bottom-[-18%] start-[-8%] h-[380px] w-[380px] rounded-full bg-[#8fcfc4]/10 blur-[140px] pointer-events-none transition-transform duration-500 ease-out"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
        <div className="lg:col-span-7">
          <div
            style={{ animationDelay: "0s" }}
            className="hero-rise flex flex-wrap items-center gap-x-2 gap-y-1.5 mb-5 lg:mb-4"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7dcea0] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7dcea0]" />
            </span>
            <span className={`text-[#7dcea0] font-medium ${lang === "fa" ? "text-[12px] sm:text-[13px]" : "font-mono text-[11px] tracking-widest uppercase"}`}>
              {lang === "fa" ? "آماده برای فرصت‌های شغلی و پروژه‌های جدید" : "AVAILABLE FOR OPPORTUNITIES"}
            </span>
            <span aria-hidden="true" className="text-[#8f8478]">/</span>
            <IstanbulClock lang={lang} />
          </div>

          <div style={{ animationDelay: "0.1s" }} className="hero-rise">
            <p className={`mb-3 text-[#e2a15c] ${lang === "fa" ? "text-sm" : "font-mono text-[11px] tracking-[0.22em] uppercase"}`}>
              {lang === "fa" ? "مهندس ارشد بک‌اند · ایجنت‌های هوش مصنوعی" : "Senior Backend Engineer · AI Agents"}
            </p>
            <h1 className="font-display font-semibold tracking-tight text-[2.55rem] sm:text-6xl lg:text-[4.15rem] xl:text-[4.4rem] leading-[1.02]">
              <span className="text-[#f6f0e6] block">{lang === "fa" ? "محمدرضا" : "Mohammad Reza"}</span>
              <span className={`text-[#e2a15c] block mt-0.5 sm:mt-1 ${lang === "en" ? "italic" : ""}`}>{lang === "fa" ? "صالحی" : "Salehi"}</span>
              <span className="sr-only">{lang === "fa" ? "، مهندس ارشد بک‌اند و طراح سیستم" : ", Senior Backend Engineer — AI Agents & System Design"}</span>
            </h1>

            <div className="mt-4 sm:mt-5 lg:mt-4 flex items-start min-h-[3rem] sm:min-h-[1.75rem]">
              <TerminalTyping
                prefix="$"
                phrases={
                  lang === "fa"
                    ? [
                        "ایجنت‌های هوش مصنوعی و طراحی سیستم",
                        "پایتون · FASTAPI · جنگو · LANGGRAPH",
                        "ارکستراسیون ایجنت · مشاهده‌پذیری · ارزیابی",
                      ]
                    : [
                        "AI AGENTS & SYSTEM DESIGN",
                        "PYTHON · FASTAPI · DJANGO · LANGGRAPH",
                        "AGENT ORCHESTRATION · OBSERVABILITY · EVALUATION",
                      ]
                }
                className={`text-xs sm:text-sm text-[#f6f0e6] font-mono break-words ${lang === "fa" ? "tracking-normal" : "tracking-wider sm:tracking-widest uppercase"}`}
              />
            </div>
          </div>

          <p
            style={{ animationDelay: "0.2s" }}
            className="hero-rise mt-5 sm:mt-6 lg:mt-4 text-[#c4b8a8] text-sm sm:text-base lg:text-[15px] leading-7 max-w-xl lg:max-w-2xl font-normal"
          >
            {lang === "fa" ? PROFILE.heroHookFa : PROFILE.heroHook}
          </p>

          <div
            style={{ animationDelay: "0.3s" }}
            className="hero-rise mt-7 sm:mt-8 lg:mt-5 flex flex-col lg:flex-row lg:items-center gap-4 sm:gap-5 lg:gap-3"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full sm:w-auto">
              <button
                onClick={onOpenCvModal}
                className="btn-primary px-5 py-3 font-mono text-xs sm:text-sm w-full sm:w-auto text-center cursor-pointer whitespace-nowrap"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>{lang === "fa" ? "مشاهده و دریافت فایل رزومه" : "Download Resume"}</span>
              </button>

              <button
                onClick={copyEmail}
                className="btn-ghost px-4 py-3 font-mono text-xs sm:text-sm w-full sm:w-auto max-w-full overflow-hidden"
                title={lang === "fa" ? "کپی ایمیل" : "Copy email"}
              >
                <Mail className="w-4 h-4 text-[#c4b8a8] shrink-0" />
                <span className="truncate" dir="ltr">{PROFILE.email}</span>
                {copied && (
                  <span className="text-[10px] text-[#e2a15c] font-semibold flex items-center gap-1 ms-1 shrink-0">
                    <Check className="w-3 h-3" /> {lang === "fa" ? "کپی شد!" : "Copied!"}
                  </span>
                )}
              </button>
            </div>

            <div className="flex items-center gap-2.5 pt-1 lg:pt-0">
              {SOCIALS.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={soc.label}
                  className="h-11 w-11 rounded-xl border border-[rgba(246,240,230,0.12)] bg-white/5 hover:bg-[#e2a15c]/10 hover:border-[#e2a15c]/50 flex items-center justify-center text-[#c4b8a8] hover:text-[#e2a15c] transition-colors"
                >
                  {soc.id === "linkedin" && <Linkedin className="w-4 h-4" />}
                  {soc.id === "github" && <Github className="w-4 h-4" />}
                  {soc.id === "telegram" && <Send className="w-4 h-4" />}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <div
            style={{ animationDelay: "0.2s" }}
            className="hero-rise relative z-10 rounded-[1.45rem] border border-[rgba(246,240,230,0.12)] bg-[#121014]/70 p-3 sm:p-3.5 shadow-2xl"
          >
            <div
              id="hero-graph"
              data-testid="hero-graph"
              className="mb-2 px-1 scroll-mt-24"
            >
              <div className="mb-1 flex items-center justify-between gap-3 font-mono text-[10px] tracking-[0.18em] uppercase text-[#8f8478]" dir="ltr">
                <span>agent graph</span>
                <span className="text-[#8fcfc4]">trace</span>
              </div>
              <AgentGraph className="w-full h-auto" />
            </div>
            <Terminal onOpenCvModal={onOpenCvModal} lang={lang} />
          </div>
        </div>
      </div>
    </section>
  );
}
