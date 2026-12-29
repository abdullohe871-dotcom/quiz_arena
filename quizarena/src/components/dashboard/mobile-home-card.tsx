"use client";

import Link from "next/link";
import {
  Atom,
  Calculator,
  Languages,
  Landmark,
  Leaf,
  Plus,
} from "lucide-react";

interface SubjectProgressItem {
  name: string;
  href: string;
  percent: number;
  icon: "english" | "biology" | "math" | "physics" | "history";
}

interface MobileHomeCardProps {
  name: string;
  attempts: number;
  averageScore: number;
  createHref?: string;
  subjects?: SubjectProgressItem[];
}

const DEFAULT_SUBJECTS: SubjectProgressItem[] = [
  { name: "Ingliz tili", href: "/subjects/english", percent: 78, icon: "english" },
  { name: "Biologiya", href: "/subjects/biology", percent: 65, icon: "biology" },
  { name: "Matematika", href: "/subjects/mathematics", percent: 48, icon: "math" },
  { name: "Fizika", href: "/subjects/physics", percent: 34, icon: "physics" },
  { name: "Tarix", href: "/subjects/history", percent: 52, icon: "history" },
];

const ICON_MAP = {
  english: { Icon: Languages, bg: "bg-indigo-500/15 text-indigo-400" },
  biology: { Icon: Leaf, bg: "bg-emerald-500/15 text-emerald-400" },
  math: { Icon: Calculator, bg: "bg-violet-500/15 text-violet-400" },
  physics: { Icon: Atom, bg: "bg-blue-500/15 text-blue-400" },
  history: { Icon: Landmark, bg: "bg-amber-500/15 text-amber-400" },
};

export function MobileHomeCard({
  name,
  attempts,
  averageScore,
  createHref = "/teacher/quizzes/new",
  subjects = DEFAULT_SUBJECTS,
}: MobileHomeCardProps) {
  return (
    <div className="md:hidden space-y-5">
      {/* Salomlashuv */}
      <h1 className="text-2xl font-extrabold tracking-tight text-foreground">
        Xush kelibsiz, {name}
      </h1>

      {/* Neon-lime asosiy tugma */}
      <Link
        href={createHref}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#C8FF00] text-[#0B0D12] text-sm font-extrabold shadow-sm active:scale-[0.99] transition"
      >
        <Plus className="h-4 w-4 stroke-[3]" />
        Yangi test yaratish
      </Link>

      {/* 2 ta statistika kartasi */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-white/10 bg-[#14171F] p-4">
          <div className="text-xs text-white/55 font-medium">Urinishlar</div>
          <div className="text-3xl font-extrabold text-white mt-1 tabular-nums">
            {attempts}
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#14171F] p-4">
          <div className="text-xs text-white/55 font-medium">O&apos;rtacha</div>
          <div className="text-3xl font-extrabold text-[#C8FF00] mt-1 tabular-nums">
            {averageScore}%
          </div>
        </div>
      </div>

      {/* Ta'lim fanlari */}
      <div className="space-y-3 pt-1">
        <h2 className="text-base font-bold text-foreground">Ta&apos;lim fanlari</h2>

        <div className="space-y-2.5">
          {subjects.map((subj) => {
            const { Icon, bg } = ICON_MAP[subj.icon];
            return (
              <Link
                key={subj.href}
                href={subj.href}
                className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#14171F] p-3.5 hover:border-[#C8FF00]/40 transition"
              >
                <div
                  className={`h-10 w-10 shrink-0 rounded-xl flex items-center justify-center ${bg}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-white truncate">
                      {subj.name}
                    </span>
                    <span className="text-[11px] font-bold text-white/45 tabular-nums">
                      {subj.percent}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#C8FF00]"
                      style={{ width: `${Math.max(0, Math.min(100, subj.percent))}%` }}
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}