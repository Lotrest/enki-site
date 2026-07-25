import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
  as: Comp = "div",
}: {
  className?: string;
  children: React.ReactNode;
  as?: "div" | "article";
}) {
  return (
    <Comp
      className={cn(
        "rounded-3xl bg-white p-8 shadow-[0_1px_2px_rgba(27,31,35,0.04),0_12px_32px_-16px_rgba(27,31,35,0.12)] ring-1 ring-black/[0.04] transition-all duration-300",
        className,
      )}
    >
      {children}
    </Comp>
  );
}
