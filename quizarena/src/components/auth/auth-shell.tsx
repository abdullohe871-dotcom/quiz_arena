"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Check, CheckCircle2, X } from "lucide-react";
import { BrandLogo } from "@/components/layout/brand-logo";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import { useI18n } from "@/lib/i18n/client";

const PREVIEW_OPTIONS_BY_LOCALE = {
  uz: [
    { key: "A", label: "Kislorod", correct: true },
    { key: "B", label: "Azot", correct: false },
    { key: "C", label: "Vodorod", correct: false },
    { key: "D", label: "Metan", correct: false },
  ],
  ru: [
    { key: "A", label: "Кислород", correct: true },
    { key: "B", label: "Азот", correct: false },
    { key: "C", label: "Водород", correct: false },
    { key: "D", label: "Метан", correct: false },
  ],
  en: [
    { key: "A", label: "Oxygen", correct: true },
    { key: "B", label: "Nitrogen", correct: false },
    { key: "C", label: "Hydrogen", correct: false },
    { key: "D", label: "Methane", correct: false },
  ],
} as const;

export function AuthShell({ children }: { children: ReactNode }) {
  const { locale, t } = useI18n();
  const [selected, setSelected] = useState<string>("A");
  const [seconds, setSeconds] = useState(14);

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((prev) => (prev > 1 ? prev - 1 : 20));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const options = PREVIEW_OPTIONS_BY_LOCALE[locale] ?? PREVIEW_OPTIONS_BY_LOCALE.uz;

  const liveLabel =
    locale === "ru" ? "Живой турнир" : locale === "en" ? "Live competition" : "Jonli musobaqa";
  const questionText =
    locale === "ru"
      ? "Какой газ выделяют растения при фотосинтезе?"
      : locale === "en"
      ? "Which gas do plants release during photosynthesis?"
      : "Fotosintez paytida o'simlik qaysi gazni chiqaradi?";
  const leadersLabel =
    locale === "ru" ? "Лидеры" : locale === "en" ? "Leaders" : "Peshqadamlar";

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background text-foreground">
      {/* Left Brand Panel — Deep Academic Slate with Interactive Live Quiz Preview */}
      <aside className="hidden lg:flex flex-col justify-between bg-[#0B1120] p-12 text-slate-50 border-r border-slate-800/80 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-blue-600/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl"
        />

        <div className="relative z-10">
          <BrandLogo inverted size="md" />
        </div>

        <div className="relative z-10 max-w-lg space-y-6">
          <div className="space-y-3">
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white">
              {t.auth.brandTagline}
            </h1>
            <p className="text-slate-300 text-base leading-relaxed">
              {t.auth.brandDescription}
            </p>
          </div>

          {/* Interactive Live Quiz Preview Card */}
          <div className="rounded-2xl border border-slate-700/60 bg-[#111827]/95 backdrop-blur-sm p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between text-xs font-medium">
              <span className="inline-flex items-center gap-2 text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{liveLabel}</span>
              </span>
              <span className="font-mono font-semibold text-amber-400">
                00:{String(seconds).padStart(2, "0")}
              </span>
            </div>

            <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${Math.max(15, (seconds / 20) * 100)}%`,
                  background: "linear-gradient(90deg, #3B82F6, #10B981)",
                }}
              />
            </div>

            <p className="text-base font-semibold text-slate-50">{questionText}</p>

            <div className="grid grid-cols-2 gap-2.5">
              {options.map((opt) => {
                const isSelected = selected === opt.key;
                const isRight = isSelected && opt.correct;
                const isWrong = isSelected && !opt.correct;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setSelected(opt.key)}
                    className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border text-left text-sm font-medium transition-all ${
                      isRight
                        ? "bg-emerald-500/15 border-emerald-500 text-white"
                        : isWrong
                        ? "bg-red-500/15 border-red-500 text-white"
                        : "bg-[#1E293B] border-slate-700/70 text-slate-200 hover:border-slate-500"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="h-5 w-5 rounded-md bg-white/10 flex items-center justify-center text-[11px] font-bold">
                        {opt.key}
                      </span>
                      <span>{opt.label}</span>
                    </span>
                    {isRight && <Check className="h-4 w-4 text-emerald-400 shrink-0" />}
                    {isWrong && <X className="h-4 w-4 text-red-400 shrink-0" />}
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span>{leadersLabel}</span>
              <span className="px-2 py-0.5 rounded-full font-semibold bg-amber-500/15 text-amber-400">
                1 · A.K.
              </span>
              <span className="px-2 py-0.5 rounded-full font-medium bg-slate-800 text-slate-200">
                2 · D.S.
              </span>
              <span className="px-2 py-0.5 rounded-full font-medium bg-slate-800 text-slate-200">
                3 · M.R.
              </span>
            </div>
          </div>

          <ul className="space-y-2.5 pt-1">
            {[
              { text: t.auth.feature1, color: "text-emerald-400" },
              { text: t.auth.feature2, color: "text-blue-400" },
              { text: t.auth.feature3, color: "text-amber-400" },
            ].map((item) => (
              <li key={item.text} className="flex items-center gap-3 text-sm text-slate-300">
                <CheckCircle2 className={`h-4 w-4 shrink-0 ${item.color}`} />
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative z-10 text-xs text-slate-500">UZ • RU • EN</p>
      </aside>

      {/* Right Form Panel */}
      <main className="flex flex-col bg-background dark:bg-[#0B1120]">
        <header className="flex items-center justify-between p-6">
          <div className="lg:hidden">
            <BrandLogo />
          </div>
          <div className="ml-auto flex items-center gap-3">
            <ThemeSwitcher />
            <LanguageSwitcher />
          </div>
        </header>
        <div className="flex flex-1 items-center justify-center px-6 pb-8">
          <div className="w-full max-w-md rounded-2xl border border-border bg-card dark:bg-[#0F172A]/85 p-8 shadow-qf-card">
            {children}
          </div>
        </div>
        <footer className="px-6 pb-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} QuizArena · Academic Slate &amp; Cobalt System
        </footer>
      </main>
    </div>
  );
}
