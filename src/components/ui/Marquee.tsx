import { cn } from "@/lib/utils";

export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const track = (
    <div className="flex shrink-0 items-center">
      {items.map((item, index) => (
        <span key={index} className="flex items-center whitespace-nowrap px-4 text-sm font-semibold uppercase tracking-wider">
          {item}
          <span className="ml-4 text-white/50">•</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={cn("overflow-hidden bg-primary text-white", className)}>
      <div className="flex w-max animate-marquee py-3">
        {track}
        {track}
      </div>
    </div>
  );
}
