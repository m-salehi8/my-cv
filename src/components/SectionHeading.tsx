import React from "react";
import { SectionItem } from "./SectionContainer";

interface SectionHeadingProps {
  route: string;
  meta: string;
  title: string;
  method?: "GET" | "POST";
  code?: string;
  testid?: string;
  subtitle?: string;
}

export default function SectionHeading({
  route,
  meta,
  title,
  method = "GET",
  code = "200",
  testid,
  subtitle,
}: SectionHeadingProps) {
  return (
    <SectionItem data-testid={testid} className="mb-10 sm:mb-14">
      <div dir="ltr" className="flex flex-col gap-1.5 font-mono text-[11px] sm:flex-row sm:items-center sm:gap-x-3 sm:text-sm">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-semibold text-[#e2a15c]">{method}</span>
          <span className="text-[#f6f0e6]">{route}</span>
          <span aria-hidden="true" className="req-wire hidden sm:block h-px flex-1 min-w-8 bg-gradient-to-r from-[#e2a15c]/80 to-[#8fcfc4]/25" />
        </div>
        <span className="req-status flex items-center gap-2 text-[#c4b8a8] sm:whitespace-nowrap">
          <span className="text-[#8fcfc4] font-semibold">{code}</span>
          <bdi className="text-[#c4b8a8]">{meta}</bdi>
        </span>
      </div>
      <h2 className="mt-3 sm:mt-4 font-display text-[1.85rem] leading-snug font-semibold tracking-tight sm:text-4xl md:text-[2.75rem] text-[#f6f0e6] text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-[#c4b8a8] text-sm sm:text-base max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </SectionItem>
  );
}
