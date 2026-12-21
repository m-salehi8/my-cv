import React from "react";
import { SKILLS } from "../data/resume";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";
import SectionContainer, { SectionItem } from "./SectionContainer";
import { Code, Database, Server, Bug, Sparkles, Layers } from "lucide-react";

interface SkillsProps {
  lang: "en" | "fa";
}

export default function Skills({ lang }: SkillsProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "code":
        return <Code className="w-5 h-5 text-[#e2a15c]" />;
      case "database":
        return <Database className="w-5 h-5 text-[#8fcfc4]" />;
      case "server":
        return <Server className="w-5 h-5 text-[#8fcfc4]" />;
      case "spider":
        return <Bug className="w-5 h-5 text-[#e2a15c]" />;
      case "sparkles":
        return <Sparkles className="w-5 h-5 text-[#e2a15c]" />;
      case "layers":
        return <Layers className="w-5 h-5 text-[#8fcfc4]" />;
      default:
        return <Code className="w-5 h-5 text-[#e2a15c]" />;
    }
  };

  return (
    <SectionContainer
      id="stack"
      dataTestId="skills-section"
      className="py-20 sm:py-28 relative"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          route="/stack"
          meta={lang === "fa" ? `${SKILLS.length} حوزه · ${SKILLS.reduce((n, c) => n + c.items.length, 0)} ابزار` : `${SKILLS.length} domains · ${SKILLS.reduce((n, c) => n + c.items.length, 0)} tools`}
          title={lang === "fa" ? "ماتریس فناوری‌ها و مهارت‌ها" : "Tech stack matrix"}
          testid="skills-heading"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {SKILLS.map((cat, i) => (
            <SectionItem key={cat.testid} index={i % 3} className="h-full">
              <SpotlightCard className="h-full p-5 sm:p-6 group">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-[rgba(246,240,230,0.08)]">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-[#e2a15c]/10 border border-[#e2a15c]/20 group-hover:bg-[#e2a15c]/16 transition-colors">
                        {getIcon(cat.icon)}
                      </div>
                      <div>
                        <h3 className="font-display font-semibold text-base sm:text-lg text-[#f6f0e6] group-hover:text-[#e2a15c] transition-colors">
                          {lang === "fa" ? cat.titleFa : cat.title}
                        </h3>
                        <span className="font-mono text-[11px] text-[#8f8478]">
                          {cat.items.length} {lang === "fa" ? "ابزار" : "tools"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {cat.items.map((item) => (
                      <span key={item} className="tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </SectionItem>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
