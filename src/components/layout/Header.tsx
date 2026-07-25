"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { NAV_ITEMS, COMPANY } from "@/lib/constants";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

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
          "mx-auto flex w-full max-w-7xl items-center justify-between rounded-full px-4 transition-all duration-300 sm:px-6",
          scrolled
            ? "bg-graphite/80 shadow-lg shadow-black/10 backdrop-blur-xl h-16 mx-4 lg:mx-auto"
            : "bg-graphite/40 backdrop-blur-md h-20 mx-4 lg:mx-auto",
        )}
      >
        <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm font-medium text-white/75 transition-colors hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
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
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 text-base font-medium text-white/85 hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <a href={COMPANY.phoneHref} className="flex items-center gap-2 px-4 py-3 text-base font-medium text-white/85">
            <Phone className="h-4 w-4" /> {COMPANY.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
