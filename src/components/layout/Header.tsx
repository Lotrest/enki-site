"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X, Phone } from "lucide-react";
import { NAV_ITEMS, COMPANY } from "@/lib/constants";
import { CAT_COMMERCIAL, CAT_RESIDENTIAL, CAT_SURVEYS, categorySlugs } from "@/lib/data/services";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

const SERVICES_NAV_ITEMS = [
  { label: "Коммерческие объекты", href: `/services/category/${categorySlugs[CAT_COMMERCIAL]}` },
  { label: "Частные объекты", href: `/services/category/${categorySlugs[CAT_RESIDENTIAL]}` },
  { label: "Инженерные изыскания", href: `/services/category/${categorySlugs[CAT_SURVEYS]}` },
  { label: "Юридическое сопровождение", href: "/services/yuridicheskoe-soprovozhdenie" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-2" : "py-4",
      )}
    >
      <div
        className={cn(
          "mx-4 flex max-w-7xl items-center justify-between rounded-full px-4 transition-all duration-300 sm:px-6 lg:mx-auto",
          scrolled
            ? "bg-graphite/80 shadow-lg shadow-black/10 backdrop-blur-xl h-16"
            : "bg-graphite/40 backdrop-blur-md h-20",
        )}
      >
        <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {NAV_ITEMS.map((item) =>
            item.label === "Услуги" ? (
              <div key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className="flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-white/75 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5" />
                </Link>
                <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-opacity duration-150 group-hover:visible group-hover:opacity-100">
                  <div className="w-72 rounded-2xl border border-black/5 bg-white p-2 shadow-xl">
                    {SERVICES_NAV_ITEMS.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="block rounded-xl px-3 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-primary/10 hover:text-primary-dark"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-white/75 transition-colors hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          <a
            href={COMPANY.phoneHref}
            className="flex items-center gap-2 text-sm font-medium text-white/85 hover:text-white"
          >
            <Phone className="h-4 w-4" strokeWidth={1.75} />
            {COMPANY.phone}
          </a>
        </div>

        <button
          className="flex h-11 w-11 items-center justify-center rounded-full text-white xl:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div
        className={cn(
          "mx-4 mt-2 overflow-hidden rounded-3xl bg-graphite/95 backdrop-blur-xl transition-all duration-300 ease-out xl:hidden",
          open ? "max-h-[70vh] opacity-100 shadow-xl" : "max-h-0 opacity-0",
        )}
      >
        <nav className="flex flex-col gap-1 p-4">
          {NAV_ITEMS.map((item) => (
            <div key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 text-base font-medium text-white/85 hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </Link>
              {item.label === "Услуги" && (
                <div className="ml-4 flex flex-col gap-0.5 border-l border-white/10 pl-2">
                  {SERVICES_NAV_ITEMS.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      onClick={() => setOpen(false)}
                      className="rounded-xl px-4 py-2 text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <a href={COMPANY.phoneHref} className="flex items-center gap-2 px-4 py-3 text-base font-medium text-white/85">
            <Phone className="h-4 w-4" /> {COMPANY.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
