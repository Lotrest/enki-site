import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { ArticleArt } from "@/components/ui/ArticleArt";
import { JsonLd } from "@/components/JsonLd";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { articles, getArticleBySlug, getRelatedArticles } from "@/lib/data/articles";
import { formatDate } from "@/lib/utils";
import { SITE_URL } from "@/lib/constants";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  const metaTitle = article.metaTitle ?? article.title;
  const metaDescription = article.metaDescription ?? article.excerpt;

  return {
    title: metaTitle,
    description: metaDescription,
    alternates: { canonical: `/articles/${article.slug}` },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: `${SITE_URL}/articles/${article.slug}`,
      type: "article",
      publishedTime: article.date,
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = getRelatedArticles(slug);

  return (
    <>
      <JsonLd data={articleJsonLd(article)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Главная", url: SITE_URL },
          { name: "Статьи", url: `${SITE_URL}/#articles` },
          { name: article.title, url: `${SITE_URL}/articles/${article.slug}` },
        ])}
      />

      <section className="relative isolate overflow-hidden bg-graphite pt-40 pb-20">
        <div className="absolute inset-0 -z-10 opacity-50">
          <ArticleArt icon={article.icon} tone={article.coverTone} />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-graphite via-graphite/85 to-graphite/40" />
        <Container>
          <Link href="/#articles" className="inline-flex items-center gap-2 text-sm font-medium text-white/60 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Все статьи
          </Link>
          <div className="mt-6 flex items-center gap-3 text-xs font-medium text-white/50">
            <span className="rounded-full bg-white/10 px-2.5 py-1 text-accent">{article.category}</span>
            <span>{formatDate(article.date)}</span>
          </div>
          <h1 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>
        </Container>
      </section>

      <section className="bg-bg py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-2xl">
            <Card className="prose prose-neutral max-w-none">
              {article.content.map((block, index) => {
                if (block.type === "heading") {
                  return (
                    <h2 key={index} className="text-xl font-semibold text-ink [&:not(:first-child)]:mt-8">
                      {block.text}
                    </h2>
                  );
                }
                if (block.type === "list") {
                  return (
                    <ul key={index} className="mt-4 space-y-2.5">
                      {block.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-base leading-relaxed text-ink/75">
                          <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  );
                }
                if (block.type === "divider") {
                  return <hr key={index} className="my-8 border-black/[0.08]" />;
                }
                return (
                  <p key={index} className="mt-4 text-base leading-relaxed text-ink/75 first:mt-0">
                    {block.text}
                  </p>
                );
              })}
            </Card>
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="bg-white py-20 sm:py-28">
          <Container>
            <h2 className="text-2xl font-semibold text-ink">Похожие статьи</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link key={item.slug} href={`/articles/${item.slug}`} className="group block h-full">
                  <Card className="flex h-full flex-col overflow-hidden p-0 hover:-translate-y-1 hover:shadow-xl">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <ArticleArt icon={item.icon} tone={item.coverTone} />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center gap-3 text-xs font-medium text-ink/45">
                        <span className="rounded-full bg-primary/10 px-2.5 py-1 text-primary-dark">{item.category}</span>
                        <span>{formatDate(item.date)}</span>
                      </div>
                      <h3 className="mt-4 text-lg font-semibold text-ink">{item.title}</h3>
                      <div className="mt-5 flex items-center gap-1.5 text-sm font-medium text-primary-dark">
                        Читать
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
