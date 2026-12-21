import React, { useEffect, useMemo, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import type { ProjectArchitecture } from "../data/architecture";

interface ArchitectureDiagramProps {
  architecture: ProjectArchitecture;
  lang: "en" | "fa";
}

type NodeForm = "source" | "store" | "deploy" | "dataset" | "process";

const COL = 228;
const ROW = 176;
const ORIGIN_X = 214;
const ORIGIN_Y = 120;
const HW = 64;
const HH = 34;
const DEPTH = 40;
const LABEL_Y = HH + DEPTH + 48;
const LABEL_GAP = 22;

function iso(col: number, row: number) {
  return {
    x: ORIGIN_X + (col - row) * (COL * 0.5),
    y: ORIGIN_Y + (col + row) * (ROW * 0.42),
  };
}

function formFor(id: string): NodeForm {
  if (id === "sources" || id === "tm" || id === "fm" || id === "shops") return "source";
  if (id === "store") return "store";
  if (id === "deploy") return "deploy";
  if (id === "index" || id === "data") return "dataset";
  return "process";
}

function diamond(hw: number, hh: number, y = 0) {
  return `0,${y - hh} ${hw},${y} 0,${y + hh} ${-hw},${y}`;
}

function shade(live: boolean, current: boolean) {
  if (current) {
    return {
      top: "#6a4a2c",
      topHi: "#8a6238",
      left: "#2a1d16",
      right: "#3d2a1c",
      rim: "#f0c48a",
      glow: "rgba(240, 196, 138, 0.55)",
    };
  }
  if (live) {
    return {
      top: "#4a3726",
      topHi: "#5c4630",
      left: "#221812",
      right: "#322418",
      rim: "#e2a15c",
      glow: "rgba(226, 161, 92, 0.28)",
    };
  }
  return {
    top: "#2c2622",
    topHi: "#3a332c",
    left: "#161214",
    right: "#221c1a",
    rim: "rgba(226, 161, 92, 0.42)",
    glow: "rgba(143, 207, 196, 0.08)",
  };
}

function IsoBlock({
  form,
  live,
  current,
  index,
}: {
  form: NodeForm;
  live: boolean;
  current: boolean;
  index: number;
}) {
  const tone = shade(live, current);
  const lift = current ? -6 : 0;
  const hw = form === "store" ? 50 : HW;
  const hh = form === "store" ? 22 : HH;
  const depth = form === "source" || form === "dataset" ? 28 : DEPTH;
  const layers = form === "source" || form === "dataset" ? 3 : 1;

  return (
    <g transform={`translate(0 ${lift})`}>
      <ellipse className="arch-shadow" cx="0" cy={hh + depth + 16} rx={hw + 10} ry="12" />
      {current && <ellipse className="arch-spot" cx="0" cy={hh + depth + 10} rx={hw + 22} ry="16" />}

      <polygon
        className="arch-plinth"
        points={diamond(hw + 16, hh + 8, hh + depth + 4)}
        fill={live ? "rgba(226, 161, 92, 0.12)" : "rgba(246, 240, 230, 0.04)"}
        stroke={live ? "rgba(226, 161, 92, 0.35)" : "rgba(246, 240, 230, 0.1)"}
      />

      {form === "store" ? (
        <g>
          <path
            d={`M${-hw} 0 L${-hw} ${depth} A${hw} ${hh} 0 0 0 ${hw} ${depth} L${hw} 0`}
            fill={tone.left}
            stroke={tone.rim}
            strokeWidth="1.1"
          />
          <path
            d={`M0 ${hh} L0 ${hh + depth} A${hw} ${hh} 0 0 0 ${hw} ${depth} L${hw} 0 A${hw} ${hh} 0 0 1 0 ${hh}`}
            fill={tone.right}
            opacity="0.92"
          />
          <ellipse cx="0" cy={depth} rx={hw} ry={hh} fill={tone.left} stroke={tone.rim} strokeWidth="1" />
          <ellipse cx="0" cy="0" rx={hw} ry={hh} fill={tone.top} stroke={tone.rim} strokeWidth="1.3" />
          <ellipse cx="-8" cy="-4" rx={hw * 0.42} ry={hh * 0.28} fill={tone.topHi} opacity="0.55" />
          <ellipse cx="0" cy="0" rx={hw - 10} ry={hh - 6} fill="none" stroke="rgba(143, 207, 196, 0.28)" />
        </g>
      ) : (
        <g>
          {Array.from({ length: layers }).map((_, layer) => {
            const y = layer * 7;
            const inset = layer * 3;
            return (
              <g key={layer} transform={`translate(0 ${-y})`}>
                <polygon
                  points={`${-hw + inset},${0} 0,${hh - inset * 0.45} 0,${hh - inset * 0.45 + depth} ${-hw + inset},${depth}`}
                  fill={tone.left}
                  stroke={tone.rim}
                  strokeWidth="1"
                />
                <polygon
                  points={`${hw - inset},${0} 0,${hh - inset * 0.45} 0,${hh - inset * 0.45 + depth} ${hw - inset},${depth}`}
                  fill={tone.right}
                  stroke={live ? "rgba(143, 207, 196, 0.4)" : "rgba(143, 207, 196, 0.22)"}
                  strokeWidth="1"
                />
                <polygon
                  points={diamond(hw - inset, hh - inset * 0.45)}
                  fill={layer === layers - 1 ? tone.top : tone.topHi}
                  stroke={tone.rim}
                  strokeWidth="1.2"
                />
              </g>
            );
          })}
          <polygon
            className="arch-bevel"
            points={diamond(hw - 14, hh - 8, -2)}
            fill="none"
            stroke="rgba(246, 240, 230, 0.16)"
            strokeWidth="1"
          />
          <polygon
            points={`${-18},${-10} 10,${-18} 22,${-10} -6,${-2}`}
            fill="rgba(246, 240, 230, 0.16)"
          />
          {form === "deploy" && (
            <g>
              <polygon points={diamond(28, 14, -2)} fill="rgba(143, 207, 196, 0.12)" stroke="#8fcfc4" strokeWidth="1" />
              <path d="M-10 2 L0 8 L10 2" fill="none" stroke="#8fcfc4" strokeWidth="1.2" />
            </g>
          )}
          {form === "process" && (
            <circle cx="22" cy="-8" r="3.2" fill={current ? "#8fcfc4" : live ? "#e2a15c" : "#8f8478"} />
          )}
        </g>
      )}

      <text className="arch-index" textAnchor="middle" y={form === "store" ? 6 : 8}>
        {String(index + 1).padStart(2, "0")}
      </text>
    </g>
  );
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
  const uid = architecture.slug;

  const labelPos = (node: (typeof architecture.nodes)[number]) => {
    const point = iso(node.col, node.row);
    const side = node.labelSide ?? "below";
    const stacked = formFor(node.id) === "source" || formFor(node.id) === "dataset";
    const topClear = (stacked ? HH + 22 : HH) + LABEL_GAP + 18;
    const dx = node.labelDx ?? 0;
    const dy = node.labelDy ?? 0;
    if (side === "left") return { x: point.x - HW - 28 + dx, y: point.y + 20 + dy, anchor: "end" as const };
    if (side === "right") return { x: point.x + HW + 28 + dx, y: point.y + 20 + dy, anchor: "start" as const };
    if (side === "above") return { x: point.x + dx, y: point.y - topClear + dy, anchor: "middle" as const };
    return { x: point.x + dx, y: point.y + LABEL_Y + dy, anchor: "middle" as const };
  };

  const labelBox = (node: (typeof architecture.nodes)[number]) => {
    const pos = labelPos(node);
    const text = node.label.en.length >= node.label.fa.length ? node.label.en : node.label.fa;
    const width = Math.max(42, text.length * 7.4);
    const left = pos.anchor === "end" ? pos.x - width : pos.anchor === "middle" ? pos.x - width / 2 : pos.x;
    return { left, right: left + width, top: pos.y - 16, bottom: pos.y + 8 };
  };

  const floor = useMemo(() => {
    const cols = architecture.nodes.map((node) => node.col);
    const rows = architecture.nodes.map((node) => node.row);
    const pad = compact ? 0.58 : 1.05;
    const minC = Math.min(...cols) - pad;
    const maxC = Math.max(...cols) + pad + (compact ? 0.12 : 0.55);
    const minR = Math.min(...rows) - pad;
    const maxR = Math.max(...rows) + pad + (compact ? 0.28 : 1.15);
    const nw = iso(minC, minR);
    const ne = iso(maxC, minR);
    const se = iso(maxC, maxR);
    const sw = iso(minC, maxR);
    return { nw, ne, se, sw, minC, maxC, minR, maxR };
  }, [architecture.nodes, compact]);

  const layout = useMemo(() => {
    const points = [
      ...architecture.nodes.map((node) => iso(node.col, node.row)),
      floor.nw,
      floor.ne,
      floor.se,
      floor.sw,
    ];
    const xs = points.map((p) => p.x);
    const ys = points.map((p) => p.y);
    if (!compact) {
      for (const node of architecture.nodes) {
        const box = labelBox(node);
        xs.push(box.left, box.right);
        ys.push(box.top, box.bottom);
      }
    }
    const padX = compact ? 28 : 36;
    const padTop = compact ? 28 : 32;
    const padBottom = compact ? 36 : 28;
    return {
      minX: Math.min(...xs) - padX,
      minY: Math.min(...ys) - padTop,
      maxX: Math.max(...xs) + padX,
      maxY: Math.max(...ys) + padBottom,
    };
  }, [architecture.nodes, floor, compact]);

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
    const timer = window.setTimeout(() => setStep((value) => value + 1), 1200);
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

  const edgeGeom = (ax: number, ay: number, bx: number, by: number) => {
    const dx = bx - ax;
    const dy = by - ay;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const start = { x: ax + ux * 42, y: ay + uy * 24 + 22 };
    const end = { x: bx - ux * 48, y: by - uy * 22 + 14 };
    const mx = (start.x + end.x) / 2;
    const my = (start.y + end.y) / 2;
    const curve = Math.abs(dy) < 8 ? 20 : 14;
    const path = `M${start.x} ${start.y} Q ${mx - uy * 16} ${my + curve} ${end.x} ${end.y}`;
    const angle = (Math.atan2(end.y - my, end.x - mx) * 180) / Math.PI;
    return { path, end, angle };
  };

  const tiles = useMemo(() => {
    const items: Array<{ x: number; y: number; key: string }> = [];
    for (let c = Math.floor(floor.minC); c <= Math.ceil(floor.maxC); c += 1) {
      for (let r = Math.floor(floor.minR); r <= Math.ceil(floor.maxR); r += 1) {
        const p = iso(c, r);
        items.push({ x: p.x, y: p.y, key: `${c}-${r}` });
      }
    }
    return items;
  }, [floor]);

  const sortedNodes = useMemo(
    () =>
      [...architecture.nodes]
        .map((node, index) => ({ node, index }))
        .sort((a, b) => a.node.col + a.node.row - (b.node.col + b.node.row)),
    [architecture.nodes]
  );

  return (
    <section className="arch-panel" data-testid="arch-diagram" aria-labelledby="arch-heading">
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

      <ol className="arch-rail mt-4" aria-hidden="true">
        {architecture.nodes.map((node, index) => {
          const live = reached(node.id);
          const current = node.id === activeId;
          return (
            <li key={node.id} className={`arch-rail-item ${live ? "is-live" : ""} ${current ? "is-current" : ""}`}>
              <span dir="ltr">{String(index + 1).padStart(2, "0")}</span>
            </li>
          );
        })}
      </ol>

      <div className="arch-stage mt-4" dir="ltr">
        <svg
          className={`arch-svg ${playing && !reduced ? "is-playing" : ""}`}
          viewBox={`${layout.minX} ${layout.minY} ${layout.maxX - layout.minX} ${layout.maxY - layout.minY}`}
          role="img"
          aria-label={isFa ? "نمودار معماری پروژه" : "Project architecture diagram"}
        >
          <defs>
            <linearGradient id={`arch-sky-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1a1410" />
              <stop offset="55%" stopColor="#100e12" />
              <stop offset="100%" stopColor="#12181a" />
            </linearGradient>
            <linearGradient id={`arch-floor-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2a221c" />
              <stop offset="100%" stopColor="#141014" />
            </linearGradient>
            <linearGradient id={`arch-edge-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E2A15C" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#8FCFC4" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id={`arch-edge-live-${uid}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F0C48A" />
              <stop offset="100%" stopColor="#8FCFC4" />
            </linearGradient>
            <filter id={`arch-glow-${uid}`} x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="3.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id={`arch-soft-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
            <radialGradient id={`arch-lamp-${uid}`} cx="30%" cy="18%" r="70%">
              <stop offset="0%" stopColor="#e2a15c" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#e2a15c" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect
            x={layout.minX}
            y={layout.minY}
            width={layout.maxX - layout.minX}
            height={layout.maxY - layout.minY}
            fill={`url(#arch-sky-${uid})`}
          />
          <rect
            x={layout.minX}
            y={layout.minY}
            width={layout.maxX - layout.minX}
            height={layout.maxY - layout.minY}
            fill={`url(#arch-lamp-${uid})`}
          />

          <polygon
            className="arch-floor-shadow"
            points={`${floor.nw.x},${floor.nw.y + 18} ${floor.ne.x},${floor.ne.y + 18} ${floor.se.x},${floor.se.y + 22} ${floor.sw.x},${floor.sw.y + 22}`}
            filter={`url(#arch-soft-${uid})`}
          />
          <polygon
            points={`${floor.sw.x},${floor.sw.y} ${floor.se.x},${floor.se.y} ${floor.se.x},${floor.se.y + 16} ${floor.sw.x},${floor.sw.y + 16}`}
            fill="#1a1412"
            stroke="rgba(226, 161, 92, 0.18)"
          />
          <polygon
            points={`${floor.se.x},${floor.se.y} ${floor.ne.x},${floor.ne.y} ${floor.ne.x},${floor.ne.y + 16} ${floor.se.x},${floor.se.y + 16}`}
            fill="#16181a"
            stroke="rgba(143, 207, 196, 0.16)"
          />
          <polygon
            className="arch-floor"
            points={`${floor.nw.x},${floor.nw.y} ${floor.ne.x},${floor.ne.y} ${floor.se.x},${floor.se.y} ${floor.sw.x},${floor.sw.y}`}
            fill={`url(#arch-floor-${uid})`}
            stroke="rgba(226, 161, 92, 0.38)"
            strokeWidth="1.4"
          />
          {tiles.map((tile) => (
            <polygon
              key={tile.key}
              className="arch-tile"
              points={`${tile.x},${tile.y - 16} ${tile.x + 28},${tile.y} ${tile.x},${tile.y + 16} ${tile.x - 28},${tile.y}`}
            />
          ))}
          <polygon
            points={`${floor.nw.x},${floor.nw.y} ${floor.ne.x},${floor.ne.y} ${floor.se.x},${floor.se.y} ${floor.sw.x},${floor.sw.y}`}
            fill="none"
            stroke="rgba(240, 196, 138, 0.22)"
            strokeWidth="6"
            opacity="0.35"
          />

          {architecture.edges.map((edge) => {
            const from = architecture.nodes.find((node) => node.id === edge.from)!;
            const to = architecture.nodes.find((node) => node.id === edge.to)!;
            const a = iso(from.col, from.row);
            const b = iso(to.col, to.row);
            const live = reached(edge.from) && reached(edge.to);
            const active = live && to.id === activeId;
            const geom = edgeGeom(a.x, a.y, b.x, b.y);
            return (
              <g key={`${edge.from}-${edge.to}`} className={`arch-link ${live ? "is-live" : ""} ${active ? "is-active" : ""}`}>
                <path className="arch-edge-case" d={geom.path} fill="none" />
                <path className="arch-edge-glow" d={geom.path} fill="none" />
                <path
                  className={`arch-edge ${live ? "is-live" : ""} ${active ? "is-active" : ""}`}
                  d={geom.path}
                  stroke={live ? `url(#arch-edge-live-${uid})` : `url(#arch-edge-${uid})`}
                  fill="none"
                />
                <polygon
                  className="arch-arrow"
                  points="-9,-5.5 10,0 -9,5.5"
                  transform={`translate(${geom.end.x} ${geom.end.y}) rotate(${geom.angle})`}
                />
                {active && !reduced && (
                  <circle className="arch-packet" r="4.2" fill="#F0C48A" filter={`url(#arch-glow-${uid})`}>
                    <animateMotion dur="1.35s" repeatCount="indefinite" path={geom.path} />
                  </circle>
                )}
              </g>
            );
          })}

          {sortedNodes.map(({ node, index }) => {
            const point = iso(node.col, node.row);
            const live = reached(node.id);
            const current = node.id === activeId;
            const label = isFa ? node.label.fa : node.label.en;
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
                  <rect className="arch-hit" x="-72" y="-48" width="144" height="128" />
                  <IsoBlock form={formFor(node.id)} live={live} current={current} index={index} />
                </g>
              </g>
            );
          })}

          {architecture.nodes.map((node) => {
            const live = reached(node.id);
            const current = node.id === activeId;
            const plate = compact
              ? isFa
                ? node.short.fa
                : node.short.en
              : isFa
                ? node.label.fa
                : node.label.en;
            const pos = labelPos(node);
            return (
              <text
                key={`${node.id}-label`}
                className={`arch-label ${live ? "is-live" : ""} ${current ? "is-current" : ""}`}
                textAnchor={pos.anchor}
                x={pos.x}
                y={pos.y}
              >
                {plate}
              </text>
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
