"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { useAdminEdit } from "./AdminEditProvider";
import { pickText, UI_COPY } from "@/lib/i18n";

export function Navbar() {
  const { locale, setLocale } = useLocale();
  const { settings } = useAdminEdit();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const t = UI_COPY[locale].nav;

  const navItems = [
    { href: "/", label: t.home, num: "" },
    { href: "/about", label: t.about, num: "01" },
    { href: "/books", label: t.books, num: "02" },
    { href: "/stories", label: t.stories, num: "03" },
    { href: "/journey", label: t.journey, num: "04" },
    { href: "/publisher", label: t.publisher, num: "05" },
    { href: "/contact", label: t.contact, num: "06" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#D4C5A5]/15 bg-[#151515]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 leading-none"
          onClick={() => setOpen(false)}
        >
          <img
            src="/images/av-emblem.jpg"
            alt="Anurag Verma Emblem"
            className="h-10 w-10 rounded-full border border-[#D4C5A5]/40 object-cover shadow-sm"
          />
          <div className="flex flex-col">
            <span className="font-literary text-xl tracking-[0.18em] text-[#F1EBDD] uppercase transition-colors group-hover:text-[#D4C5A5] sm:text-2xl">
              {pickText(settings.authorName, locale)}
            </span>
            <span className="mt-1 text-[9px] tracking-[0.28em] text-[#D4C5A5]/80 uppercase">
              {pickText(settings.authorTitle, locale)}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group flex items-baseline gap-1.5 text-xs tracking-[0.12em] uppercase transition-colors ${
                  active
                    ? "text-[#D4C5A5]"
                    : "text-[#F1EBDD]/75 hover:text-[#F1EBDD]"
                }`}
              >
                {item.num && (
                  <span className="text-[10px] font-light text-[#D4C5A5]/55">
                    {item.num}
                  </span>
                )}
                <span className="relative py-1">
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 h-px bg-[#D4C5A5] transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: Language Switch + Mobile Menu */}
        <div className="flex items-center gap-3">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center rounded-full border border-[#D4C5A5]/25 bg-[#292725]/70 p-0.5 text-[11px]"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-full px-2.5 py-1 tracking-wider transition-all ${
                locale === "en"
                  ? "bg-[#D4C5A5] font-medium text-[#151515]"
                  : "text-[#F1EBDD]/75 hover:text-[#F1EBDD]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("hi")}
              className={`rounded-full px-2.5 py-1 transition-all ${
                locale === "hi"
                  ? "bg-[#D4C5A5] font-medium text-[#151515]"
                  : "text-[#F1EBDD]/75 hover:text-[#F1EBDD]"
              }`}
            >
              हिंदी
            </button>
          </div>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-md border border-[#D4C5A5]/20 p-2 text-[#F1EBDD] transition-colors hover:border-[#D4C5A5]/50 hover:text-[#D4C5A5] lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {open && (
        <div className="border-t border-[#D4C5A5]/15 bg-[#151515] px-4 py-6 lg:hidden">
          <nav className="flex flex-col space-y-3">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm tracking-[0.12em] uppercase transition-colors ${
                    active
                      ? "bg-[#292725] text-[#D4C5A5]"
                      : "text-[#F1EBDD]/85 hover:bg-[#292725]/60"
                  }`}
                >
                  <span className="w-6 text-xs text-[#D4C5A5]/60">
                    {item.num || "00"}
                  </span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
