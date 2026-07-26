"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { cn } from "@/lib/utils";
import { faqItems } from "@/lib/data/faq";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 bg-bg py-24 sm:py-32">
      <Container>
        <AnimatedReveal>
          <SectionHeading
            eyebrow="Вопросы"
            title="Часто задаваемые вопросы"
            align="center"
            className="mx-auto"
          />
        </AnimatedReveal>

        <div className="mx-auto mt-12 max-w-3xl divide-y divide-black/10 overflow-hidden rounded-3xl bg-white shadow-[0_1px_2px_rgba(27,31,35,0.04),0_12px_32px_-16px_rgba(27,31,35,0.12)] ring-1 ring-black/[0.04]">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-8"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-semibold text-ink sm:text-lg">{item.question}</span>
                  <Plus
                    className={cn("h-5 w-5 shrink-0 text-primary transition-transform duration-300", isOpen && "rotate-45")}
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-4 px-6 pb-6 text-sm leading-relaxed text-ink/70 sm:px-8">
                      {item.intro && <p>{item.intro}</p>}
                      {item.bullets && (
                        <div>
                          {item.bulletsLabel && <p className="mb-2 font-medium text-ink">{item.bulletsLabel}</p>}
                          <ul className="space-y-2">
                            {item.bullets.map((bullet) => (
                              <li key={bullet} className="flex items-start gap-2.5">
                                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                                {bullet}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {item.outro && <p className="font-medium text-ink/80">{item.outro}</p>}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
