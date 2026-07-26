import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";

const badges = [
  { src: "/images/badges/sro.jpg", alt: "СРО", width: 688, height: 688 },
  { src: "/images/badges/nostroy.png", alt: "НОСТРОЙ", width: 700, height: 510 },
  { src: "/images/badges/nopriz.jpg", alt: "НОПРИЗ", width: 1099, height: 956 },
];

export function Memberships() {
  return (
    <section className="bg-bg py-16 sm:py-20">
      <Container>
        <AnimatedReveal>
          <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-10">
            {badges.map((badge) => (
              <Image
                key={badge.alt}
                src={badge.src}
                alt={badge.alt}
                width={badge.width}
                height={badge.height}
                className="h-20 w-auto object-contain sm:h-24"
              />
            ))}
          </div>
        </AnimatedReveal>
      </Container>
    </section>
  );
}
