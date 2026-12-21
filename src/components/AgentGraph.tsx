import React from "react";

const NODES = [
  { id: "lg", label: "LangGraph", x: 78, y: 58 },
  { id: "dj", label: "Django", x: 248, y: 42 },
  { id: "fa", label: "FastAPI", x: 318, y: 128 },
  { id: "pg", label: "PostgreSQL", x: 168, y: 168 },
  { id: "ob", label: "Trace", x: 52, y: 148 },
];

const EDGES: Array<[string, string]> = [
  ["lg", "dj"],
  ["lg", "pg"],
  ["lg", "ob"],
  ["dj", "fa"],
  ["pg", "fa"],
  ["ob", "pg"],
];

function nodeById(id: string) {
  return NODES.find((n) => n.id === id)!;
}

/** Decorative orchestration graph. Labels are stack names already on the resume. */
export default function AgentGraph({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`agent-graph ${className}`}
      viewBox="0 0 380 220"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="edge-copper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E2A15C" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#8FCFC4" stopOpacity="0.7" />
        </linearGradient>
      </defs>

      {EDGES.map(([from, to], i) => {
        const a = nodeById(from);
        const b = nodeById(to);
        return (
          <path
            key={`${from}-${to}`}
            className="edge"
            d={`M${a.x} ${a.y} C ${(a.x + b.x) / 2} ${a.y - 18}, ${(a.x + b.x) / 2} ${b.y + 18}, ${b.x} ${b.y}`}
            stroke="url(#edge-copper)"
            strokeWidth="1.2"
            style={{ animationDelay: `${0.15 + i * 0.08}s` }}
          />
        );
      })}

      {NODES.map((node, i) => (
        <g key={node.id} className={i % 2 === 0 ? "float-a" : "float-b"}>
          <circle className="node-core" cx={node.x} cy={node.y} r="11" fill="#161318" stroke="#E2A15C" strokeOpacity="0.7" />
          <circle cx={node.x} cy={node.y} r="3.2" fill={i === 0 ? "#8FCFC4" : "#E2A15C"} />
          <text
            x={node.x}
            y={node.y + 24}
            textAnchor="middle"
            fill="#C4B8A8"
            fontSize="10"
            fontFamily="JetBrains Mono Variable, ui-monospace, monospace"
          >
            {node.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
