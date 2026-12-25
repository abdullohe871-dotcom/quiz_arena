import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Plus,
  FileText,
  Users,
  BarChart2,
  Zap,
  BookOpen,
  Atom,
  Landmark,
  Code2,
  Leaf,
  Calculator,
  Languages,
  Check,
  ArrowRight,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getServerI18n } from "@/lib/i18n/server";
import { isTeacherOrAdmin } from "@/lib/auth/roles";
import { PAYMENTS_ENABLED } from "@/config/site";
import { getUserEntitlements } from "@/lib/subscriptions/entitlements";
import { mergeAdditionalSubjects } from "@/lib/subjects/catalog";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Profile, Subject } from "@/types/database";

function renderSubjectIcon(slug: string, color: string) {
  const props = { className: "h-5 w-5", style: { color } };
  switch (slug) {
    case "biology":
      return <Leaf {...props} />;
    case "physics":
      return <Atom {...props} />;
    case "history":
      return <Landmark {...props} />;
    case "informatics":
      return <Code2 {...props} />;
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
      supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
      supabase.from("subjects").select("*").order("sort_order"),
      supabase
        .from("quizzes")
        .select("id, title, share_slug, status, attempts_count, created_at")
        .eq("owner_id", user.id)
        .order("created_at", { ascending: false }),
      getUserEntitlements(user.id),
    ]);

  const profile = profileData as Profile | null;
  const role = profile?.role ?? "teacher";
  // unified dashboard: role redirect removed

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

  const subjects = mergeAdditionalSubjects((subjectsData ?? []) as Subject[]);
  const getSubjectName = (s: Subject) =>
    locale === "ru" ? s.name_ru : locale === "en" ? s.name_en : s.name_uz;
  const getSubjectDesc = (s: Subject) =>
    locale === "ru" ? s.description_ru : locale === "en" ? s.description_en : s.description_uz;

  const ui = {
    recentTitle:
      locale === "ru" ? "Последние тесты" : locale === "en" ? "Recent Quizzes" : "So'nggi testlar",
    emptyTitle:
      locale === "ru"
        ? "Тесты ещё не созданы"
        : locale === "en"
        ? "No quizzes yet"
        : "Hali test yaratilmagan",
    emptyDesc:
      locale === "ru"
        ? "Создайте свой первый тест: добавьте вопросы и поделитесь с учениками."
        : locale === "en"
        ? "Create your first quiz: add questions and share it with your students."
        : "Birinchi testingizni yarating: savollar qo'shing va o'quvchilarga ulashing.",
    browseBtn:
      locale === "ru" ? "Каталог тестов" : locale === "en" ? "Browse Quizzes" : "Testlarni ko'rish",
    startTitle:
      locale === "ru" ? "Чтобы начать" : locale === "en" ? "Getting Started" : "Boshlash uchun",
    step1Title:
      locale === "ru" ? "Выберите предмет" : locale === "en" ? "Choose a subject" : "Ta'lim fanini tanlang",
    step1Desc:
      locale === "ru"
        ? "Откройте базу вопросов по предмету."
        : locale === "en"
        ? "Explore the question bank by subject."
        : "Fan bo'yicha savollar bazasini ko'ring.",
    step2Title:
      locale === "ru"
        ? "Создайте первый тест"
        : locale === "en"
        ? "Create your first quiz"
        : "Birinchi testni yarating",
    step2Desc:
      locale === "ru"
        ? "Добавьте вопросы и настройте параметры."
        : locale === "en"
        ? "Add questions and configure settings."
        : "Savollar qo'shing va sozlang.",
    step3Title:
      locale === "ru"
        ? "Запустите соревнование"
        : locale === "en"
        ? "Start a competition"
        : "Musobaqa boshlang",
    step3Desc:
      locale === "ru"
        ? "Пригласите учеников на живой тест."
        : locale === "en"
        ? "Invite students to a live quiz."
        : "O'quvchilarni jonli musobaqaga taklif qiling.",
    subQuizzes:
      locale === "ru" ? "Созданные тесты" : locale === "en" ? "Created quizzes" : "Yaratilgan testlar",
    subAttempts:
      locale === "ru" ? "Прошедшие ваши тесты" : locale === "en" ? "Quiz completions" : "Testlaringizni yechganlar",
    subAvg:
      locale === "ru" ? "После первого результата" : locale === "en" ? "After first result" : "Birinchi natijadan keyin",
    subLive:
      locale === "ru" ? "Опубликованные тесты" : locale === "en" ? "Published now" : "Hozir faol testlar",
  };

  const checklistSteps = [
    { id: 1, title: ui.step1Title, desc: ui.step1Desc, href: "/subjects", done: false },
    { id: 2, title: ui.step2Title, desc: ui.step2Desc, href: "/teacher/quizzes/new", done: totalQuizzes > 0 },
    { id: 3, title: ui.step3Title, desc: ui.step3Desc, href: "/explore", done: publishedQuizzes > 0 },
  ];
  const doneCount = checklistSteps.filter((s) => s.done).length;

  const stats = [
    {
      label: t.dashboard.statQuizzes,
      value: String(totalQuizzes),
      sub: ui.subQuizzes,
      icon: FileText,
      chipClass: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/25",
    },
    {
      label: t.dashboard.statAttempts,
      value: String(totalAttempts),
      sub: ui.subAttempts,
      icon: Users,
      chipClass: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25",
    },
    {
      label: t.dashboard.statAvgScore,
      value: "—",
      sub: ui.subAvg,
      icon: BarChart2,
      chipClass: "bg-secondary text-muted-foreground border-border",
    },
    {
      label: t.quizzes.published,
      value: String(publishedQuizzes),
      sub: ui.subLive,
      icon: Zap,
      chipClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25",
    },
  ];

  return (
    <div className="space-y-8 qf-reveal-in">
      {/* Page Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              {t.nav.overview}
            </h1>
            {role === "admin" && <Badge variant="pro">ADMIN</Badge>}
            {PAYMENTS_ENABLED && (
              <Badge variant={entitlements.isPro ? "pro" : "default"}>
                {entitlements.isPro ? "PRO" : "Standard"}
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            {t.dashboard.welcome}, {displayName}
          </p>
        </div>
        {quizzes.length > 0 && (
          <div className="flex flex-wrap items-center gap-2.5">
            <Link href="/teacher/quizzes/new">
              <Button>
                <Plus className="h-4 w-4" />
                {t.quizzes.createQuiz}
              </Button>
            </Link>
            <Link href="/teacher/quizzes">
              <Button variant="outline">{t.nav.myQuizzes}</Button>
            </Link>
          </div>
        )}
      </div>

      {/* 4 Clean Elevated KPI Cards with Semantic Icon Chips */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-2xl border border-border bg-card p-5 shadow-qf-card hover:border-foreground/20 transition-all flex flex-col justify-between gap-5"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-muted-foreground">{item.label}</span>
                <span
                  className={`h-9 w-9 rounded-xl border flex items-center justify-center shrink-0 ${item.chipClass}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <div>
                <div className="text-3xl font-bold tracking-tight text-foreground">
                  {item.value}
                </div>
                <div className="text-xs text-muted-foreground mt-1">{item.sub}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main 2-Column Workspace Grid: Recent Quizzes + Getting Started */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-qf-card xl:col-span-2 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-foreground">{ui.recentTitle}</h2>
            {quizzes.length > 0 && (
              <Link
                href="/teacher/quizzes"
                className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
              >
                {t.nav.myQuizzes}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>

          {quizzes.length === 0 ? (
            <div className="flex-1 min-h-[250px] rounded-2xl border border-dashed border-input bg-secondary/40 flex flex-col items-center justify-center text-center px-6 py-10">
              <div className="relative h-14 w-14 rounded-2xl bg-card border border-border flex items-center justify-center mb-4 text-muted-foreground">
                <FileText className="h-6 w-6" />
                <span className="absolute -bottom-1.5 -right-1.5 h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-sm">
                  <Plus className="h-3.5 w-3.5" />
                </span>
              </div>
              <h3 className="text-lg font-semibold text-foreground">{ui.emptyTitle}</h3>
              <p className="text-sm text-muted-foreground max-w-sm mt-1.5 mb-6">{ui.emptyDesc}</p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link href="/teacher/quizzes/new">
                  <Button>
                    <Plus className="h-4 w-4" />
                    {t.quizzes.createQuiz}
                  </Button>
                </Link>
                <Link href="/explore">
                  <Button variant="outline">{ui.browseBtn}</Button>
                </Link>
              </div>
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
                      <span className="text-sm font-semibold text-foreground truncate">
                        {quiz.title}
                      </span>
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

        {/* Getting Started Checklist Card */}
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-qf-card flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-foreground">{ui.startTitle}</h2>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full border border-primary/25 bg-primary/10 text-primary">
              {doneCount} / 3
            </span>
          </div>

          <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden mb-5">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${(doneCount / 3) * 100}%` }}
            />
          </div>

          <div className="space-y-3">
            {checklistSteps.map((step) => (
              <Link
                key={step.id}
                href={step.href}
                className={`flex items-start gap-3 p-3.5 rounded-xl border transition-all ${
                  step.done
                    ? "bg-emerald-500/10 border-emerald-500/30"
                    : "border-border hover:bg-secondary/60 hover:border-foreground/20"
                }`}
              >
                <span
                  className={`h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 border ${
                    step.done
                      ? "bg-emerald-500 border-emerald-500 text-white"
                      : "bg-secondary border-input text-foreground"
                  }`}
                >
                  {step.done ? <Check className="h-3.5 w-3.5" /> : step.id}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-foreground">{step.title}</div>
                  <div className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                    {step.desc}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Educational Subjects Section (Includes Biology, Physics, History, Computer Science) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-foreground">{t.dashboard.subjectsTitle}</h2>
            <p className="text-sm text-muted-foreground">{t.dashboard.subjectsSubtitle}</p>
          </div>
          <Link
            href="/subjects"
            className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1 whitespace-nowrap"
          >
            {t.subjects.title}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((subject) => (
            <Link key={subject.id} href={`/subjects/${subject.slug}`}>
              <Card className="overflow-hidden hover:border-primary/45 hover:-translate-y-0.5 transition-all h-full">
                <div className="h-1.5" style={{ backgroundColor: subject.accent_color }} />
                <CardHeader className="flex flex-row items-start gap-3.5 space-y-0">
                  <div
                    className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0 border"
                    style={{
                      backgroundColor: `${subject.accent_color}1A`,
                      borderColor: `${subject.accent_color}38`,
                    }}
                  >
                    {renderSubjectIcon(subject.slug, subject.accent_color)}
                  </div>
                  <div className="space-y-1 min-w-0">
                    <CardTitle className="text-base">{getSubjectName(subject)}</CardTitle>
                    <CardDescription className="line-clamp-2">{getSubjectDesc(subject)}</CardDescription>
                  </div>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
