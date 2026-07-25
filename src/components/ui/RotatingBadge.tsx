import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function RotatingBadge({
  text,
  href = "/#contacts",
  pathId = "rotating-badge-path",
  className,
}: {
  text: string;
  href?: string;
  pathId?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn("group relative flex h-40 w-40 shrink-0 items-center justify-center sm:h-48 sm:w-48", className)}
      aria-label={text}
    >
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-spin-slow">
        <defs>
          <path id={pathId} d="M 100,100 m -78,0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0" fill="none" />
        </defs>
        <circle cx="100" cy="100" r="98" fill="none" stroke="white" strokeOpacity="0.15" strokeWidth="1.5" />
        <text fontSize="12.5" fontWeight="700" letterSpacing="3" fill="white">
          <textPath href={`#${pathId}`} xlinkHref={`#${pathId}`}>
            {`${text} • ${text} • `}
          </textPath>
        </text>
      </svg>
      <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-white shadow-lg shadow-primary/40 transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
        <ArrowUpRight className="h-7 w-7" strokeWidth={2} />
      </span>
    </Link>
  );
}
