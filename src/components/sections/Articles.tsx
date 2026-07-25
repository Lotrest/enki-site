import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { BuildingArt } from "@/components/ui/BuildingArt";
import { formatDate } from "@/lib/utils";
import { articles } from "@/lib/data/articles";

export function Articles() {
  return (
    <section id="articles" className="scroll-mt-24 bg-bg py-24 sm:py-32">
      <Container>
        <AnimatedReveal>
          <SectionHeading
            eyebrow="Полезные статьи"
            title="Разбираемся в строительной экспертизе"
            description="Рассказываем, на что обращать внимание при приёмке, покупке и строительстве — простым языком."
            align="center"
            className="mx-auto"
          />
        </AnimatedReveal>

        <div className="mx-auto mt-16 max-w-3xl divide-y divide-black/[0.06]">
          {articles.map((article, index) => (
            <AnimatedReveal key={article.slug} delay={(index % 4) * 0.06}>
              <Link href={`/articles/${article.slug}`} className="group flex items-center gap-5 py-6 sm:gap-6">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl sm:h-24 sm:w-24">
                  <BuildingArt id={`article-list-${article.slug}`} tone={article.coverTone} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-3 text-xs font-medium text-ink/45">
                    <span className="rounded-full bg-primary/10 px-2.5 py-1 text-primary-dark">{article.category}</span>
                    <span>{formatDate(article.date)}</span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-ink sm:text-lg">{article.title}</h3>
                  <p className="mt-1 hidden text-sm leading-relaxed text-ink/55 sm:line-clamp-1 sm:block">
                    {article.excerpt}
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-ink/30 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary-dark" />
              </Link>
            </AnimatedReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
