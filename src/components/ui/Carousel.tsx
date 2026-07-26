"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Carousel({
  slides,
  captions,
  className,
}: {
  slides: React.ReactNode[];
  captions?: React.ReactNode[];
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  function go(delta: number) {
    setDirection(delta);
    setIndex((i) => (i + delta + slides.length) % slides.length);
  }

  return (
    <div className={cn("flex flex-col items-center", className)}>
      <div className="relative flex w-full max-w-sm items-center justify-center">
        <button
          onClick={() => go(-1)}
          aria-label="Предыдущий документ"
          className="absolute -left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-lg ring-1 ring-black/5 transition-colors hover:bg-primary hover:text-white sm:-left-6 sm:-translate-x-1/2"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="relative w-full overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              initial={{ opacity: 0, x: direction >= 0 ? 40 : -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction >= 0 ? -40 : 40 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {slides[index]}
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          onClick={() => go(1)}
          aria-label="Следующий документ"
          className="absolute -right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-lg ring-1 ring-black/5 transition-colors hover:bg-primary hover:text-white sm:-right-6 sm:translate-x-1/2"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {captions && <div className="mt-6 text-center">{captions[index]}</div>}

      <div className="mt-5 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setDirection(i > index ? 1 : -1);
              setIndex(i);
            }}
            aria-label={`Перейти к слайду ${i + 1}`}
            className={cn(
              "h-2 rounded-full transition-all",
              i === index ? "w-6 bg-primary" : "w-2 bg-ink/15 hover:bg-ink/30",
            )}
          />
        ))}
      </div>
    </div>
  );
}
