import { cn } from "@/lib/utils";

const gradients = {
  orange: ["#F47C20", "#FF9A3D"],
  graphite: ["#232A2F", "#3A444B"],
  mixed: ["#232A2F", "#F47C20"],
} as const;

export function BuildingArt({
  tone = "graphite",
  className,
  id,
}: {
  tone?: keyof typeof gradients;
  className?: string;
  id: string;
}) {
  const [from, to] = gradients[tone];
  const gradId = `grad-${id}`;
  const gridId = `grid-${id}`;

  return (
    <svg
      viewBox="0 0 600 400"
      className={cn("h-full w-full", className)}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
        <pattern id={gridId} width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M 30 0 L 0 0 0 30" fill="none" stroke="white" strokeOpacity="0.08" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="600" height="400" fill={`url(#${gradId})`} />
      <rect width="600" height="400" fill={`url(#${gridId})`} />
      <circle cx="480" cy="90" r="120" fill="white" opacity="0.06" />
      <circle cx="90" cy="340" r="90" fill="black" opacity="0.08" />
      <g opacity="0.92">
        <rect x="60" y="200" width="70" height="160" rx="6" fill="white" fillOpacity="0.14" />
        <rect x="145" y="150" width="90" height="210" rx="6" fill="white" fillOpacity="0.22" />
        <rect x="250" y="230" width="60" height="130" rx="6" fill="white" fillOpacity="0.12" />
        <rect x="325" y="120" width="100" height="240" rx="6" fill="white" fillOpacity="0.28" />
        <rect x="440" y="190" width="80" height="170" rx="6" fill="white" fillOpacity="0.16" />
        {Array.from({ length: 6 }).map((_, row) =>
          Array.from({ length: 3 }).map((__, col) => (
            <rect
              key={`${row}-${col}`}
              x={345 + col * 24}
              y={140 + row * 30}
              width="14"
              height="18"
              rx="2"
              fill="white"
              fillOpacity="0.35"
            />
          )),
        )}
      </g>
    </svg>
  );
}
