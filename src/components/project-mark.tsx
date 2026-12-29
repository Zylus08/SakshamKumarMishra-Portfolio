// One mark family: 48px grid, 1.5px round strokes, neutral structure and a
// single copper gesture that carries the project's idea. See DESIGN-SYSTEM.md.
type Mark = { ink: string; accent: string };

const circle = (x: number, y: number, r: number) =>
  `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

export const projectMarks: Record<string, Mark> = {
  // Table storage, with the partition being joined.
  axiom: {
    ink: "M10 12c0-2.8 6.3-5 14-5s14 2.2 14 5-6.3 5-14 5-14-2.2-14-5v24c0 2.8 6.3 5 14 5s14-2.2 14-5V12",
    accent: "M10 24c0 2.8 6.3 5 14 5s14-2.2 14-5",
  },
  // A program body being executed.
  praxis: {
    ink: "M17 7c-5 0-6 2-6 6v5c0 4-1 6-4 6 3 0 4 2 4 6v5c0 4 1 6 6 6M31 7c5 0 6 2 6 6v5c0 4 1 6 4 6-3 0-4 2-4 6v5c0 4-1 6-6 6",
    accent: "M20.5 17.5 30 24l-9.5 6.5z",
  },
  // Two kernels and their fused region.
  forge: {
    ink: "M8 8h20v20H8zM20 20h20v20H20z",
    accent: "M20 20h8v8h-8zM20 28l8-8",
  },
  // A vector rising through a V.
  vectra: {
    ink: "M7 9l17 31L41 9",
    accent: "M24 29V9m-5 5 5-5 5 5",
  },
  // Two sides of an order book.
  tradecore: {
    ink: "M24 5v38M20 10h-8M20 19H6M20 28H10M20 37h-6",
    accent: "M28 10h13M28 19h7M28 28h11M28 37h5",
  },
  // Orders queued between bid and ask.
  flowstate: {
    ink: `M7 10h34M7 38h34${circle(11, 24, 4)}${circle(24, 24, 4)}`,
    accent: `${circle(37, 24, 4)}M37 20V10`,
  },
  // A return distribution and its loss threshold.
  risklab: {
    ink: "M6 39h36M8 36c9 0 9-26 16-26s7 26 16 26",
    accent: "M15 13v26M8 30v9M11.5 34v5",
  },
  // A road and its segmented lane.
  roadvision: {
    ink: "M6 10h36M19 10 8 40M29 10l11 30",
    accent: "M24 14v4M24 23v5M24 33v7",
  },
  // A stream enforced at a boundary.
  "hydra-stream": {
    ink: "M24 6l15 5v11c0 10-6 16-15 20C15 38 9 32 9 22V11z",
    accent: "M15 20c3-3 6 3 9 0s6 3 9 0M15 27c3-3 6 3 9 0s6 3 9 0",
  },
  // Two faces: classical and neural evaluation.
  "project-janus": {
    ink: "M22 8C13 8 9 14 9 20l-4 6h4v6c0 3 2 4 5 4h3v6",
    accent: "M26 8c9 0 13 6 13 12l4 6h-4v6c0 3-2 4-5 4h-3v6",
  },
  // A syntax tree with one gated candidate.
  "thermodynamic-evolution": {
    ink: `${circle(24, 10, 4)}${circle(12, 25, 4)}${circle(36, 25, 4)}M21.5 13.1l-7 8.8M26.5 13.1l7 8.8`,
    accent: `M36 29v5M32 34h8v8h-8z`,
  },
};

export const categoryMarks: Record<string, Mark> = {
  "Machine Learning & AI": {
    ink: `${circle(9, 15, 3)}${circle(9, 33, 3)}${circle(24, 9, 3)}${circle(24, 24, 3)}${circle(24, 39, 3)}M12 14l9-4M12 16.5l9 6M12 31.5l9-6M12 34l9 4`,
    accent: `${circle(39, 24, 3)}M27 10.5l10 11M27 24h9M27 37.5l10-11`,
  },
  "Quantitative Finance": {
    ink: "M8 8v32h32",
    accent: "M14 32l8-10 7 5 11-15",
  },
  "Systems & Infrastructure": {
    ink: "M24 7l17 8-17 8-17-8zM7 24l17 8 17-8",
    accent: "M7 33l17 8 17-8",
  },
  "Applications & Engineering": {
    ink: "M17 6h14a3 3 0 0 1 3 3v30a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3zM21 37h6",
    accent: "M19 14h10M19 20h10M19 26h6",
  },
  "Scientific Computing & Simulation": {
    ink: "M9 15c3-5 15-1 25 8s10 14 5 17-15-1-24-9S6 20 9 15zM39 15c-3-5-15-1-25 8S4 37 9 40s15-1 24-9 9-11 6-16z",
    accent: circle(24, 27, 3),
  },
  "Experimental & Emerging Work": {
    ink: "M19 7h10M21 7v12L10 37c-1 3 0 4 3 4h22c3 0 4-1 3-4L27 19V7",
    accent: "M15 31h18",
  },
};

export function ProjectMark({
  slug,
  category,
  size = 40,
}: {
  slug: string;
  category: string;
  size?: number;
}) {
  const mark = projectMarks[slug] ?? categoryMarks[category];
  if (!mark) return null;
  return (
    <svg
      className="project-mark"
      viewBox="0 0 48 48"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
    >
      <path d={mark.ink} />
      <path className="mark-accent" d={mark.accent} pathLength={1} />
    </svg>
  );
}
