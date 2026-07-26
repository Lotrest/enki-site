import Image from "next/image";
import { cn } from "@/lib/utils";

export function DocumentPage({
  title,
  image,
  className,
}: {
  title: string;
  image: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative mx-auto flex aspect-[3/4] w-full max-w-sm flex-col bg-white p-3 shadow-[0_8px_40px_-8px_rgba(27,31,35,0.25)] ring-1 ring-black/[0.06] sm:p-4",
        className,
      )}
    >
      <div className="relative flex-1">
        <Image src={image} alt={title} fill sizes="384px" className="object-contain" />
      </div>
    </div>
  );
}
