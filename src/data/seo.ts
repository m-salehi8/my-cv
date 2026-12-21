export type Lang = "en" | "fa";

export const SITE_URL = "https://salehi.my";

/** Spellings people search the name by; used in JSON-LD alternateName and the keywords meta. */
export const NAME_VARIANTS = {
  fa: ["محمدرضا صالحی", "محمد رضا صالحی", "محمد صالحی", "محمدصالحی"],
  en: ["Mohammadreza Salehi", "Mohammad Reza Salehi", "Mohammad Salehi", "Mohamadreza Salehi"],
};

export const SEO: Record<
  Lang,
  { title: string; description: string; keywords: string; path: string; locale: string; imageAlt: string }
> = {
  fa: {
    title: "محمدرضا صالحی (محمد صالحی) | مهندس ارشد بک‌اند — ایجنت‌های هوش مصنوعی و طراحی سیستم",
    description:
      "وب‌سایت رسمی محمدرضا صالحی (محمد صالحی)، مهندس بک‌اند و طراح سیستم با بیش از ۵ سال تجربه در پایتون، جنگو، FastAPI، LangChain و LangGraph. رزومه و راه‌های تماس.",
    keywords: [
      ...NAME_VARIANTS.fa,
      "محمدرضا صالحی برنامه نویس",
      "محمد صالحی برنامه نویس",
      "محمدصالحی برنامه نویس",
      "برنامه نویس پایتون",
      "توسعه دهنده بک اند",
      "رزومه محمدرضا صالحی",
      "Mohammadreza Salehi",
    ].join("، "),
    path: "/",
    locale: "fa_IR",
    imageAlt: "محمدرضا صالحی (محمد صالحی)، مهندس ارشد بک‌اند و طراح سیستم",
  },
  en: {
    title: "Mohammad Reza Salehi — Senior Backend Engineer, AI Agents & System Design",
    description:
      "Official site of Mohammad Reza Salehi, a senior backend engineer and system designer with 5+ years of experience in Python, Django, FastAPI, LangChain and LangGraph. CV and contact.",
    keywords: [
      ...NAME_VARIANTS.en,
      "Mohammad Salehi developer",
      "Mohammadreza Salehi programmer",
      "Python backend developer",
      "محمدرضا صالحی",
    ].join(", "),
    path: "/en/",
    locale: "en_US",
    imageAlt: "Mohammad Reza Salehi, senior backend engineer and system designer",
  },
};

export const langFromPath = (pathname: string): Lang => (pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fa");
