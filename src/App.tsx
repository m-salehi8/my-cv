import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import MobileQuickBar from "./components/MobileQuickBar";
import SeoHead from "./components/SeoHead";
import ProjectPage from "./components/ProjectPage";
import MissingPage from "./components/MissingPage";
import { ToastProvider } from "./components/Toast";
import { ArrowUp } from "lucide-react";
import { useRootScrollProgress } from "./lib/scroll";
import { Lang } from "./data/seo";
import { parseRoute, switchLangPath } from "./lib/routes";

const CvModal = React.lazy(() => import("./components/CvModal"));

export default function App({
  initialLang = "fa",
  initialPath,
}: {
  initialLang?: Lang;
  initialPath?: string;
}) {
  const path = initialPath ?? (typeof window !== "undefined" ? window.location.pathname : "/");
  const route = parseRoute(path);
  const [lang, setLang] = useState<Lang>(route.kind === "missing" ? initialLang : route.lang);

  useRootScrollProgress();

  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const isHome = route.kind === "home";

  useEffect(() => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash;
      if (hash) {
        const checkTarget = () => {
          const el = document.querySelector(hash);
          if (el) {
            el.scrollIntoView({ behavior: "smooth" });
          }
        };
        setTimeout(checkTarget, 100);
        setTimeout(checkTarget, 500);
      } else {
        if ("scrollRestoration" in window.history) {
          window.history.scrollRestoration = "manual";
        }
        window.scrollTo(0, 0);
      }
    }

    const onScroll = () => setShowBackToTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleToggleLang = () => {
    const next: Lang = lang === "en" ? "fa" : "en";
    setLang(next);
    const nextPath = switchLangPath(window.location.pathname, next);
    window.history.replaceState({}, "", nextPath + window.location.hash);
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
  }, [lang]);

  const seoPage =
    route.kind === "project"
      ? {
          title: `${lang === "fa" && route.project.titleFa ? route.project.titleFa : route.project.title} | ${
            lang === "fa" ? "محمدرضا صالحی" : "Mohammad Reza Salehi"
          }`,
          description:
            lang === "fa" && route.project.descriptionFa
              ? route.project.descriptionFa
              : route.project.description,
          path: route.path,
        }
      : undefined;

  return (
    <ToastProvider>
      <SeoHead lang={lang} page={seoPage} />
      <div
        className={`page-canvas min-h-screen text-[#f6f0e6] antialiased selection:bg-[#e2a15c]/30 selection:text-[#f0c48a] overflow-x-hidden w-full relative ${
          lang === "fa" ? "font-vazirmatn" : ""
        }`}
        dir={lang === "fa" ? "rtl" : "ltr"}
      >
        <div className="page-grain" aria-hidden="true" />
        <a href="#main" className="skip-link">
          {lang === "fa" ? "رفتن به محتوا" : "Skip to content"}
        </a>

        <Navbar
          lang={lang}
          onToggleLang={handleToggleLang}
          onOpenCvModal={() => setCvModalOpen(true)}
          home={!isHome}
          path={path}
        />

        <main id="main" className="pb-[calc(10rem+env(safe-area-inset-bottom))] lg:pb-0">
          {route.kind === "project" ? (
            <ProjectPage project={route.project} lang={lang} />
          ) : route.kind === "missing" ? (
            <MissingPage lang={lang} />
          ) : (
            <>
              <Hero lang={lang} onOpenCvModal={() => setCvModalOpen(true)} />
              <About lang={lang} />
              <Skills lang={lang} />
              <Experience lang={lang} />
              <Projects lang={lang} />
              <Footer lang={lang} onOpenCvModal={() => setCvModalOpen(true)} />
            </>
          )}
        </main>

        <MobileQuickBar
          lang={lang}
          onToggleLang={handleToggleLang}
          onOpenCvModal={() => setCvModalOpen(true)}
          home={!isHome}
          path={path}
        />

        <React.Suspense fallback={null}>
          {cvModalOpen && (
            <CvModal
              isOpen={cvModalOpen}
              onClose={() => setCvModalOpen(false)}
              lang={lang}
            />
          )}
        </React.Suspense>

        {showBackToTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label={lang === "fa" ? "بازگشت به بالا" : "Back to top"}
            className="fixed bottom-8 end-4 lg:end-8 z-40 hidden lg:flex h-11 w-11 rounded-xl border border-[#e2a15c]/30 bg-[#121014]/90 backdrop-blur-xl text-[#e2a15c] hover:bg-[#e2a15c]/15 hover:border-[#e2a15c]/60 focus-visible:outline-none transition-all shadow-lg shadow-black/50 items-center justify-center animate-in fade-in zoom-in-95 cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}
      </div>
    </ToastProvider>
  );
}
