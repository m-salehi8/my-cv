import { PROJECTS, projectBySlug, type ProjectItem } from "../data/resume";
import { Lang, SEO } from "../data/seo";

export type AppRoute =
  | { kind: "home"; lang: Lang; path: string }
  | { kind: "project"; lang: Lang; path: string; project: ProjectItem }
  | { kind: "missing"; lang: Lang; path: string };

const trimSlash = (pathname: string) => {
  if (!pathname || pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
};

export function homePath(lang: Lang): string {
  return SEO[lang].path;
}

export function projectPath(lang: Lang, slug: string): string {
  return lang === "en" ? `/en/projects/${slug}/` : `/projects/${slug}/`;
}

export function parseRoute(pathname: string): AppRoute {
  const path = trimSlash(pathname.split("?")[0] || "/");
  const lang: Lang = path === "/en" || path.startsWith("/en/") ? "en" : "fa";
  const rest = lang === "en" ? (path === "/en" ? "/" : path.slice(3) || "/") : path;

  if (rest === "/") return { kind: "home", lang, path: homePath(lang) };

  const match = rest.match(/^\/projects\/([a-z0-9-]+)$/);
  if (match) {
    const project = projectBySlug(match[1]);
    if (project) return { kind: "project", lang, path: projectPath(lang, project.slug), project };
  }

  return { kind: "missing", lang, path };
}

export function switchLangPath(pathname: string, next: Lang): string {
  const route = parseRoute(pathname);
  if (route.kind === "project") return projectPath(next, route.project.slug);
  return homePath(next);
}

export function allProjectPaths(): Array<{ lang: Lang; slug: string; path: string }> {
  return (["fa", "en"] as Lang[]).flatMap((lang) =>
    PROJECTS.map((project) => ({ lang, slug: project.slug, path: projectPath(lang, project.slug) }))
  );
}
