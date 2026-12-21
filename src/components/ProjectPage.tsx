import React from "react";
import { ArrowLeft, ArrowRight, ExternalLink, Sparkles } from "lucide-react";
import { PROJECTS, type ProjectItem } from "../data/resume";
import { architectureFor } from "../data/architecture";
import { homePath, projectPath } from "../lib/routes";
import ArchitectureDiagram from "./ArchitectureDiagram";

interface ProjectPageProps {
  project: ProjectItem;
  lang: "en" | "fa";
}

export default function ProjectPage({ project, lang }: ProjectPageProps) {
  const isFa = lang === "fa";
  const Back = isFa ? ArrowRight : ArrowLeft;
  const title = isFa && project.titleFa ? project.titleFa : project.title;
  const description = isFa && project.descriptionFa ? project.descriptionFa : project.description;
  const architecture = architectureFor(project.slug);
  const others = PROJECTS.filter((item) => item.slug !== project.slug).slice(0, 4);

  return (
    <article
      data-testid={`project-page-${project.slug}`}
      className="project-page pt-28 pb-8 sm:pt-32"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <a
          href={`${homePath(lang)}#projects`}
          className="project-back inline-flex items-center gap-2 font-mono text-xs text-[#e2a15c] hover:text-[#f0c48a] min-h-[44px]"
        >
          <Back className="w-4 h-4" />
          <span>{isFa ? "بازگشت به پروژه‌ها" : "Back to projects"}</span>
        </a>

        <header className="mt-4 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-[#e2a15c]" dir="ltr">
              {project.index}
            </span>
            <span className="chip" dir="ltr">
              {project.period}
            </span>
            {project.ownership && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#8fcfc4]/10 border border-[#8fcfc4]/30">
                <Sparkles className="w-3.5 h-3.5 text-[#8fcfc4]" />
                <span className="font-mono text-[11px] font-semibold text-[#8fcfc4]">
                  {isFa && project.ownershipFa ? project.ownershipFa : project.ownership}
                </span>
              </span>
            )}
          </div>
          <h1 className="mt-4 font-display text-3xl sm:text-5xl font-semibold leading-tight text-[#f6f0e6]">
            {title}
          </h1>
          {project.role && project.role !== project.ownership && (
            <p className="mt-3 font-mono text-xs text-[#c4b8a8]">{project.role}</p>
          )}
          <p className="mt-5 text-base leading-8 text-[#c4b8a8]">{description}</p>
        </header>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>

        {project.url && (
          <div className="mt-6">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-4 py-2.5 font-mono text-xs"
            >
              <span>
                {project.url.includes("github.com")
                  ? isFa
                    ? "مشاهده در گیت‌هاب"
                    : "View on GitHub"
                  : isFa
                    ? "مشاهده آنلاین وب‌سایت"
                    : "Visit Live Platform"}
              </span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}

        {architecture ? (
          <div className="mt-10">
            <ArchitectureDiagram architecture={architecture} lang={lang} />
          </div>
        ) : (
          <section className="mt-10 rounded-2xl border border-[rgba(246,240,230,0.12)] bg-[#161318]/80 p-5 sm:p-7">
            <h2 className="font-display text-xl text-[#f6f0e6]">
              {isFa ? "جزئیات پروژه" : "Project notes"}
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#c4b8a8]">
              {isFa
                ? "شرح این پروژه همان متن رزومه یا مخزن گیت‌هاب است. نمودار معماری جداگانه‌ای برای آن در محتوای سایت نیامده است."
                : "This page keeps the resume or repository description. The site copy does not describe a separate architecture pipeline for this project."}
            </p>
          </section>
        )}

        <section className="mt-12">
          <h2 className="font-mono text-xs tracking-wide text-[#8f8478]">
            {isFa ? "پروژه‌های دیگر" : "Other projects"}
          </h2>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {others.map((item) => (
              <a
                key={item.slug}
                href={projectPath(lang, item.slug)}
                className="rounded-xl border border-[rgba(246,240,230,0.12)] bg-[#161318]/70 px-4 py-3 hover:border-[#e2a15c]/40 transition-colors min-h-[44px]"
              >
                <span className="font-mono text-[11px] text-[#e2a15c]" dir="ltr">
                  {item.index}
                </span>
                <span className="mt-1 block font-display text-[#f6f0e6]">
                  {isFa && item.titleFa ? item.titleFa : item.title}
                </span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
