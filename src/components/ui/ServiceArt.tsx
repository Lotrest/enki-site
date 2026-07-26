import { Icon, type IconName } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

const gradients = {
  orange: "from-primary to-accent",
  graphite: "from-graphite to-graphite-light",
  mixed: "from-graphite via-graphite to-primary",
} as const;

export function ServiceArt({
  icon,
  tone = "graphite",
  className,
}: {
  icon: IconName;
  tone?: keyof typeof gradients;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br",
        gradients[tone],
        className,
      )}
    >
      <div className="absolute -right-10 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
      <div className="absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-black/10 blur-2xl" />
      <Icon name={icon} className="relative h-16 w-16 text-white/90 sm:h-20 sm:w-20" />
    </div>
  );
}
