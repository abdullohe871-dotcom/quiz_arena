import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Plus,
  FileText,
  Users,
  BarChart2,
  Eye,
  BookOpen,
  Atom,
  Landmark,
  Leaf,
  Calculator,
  Languages,
  Check,
  ArrowRight,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getServerI18n } from "@/lib/i18n/server";
import { PAYMENTS_ENABLED } from "@/config/site";
import { getUserEntitlements } from "@/lib/subscriptions/entitlements";
import { mergeAdditionalSubjects } from "@/lib/subjects/catalog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MobileHomeCard } from "@/components/dashboard/mobile-home-card";
import type { Profile, Subject } from "@/types/database";

const REMOVED_SUBJECT_SLUGS = new Set([
  "informatics",
  "computer-science",
  "cs",
  "uzbek",
  "uzbek-language",
  "ona-tili",
  "ozbek-tili",
  "o-zbek-tili",
]);

function isRemovedSubject(subject: Subject): boolean {
  const slug = (subject.slug || "").trim().toLowerCase();
  const uz = (subject.name_uz || "").trim().toLowerCase();
  const en = (subject.name_en || "").trim().toLowerCase();

  return (
    REMOVED_SUBJECT_SLUGS.has(slug) ||
    uz.includes("zbek tili") ||
    uz.includes("ona tili") ||
    uz.includes("informatika") ||
    en.includes("uzbek") ||
    en.includes("informatics")
  );
}

function renderSubjectIcon(slug: string) {
  const props = { className: "h-[18px] w-[18px] text-white" };
  switch (slug) {
    case "biology":
      return <Leaf {...props} />;
    case "physics":
      return <Atom {...props} />;
    case "history":
      return <Landmark {...props} />;
    case "mathematics":
      return <Calculator {...props} />;
    case "english":
      return <Languages {...props} />;
    default:
      return <BookOpen {...props} />;
  }
}

