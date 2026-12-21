import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { PROJECTS, ProjectItem } from "../data/resume";
import { projectPath } from "../lib/routes";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";
import SectionContainer, { SectionItem } from "./SectionContainer";
import { ExternalLink, FolderGit2, X, CheckCircle2, ArrowRight, ArrowLeft, Sparkles, Github } from "lucide-react";

interface ProjectsProps {
  lang: "en" | "fa";
}

const RESUME_PROJECTS = PROJECTS.filter((proj) => proj.period !== "GitHub");
const FEATURED_PROJECTS = RESUME_PROJECTS.filter((proj) => proj.ownership);
const OTHER_RESUME_PROJECTS = RESUME_PROJECTS.filter((proj) => !proj.ownership);
const GITHUB_PROJECTS = PROJECTS.filter((proj) => proj.period === "GitHub");

export default function Projects({ lang }: ProjectsProps) {
  const [activeProjectModal, setActiveProjectModal] = useState<ProjectItem | null>(null);
  const isFa = lang === "fa";
  const Arrow = isFa ? ArrowLeft : ArrowRight;

  useEffect(() => {
    if (!activeProjectModal) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActiveProjectModal(null);
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [activeProjectModal]);

  const openProject = (proj: ProjectItem) => {
    window.location.href = projectPath(lang, proj.slug);
  };
  const quickView = (proj: ProjectItem) => setActiveProjectModal(proj);

  return (
    <SectionContainer
      id="projects"
      dataTestId="projects-section"
      className="py-20 sm:py-28 relative"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          route="/projects"
          meta={
            isFa
              ? `${PROJECTS.length} پروژه · شامل ۲ محصول مستقل`
              : `${PROJECTS.length} projects · incl. 2 independent products`
          }
          title={isFa ? "پروژه‌های کلیدی و معماری‌های توسعه‌یافته" : "Featured engineering projects"}
          testid="projects-heading"
        />

        <ProjectGroup
          label={isFa ? "محصولات مستقل" : "Independent products"}
          projects={FEATURED_PROJECTS}
          lang={lang}
          startIndex={0}
          onOpen={openProject}
          onQuickView={quickView}
          Arrow={Arrow}
          featured
        />

        <ProjectGroup
          label={isFa ? "پروژه‌های رزومه" : "Resume projects"}
          projects={OTHER_RESUME_PROJECTS}
          lang={lang}
          startIndex={FEATURED_PROJECTS.length}
          onOpen={openProject}
          onQuickView={quickView}
          Arrow={Arrow}
        />

        <GithubGroup
          projects={GITHUB_PROJECTS}
          lang={lang}
          startIndex={RESUME_PROJECTS.length}
          onOpen={openProject}
          onQuickView={quickView}
        />

        {activeProjectModal && typeof document !== "undefined" && document.body && createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in"
            onClick={() => setActiveProjectModal(null)}
          >
            <div
              className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-[#161318] border border-[rgba(246,240,230,0.15)] rounded-t-2xl sm:rounded-2xl shadow-2xl p-5 sm:p-8 space-y-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <span className="font-mono text-xs text-[#e2a15c]" dir="ltr">
                    {activeProjectModal.index}
                  </span>
                  <h3 id="project-modal-title" className="text-xl sm:text-2xl font-display font-semibold text-[#f6f0e6] mt-1 leading-snug">
                    {isFa && activeProjectModal.titleFa
                      ? activeProjectModal.titleFa
                      : activeProjectModal.title}
                  </h3>
                  <p className="text-[#c4b8a8] text-xs font-mono mt-1.5">
                    {activeProjectModal.role} · {activeProjectModal.period}
                  </p>
                </div>

                <button
                  onClick={() => setActiveProjectModal(null)}
                  aria-label={isFa ? "بستن" : "Close"}
                  className="p-2 rounded-lg border border-[rgba(246,240,230,0.1)] text-[#c4b8a8] hover:text-white bg-white/5 min-h-[40px] min-w-[40px] flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {activeProjectModal.ownership && (
                <div className="rounded-xl border border-[#8fcfc4]/30 bg-[#8fcfc4]/[0.07] p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-4 h-4 text-[#8fcfc4] shrink-0" />
                    <span className="font-mono text-xs font-bold text-[#8fcfc4]">
                      {isFa && activeProjectModal.ownershipFa
                        ? activeProjectModal.ownershipFa
                        : activeProjectModal.ownership}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      {
                        step: isFa ? "ایده و طراحی محصول" : "Product Idea & Design",
                        text: isFa
                          ? "مسئله، معماری و تصمیم‌های کلیدی محصول توسط خودم تعریف و طراحی شد."
                          : "The problem, the architecture and every key product decision were defined and designed by me.",
                      },
                      {
                        step: isFa ? "توسعه و پیاده‌سازی" : "Development & Implementation",
                        text: isFa
                          ? "بک‌اند، فرانت‌اند، موتور داده و زیرساخت — همه از صفر توسط خودم کدنویسی شد."
                          : "Backend, frontend, data engine and infrastructure — all written from scratch by me.",
                      },
                      {
                        step: isFa ? "مالکیت کامل محصول" : "Full Ownership",
                        text: isFa
                          ? "محصول شخصی من است؛ طراحی، توسعه و نگهداری کامل توسط خودم انجام می‌شود."
                          : "It is my own product; design, development and maintenance are entirely mine.",
                      },
                    ].map((b) => (
                      <div key={b.step} className="rounded-lg bg-black/25 border border-white/5 p-3">
                        <div className="font-mono text-[11px] font-semibold text-[#8fcfc4] mb-1">
                          {b.step}
                        </div>
                        <p className="text-[12px] leading-relaxed text-[#f6f0e6]">{b.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#8f8478] mb-2">
                  {isFa ? "خلاصه معماری و نقش در پروژه" : "Architecture & Contributions"}
                </h4>
                <p className="text-[#f6f0e6] text-sm leading-7">
                  {isFa && activeProjectModal.descriptionFa
                    ? activeProjectModal.descriptionFa
                    : activeProjectModal.description}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#8f8478] mb-2">
                  {isFa ? "فناوری‌ها و پروتکل‌های به‌کاررفته" : "Technologies & Infrastructure"}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeProjectModal.tags.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-md bg-[#e2a15c]/10 border border-[#e2a15c]/30 font-mono text-xs text-[#f0c48a]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[rgba(246,240,230,0.1)] flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
                <a
                  href={projectPath(lang, activeProjectModal.slug)}
                  className="btn-primary px-4 py-2.5 font-mono text-xs"
                >
                  {isFa ? "صفحه پروژه" : "Project page"}
                </a>
                {activeProjectModal.url ? (
                  <a
                    href={activeProjectModal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary px-4 py-2.5 font-mono text-xs"
                  >
                    <span>
                      {activeProjectModal.url.includes("github.com")
                        ? isFa
                          ? "مشاهده در گیت‌هاب"
                          : "View on GitHub"
                        : isFa
                          ? "مشاهده آنلاین وب‌سایت"
                          : "Visit Live Platform"}
                    </span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <span className="font-mono text-xs text-[#c4b8a8] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#e2a15c]" />
                    <span>
                      {activeProjectModal.ownership
                        ? isFa
                          ? "محصول شخصی — در دسترس برای دموی زنده"
                          : "My own product — live demo available on request"
                        : isFa
                          ? "جزئیات این پروژه در رزومه آمده است"
                          : "Details for this project are listed on the CV"}
                    </span>
                  </span>
                )}

                <button
                  onClick={() => setActiveProjectModal(null)}
                  className="btn-ghost px-4 py-2.5 font-mono text-xs"
                >
                  {isFa ? "بستن" : "Close"}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
      </div>
    </SectionContainer>
  );
}

function ProjectGroup({
  label,
  projects,
  lang,
  startIndex,
  onOpen,
  onQuickView,
  Arrow,
  featured = false,
}: {
  label: string;
  projects: ProjectItem[];
  lang: "en" | "fa";
  startIndex: number;
  onOpen: (proj: ProjectItem) => void;
  onQuickView: (proj: ProjectItem) => void;
  Arrow: typeof ArrowRight;
  featured?: boolean;
}) {
  const isFa = lang === "fa";

  return (
    <div className={startIndex === 0 ? "" : "mt-12 sm:mt-14"}>
      <div className="mb-5 flex items-center gap-3">
        <h3 className="font-mono text-xs sm:text-sm text-[#f6f0e6] tracking-wide">{label}</h3>
        <span className="h-px flex-1 bg-[rgba(246,240,230,0.08)]" />
        <span className="font-mono text-[11px] text-[#8f8478]" dir="ltr">
          {String(projects.length).padStart(2, "0")}
        </span>
      </div>

      <div className={`grid grid-cols-1 ${featured ? "lg:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"} gap-4 sm:gap-6`}>
        {projects.map((proj, i) => {
          const title = isFa && proj.titleFa ? proj.titleFa : proj.title;
          const description = isFa && proj.descriptionFa ? proj.descriptionFa : proj.description;
          const showRole = proj.role && proj.role !== proj.ownership && proj.role !== "GitHub repository";

          return (
            <SectionItem key={proj.testid} index={startIndex + i} className="h-full">
              <SpotlightCard
                data-testid={proj.testid}
                role="button"
                tabIndex={0}
                aria-label={title}
                onClick={() => onOpen(proj)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpen(proj);
                  }
                }}
                className={`h-full p-5 sm:p-6 flex flex-col justify-between group cursor-pointer focus-visible:outline-none ${featured ? "featured-card sm:p-7" : ""}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-[rgba(246,240,230,0.08)]">
                    <div className="flex items-center gap-2 min-w-0">
                      <FolderGit2 className="w-4 h-4 text-[#e2a15c] shrink-0" />
                      <span className={`font-display text-[#e2a15c] ${featured ? "text-2xl" : "text-sm font-semibold"}`} dir="ltr">
                        {proj.index}
                      </span>
                    </div>
                    <span className="chip shrink-0" dir="ltr">
                      {proj.period}
                    </span>
                  </div>

                  <h3 className={`mt-4 font-display font-semibold text-[#f6f0e6] group-hover:text-[#e2a15c] transition-colors leading-snug ${featured ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"}`}>
                    {title}
                  </h3>

                  {proj.ownership && (
                    <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#8fcfc4]/10 border border-[#8fcfc4]/30">
                      <Sparkles className="w-3.5 h-3.5 text-[#8fcfc4] shrink-0" />
                      <span className="font-mono text-[11px] font-semibold text-[#8fcfc4] leading-tight">
                        {isFa && proj.ownershipFa ? proj.ownershipFa : proj.ownership}
                      </span>
                    </div>
                  )}

                  {showRole && (
                    <div className="mt-2 font-mono text-xs text-[#c4b8a8]">
                      {proj.role}
                    </div>
                  )}

                  <p className={`mt-3.5 text-[#c4b8a8] text-sm leading-7 ${featured ? "line-clamp-4" : "line-clamp-3"}`}>
                    {description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[rgba(246,240,230,0.08)]">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {proj.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3 font-mono text-xs">
                    <span className="text-[#e2a15c] group-hover:text-[#f0c48a] flex items-center gap-1">
                      <span>{isFa ? "صفحه پروژه" : "Project page"}</span>
                      <Arrow className={`w-3.5 h-3.5 transition-transform ${isFa ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"}`} />
                    </span>

                    <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onQuickView(proj);
                      }}
                      className="inline-flex items-center rounded-lg border border-[rgba(246,240,230,0.1)] bg-white/5 px-2.5 py-1.5 text-[#c4b8a8] hover:text-[#e2a15c] hover:border-[#e2a15c]/30 transition-colors min-h-[36px]"
                    >
                      {isFa ? "نمای سریع" : "Quick view"}
                    </button>

                    {proj.url && (
                      <a
                        href={proj.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={
                          proj.url.includes("github.com")
                            ? isFa
                              ? "مشاهده در گیت‌هاب"
                              : "View on GitHub"
                            : isFa
                              ? "مشاهده آنلاین وب‌سایت"
                              : "Visit Live Platform"
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[rgba(246,240,230,0.1)] bg-white/5 px-2.5 py-1.5 text-[#c4b8a8] hover:text-[#e2a15c] hover:border-[#e2a15c]/30 transition-colors min-h-[36px]"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">
                          {proj.url.includes("github.com") ? "GitHub" : isFa ? "وب‌سایت" : "Live"}
                        </span>
                      </a>
                    )}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </SectionItem>
          );
        })}
      </div>
    </div>
  );
}

function GithubGroup({
  projects,
  lang,
  startIndex,
  onOpen,
  onQuickView,
}: {
  projects: ProjectItem[];
  lang: "en" | "fa";
  startIndex: number;
  onOpen: (proj: ProjectItem) => void;
  onQuickView: (proj: ProjectItem) => void;
}) {
  const isFa = lang === "fa";

  return (
    <div className="mt-12 sm:mt-14">
      <div className="mb-5 flex items-center gap-3">
        <h3 className="font-mono text-xs sm:text-sm text-[#f6f0e6] tracking-wide">GitHub</h3>
        <span className="h-px flex-1 bg-[rgba(246,240,230,0.08)]" />
        <span className="font-mono text-[11px] text-[#8f8478]" dir="ltr">
          {String(projects.length).padStart(2, "0")}
        </span>
      </div>

      <div className="space-y-3">
        {projects.map((proj, i) => {
          const title = isFa && proj.titleFa ? proj.titleFa : proj.title;
          const description = isFa && proj.descriptionFa ? proj.descriptionFa : proj.description;

          return (
            <SectionItem key={proj.testid} index={startIndex + i}>
              <div
                data-testid={proj.testid}
                role="button"
                tabIndex={0}
                aria-label={title}
                onClick={() => onOpen(proj)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpen(proj);
                  }
                }}
                className="repo-row cursor-pointer focus-visible:outline-none"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Github className="w-4 h-4 text-[#e2a15c] shrink-0" />
                  <span className="font-mono text-xs text-[#8f8478]" dir="ltr">{proj.index}</span>
                  <h3 className="font-display font-semibold text-[#f6f0e6] truncate">{title}</h3>
                </div>
                <p className="text-sm text-[#c4b8a8] leading-6 md:truncate">{description}</p>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onQuickView(proj);
                      }}
                      className="inline-flex items-center rounded-lg border border-[rgba(246,240,230,0.1)] bg-white/5 px-2.5 py-1.5 text-[#c4b8a8] hover:text-[#e2a15c] hover:border-[#e2a15c]/30 transition-colors min-h-[36px]"
                    >
                      {isFa ? "نمای سریع" : "Quick view"}
                    </button>
                    {proj.url && (
                      <a
                        href={proj.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={isFa ? "مشاهده در گیت‌هاب" : "View on GitHub"}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[rgba(246,240,230,0.1)] bg-white/5 px-2.5 py-1.5 text-[#c4b8a8] hover:text-[#e2a15c] hover:border-[#e2a15c]/30 transition-colors min-h-[36px] shrink-0"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </SectionItem>
          );
        })}
      </div>
    </div>
  );
}
