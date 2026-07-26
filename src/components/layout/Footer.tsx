import Link from "next/link";
import { Phone, Mail, Send } from "lucide-react";
import { COMPANY, SITE_NAME } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { OpenChatButton } from "@/components/ui/OpenChatButton";

interface FooterRow {
  label: string;
  href?: string;
}

interface FooterColumn {
  title: string;
  rows: FooterRow[];
}

const columns: FooterColumn[] = [
  {
    title: "Контакты",
    rows: [
      { label: COMPANY.phone, href: COMPANY.phoneHref },
      { label: COMPANY.email, href: `mailto:${COMPANY.email}` },
    ],
  },
  {
    title: "Часы работы",
    rows: [{ label: "Пн–Сб: 10:00–19:00" }, { label: "Вс: выходной" }],
  },
  {
    title: "Лицензии и разрешения",
    rows: [{ label: "СРО" }, { label: "НОСТРОЙ" }, { label: "НОПРИЗ" }],
  },
  {
    title: "Юридический адрес",
    rows: [{ label: COMPANY.address }],
  },
  {
    title: "Реквизиты компании",
    rows: [
      { label: `ОГРН: ${COMPANY.ogrn}` },
      { label: `ИНН: ${COMPANY.inn}` },
      { label: `КПП: ${COMPANY.kpp}` },
    ],
  },
  {
    title: "Политики и соглашения",
    rows: [
      { label: "Политика конфиденциальности", href: "/privacy" },
      { label: "Пользовательское соглашение", href: "/terms" },
      { label: "Согласие на обработку данных", href: "/consent" },
    ],
  },
];

export function Footer() {
  return (
    <footer id="footer" className="scroll-mt-24 bg-graphite pt-20 pb-10 text-white">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[auto_1fr]">
          <div className="flex flex-col items-start gap-6">
            <div className="flex gap-3">
              <a
                href={COMPANY.phoneHref}
                aria-label="Позвонить"
                title="Позвонить"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-primary"
              >
                <Phone className="h-5 w-5" strokeWidth={1.75} />
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                aria-label="Написать на email"
                title="Написать на email"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-primary"
              >
                <Mail className="h-5 w-5" strokeWidth={1.75} />
              </a>
              <a
                href={COMPANY.telegram}
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
                title="Telegram"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-primary"
              >
                <Send className="h-5 w-5" strokeWidth={1.75} />
              </a>
              <OpenChatButton />
            </div>

            <p className="text-sm font-medium text-white/70">ООО «{SITE_NAME}»</p>
            <Logo className="h-28 w-28" />
          </div>

          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white/40">{column.title}</h3>
                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-white/70">
                  {column.rows.map((row) => (
                    <li key={row.label}>
                      {row.href ? (
                        <Link href={row.href} className="transition-colors hover:text-white">
                          {row.label}
                        </Link>
                      ) : (
                        row.label
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8 text-xs text-white/40">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. Все права защищены.
          </p>
        </div>
      </Container>
    </footer>
  );
}
