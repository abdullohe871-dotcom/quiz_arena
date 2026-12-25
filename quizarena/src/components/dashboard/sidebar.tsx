"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  FileText,
  PlusCircle,
  Compass,
  BookOpen,
  Users,
  BarChart3,
  CreditCard,
  SlidersHorizontal,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/layout/brand-logo";
import { useI18n } from "@/lib/i18n/client";
import { isTeacherOrAdmin } from "@/lib/auth/roles";
import { PAYMENTS_ENABLED } from "@/config/site";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/types/database";

interface NavItem {
  href: string;
  label: string;
  icon: typeof LayoutGrid;
  exact?: boolean;
}

function SidebarContent({
  role,
  onNavigate,
}: {
  role: UserRole | null;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const { locale, t } = useI18n();
  const canManage = isTeacherOrAdmin(role);
  const homeHref = "/teacher";

  const labels = {
    mainGroup: locale === "ru" ? "ОСНОВНОЕ" : locale === "en" ? "MAIN" : "ASOSIY",
    teamGroup: locale === "ru" ? "КОМАНДА" : locale === "en" ? "TEAM" : "JAMOA",
    soon: locale === "ru" ? "Скоро" : locale === "en" ? "Soon" : "Tez orada",
  };

  const mainItems: NavItem[] = canManage
    ? [
        { href: homeHref, label: t.nav.overview, icon: LayoutGrid, exact: true },
        { href: "/teacher/quizzes", label: t.nav.myQuizzes, icon: FileText, exact: true },
        { href: "/teacher/quizzes/new", label: t.nav.createQuiz, icon: PlusCircle, exact: true },
        { href: "/explore", label: t.nav.explore, icon: Compass },
        { href: "/subjects", label: t.subjects.title, icon: BookOpen },
        ...(PAYMENTS_ENABLED
          ? [{ href: "/pricing", label: t.nav.pricing, icon: CreditCard }]
          : []),
      ]
    : [
        { href: homeHref, label: t.nav.overview, icon: LayoutGrid, exact: true },
        { href: "/explore", label: t.nav.explore, icon: Compass },
        { href: "/subjects", label: t.subjects.title, icon: BookOpen },
        ...(PAYMENTS_ENABLED
          ? [{ href: "/pricing", label: t.nav.pricing, icon: CreditCard }]
          : []),
      ];

  const teamItems = canManage
    ? [
        { label: t.nav.students, icon: Users },
        { label: t.nav.analytics, icon: BarChart3 },
      ]
    : [];

  const settingsActive =
    pathname === "/settings" || pathname.startsWith("/settings/");

  const isItemActive = (item: NavItem) => {
    if (item.exact) {
      if (item.href === "/teacher/quizzes") {
        return (
          pathname === "/teacher/quizzes" ||
          (pathname.startsWith("/teacher/quizzes/") && !pathname.startsWith("/teacher/quizzes/new"))
        );
      }
      return pathname === item.href;
    }
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="px-5 pt-6 pb-5 flex items-center justify-between">
        <Link href={homeHref} onClick={onNavigate} className="inline-flex">
          <BrandLogo />
        </Link>
        {onNavigate && (
          <button
            type="button"
            onClick={onNavigate}
            aria-label="Close navigation"
            className="md:hidden h-8 w-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-3 space-y-6">
        <div className="space-y-1">
          <div className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            {labels.mainGroup}
          </div>
          <nav className="space-y-1">
            {mainItems.map((item) => {
              const Icon = item.icon;
              const isCurrent = isItemActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onNavigate}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium border transition-all",
                    isCurrent
                      ? "bg-primary/10 dark:bg-blue-500/15 text-primary dark:text-blue-400 border-primary/25 dark:border-blue-500/35 font-semibold"
                      : "text-muted-foreground border-transparent hover:bg-secondary hover:text-foreground"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-4 w-4 shrink-0",
                      isCurrent ? "text-primary dark:text-blue-400" : "text-muted-foreground"
                    )}
                  />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {teamItems.length > 0 && (
          <div className="space-y-1">
            <div className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {labels.teamGroup}
            </div>
            <div className="space-y-1">
              {teamItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    title={t.common.comingInPhase}
                    className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm text-muted-foreground cursor-not-allowed opacity-75"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border border-border bg-secondary text-muted-foreground whitespace-nowrap shrink-0">
                      {labels.soon}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="p-3 border-t border-border space-y-1">
        <Link
          href="/settings"
          onClick={onNavigate}
          className={cn(
            "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium border transition-all",
            settingsActive
              ? "bg-primary/10 dark:bg-blue-500/15 text-primary dark:text-blue-400 border-primary/25 dark:border-blue-500/35 font-semibold"
              : "text-muted-foreground border-transparent hover:bg-secondary hover:text-foreground"
          )}
        >
          <SlidersHorizontal
            className={cn(
              "h-4 w-4 shrink-0",
              settingsActive ? "text-primary dark:text-blue-400" : "text-muted-foreground"
            )}
          />
          <span>{t.nav.settings}</span>
        </Link>
        <form action="/api/auth/signout" method="post">
          <button
            type="submit"
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            <span>{t.common.signOut}</span>
          </button>
        </form>
      </div>
    </div>
  );
}

export function DashboardSidebar({ role }: { role: UserRole | null }) {
  return (
    <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-border bg-card dark:bg-[#0F172A] min-h-screen sticky top-0 h-screen">
      <SidebarContent role={role} />
    </aside>
  );
}

export function MobileSidebarTrigger({ role }: { role: UserRole | null }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open navigation menu"
        className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card text-foreground hover:bg-secondary transition-colors"
      >
        <Menu className="h-5 w-5" />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            aria-hidden="true"
            onClick={() => setOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[82vw] h-full bg-card dark:bg-[#0F172A] border-r border-border shadow-2xl">
            <SidebarContent role={role} onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}
    </>
  );
}
