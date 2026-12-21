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
          <SectionItem className="lg:col-span-7 space-y-5">
            <p className="text-[#f6f0e6] text-base sm:text-lg leading-8">
              {lang === "fa" ? PROFILE.aboutStoryFa : PROFILE.aboutStory}
            </p>

            <p className="text-[#c4b8a8] text-sm sm:text-base leading-7">
              {lang === "fa" ? PROFILE.summary2Fa : PROFILE.summary2}
            </p>

            <div className="stat-rail pt-0">
              {STATS.map((s) => (
                <div key={s.testid} data-testid={s.testid}>
                  <div className="font-display font-semibold text-2xl sm:text-[1.85rem] text-[#e2a15c]" dir="ltr">
                    {s.value}
                  </div>
                  <div className={`mt-1.5 text-[11px] text-[#c4b8a8] leading-snug ${lang === "fa" ? "" : "font-mono uppercase tracking-wider"}`}>
                    {lang === "fa" ? s.labelFa : s.label}
                  </div>
                </div>
              ))}
            </div>
          </SectionItem>

          <SectionItem className="lg:col-span-5">
            <SpotlightCard className="p-3 sm:p-4">
              <div className="photo-frame relative overflow-hidden rounded-xl bg-[#121014] border border-[rgba(246,240,230,0.1)] shadow-2xl">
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

                <div className="absolute inset-0 bg-gradient-to-t from-[#09080a] via-transparent to-transparent opacity-90" />

                <div className="absolute bottom-4 inset-x-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#e2a15c] bg-[#09080a]/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[rgba(246,240,230,0.1)] w-fit">
                    <MapPin className="w-3.5 h-3.5" />
                    <span dir="ltr">{PROFILE.location}</span>
                  </div>

                  <div className="text-[#f6f0e6] font-display font-semibold text-lg leading-tight">
                    {PROFILE.fullName}
                  </div>
                  <div className="text-[#e2a15c] font-mono text-xs leading-relaxed" dir="ltr">
                    {PROFILE.role.split(" — ").map((part) => (
                      <span key={part} className="block">
                        {part}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[rgba(246,240,230,0.1)] flex flex-col gap-2 font-mono text-xs text-[#f6f0e6]">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center justify-between gap-3 min-h-[44px] px-3 py-2 rounded-lg bg-white/5 hover:bg-[#e2a15c]/10 hover:text-[#e2a15c] transition-colors"
                >
                  <span className="flex items-center gap-2 truncate">
                    <Mail className="w-3.5 h-3.5 text-[#e2a15c] shrink-0" />
                    <span className="truncate" dir="ltr">{PROFILE.email}</span>
                  </span>
                  <span className="text-[10px] text-[#e2a15c] font-semibold shrink-0">EMAIL</span>
                </a>

                <a
                  href={PROFILE.phoneHref}
                  className="flex items-center justify-between gap-3 min-h-[44px] px-3 py-2 rounded-lg bg-white/5 hover:bg-[#e2a15c]/10 hover:text-[#e2a15c] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#e2a15c] shrink-0" />
                    <bdi dir="ltr" className="ltr-num">{PROFILE.phone}</bdi>
                  </span>
                  <span className="text-[10px] text-[#e2a15c] font-semibold shrink-0">CALL</span>
                </a>
              </div>
            </SpotlightCard>
          </SectionItem>
        </div>
      </div>
    </SectionContainer>
  );
}
