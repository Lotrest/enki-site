import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-block h-12 w-12", className)}>
      <Image
        src="/images/logo/logo-mark.png"
        alt="ЭНКИ — строительный контроль"
        fill
        sizes="160px"
        className="object-contain"
        priority
      />
    </span>
  );
}
