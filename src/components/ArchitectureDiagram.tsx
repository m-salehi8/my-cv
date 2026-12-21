import React, { useEffect, useMemo, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import type { ProjectArchitecture } from "../data/architecture";

interface ArchitectureDiagramProps {
  architecture: ProjectArchitecture;
  lang: "en" | "fa";
}

const COL = 210;
const ROW = 128;
const ORIGIN_X = 120;
const ORIGIN_Y = 92;

function iso(col: number, row: number) {
  return {
    x: ORIGIN_X + (col - row) * (COL * 0.56),
    y: ORIGIN_Y + (col + row) * (ROW * 0.42),
  };
}

export default function ArchitectureDiagram({ architecture, lang }: ArchitectureDiagramProps) {
  const isFa = lang === "fa";
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [compact, setCompact] = useState(false);

  const order = useMemo(() => architecture.nodes.map((node) => node.id), [architecture.nodes]);
  const activeId = order[Math.min(step, order.length - 1)];
  const activeNode = architecture.nodes.find((node) => node.id === activeId) ?? architecture.nodes[0];

  const bounds = useMemo(() => {
    const points = architecture.nodes.map((node) => iso(node.col, node.row));
    const xs = points.map((p) => p.x);
    const ys = points.map((p) => p.y);
    return {
      minX: Math.min(...xs) - 92,
      minY: Math.min(...ys) - 64,
      maxX: Math.max(...xs) + 92,
      maxY: Math.max(...ys) + 86,
    };
  }, [architecture.nodes]);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 639px)");
    const sync = () => {
      setReduced(motion.matches);
      setCompact(mobile.matches);
    };
    sync();
    motion.addEventListener("change", sync);
    mobile.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      mobile.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!playing || reduced) return;
    if (step >= order.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setStep((value) => value + 1), 1100);
    return () => window.clearTimeout(timer);
  }, [playing, reduced, step, order.length]);

  const play = () => {
    if (reduced) {
      setStep(order.length - 1);
      return;
    }
    if (step >= order.length - 1) setStep(0);
    setPlaying(true);
  };

  const reached = (id: string) => order.indexOf(id) <= step;

  const selectNode = (index: number) => {
    setPlaying(false);
    setStep(index);
    const legend = document.getElementById(`arch-step-${architecture.slug}-${index}`);
    legend?.scrollIntoView({ block: "nearest", behavior: reduced ? "auto" : "smooth" });
  };

  const edgePath = (ax: number, ay: number, bx: number, by: number) => {
    const mx = (ax + bx) / 2;
    const my = (ay + by) / 2;
    const dx = bx - ax;
    const dy = by - ay;
    const curve = Math.abs(dy) < 1 || Math.abs(dx) < 1 ? 18 : 10;
    return `M${ax} ${ay} Q ${mx - dy * 0.08} ${my + curve} ${bx} ${by}`;
  };

  return (
    <section
      className="arch-panel"
      data-testid="arch-diagram"
      aria-labelledby="arch-heading"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h2 id="arch-heading" className="font-display text-xl sm:text-2xl text-[#f6f0e6]">
            {isFa ? "نمای معماری" : "Architecture view"}
          </h2>
          <p className="mt-2 text-sm leading-7 text-[#c4b8a8]">
            {isFa ? architecture.caption.fa : architecture.caption.en}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            data-testid="arch-play"
            onClick={() => (playing ? setPlaying(false) : play())}
            className="btn-primary px-3.5 py-2 font-mono text-xs"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>
              {playing
                ? isFa
                  ? "توقف"
                  : "Pause"
                : reduced
                  ? isFa
                    ? "نمایش کامل"
                    : "Show all"
                  : isFa
                    ? "پخش جریان"
                    : "Play flow"}
            </span>
          </button>
          <button
            type="button"
            data-testid="arch-reset"
            onClick={() => {
              setPlaying(false);
              setStep(0);
            }}
            className="btn-ghost px-3 py-2 font-mono text-xs"
            aria-label={isFa ? "از ابتدا" : "Reset"}
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="arch-stage mt-5" dir="ltr">
        <svg
          className={`arch-svg ${playing && !reduced ? "is-playing" : ""}`}
          viewBox={`${bounds.minX} ${bounds.minY} ${bounds.maxX - bounds.minX} ${bounds.maxY - bounds.minY}`}
          role="img"
          aria-label={isFa ? "نمودار معماری پروژه" : "Project architecture diagram"}
        >
          <defs>
            <linearGradient id={`arch-edge-${architecture.slug}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E2A15C" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#8FCFC4" stopOpacity="0.85" />
            </linearGradient>
          </defs>

          {architecture.edges.map((edge) => {
            const from = architecture.nodes.find((node) => node.id === edge.from)!;
            const to = architecture.nodes.find((node) => node.id === edge.to)!;
            const a = iso(from.col, from.row);
            const b = iso(to.col, to.row);
            const live = reached(edge.from) && reached(edge.to);
            const path = edgePath(a.x, a.y, b.x, b.y);
            return (
              <g key={`${edge.from}-${edge.to}`}>
                <path
                  className={`arch-edge ${live ? "is-live" : ""}`}
                  d={path}
                  stroke={`url(#arch-edge-${architecture.slug})`}
                  strokeWidth={live ? 2.4 : 1.4}
                  fill="none"
                />
                {live && !reduced && (
                  <circle className="arch-packet" r="3.4" fill="#F0C48A">
                    <animateMotion
                      dur="1.8s"
                      repeatCount="indefinite"
                      path={path}
                    />
                  </circle>
                )}
              </g>
            );
          })}

          {architecture.nodes.map((node, index) => {
            const point = iso(node.col, node.row);
            const live = reached(node.id);
            const current = node.id === activeId;
            const label = isFa ? node.label.fa : node.label.en;
            const plate = compact ? (isFa ? node.short.fa : node.short.en) : label;
            return (
              <g
                key={node.id}
                className={`arch-node ${live ? "is-live" : ""} ${current ? "is-current" : ""}`}
                transform={`translate(${point.x} ${point.y})`}
                role="button"
                tabIndex={0}
                aria-label={`${String(index + 1).padStart(2, "0")} ${label}`}
                aria-pressed={current}
                onClick={() => selectNode(index)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    selectNode(index);
                  }
                }}
              >
                <g className="arch-node-body">
                  <polygon className="arch-face-top" points="0,-22 54,4 0,30 -54,4" />
                  <polygon className="arch-face-left" points="-54,4 0,30 0,46 -54,20" />
                  <polygon className="arch-face-right" points="54,4 0,30 0,46 54,20" />
                  <text className="arch-index" textAnchor="middle" y="10">
                    {String(index + 1).padStart(2, "0")}
                  </text>
                  <text className="arch-label" textAnchor="middle" y="64">
                    {plate}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      <p className="arch-selected mt-3" data-testid="arch-selected">
        <span className="arch-step-index" dir="ltr">
          {String(order.indexOf(activeId) + 1).padStart(2, "0")}
        </span>
        <span>{isFa ? activeNode.label.fa : activeNode.label.en}</span>
      </p>

      <ol className="arch-steps mt-5">
        {architecture.nodes.map((node, index) => {
          const live = reached(node.id);
          const current = node.id === activeId;
          return (
            <li key={node.id}>
              <button
                type="button"
                id={`arch-step-${architecture.slug}-${index}`}
                className={`arch-step ${live ? "is-live" : ""} ${current ? "is-current" : ""}`}
                onClick={() => selectNode(index)}
              >
                <span className="arch-step-index" dir="ltr">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="block font-medium text-[#f6f0e6]">
                    {isFa ? node.label.fa : node.label.en}
                  </span>
                  <span className="block text-sm leading-6 text-[#c4b8a8]">
                    {isFa ? node.detail.fa : node.detail.en}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <p className="sr-only" aria-live="polite">
        {isFa ? activeNode.detail.fa : activeNode.detail.en}
      </p>
    </section>
  );
}
