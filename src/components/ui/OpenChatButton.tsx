"use client";

import { MessageCircle } from "lucide-react";
import { openContactModal } from "@/lib/events";
import { cn } from "@/lib/utils";

export function OpenChatButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => openContactModal("chat")}
      aria-label="Онлайн-чат на сайте"
      title="Онлайн-чат на сайте"
      className={cn(
        "flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-primary",
        className,
      )}
    >
      <MessageCircle className="h-5 w-5" strokeWidth={1.75} />
    </button>
  );
}
