/* Copyright (c) 2026 Sorcery Labs, Inc. All rights reserved.
 * Proprietary and confidential — unauthorized copying, distribution,
 * or use of this file, via any medium, is strictly prohibited. */

import type { ReactNode } from "react";

/* Skeleton wireframe mocks for feature cards — the little window
 * previews the theme picker uses. One SVG per card kind, drawn in
 * currentColor so light/dark come free; the window fill tracks the
 * card surface. */

export type WireframeKind =
  | "canvas"
  | "doc"
  | "files"
  | "grid"
  | "chat"
  | "routine"
  | "graph"
  | "pipeline"
  | "link"
  | "phone";

const bar = (x: number, y: number, w: number, h = 4, o = 0.45) => (
  <rect key={`b${x}-${y}-${w}`} x={x} y={y} width={w} height={h} rx={h / 2}
    fill="currentColor" opacity={o} />
);

const box = (x: number, y: number, w: number, h: number, o = 0.35) => (
  <rect key={`x${x}-${y}-${w}`} x={x} y={y} width={w} height={h} rx={3}
    fill="none" stroke="currentColor" strokeWidth={1.5} opacity={o} />
);

const edge = (x1: number, y1: number, x2: number, y2: number, o = 0.35) => (
  <line key={`e${x1}-${y1}-${x2}`} x1={x1} y1={y1} x2={x2} y2={y2}
    stroke="currentColor" strokeWidth={1.5} opacity={o} />
);

const dot = (x: number, y: number, r = 4, o = 0.5) => (
  <circle key={`d${x}-${y}`} cx={x} cy={y} r={r} fill="currentColor" opacity={o} />
);

/* shared chrome — a little window with traffic dots and a toolbar rule */
function Window({ children }: { children: ReactNode }) {
  return (
    <>
      <rect x={10} y={6} width={180} height={84} rx={6} fill="var(--color-fd-card)"
        stroke="currentColor" strokeWidth={1.5} opacity={0.5} />
      {dot(22, 14, 2, 0.4)}
      {dot(29, 14, 2, 0.4)}
      {dot(36, 14, 2, 0.4)}
      {edge(10, 21, 190, 21, 0.25)}
      {children}
    </>
  );
}

