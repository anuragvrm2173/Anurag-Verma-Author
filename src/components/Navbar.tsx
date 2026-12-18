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
    <header className="sticky top-0 z-50 border-b border-[#E5DACB] bg-[#FFFDF9]/98 shadow-[0_2px_16px_-10px_rgba(45,32,18,0.12)]">
      {/* Subtle colourful top literary hairline */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#C2592B] via-[#D9A441] via-[#2E6F5E] to-[#2B4C7E]" />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:px-6 sm:py-3.5 lg:px-8">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2.5 leading-none sm:gap-3"
          onClick={() => setOpen(false)}
        >
          <SmartImage
            src="/images/av-emblem.jpg"
            alt="Anurag Verma Emblem"
            width={40}
            height={40}
            priority
            className="h-9 w-9 shrink-0 rounded-full border border-[#C2592B]/35 object-cover shadow-sm ring-2 ring-[#FFF1E6] sm:h-10 sm:w-10"
          />
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-literary text-[17px] font-semibold tracking-[0.1em] text-[#1F1B18] uppercase transition-colors group-hover:text-[#C2592B] sm:text-2xl sm:tracking-[0.16em]">
              {pickText(settings.authorName, locale)}
            </span>
            <span className="mt-0.5 max-w-[155px] truncate text-[8px] font-medium tracking-[0.14em] text-[#9E3B52] uppercase sm:mt-1 sm:max-w-none sm:text-[9px] sm:tracking-[0.26em]">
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
                className={`group flex items-baseline gap-1.5 text-xs font-medium tracking-[0.12em] uppercase transition-colors ${
                  active
                    ? "text-[#C2592B]"
                    : "text-[#4E463F] hover:text-[#1F1B18]"
                }`}
              >
                {item.num && (
                  <span className="text-[10px] font-semibold text-[#B8862D]">
                    {item.num}
                  </span>
                )}
                <span className="relative py-1">
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-gradient-to-r from-[#C2592B] to-[#D9A441] transition-all duration-200 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: Language Switch + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center rounded-full border border-[#DFD1BE] bg-[#F4ECE0] p-0.5 text-[10px] sm:text-[11px]"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-full px-2 py-1 tracking-wider transition-all sm:px-2.5 ${
                locale === "en"
                  ? "bg-[#C2592B] font-semibold text-white shadow-sm"
                  : "text-[#4E463F] hover:text-[#1F1B18]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("hi")}
              className={`rounded-full px-2 py-1 transition-all sm:px-2.5 ${
                locale === "hi"
                  ? "bg-[#2B4C7E] font-semibold text-white shadow-sm"
                  : "text-[#4E463F] hover:text-[#1F1B18]"
              }`}
            >
              हिंदी
            </button>
          </div>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DFD1BE] bg-white text-[#1F1B18] transition-colors hover:border-[#C2592B] hover:text-[#C2592B] lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {open && (
        <div className="border-t border-[#E5DACB] bg-[#FFFDF9] px-4 py-5 shadow-lg lg:hidden">
          <nav className="grid grid-cols-1 gap-1.5">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium tracking-[0.08em] uppercase transition-colors ${
                    active
                      ? "bg-[#FFF1E6] text-[#C2592B]"
                      : "text-[#4E463F] hover:bg-[#F4ECE0]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="w-6 text-xs font-semibold text-[#B8862D]">
                      {item.num || "00"}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  {active && (
                    <span className="h-2 w-2 rounded-full bg-[#C2592B]" />
                  )}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex items-center gap-2 border-t border-[#E5DACB] pt-4">
            <Link
              href="/books"
              onClick={() => setOpen(false)}
              className="gold-shimmer-btn flex-1 rounded-full py-2.5 text-center text-xs font-semibold tracking-wider uppercase"
            >
              {t.books}
            </Link>
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="rounded-full border border-[#2B4C7E]/30 bg-[#EEF4FC] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#2B4C7E] uppercase"
            >
              {locale === "hi" ? "स्टूडियो" : "Studio"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
