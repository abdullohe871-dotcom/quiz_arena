"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { QuizArenaLogo } from "../app/icon";

type Locale = "UZ" | "RU" | "EN";

const NAV_ITEMS = [
  { href: "/quizzes", label: "Quizzes" },
  { href: "/arena", label: "Arena" },
  { href: "/leaderboard", label: "Leaderboard" },
];

const LOCALES: Locale[] = ["UZ", "RU", "EN"];

export function Navbar() {
  const pathname = usePathname();
  const [locale, setLocale] = useState<Locale>("UZ");
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#090A0D]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Chap tomon: QuizArena logosi */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 text-white transition-opacity hover:opacity-90"
          onClick={() => setMobileOpen(false)}
        >
          <QuizArenaLogo size={36} className="shrink-0 rounded-[10px]" />
          <span className="text-base font-semibold tracking-tight">
            QuizArena
          </span>
        </Link>

        {/* Markaz: Desktop navigatsiya */}
        <nav className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#C6FF18]"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* O'ng tomon: Til almashtirgich (UZ / RU / EN) + harakat tugmasi */}
        <div className="hidden items-center gap-3 md:flex">
          <div
            className="flex items-center rounded-lg border border-white/10 bg-white/5 p-0.5"
            role="group"
            aria-label="Language switcher"
          >
            {LOCALES.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLocale(lang)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  locale === lang
                    ? "bg-[#C6FF18] text-[#0D0E12]"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          <Link
            href="/login"
            className="rounded-lg bg-white px-3.5 py-1.5 text-sm font-medium text-[#0D0E12] transition-colors hover:bg-zinc-200"
          >
            Sign in
          </Link>
        </div>

        {/* Mobil menyu tugmasi */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-zinc-200 hover:bg-white/10 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobil menyu */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#090A0D] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-2 py-1.5 text-sm font-medium ${
                    isActive
                      ? "bg-white/10 text-[#C6FF18]"
                      : "text-zinc-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
            <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 p-0.5">
              {LOCALES.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLocale(lang)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                    locale === lang
                      ? "bg-[#C6FF18] text-[#0D0E12]"
                      : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg bg-white px-3.5 py-1.5 text-sm font-medium text-[#0D0E12]"
            >
              Sign in
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}