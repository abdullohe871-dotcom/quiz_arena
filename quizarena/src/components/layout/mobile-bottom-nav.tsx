"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Compass,
  CreditCard,
  FileText,
  LayoutGrid,
  Menu,
  Settings,
  Swords,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/types/database";

interface MobileBottomNavProps {
  role: UserRole;
}

export function MobileBottomNav({ role }: MobileBottomNavProps) {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);

  const homeHref = role === "student" ? "/student" : "/teacher";
  const testsHref = role === "student" ? "/explore" : "/teacher/quizzes";

  const navItems = [
    {
      label: "Asosiy",
      href: homeHref,
      icon: LayoutGrid,
      active: pathname === homeHref,
    },
    {
      label: "Fanlar",
      href: "/subjects",
      icon: BookOpen,
      active: pathname.startsWith("/subjects"),
    },
    {
      label: "Arena",
      href: "/arena",
      icon: Swords,
      active: pathname.startsWith("/arena"),
    },
    {
      label: "Testlarim",
      href: testsHref,
      icon: FileText,
      active: pathname.startsWith(testsHref),
    },
  ];

  return (
    <>
      {/* "Yana" bosilganda pastdan ochiladigan menyu */}
      {moreOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden bg-black/70 backdrop-blur-xs flex items-end"
          onClick={() => setMoreOpen(false)}
        >
          <div
            className="w-full rounded-t-3xl border-t border-white/10 bg-[#12151C] p-5 pb-8 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <span className="text-sm font-bold text-white">Boshqa bo&apos;limlar</span>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                className="p-1.5 rounded-lg bg-white/5 text-white/70 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href="/explore"
                onClick={() => setMoreOpen(false)}
                className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#181C24] px-3.5 py-3 text-sm font-medium text-white hover:border-[#C8FF00]/50"
              >
                <Compass className="h-4 w-4 text-[#C8FF00]" />
                Kashf etish
              </Link>
              <Link
                href="/settings"
                onClick={() => setMoreOpen(false)}
                className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#181C24] px-3.5 py-3 text-sm font-medium text-white hover:border-[#C8FF00]/50"
              >
                <Settings className="h-4 w-4 text-[#C8FF00]" />
                Sozlamalar
              </Link>
              <Link
                href="/pricing"
                onClick={() => setMoreOpen(false)}
                className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#181C24] px-3.5 py-3 text-sm font-medium text-white hover:border-[#C8FF00]/50"
              >
                <CreditCard className="h-4 w-4 text-[#C8FF00]" />
                Tariflar
              </Link>
              <Link
                href="/subjects/history"
                onClick={() => setMoreOpen(false)}
                className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#181C24] px-3.5 py-3 text-sm font-medium text-white hover:border-[#C8FF00]/50"
              >
                <BookOpen className="h-4 w-4 text-[#C8FF00]" />
                Tarix
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Pastki sticky menyu (faqat telefonda ko'rinadi) */}
      <nav
        aria-label="Mobil navigatsiya"
        className="fixed bottom-0 inset-x-0 z-40 md:hidden border-t border-white/10 bg-[#0D1016]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-5 h-16 items-center px-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 py-1 text-[10px] font-semibold transition-colors",
                  item.active ? "text-[#C8FF00]" : "text-white/55 hover:text-white/85"
                )}
              >
                <Icon
                  className={cn(
                    "h-5 w-5",
                    item.active && "drop-shadow-[0_0_8px_rgba(200,255,0,0.45)]"
                  )}
                />
                <span className="truncate max-w-[64px]">{item.label}</span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setMoreOpen(true)}
            className={cn(
              "flex flex-col items-center justify-center gap-1 py-1 text-[10px] font-semibold transition-colors",
              moreOpen ? "text-[#C8FF00]" : "text-white/55 hover:text-white/85"
            )}
          >
            <Menu className="h-5 w-5" />
            <span>Yana</span>
          </button>
        </div>
      </nav>
    </>
  );
}