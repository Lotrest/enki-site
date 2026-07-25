import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export function DocumentPage({ title, type, className }: { title: string; type: string; className?: string }) {
  return (
    <div
      className={cn(
        "relative mx-auto flex aspect-[3/4] w-full max-w-sm flex-col bg-white p-6 shadow-[0_8px_40px_-8px_rgba(27,31,35,0.25)] ring-1 ring-black/[0.06] sm:p-8",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-black/10 pb-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-graphite text-xs font-bold text-white">
          Э
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-ink/40">ООО «ЭНКИ»</p>
          <p className="text-[11px] text-ink/30">Строительный контроль</p>
        </div>
        <span className="ml-auto rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-dark">
          {type}
        </span>
      </div>

      <div className="mt-6 space-y-2.5">
        <div className="h-2 w-3/4 rounded-full bg-ink/10" />
        <div className="h-2 w-full rounded-full bg-ink/10" />
        <div className="h-2 w-5/6 rounded-full bg-ink/10" />
      </div>

      <div className="mt-6 space-y-2">
        {Array.from({ length: 7 }).map((_, index) => (
          <div key={index} className="h-1.5 rounded-full bg-ink/[0.06]" style={{ width: `${86 - (index % 4) * 10}%` }} />
        ))}
      </div>

      <div className="mt-auto flex items-end justify-between pt-6">
        <p className="max-w-[60%] text-xs font-medium leading-snug text-ink/70">{title}</p>
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-primary/40 text-primary/50">
          <ShieldCheck className="h-7 w-7" strokeWidth={1.5} />
        </div>
      </div>
    </div>
  );
}