const KINDS: Record<WireframeKind, () => ReactNode> = {
  /* runbook — nodes wired into a pipeline */
  canvas: () => (
    <>
      {box(24, 34, 30, 18)}
      {box(74, 34, 30, 18)}
      {box(74, 62, 30, 18)}
      {box(124, 48, 30, 18)}
      {edge(54, 43, 74, 43)}
      {edge(89, 52, 89, 62)}
      {edge(104, 43, 124, 55)}
      {edge(104, 71, 124, 62)}
      {bar(164, 34, 18, 3)}
      {bar(164, 41, 14, 3)}
      {bar(164, 48, 18, 3)}
      {bar(28, 40, 14, 3)}
      {bar(78, 40, 14, 3)}
      {bar(128, 55, 14, 3)}
    </>
  ),
  /* notebook — title, text lines, a small table */
  doc: () => (
    <>
      {bar(24, 30, 60, 6, 0.6)}
      {bar(24, 42, 150, 3.5)}
      {bar(24, 49, 130, 3.5)}
      {bar(24, 56, 140, 3.5)}
      {box(24, 64, 80, 20, 0.4)}
      {edge(24, 71, 104, 71, 0.3)}
      {edge(50, 64, 50, 84, 0.3)}
      {edge(77, 64, 77, 84, 0.3)}
      {bar(116, 66, 60, 3.5)}
      {bar(116, 73, 52, 3.5)}
      {bar(116, 80, 56, 3.5)}
    </>
  ),
  /* file types — a file tree */
  files: () => (
    <>
      {box(24, 30, 12, 12)}
      {bar(42, 34, 60, 4)}
      {box(34, 48, 12, 12)}
      {bar(52, 52, 66, 4)}
      {box(34, 66, 12, 12)}
      {bar(52, 70, 54, 4)}
      {box(124, 48, 12, 12)}
      {bar(142, 52, 40, 4)}
    </>
  ),
  /* system nodes — the catalog grid */
  grid: () => (
    <>
      {bar(24, 28, 80, 6, 0.55)}
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <g key={`g${r}${c}`}>
            {box(24 + c * 56, 40 + r * 16, 48, 12, 0.4)}
            {bar(28 + c * 56, 44.5 + r * 16, 30, 3, 0.4)}
          </g>
        ))
      )}
    </>
  ),
  /* chat agent — message bubbles + input */
  chat: () => (
    <>
      {box(24, 30, 90, 14)}
      {box(86, 50, 90, 14)}
      {bar(28, 35, 60, 3.5)}
      {bar(90, 55, 66, 3.5)}
      {box(24, 72, 130, 12)}
      {dot(168, 78, 5, 0.4)}
      {bar(28, 76.5, 80, 3.5)}
    </>
  ),
  /* routine agent — a card with a schedule + switch */
  routine: () => (
    <>
      {box(24, 30, 150, 52)}
      {dot(36, 44, 7)}
      {bar(50, 38, 70, 5, 0.6)}
      {bar(50, 48, 100, 3.5)}
      {bar(50, 55, 88, 3.5)}
      <rect x={140} y={38} width={24} height={12} rx={6} fill="currentColor" opacity={0.35} />
      {dot(158, 44, 4, 0.8)}
      {bar(30, 70, 30, 4, 0.3)}
      {bar(66, 70, 30, 4, 0.3)}
    </>
  ),
  /* knowledge graph — a node-link map */
  graph: () => (
    <>
      {dot(50, 44, 8, 0.55)}
      {dot(95, 34, 6, 0.45)}
      {dot(95, 66, 6, 0.45)}
      {dot(140, 44, 8, 0.55)}
      {dot(170, 68, 5, 0.4)}
      {dot(145, 76, 5, 0.4)}
      {dot(60, 70, 5, 0.4)}
      {edge(56, 40, 90, 35)}
      {edge(56, 48, 90, 63)}
      {edge(101, 36, 133, 42)}
      {edge(101, 64, 133, 48)}
      {edge(147, 48, 167, 65)}
      {edge(142, 51, 143, 71)}
      {edge(56, 50, 57, 66)}
    </>
  ),
  /* drug discovery — a funnel/pipeline chain */
  pipeline: () => (
    <>
      {[0, 1, 2, 3].map((i) => (
        <g key={`p${i}`}>
          {box(20 + i * 44, 38, 34, 14)}
          {bar(24 + i * 44, 43, 20, 3)}
          {i < 3 ? edge(54 + i * 44, 45, 64 + i * 44, 45) : null}
        </g>
      ))}
      {box(20, 62, 164, 18)}
      {bar(26, 67, 40, 3.5)}
      {bar(26, 74, 60, 3.5)}
      {dot(170, 71, 6, 0.4)}
    </>
  ),
  /* remote access — two windows, a dashed link between */
  link: () => (
    <>
      {box(18, 36, 52, 40)}
      {box(130, 36, 52, 40)}
      {bar(24, 42, 30, 4)}
      {bar(24, 52, 38, 3.5)}
      {bar(136, 42, 30, 4)}
      {bar(136, 52, 38, 3.5)}
      <line x1={70} y1={56} x2={130} y2={56} stroke="currentColor"
        strokeWidth={1.5} strokeDasharray="5 4" opacity={0.5} />
      {dot(100, 56, 4, 0.6)}
    </>
  ),
  /* sorcery bot — a phone with chat bubbles */
  phone: () => (
    <>
      <rect x={76} y={20} width={48} height={76} rx={8} fill="var(--color-fd-card)"
        stroke="currentColor" strokeWidth={1.5} opacity={0.55} />
      {bar(90, 26, 20, 3, 0.4)}
      {box(82, 36, 28, 10)}
      {box(92, 50, 28, 10)}
      {box(82, 64, 28, 10)}
      {bar(85, 40, 18, 2.5)}
      {bar(95, 54, 18, 2.5)}
      {bar(85, 68, 18, 2.5)}
      {box(82, 80, 36, 8)}
      {bar(32, 40, 30, 3.5, 0.3)}
      {bar(32, 48, 24, 3.5, 0.3)}
      {bar(140, 60, 30, 3.5, 0.3)}
      {bar(140, 68, 24, 3.5, 0.3)}
    </>
  ),
};

export function Wireframe({ kind }: { kind: WireframeKind }) {
  return (
    <svg
      viewBox="0 0 200 96"
      className="h-full w-full max-w-56 text-fd-muted-foreground"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
    >
      <Window>{KINDS[kind]()}</Window>
    </svg>
  );
}
