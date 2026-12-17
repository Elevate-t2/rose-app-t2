const DOT_RADIUS = 5;
const DOT_RING_RADIUS = 8;
const LABEL_OFFSET = 14;
const HIGHLIGHT_OPACITY = 0.5;

type RevenueHighlightProps = {
  columnCount: number;
  points?: { x: number; y: number }[];
  width?: number;
};

// Recharts draws this as the hover cursor and fills in `points` and `width` itself.
export function RevenueHighlight({ columnCount, points, width }: RevenueHighlightProps) {
  if (!points || !width || columnCount < 2) return null;

  const [top, bottom] = points;
  const columnWidth = width / (columnCount - 1);

  return (
    <rect
      x={top.x - columnWidth / 2}
      y={top.y}
      width={columnWidth}
      height={bottom.y - top.y}
      className="pointer-events-none fill-bg-plain"
      fillOpacity={HIGHLIGHT_OPACITY}
    />
  );
}

type RevenueActiveDotProps = {
  cx?: number;
  cy?: number;
  label: string;
};

export function RevenueActiveDot({ cx, cy, label }: RevenueActiveDotProps) {
  if (cx === undefined || cy === undefined) return null;

  return (
    <g>
      <circle cx={cx} cy={cy} r={DOT_RING_RADIUS} className="fill-bg-plain" />
      <circle cx={cx} cy={cy} r={DOT_RADIUS} className="fill-bg-primary-strong" />
      <text
        x={cx}
        y={cy - LABEL_OFFSET}
        textAnchor="middle"
        className="fill-bg-primary-strong text-xs font-bold"
      >
        {label}
      </text>
    </g>
  );
}
