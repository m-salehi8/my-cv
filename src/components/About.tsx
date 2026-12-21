import React from "react";
import { PROFILE, STATS } from "../data/resume";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";
import SectionContainer, { SectionItem } from "./SectionContainer";
import { MapPin, Mail, Phone } from "lucide-react";

interface AboutProps {
  lang: "en" | "fa";
}

export default function About({ lang }: AboutProps) {
  return (
    <SectionContainer id="about" dataTestId="about-section" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          route="/about"
          meta={lang === "fa" ? "۵ سال سابقه" : "5 years in production"}
          title={lang === "fa" ? "فلسفه و رویکرد توسعه" : "Engineering philosophy"}
          testid="about-heading"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Narrative & Stats */}
          <SectionItem className="lg:col-span-7 space-y-5">
            <p className="text-slate-200 text-base sm:text-lg leading-8">
              {lang === "fa" ? PROFILE.aboutStoryFa : PROFILE.aboutStory}
            </p>

            <p className="text-slate-300 text-sm sm:text-base leading-7">
              {lang === "fa" ? PROFILE.summary2Fa : PROFILE.summary2}
            </p>

            {/* Stats Counter Cards with Spotlight */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-2 items-stretch">
              {STATS.map((s, i) => (
                <SectionItem key={s.testid} index={i} className="h-full">
                  <SpotlightCard className="h-full p-4 text-center flex flex-col justify-center items-center min-h-[96px]">
                    <div className="font-display font-extrabold text-2xl sm:text-3xl text-emerald-400" dir="ltr">
                      {s.value}
                    </div>
                    <div className={`mt-1.5 text-[11px] text-slate-300 leading-snug ${lang === "fa" ? "" : "font-mono uppercase tracking-wider"}`}>
                      {lang === "fa" ? s.labelFa : s.label}
                    </div>
                  </SpotlightCard>
                </SectionItem>
              ))}
            </div>
          </SectionItem>

          {/* Right Column: Profile Card with Photo and Spotlight */}
          <SectionItem className="lg:col-span-5">
            <SpotlightCard className="p-3 sm:p-4">
              {/* Photo frame */}
              <div className="relative overflow-hidden rounded-xl bg-slate-900 border border-white/10 shadow-2xl">
                <picture>
                  <source srcSet="/profile.webp" type="image/webp" />
                  <img
                    data-testid="about-profile-photo"
                    src="/profile.jpg"
                    alt={
                      lang === "fa"
                        ? "محمدرضا صالحی — توسعه‌دهنده بک‌اند پایتون و مهندس نرم‌افزار"
                        : "Mohammad Reza Salehi — Senior Backend Engineer"
                    }
                    width="760"
                    height="815"
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[4/5] object-cover object-top transition-transform duration-700 hover:scale-105"
                  />
                </picture>

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E17] via-transparent to-transparent opacity-85" />

                {/* Overlay info */}
                <div className="absolute bottom-4 inset-x-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-emerald-300 bg-[#0A0E17]/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 w-fit">
                    <MapPin className="w-3.5 h-3.5" />
                    <span dir="ltr">{PROFILE.location}</span>
                  </div>

                  <div className="text-white font-display font-bold text-lg leading-tight">
                    {PROFILE.fullName}
                  </div>
                  <div className="text-emerald-300 font-mono text-xs leading-relaxed" dir="ltr">
                    {PROFILE.role.split(" — ").map((part) => (
                      <span key={part} className="block">
                        {part}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Contact pills below photo */}
              <div className="mt-4 pt-3 border-t border-white/10 flex flex-col gap-2 font-mono text-xs text-slate-200">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center justify-between gap-3 min-h-[44px] px-3 py-2 rounded-lg bg-white/5 hover:bg-emerald-500/10 hover:text-emerald-300 transition-colors"
                >
                  <span className="flex items-center gap-2 truncate text-slate-200 hover:text-emerald-300">
                    <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate" dir="ltr">{PROFILE.email}</span>
                  </span>
                  <span className="text-[10px] text-emerald-400 font-semibold shrink-0">EMAIL</span>
                </a>

                <a
                  href={PROFILE.phoneHref}
                  className="flex items-center justify-between gap-3 min-h-[44px] px-3 py-2 rounded-lg bg-white/5 hover:bg-emerald-500/10 hover:text-emerald-300 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <bdi dir="ltr" className="ltr-num">{PROFILE.phone}</bdi>
                  </span>
                  <span className="text-[10px] text-emerald-400 font-semibold shrink-0">CALL</span>
                </a>
              </div>
            </SpotlightCard>
          </SectionItem>
        </div>
      </div>
    </SectionContainer>
  );
}
