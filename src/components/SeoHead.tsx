import { useEffect } from "react";
import { Lang, SEO, SITE_URL } from "../data/seo";

interface SeoHeadProps {
  lang: Lang;
  page?: { title: string; description: string; path: string };
}

const setMeta = (nameOrProperty: string, value: string, isProperty = false) => {
  const attr = isProperty ? "property" : "name";
  let meta = document.querySelector(`meta[${attr}="${nameOrProperty}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(attr, nameOrProperty);
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", value);
};

/** Keeps head tags in sync when the language is switched client-side (the static HTML is prerendered per language). */
export default function SeoHead({ lang, page }: SeoHeadProps) {
  useEffect(() => {
    const base = SEO[lang];
    const title = page?.title ?? base.title;
    const description = page?.description ?? base.description;
    const path = page?.path ?? base.path;
    const url = `${SITE_URL}${path}`;

    document.title = title;
    setMeta("description", description);
    setMeta("keywords", base.keywords);
    setMeta("og:title", title, true);
    setMeta("og:description", description, true);
    setMeta("og:url", url, true);
    setMeta("og:locale", base.locale, true);
    setMeta("og:locale:alternate", SEO[lang === "fa" ? "en" : "fa"].locale, true);
    setMeta("og:image:alt", base.imageAlt, true);
    setMeta("twitter:image:alt", base.imageAlt);
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", url);

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
  }, [lang, page?.title, page?.description, page?.path]);

  return null;
}
