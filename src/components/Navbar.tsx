import React, { useState, useEffect } from "react";
import { homePath, switchLangPath } from "../lib/routes";
import { Download, Globe, Menu, X } from "lucide-react";

interface NavbarProps {
  lang: "en" | "fa";
  onToggleLang: () => void;
  onOpenCvModal: () => void;
  home?: boolean;
  path: string;
}

export default function Navbar({
  lang,
  onToggleLang,
  onOpenCvModal,
  home = false,
  path,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileMenuOpen]);

  useEffect(() => {
    const ids = ["about", "stack", "experience", "projects", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const prefix = home ? homePath(lang) : "";
  const navLinks = [
    { href: `${prefix}#about`, index: "01", label: lang === "fa" ? "درباره من" : "About" },
    { href: `${prefix}#stack`, index: "02", label: lang === "fa" ? "مهارت‌ها" : "Stack" },
    { href: `${prefix}#experience`, index: "03", label: lang === "fa" ? "سوابق کاری" : "Experience" },
    { href: `${prefix}#projects`, index: "04", label: lang === "fa" ? "پروژه‌ها" : "Projects" },
    { href: `${prefix}#contact`, index: "05", label: lang === "fa" ? "تماس" : "Contact" },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    if (home) {
      window.location.href = href;
      return;
    }
    const hash = href.includes("#") ? href.slice(href.indexOf("#")) : href;
    const el = document.querySelector(hash);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      data-testid="navbar"
      className="fixed top-0 inset-x-0 z-50 pt-[max(0.6rem,env(safe-area-inset-top))] sm:pt-4 px-3 sm:px-6 pointer-events-none transition-all duration-300"
    >
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#e2a15c] via-[#f0c48a] to-[#8fcfc4] origin-left transition-transform duration-100 ease-out"
        style={{ transform: "scaleX(var(--scroll, 0))" }}
      />

      <div
        className={`pointer-events-auto max-w-6xl mx-auto h-14 sm:h-16 rounded-2xl border transition-all duration-300 px-3 sm:px-6 flex items-center justify-between gap-2 shadow-2xl backdrop-blur-2xl ${
          scrolled
            ? "bg-[#09080a]/95 border-[#e2a15c]/25 shadow-black/80"
            : "bg-[#121014]/90 border-[rgba(246,240,230,0.14)] shadow-black/50 hover:border-[rgba(246,240,230,0.2)]"
        }`}
      >
        <button
          data-testid="nav-logo"
          dir="ltr"
          onClick={() => {
            if (home) {
              window.location.href = homePath(lang);
              return;
            }
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="font-mono text-xs sm:text-sm text-[#f6f0e6] hover:text-[#e2a15c] transition-all flex items-center gap-2 group min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-xl bg-white/[0.04] border border-[rgba(246,240,230,0.1)] hover:border-[#e2a15c]/40 hover:bg-[#e2a15c]/10 shadow-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7dcea0]" />
          </span>
          <span className="text-[#e2a15c] group-hover:translate-x-0.5 transition-transform font-bold">
            ➜
          </span>
          <span className="font-semibold tracking-wide">~/salehi</span>
        </button>

        <nav className="hidden lg:flex items-center gap-1 bg-white/[0.03] border border-[rgba(246,240,230,0.06)] p-1 rounded-xl">
          {navLinks.map((link) => (
            <button
              key={link.index}
              onClick={() => handleNavClick(link.href)}
              className={`font-mono text-xs tracking-wider px-3 py-1.5 rounded-lg transition-all min-h-[32px] ${
                activeSection === link.href
                  ? "text-[#f0c48a] bg-[#e2a15c]/16 shadow-[inset_0_0_0_1px_rgba(226,161,92,0.28)]"
                  : "text-[#c4b8a8] hover:text-[#f6f0e6] hover:bg-white/10"
              }`}
              aria-current={activeSection === link.href ? "true" : undefined}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <a
            href={switchLangPath(path, lang === "fa" ? "en" : "fa")}
            hrefLang={lang === "fa" ? "en" : "fa"}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
              e.preventDefault();
              onToggleLang();
            }}
            data-testid="lang-toggle-btn"
            className="flex items-center gap-1.5 rounded-xl border border-[rgba(246,240,230,0.1)] bg-white/5 hover:bg-white/10 px-2.5 sm:px-3 py-1.5 font-mono text-xs text-[#f6f0e6] hover:text-[#e2a15c] transition-colors min-h-[40px]"
            title={lang === "fa" ? "Switch to English" : "تغییر به فارسی"}
          >
            <Globe className="w-3.5 h-3.5 text-[#e2a15c]" />
            <span className="font-bold">{lang === "fa" ? "EN" : "فا"}</span>
          </a>

          <button
            onClick={onOpenCvModal}
            className="btn-primary hidden sm:inline-flex px-3.5 py-1.5 font-mono text-xs min-h-[40px]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CV.pdf</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl border border-[rgba(246,240,230,0.1)] text-[#f6f0e6] hover:text-white bg-white/5 min-h-[40px] min-w-[40px] flex items-center justify-center"
            aria-label={lang === "fa" ? "منو" : "Menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="pointer-events-auto max-w-6xl mx-auto mt-2 rounded-2xl border border-[rgba(246,240,230,0.15)] bg-[#09080a]/96 backdrop-blur-2xl px-4 py-4 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200 shadow-2xl">
          <nav className="flex flex-col space-y-1 font-mono text-sm">
            {navLinks.map((link) => (
              <button
                key={link.index}
                onClick={() => handleNavClick(link.href)}
                className={`flex items-center justify-between min-h-[44px] py-2 px-3 rounded-xl transition-colors ${
                  activeSection === link.href
                    ? "text-[#f0c48a] bg-[#e2a15c]/12"
                    : "text-[#f6f0e6] hover:text-[#e2a15c] hover:bg-white/5"
                } ${lang === "fa" ? "text-right" : "text-left"}`}
              >
                <span>{link.label}</span>
                <span className="text-[#e2a15c] text-xs font-semibold" dir="ltr">{link.index}</span>
              </button>
            ))}
          </nav>

          <div className="pt-2 flex flex-col gap-2.5 font-mono text-xs">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCvModal();
              }}
              className="btn-primary w-full py-3"
            >
              <Download className="w-4 h-4" />
              <span>{lang === "fa" ? "مشاهده و دانلود رزومه PDF" : "Download Resume PDF"}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
