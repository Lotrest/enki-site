import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";

export function LegalLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-bg pt-40 pb-24">
      <Container>
        <div className="mx-auto max-w-3xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink/50 transition-colors hover:text-primary-dark"
          >
            <ArrowLeft className="h-4 w-4" /> На главную
          </Link>
          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{title}</h1>
          {subtitle && <p className="mt-4 text-sm text-ink/50">{subtitle}</p>}

          <div className="prose prose-neutral mt-10 max-w-none space-y-5 text-base leading-relaxed text-ink/75">
            {children}
          </div>
        </div>
      </Container>
    </section>
  );
}
