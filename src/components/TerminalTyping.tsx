import React, { useState, useEffect } from "react";

interface TerminalTypingProps {
  phrases?: string[];
  prefix?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseTime?: number;
  className?: string;
}

const DEFAULT_PHRASES = [
  "PYTHON · FASTAPI · MICROSERVICES · AI PIPELINES",
  "HIGH-THROUGHPUT ASYNC DATA HARVESTING",
  "LLM ORCHESTRATION & AGENTIC WORKFLOWS",
  "ENTERPRISE ERP & DISTRIBUTED SYSTEMS",
];

export default function TerminalTyping({
  phrases = DEFAULT_PHRASES,
  prefix = "role@backend:~$",
  typingSpeed = 50,
  deletingSpeed = 25,
  pauseTime = 1800,
  className = "",
}: TerminalTypingProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [currentText, setCurrentText] = useState(phrases[0] ?? "");
  const [isDeleting, setIsDeleting] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 639px), (prefers-reduced-motion: reduce)");
    const sync = () => setAnimate(!media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    setCurrentText(phrases[0] ?? "");
    setIsDeleting(false);
    setPhraseIndex(0);
  }, [phrases.join("\n")]);

  useEffect(() => {
    if (!animate) {
      setCurrentText(phrases[0] ?? "");
      setIsDeleting(false);
      setPhraseIndex(0);
      return;
    }

    const fullPhrase = phrases[phraseIndex % phrases.length];

    if (!isDeleting && currentText === fullPhrase) {
      const timeout = setTimeout(() => setIsDeleting(true), pauseTime);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
      return;
    }

    const speed = isDeleting ? deletingSpeed : typingSpeed;
    const timeout = setTimeout(() => {
      setCurrentText((prev) =>
        isDeleting
          ? fullPhrase.substring(0, prev.length - 1)
          : fullPhrase.substring(0, prev.length + 1)
      );
    }, speed);

    return () => clearTimeout(timeout);
  }, [animate, currentText, isDeleting, phraseIndex, phrases, pauseTime, typingSpeed, deletingSpeed]);

  return (
    <div
      data-testid="hero-terminal-typing"
      className={`flex w-full max-w-full items-start gap-2 font-mono text-xs sm:text-sm tracking-wider ${className}`}
    >
      <span className="text-emerald-400 font-bold select-none shrink-0 leading-6">{prefix}</span>
      <span className="text-slate-100 font-semibold break-words leading-6">{currentText}</span>
      <span
        aria-hidden="true"
        className="inline-block w-2 sm:w-2.5 h-4 mt-1 bg-emerald-400 animate-pulse ms-0.5 shrink-0"
      />
    </div>
  );
}
