"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { useAdminEdit } from "./AdminEditProvider";
import { SmartImage } from "./SmartImage";
import { pickText, UI_COPY } from "@/lib/i18n";

export function Navbar() {
  const { locale, setLocale } = useLocale();
  const { settings } = useAdminEdit();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const t = UI_COPY[locale].nav;

  const navItems = [
    { href: "/", label: t.home },
    { href: "/about", label: t.about },
    { href: "/books", label: t.books },
    { href: "/stories", label: t.stories },
    { href: "/journey", label: t.journey },
    { href: "/contact", label: t.contact },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#DFD1BE] bg-[#FFFDF9]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-3 leading-none"
          onClick={() => setOpen(false)}
        >
          <SmartImage
            src="/images/av-emblem.jpg"
            alt="Anurag Verma Emblem"
            width={38}
            height={38}
            priority
            className="h-9 w-9 shrink-0 rounded-full border border-[#DFD1BE] object-cover"
          />
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-literary text-xl font-semibold tracking-[0.06em] text-[#1F1B18] transition-colors group-hover:text-[#C2592B] sm:text-2xl">
              {pickText(settings.authorName, locale)}
            </span>
            <span className="mt-0.5 max-w-[165px] truncate text-[9px] font-medium tracking-[0.2em] text-[#7A6F64] uppercase sm:max-w-none">
              {pickText(settings.authorTitle, locale)}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1.5 text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
                  active
                    ? "text-[#C2592B]"
                    : "text-[#4E463F] hover:text-[#1F1B18]"
                }`}
              >
                {item.label}
                <span
                  className={`absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#C2592B] transition-opacity duration-200 ${
                    active ? "opacity-100" : "opacity-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: Language Switch + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center rounded-full border border-[#DFD1BE] bg-[#FBF7F0] p-0.5 text-[11px]"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-full px-2.5 py-1 tracking-wider transition-colors ${
                locale === "en"
                  ? "bg-[#1F1B18] font-semibold text-[#FFFDF9]"
                  : "text-[#4E463F] hover:text-[#1F1B18]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("hi")}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                locale === "hi"
                  ? "bg-[#1F1B18] font-semibold text-[#FFFDF9]"
                  : "text-[#4E463F] hover:text-[#1F1B18]"
              }`}
            >
              हिंदी
            </button>
          </div>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DFD1BE] bg-[#FFFDF9] text-[#1F1B18] transition-colors hover:border-[#C2592B] hover:text-[#C2592B] lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {open && (
        <div className="border-t border-[#DFD1BE] bg-[#FFFDF9] px-4 py-5 shadow-md lg:hidden">
          <nav aria-label="Mobile navigation" className="grid grid-cols-1 gap-1">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium tracking-[0.1em] uppercase transition-colors ${
                    active
                      ? "bg-[#F4ECE0] text-[#C2592B]"
                      : "text-[#4E463F] hover:bg-[#FBF7F0]"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C2592B]" />
                  )}
                </Link>
              );
            })}
            <Link
              href="/publisher"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium tracking-[0.1em] text-[#7A6F64] uppercase transition-colors hover:bg-[#FBF7F0]"
            >
              <span>{t.publisher}</span>
            </Link>
          </nav>
          <div className="mt-4 border-t border-[#DFD1BE] pt-4">
            <Link
              href="/books"
              onClick={() => setOpen(false)}
              className="block w-full rounded-full bg-[#C2592B] py-3 text-center text-xs font-semibold tracking-[0.16em] text-[#FFFDF9] uppercase transition hover:bg-[#a94b23]"
            >
              {UI_COPY[locale].hero.exploreBooks}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
