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
    <header className="sticky top-0 z-50 border-b border-[#E5DACB] bg-[#FFFDF9]/98 shadow-[0_2px_16px_-10px_rgba(45,32,18,0.12)]">
      {/* Subtle colourful top literary hairline */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#C2592B] via-[#D9A441] via-[#2E6F5E] to-[#2B4C7E]" />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 leading-none"
          onClick={() => setOpen(false)}
        >
          <img
            src="/images/av-emblem.jpg"
            alt="Anurag Verma Emblem"
            className="h-10 w-10 rounded-full border border-[#C2592B]/35 object-cover shadow-sm ring-2 ring-[#FFF1E6]"
          />
          <div className="flex flex-col">
            <span className="font-literary text-xl font-semibold tracking-[0.16em] text-[#1F1B18] uppercase transition-colors group-hover:text-[#C2592B] sm:text-2xl">
              {pickText(settings.authorName, locale)}
            </span>
            <span className="mt-1 text-[9px] font-medium tracking-[0.26em] text-[#9E3B52] uppercase">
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
        <div className="flex items-center gap-3">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center rounded-full border border-[#DFD1BE] bg-[#F4ECE0] p-0.5 text-[11px]"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-full px-2.5 py-1 tracking-wider transition-all ${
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
              className={`rounded-full px-2.5 py-1 transition-all ${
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
            className="inline-flex items-center justify-center rounded-md border border-[#DFD1BE] bg-white p-2 text-[#1F1B18] transition-colors hover:border-[#C2592B] hover:text-[#C2592B] lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {open && (
        <div className="border-t border-[#E5DACB] bg-[#FFFDF9] px-4 py-6 lg:hidden">
          <nav className="flex flex-col space-y-2.5">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium tracking-[0.1em] uppercase transition-colors ${
                    active
                      ? "bg-[#FFF1E6] text-[#C2592B]"
                      : "text-[#4E463F] hover:bg-[#F4ECE0]"
                  }`}
                >
                  <span className="w-6 text-xs font-semibold text-[#B8862D]">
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
