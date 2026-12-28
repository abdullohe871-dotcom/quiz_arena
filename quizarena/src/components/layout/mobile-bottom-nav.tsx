"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  FileText,
  LayoutGrid,
  Settings,
  Swords,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/types/database";

interface MobileBottomNavProps {
  role: UserRole;
}

export function MobileBottomNav({ role }: MobileBottomNavProps) {
  const pathname = usePathname();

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
    {
      label: "Sozlamalar",
      href: "/settings",
      icon: Settings,
      active: pathname.startsWith("/settings"),
    },
  ];

  return (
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
              <span className="truncate max-w-[68px]">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}