export default async function TeacherDashboardPage() {
  const { locale, t } = await getServerI18n();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const [{ data: profileData }, { data: subjectsData }, { data: quizRows }, entitlements] =
    await Promise.all([
      supabase.from("profiles").select("full_name, email, role").eq("id", user.id).maybeSingle(),
      supabase
        .from("subjects")
        .select("id, slug, name_uz, name_ru, name_en, description_uz, description_ru, description_en, accent_color, sort_order")
        .order("sort_order"),
      supabase
        .from("quizzes")
        .select("id, title, share_slug, status, attempts_count, created_at")
        .eq("owner_id", user.id)
        .order("created_at", { ascending: false }),
      getUserEntitlements(user.id),
    ]);

  const profile = profileData as Pick<Profile, "full_name" | "email" | "role"> | null;
  const role = profile?.role ?? "teacher";
  const displayName =
    profile?.full_name ||
    (user.user_metadata?.full_name as string | undefined) ||
    profile?.email ||
    user.email ||
    "User";

  const quizzes = (quizRows ?? []) as Array<{
    id: string;
    title: string;
    share_slug: string | null;
    status: string;
    attempts_count: number | null;
    created_at: string;
  }>;
  const totalQuizzes = quizzes.length;
  const publishedQuizzes = quizzes.filter((q) => q.status === "published").length;
  const totalAttempts = quizzes.reduce((acc, q) => acc + (q.attempts_count || 0), 0);

  const subjects = mergeAdditionalSubjects((subjectsData ?? []) as Subject[]).filter(
    (subject) => !isRemovedSubject(subject)
  );
  const getSubjectName = (s: Subject) =>
    locale === "ru" ? s.name_ru : locale === "en" ? s.name_en : s.name_uz;
  const getSubjectDesc = (s: Subject) =>
    locale === "ru" ? s.description_ru : locale === "en" ? s.description_en : s.description_uz;

  const ui = {
    heroTitle: locale === "ru" ? "Создайте свой первый тест" : locale === "en" ? "Create your first quiz" : "Birinchi testingizni yarating",
    heroDesc: locale === "ru" ? "Добавьте вопросы и поделитесь с учениками." : locale === "en" ? "Add questions and share with your students." : "Savollar qo'shing va o'quvchilarga ulashing.",
    recentTitle: locale === "ru" ? "Последние тесты" : locale === "en" ? "Recent Quizzes" : "So'nggi testlar",
    emptyTitle: locale === "ru" ? "Тесты ещё не созданы" : locale === "en" ? "No quizzes yet" : "Hali test yaratilmagan",
    emptyDesc: locale === "ru" ? "Созданные тесты появятся здесь." : locale === "en" ? "Your created quizzes will appear here." : "Yaratgan testlaringiz shu yerda ko'rinadi.",
    browseBtn: locale === "ru" ? "Каталог тестов" : locale === "en" ? "Browse Quizzes" : "Testlarni ko'rish",
    allLabel: locale === "ru" ? "Все" : locale === "en" ? "All" : "Barchasi",
    startTitle: locale === "ru" ? "Чтобы начать" : locale === "en" ? "Getting Started" : "Boshlash uchun",
    step1Title: locale === "ru" ? "Выберите предмет" : locale === "en" ? "Choose a subject" : "Ta'lim fanini tanlang",
    step1Desc: locale === "ru" ? "Откройте базу вопросов." : locale === "en" ? "Explore the question bank." : "Savollar bazasini ko'ring.",
    step2Title: locale === "ru" ? "Создайте первый тест" : locale === "en" ? "Create your first quiz" : "Birinchi testni yarating",
    step2Desc: locale === "ru" ? "Добавьте вопросы и настройте." : locale === "en" ? "Add questions and configure." : "Savollar qo'shing va sozlang.",
    step3Title: locale === "ru" ? "Запустите соревнование" : locale === "en" ? "Start a competition" : "Musobaqa boshlang",
    step3Desc: locale === "ru" ? "Пригласите на живой тест." : locale === "en" ? "Invite to a live quiz." : "Jonli musobaqaga taklif qiling.",
    subQuizzes: locale === "ru" ? "Всего тестов" : locale === "en" ? "Total quizzes" : "Jami testlaringiz",
    subAttempts: locale === "ru" ? "Прошедшие ваши тесты" : locale === "en" ? "Quiz completions" : "Testlaringizni yechganlar",
    subAvg: locale === "ru" ? "После первого результата" : locale === "en" ? "After first result" : "Birinchi natijadan keyin",
    subLive: locale === "ru" ? "Опубликованные тесты" : locale === "en" ? "Published now" : "Hozir faol testlar",
  };

  const checklistSteps = [
    { id: 1, title: ui.step1Title, desc: ui.step1Desc, href: "/subjects", done: false },
    { id: 2, title: ui.step2Title, desc: ui.step2Desc, href: "/teacher/quizzes/new", done: totalQuizzes > 0 },
    { id: 3, title: ui.step3Title, desc: ui.step3Desc, href: "/explore", done: publishedQuizzes > 0 },
  ];
  const doneCount = checklistSteps.filter((s) => s.done).length;

  const stats = [
    { label: t.dashboard.statQuizzes, value: String(totalQuizzes), sub: ui.subQuizzes, icon: FileText },
    { label: t.dashboard.statAttempts, value: String(totalAttempts), sub: ui.subAttempts, icon: Users },
    { label: t.dashboard.statAvgScore, value: "—", sub: ui.subAvg, icon: BarChart2 },
    { label: t.quizzes.published, value: String(publishedQuizzes), sub: ui.subLive, icon: Eye },
  ];

  const firstName = displayName.split(/\s+/)[0] || displayName;

  return (
    <>
      {/* Telefon (mobile) ko'rinishi */}
      <MobileHomeCard
        name={firstName}
        attempts={totalAttempts}
        averageScore={0}
        createHref="/teacher/quizzes/new"
      />

      {/* Kompyuter (desktop) ko'rinishi — o'zgarmagan */}
      <div className="hidden md:block space-y-5 qf-reveal-in">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              {t.nav.overview}
            </h1>
            {role === "admin" && <Badge variant="pro">ADMIN</Badge>}
            {PAYMENTS_ENABLED && (
              <Badge variant={entitlements.isPro ? "pro" : "default"}>
                {entitlements.isPro ? "PRO" : "Standard"}
              </Badge>
            )}
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            {t.dashboard.welcome}, {displayName}
          </p>
        </div>
      </div>

      {/* Hero Onboarding Banner Card */}
      <section className="relative overflow-hidden rounded-2xl border border-[#1E2433] bg-[linear-gradient(135deg,#0B0E14_0%,#151B28_65%,#1E2433_100%)] dark:bg-[linear-gradient(135deg,#11151E_0%,#12171D_62%,#1B2213_100%)] p-6 sm:p-7 text-white shadow-qf-card">
        <svg
          viewBox="0 0 220 220"
          aria-hidden="true"
          className="pointer-events-none select-none hidden sm:block absolute -right-4 top-1/2 -translate-y-1/2 h-[230px] w-[230px] opacity-95"
        >
          <path d="M 102 18 A 92 92 0 0 0 18 102 L 60 102 A 50 50 0 0 1 102 60 Z" fill="rgba(255,255,255,0.09)" />
          <path d="M 118 18 A 92 92 0 0 1 202 102 L 160 102 A 50 50 0 0 0 118 60 Z" fill="rgba(255,255,255,0.09)" />
          <path d="M 18 118 A 92 92 0 0 0 102 202 L 102 160 A 50 50 0 0 1 60 118 Z" fill="rgba(255,255,255,0.09)" />
          <path
            d="M 202 118 A 92 92 0 0 1 118 202 L 118 160 A 50 50 0 0 0 160 118 Z"
            className="fill-[#5138EE] dark:fill-[#C9FF2E]"
          />
        </svg>

        <div className="relative z-10 flex flex-col gap-6">
          <div className="max-w-xl">
            <div className="text-xs font-semibold tracking-wide text-[#B8AEFF] dark:text-[#C9FF2E] mb-2">
              {ui.startTitle} · {doneCount} / 3
            </div>
            <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight leading-tight text-white">
              {ui.heroTitle}
            </h2>
            <p className="text-sm text-white/70 mt-1.5">{ui.heroDesc}</p>

            <div className="flex flex-wrap items-center gap-2.5 mt-5">
              <Link href="/teacher/quizzes/new">
                <Button className="bg-[#5138EE] hover:bg-[#5B43F5] text-white dark:bg-[#C9FF2E] dark:hover:bg-[#D4FF30] dark:text-[#090B10] border-0 font-semibold shadow-none">
                  <Plus className="h-4 w-4" />
                  {t.quizzes.createQuiz}
                </Button>
              </Link>
              <Link href={quizzes.length > 0 ? "/teacher/quizzes" : "/explore"}>
                <Button
                  variant="outline"
                  className="bg-white/5 hover:bg-white/10 text-white border-white/15 hover:border-white/25"
                >
                  {quizzes.length > 0 ? t.nav.myQuizzes : ui.browseBtn}
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-1 max-w-3xl">
            {checklistSteps.map((step, idx) => {
              const isHighlighted = step.done || idx === doneCount;
              return (
                <Link key={step.id} href={step.href} className="group block pt-3 relative">
                  <span
                    className={`absolute top-0 left-0 right-0 h-[2px] rounded-full transition-colors ${
                      step.done
                        ? "bg-emerald-400"
                        : isHighlighted
                        ? "bg-[#7C68FF] dark:bg-[#C9FF2E]"
                        : "bg-white/15 group-hover:bg-white/30"
                    }`}
                  />
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-white group-hover:text-white/95">
                    {step.done ? <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" /> : <span>{step.id}.</span>}
                    <span className="truncate">{step.title}</span>
                  </div>
                  <p className="text-xs text-white/60 mt-1 leading-relaxed">{step.desc}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Unified 4-Column KPI Strip Card */}
      <div className="rounded-2xl border border-border bg-card shadow-qf-card overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="p-5 flex flex-col justify-between gap-3 hover:bg-secondary/30 transition-colors">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-muted-foreground">{item.label}</span>
                <Icon className="h-4 w-4 text-muted-foreground/80 shrink-0" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold tracking-tight tabular-nums text-foreground">{item.value}</div>
                <div className="text-[11px] text-muted-foreground mt-1">{item.sub}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom 2-Column Workspace Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-8 rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-qf-card flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm sm:text-base font-semibold text-foreground">{ui.recentTitle}</h2>
            {quizzes.length > 0 && (
              <Link href="/teacher/quizzes" className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1">
                {t.nav.myQuizzes}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>

          {quizzes.length === 0 ? (
            <div className="flex-1 min-h-[210px] rounded-xl border border-border/70 bg-secondary/45 flex flex-col items-center justify-center text-center px-6 py-10">
              <div className="flex items-center gap-2 mb-4">
                {["A", "B", "C", "D"].map((letter) => (
                  <span
                    key={letter}
                    className="h-8 w-8 rounded-lg border border-border bg-card flex items-center justify-center text-xs font-semibold text-muted-foreground shadow-sm"
                  >
                    {letter}
                  </span>
                ))}
              </div>
              <h3 className="text-sm sm:text-base font-semibold text-foreground">{ui.emptyTitle}</h3>
              <p className="text-xs text-muted-foreground max-w-xs mt-1">{ui.emptyDesc}</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {quizzes.slice(0, 5).map((quiz) => (
                <Link
                  key={quiz.id}
                  href={`/teacher/quizzes/${quiz.id}/edit`}
                  className="flex items-center justify-between gap-4 p-4 rounded-xl border border-border bg-secondary/35 hover:bg-secondary/70 hover:border-foreground/20 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-foreground truncate">{quiz.title}</span>
                      <Badge variant={quiz.status === "published" ? "default" : "outline"}>
                        {quiz.status === "published" ? t.quizzes.published : t.quizzes.draft}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {quiz.attempts_count || 0} {t.dashboard.statAttempts.toLowerCase()}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="xl:col-span-4 rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-qf-card flex flex-col">
          <div className="flex items-center justify-between gap-3 mb-3">
            <h2 className="text-sm sm:text-base font-semibold text-foreground">{t.dashboard.subjectsTitle}</h2>
            <Link href="/subjects" className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1 whitespace-nowrap">
              {ui.allLabel}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-border/70">
            {subjects.map((subject) => (
              <Link
                key={subject.id}
                href={`/subjects/${subject.slug}`}
                className="group flex items-center gap-3.5 py-3.5 first:pt-2 last:pb-1 transition-colors"
              >
                <div
                  className="h-9 w-9 rounded-xl flex items-center justify-center shrink-0 shadow-sm"
                  style={{ backgroundColor: subject.accent_color }}
                >
                  {renderSubjectIcon(subject.slug)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                    {getSubjectName(subject)}
                  </div>
                  <div className="text-xs text-muted-foreground truncate mt-0.5">{getSubjectDesc(subject)}</div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </div>
      </div>
    </>
  );
}