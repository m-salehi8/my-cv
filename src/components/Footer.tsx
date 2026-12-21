import React, { useState, useRef } from "react";
import { sendContact } from "../lib/sendContact";
import { useElementProgress } from "../lib/scroll";
import { PROFILE, SOCIALS } from "../data/resume";
import SectionHeading from "./SectionHeading";
import { SectionItem } from "./SectionContainer";
import SpotlightCard from "./SpotlightCard";
import { useToast } from "./Toast";
import { Check, Download, Mail, Phone, ExternalLink, Send, User, Linkedin, Github } from "lucide-react";

interface FooterProps {
  lang: "en" | "fa";
  onOpenCvModal: () => void;
}

export default function Footer({ lang, onOpenCvModal }: FooterProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const { showToast } = useToast();

  const footerRef = useRef<HTMLElement>(null);

  useElementProgress(footerRef, 1, 0);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      showToast(
        lang === "fa" ? "ایمیل کپی شد" : "Email Copied",
        PROFILE.email,
        "success"
      );
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // fallback
    }
  };

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.phone);
      setCopiedPhone(true);
      showToast(
        lang === "fa" ? "شماره تماس کپی شد" : "Phone Copied",
        PROFILE.phone,
        "success"
      );
      setTimeout(() => setCopiedPhone(false), 2500);
    } catch {
      // fallback
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formMessage) return;

    setIsSubmitting(true);
    const ok = await sendContact({ name: formName, contact: formEmail, message: formMessage });
    setIsSubmitting(false);
    if (!ok) {
      showToast(
        lang === "fa" ? "ارسال ناموفق بود" : "Send failed",
        lang === "fa" ? "لطفاً دوباره تلاش کنید یا مستقیم ایمیل بزنید." : "Please try again or email directly.",
        "error"
      );
      return;
    }
    setSubmitSuccess(true);
    showToast(
      lang === "fa" ? "پیام ارسال شد" : "Message sent",
      lang === "fa" ? "پیام شما در صف بررسی قرار گرفت." : "Thanks — I will get back to you soon.",
      "success"
    );
    setFormName("");
    setFormEmail("");
    setFormMessage("");
    setTimeout(() => setSubmitSuccess(false), 4000);
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      data-testid="contact-section"
      className="relative overflow-hidden py-20 sm:py-28 border-t border-[rgba(246,240,230,0.1)]"
    >
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          method="POST"
          route="/contact"
          code="202"
          meta={lang === "fa" ? "پیام‌ها پذیرفته می‌شوند" : "accepting messages"}
          title={lang === "fa" ? "بیایید سیستمی مقیاس‌پذیر و پایدار بسازیم" : "Let's build something reliable & scalable"}
          testid="contact-heading"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Info & Quick Copy Buttons */}
          <SectionItem className="lg:col-span-7 space-y-6">
            <p className="text-[#f6f0e6] text-base sm:text-lg font-normal leading-8">
              {lang === "fa"
                ? "مهندس ارشد بک‌اند و طراح سیستم در تهران. برای گفتگو درباره ایجنت‌های هوش مصنوعی و پلتفرم‌های بک‌اند پیام بگذارید."
                : "Senior backend engineer and system designer in Tehran. Reach out about AI agent systems and backend platforms, or send a message below."}
            </p>

            <p className="flex items-center gap-2.5 font-mono text-xs font-semibold text-[#7dcea0]">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#7dcea0] shadow-[0_0_8px_#7dcea0]" />
              </span>
              {lang === "fa" ? "آماده همکاری · تمام‌وقت، دورکاری یا مشاوره‌ای" : "Available · full-time, remote or contract"}
            </p>

            {/* Direct Email & Phone Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                onClick={copyEmail}
                className="group w-full inline-flex items-center justify-between rounded-xl bg-[#e2a15c]/10 border border-[#e2a15c]/30 px-3.5 sm:px-4 py-3 sm:py-3.5 font-mono text-xs sm:text-sm text-[#f0c48a] hover:bg-[#e2a15c]/20 hover:border-[#e2a15c] transition-all duration-300 shadow-md active:scale-95 min-w-0"
              >
                <span className="flex items-center gap-2 truncate min-w-0 me-1.5">
                  <span className="inline-flex items-center justify-center transition-transform duration-300 ease-out group-hover:scale-125">
                    <Mail className="w-4 h-4 text-[#e2a15c] shrink-0" />
                  </span>
                  <span className="font-semibold truncate text-xs sm:text-sm" dir="ltr">{PROFILE.email}</span>
                </span>
                <span className="text-[10px] sm:text-[11px] px-2 py-0.5 rounded bg-[#e2a15c]/20 text-[#f0c48a] shrink-0 whitespace-nowrap">
                  {copiedEmail ? (lang === "fa" ? "کپی شد!" : "Copied!") : (lang === "fa" ? "کپی ایمیل" : "Copy")}
                </span>
              </button>

              <button
                onClick={copyPhone}
                className="group w-full inline-flex items-center justify-between rounded-xl border border-[rgba(246,240,230,0.1)] bg-white/5 px-3.5 sm:px-4 py-3 sm:py-3.5 font-mono text-xs sm:text-sm text-[#c4b8a8] hover:border-[#e2a15c]/40 hover:text-[#e2a15c] transition-all duration-300 hover:bg-white/10 active:scale-95 min-w-0"
              >
                <span className="flex items-center gap-2 truncate min-w-0 me-1.5">
                  <span className="inline-flex items-center justify-center transition-transform duration-300 ease-out group-hover:scale-125">
                    <Phone className="w-4 h-4 text-[#e2a15c] shrink-0" />
                  </span>
                  <bdi dir="ltr" className="ltr-num truncate whitespace-nowrap text-xs sm:text-sm">{PROFILE.phone}</bdi>
                </span>
                <span className="text-[10px] sm:text-[11px] px-2 py-0.5 rounded bg-white/10 text-[#c4b8a8] shrink-0 whitespace-nowrap">
                  {copiedPhone ? (lang === "fa" ? "کپی شد!" : "Copied!") : (lang === "fa" ? "کپی شماره" : "Copy")}
                </span>
              </button>
            </div>

            {/* Social channels */}
            <div className="rounded-2xl border border-[rgba(246,240,230,0.1)] bg-[#161318]/80 p-5 backdrop-blur-md space-y-3">
              <div className="font-mono text-xs tracking-wider text-[#c4b8a8] pb-2 border-b border-[rgba(246,240,230,0.08)] flex items-center justify-between gap-3">
                <span>{lang === "fa" ? "کانال‌های مستقیم و شبکه‌ها" : "Profiles"}</span>
                <span className="text-[10px] text-[#e2a15c] font-semibold" dir="ltr">{PROFILE.location}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {SOCIALS.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-2.5 sm:px-3 sm:py-2.5 rounded-xl bg-white/5 border border-white/5 hover:border-[#e2a15c]/30 hover:bg-[#e2a15c]/10 hover:text-[#e2a15c] transition-all duration-300 group min-w-0 cursor-pointer"
                  >
                    <span className="font-mono text-xs text-[#f6f0e6] group-hover:text-[#e2a15c] font-medium flex items-center gap-2 truncate min-w-0">
                      <span className="inline-flex items-center justify-center transition-transform duration-300 ease-out group-hover:scale-125">
                        {soc.id === "linkedin" && <Linkedin className="w-3.5 h-3.5 text-[#0A66C2] shrink-0 group-hover:text-[#e2a15c] transition-colors" />}
                        {soc.id === "github" && <Github className="w-3.5 h-3.5 text-[#f6f0e6] shrink-0 group-hover:text-[#e2a15c] transition-colors" />}
                        {soc.id === "telegram" && <Send className="w-3.5 h-3.5 text-[#8fcfc4] shrink-0 group-hover:text-[#e2a15c] transition-colors" />}
                      </span>
                      <span className="truncate whitespace-nowrap">{soc.label}</span>
                    </span>
                    <ExternalLink className="w-3 h-3 text-[#8f8478] group-hover:text-[#e2a15c] transition-all duration-300 shrink-0 ms-1.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-110" />
                  </a>
                ))}
              </div>
            </div>
          </SectionItem>

          {/* Right Column: Direct Contact Form */}
          <SectionItem index={1} className="lg:col-span-5">
            <SpotlightCard className="p-6 sm:p-7 shadow-2xl relative">
              <h3 className="font-display font-semibold text-lg text-[#f6f0e6] mb-1 flex items-center gap-2">
                <span>{lang === "fa" ? "ارسال پیام مستقیم" : "Send a message"}</span>
              </h3>
              <p className="font-mono text-xs text-[#c4b8a8] mb-5 leading-relaxed">
                {lang === "fa"
                  ? "پیام شما مستقیماً به تلگرام و ایمیل من ارسال می‌شود."
                  : "Your message goes straight to my Telegram and email."}
              </p>

              {submitSuccess && (
                <div className="mb-4 p-3 rounded-xl bg-[#e2a15c]/10 border border-[#e2a15c]/30 text-[#f0c48a] font-mono text-xs flex items-center gap-2 animate-in fade-in">
                  <Check className="w-4 h-4 text-[#e2a15c] shrink-0" />
                  <span>
                    {lang === "fa"
                      ? "پیام شما دریافت شد و به زودی پاسخ داده خواهد شد. با تشکر!"
                      : "Message received. I will reply soon."}
                  </span>
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="contact-name" className="block font-mono text-[11px] tracking-wider text-[#c4b8a8] mb-1.5">
                      {lang === "fa" ? "نام شما" : "Your Name"}
                    </label>
                    <div className="relative">
                      <User className="w-3.5 h-3.5 text-[#8f8478] absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="contact-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        placeholder={lang === "fa" ? "علی رضایی" : "Alex Mercer"}
                        className="w-full rounded-xl border border-[rgba(246,240,230,0.12)] bg-[#09080a]/70 ps-9 pe-3 py-2.5 font-mono text-sm text-white placeholder:text-[#8f8478] focus:outline-none focus:border-[#e2a15c]/50 min-h-[44px]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block font-mono text-[11px] tracking-wider text-[#c4b8a8] mb-1.5">
                      {lang === "fa" ? "ایمیل" : "Your Email"}
                    </label>
                    <div className="relative">
                      <Mail className="w-3.5 h-3.5 text-[#8f8478] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="contact-email"
                        type="email"
                        required
                        autoComplete="email"
                        dir="ltr"
                        value={formEmail}
                        onChange={(e) => setFormEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full rounded-xl border border-[rgba(246,240,230,0.12)] bg-[#09080a]/70 pl-9 pr-3 py-2.5 font-mono text-sm text-white placeholder:text-[#8f8478] focus:outline-none focus:border-[#e2a15c]/50 min-h-[44px]"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block font-mono text-[11px] tracking-wider text-[#c4b8a8] mb-1.5">
                    {lang === "fa" ? "متن پیام یا شرح پروژه" : "Message"}
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    placeholder={
                      lang === "fa"
                        ? "سلام محمدرضا، ما به دنبال مهندس بک‌اند با تخصص FastAPI برای توسعه میکروسرویس‌های خود هستیم..."
                        : "Hi Mohammadreza, we'd like to discuss a backend engineering opportunity at our team..."
                    }
                    className="w-full rounded-xl border border-[rgba(246,240,230,0.12)] bg-[#09080a]/70 p-3 font-mono text-sm text-white placeholder:text-[#8f8478] focus:outline-none focus:border-[#e2a15c]/50 resize-y min-h-[120px]"
                  />
                </div>

                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onOpenCvModal}
                    className="font-mono text-xs text-[#c4b8a8] hover:text-[#e2a15c] flex items-center gap-1.5 transition-colors min-h-[44px]"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{lang === "fa" ? "دریافت فایل رزومه" : "View CV"}</span>
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary px-6 py-2.5 font-mono text-xs disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <div className="h-3.5 w-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Send className="w-3.5 h-3.5" />
                    )}
                    <span>{isSubmitting ? (lang === "fa" ? "در حال ارسال..." : "Sending...") : (lang === "fa" ? "ارسال پیام" : "Send message")}</span>
                  </button>
                </div>
              </form>
            </SpotlightCard>
          </SectionItem>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-[rgba(246,240,230,0.1)] font-mono text-xs text-[#8f8478]">
          {lang === "fa"
            ? "© ۲۰۲۶ محمدرضا صالحی (محمد صالحی) — مهندس ارشد بک‌اند و طراح سیستم"
            : "© 2026 Mohammad Reza Salehi — Senior Backend Engineer, AI Agents & System Design"}
        </div>
      </div>
    </footer>
  );
}
