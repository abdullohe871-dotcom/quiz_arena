import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  GraduationCap,
  Layers,
  ArrowRight,
  Sparkles,
  FileText,
  AlignLeft,
  CheckCircle2,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getServerI18n } from "@/lib/i18n/server";
import { REMOVED_ENGLISH_CATEGORY_SLUGS } from "@/config/site";
import { findFallbackSubject, isFallbackSubjectId } from "@/lib/subjects/catalog";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Subject } from "@/types/database";
import type { Category, Quiz } from "@/types/quiz";

const HIDDEN_SUBJECT_SLUGS = new Set([
  "informatics",
  "computer-science",
  "cs",
  "uzbek",
  "uzbek-language",
  "ona-tili",
  "ozbek-tili",
  "o-zbek-tili",
]);

export default async function SubjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const normalizedSlug = slug.toLowerCase();
  if (normalizedSlug === "mathematics") redirect("/subjects/mathematics");
  if (HIDDEN_SUBJECT_SLUGS.has(normalizedSlug)) notFound();

  const { locale, t } = await getServerI18n();
  const supabase = await createClient();

  const { data: subjectData } = await supabase
    .from("subjects")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  const subject = (subjectData as Subject | null) ?? findFallbackSubject(slug);
  if (!subject || HIDDEN_SUBJECT_SLUGS.has(subject.slug.toLowerCase())) notFound();

  const skipDbLookup = isFallbackSubjectId(subject.id);
  const [{ data: catData }, { data: quizData }] = skipDbLookup
    ? [{ data: [] }, { data: [] }]
    : await Promise.all([
        supabase
          .from("categories")
          .select("*")
          .eq("subject_id", subject.id)
          .order("sort_order"),
        supabase
          .from("quizzes")
          .select("*")
          .eq("subject_id", subject.id)
          .eq("status", "published")
          .eq("visibility", "public")
          .order("created_at", { ascending: false }),
      ]);

  const removedSet = new Set<string>(REMOVED_ENGLISH_CATEGORY_SLUGS);
  const categories = ((catData ?? []) as Category[]).filter(
    (cat) =>
      !(subject.slug === "english" && removedSet.has(cat.slug)) &&
      !HIDDEN_SUBJECT_SLUGS.has(cat.slug.toLowerCase())
  );
  const quizzes = (quizData ?? []) as Quiz[];
  const localized = (item: { name_uz: string; name_ru: string; name_en: string }) =>
    locale === "ru" ? item.name_ru : locale === "en" ? item.name_en : item.name_uz;

  const isRussian =
    subject.slug === "russian" ||
    subject.slug === "russian-language" ||
    subject.slug === "rus-tili";

  return (
    <div className="space-y-8 qf-reveal-in">
      <div className="space-y-3">
        <Link
          href="/subjects"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.subjects.backToSubjects}
        </Link>
        <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-qf-card">
          <div className="h-2" style={{ backgroundColor: subject.accent_color }} />
          <div className="p-6">
            <h1 className="text-2xl font-bold tracking-tight">{localized(subject)}</h1>
            <p className="text-sm text-muted-foreground mt-1">
              {locale === "ru"
                ? subject.description_ru
                : locale === "en"
                ? subject.description_en
                : subject.description_uz}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive English Modules */}
      {subject.slug === "english" && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link href="/subjects/english/vocabulary" className="group">
            <Card className="h-full border-primary/20 hover:border-primary/60 hover:shadow-qf transition-all overflow-hidden">
              <div className="h-1.5 bg-qf-primary" />
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="h-11 w-11 rounded-2xl bg-qf-soft flex items-center justify-center text-primary">
                    <Layers className="h-5 w-5" />
                  </div>
                  <Badge variant="pro">30 Sets • 6,000 Words</Badge>
                </div>
                <CardTitle className="flex items-center justify-between gap-2 text-xl">
                  <span>{t.vocabulary.title}</span>
                  <ArrowRight className="h-5 w-5 text-primary transition-transform group-hover:translate-x-1" />
                </CardTitle>
                <CardDescription>{t.vocabulary.subtitle}</CardDescription>
              </CardHeader>
              <CardContent className="pt-0 flex flex-wrap gap-2">
                <Badge variant="secondary">A2–C1</Badge>
                <Badge variant="secondary">3D Flashcards</Badge>
                <Badge variant="secondary">{t.vocabulary.audioSupport}</Badge>
              </CardContent>
            </Card>
          </Link>

          <Link href="/subjects/english/grammar" className="group">
            <Card className="h-full border-primary/20 hover:border-primary/60 hover:shadow-qf transition-all overflow-hidden">
              <div className="h-1.5 bg-qf-primary" />
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="h-11 w-11 rounded-2xl bg-qf-soft flex items-center justify-center text-primary">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <Badge variant="pro">30 Topics • 600 Tests</Badge>
                </div>
                <CardTitle className="flex items-center justify-between gap-2 text-xl">
                  <span>{t.grammar.title}</span>
                  <ArrowRight className="h-5 w-5 text-primary transition-transform group-hover:translate-x-1" />
                </CardTitle>
                <CardDescription>{t.grammar.subtitle}</CardDescription>
              </CardHeader>
              <CardContent className="pt-0 flex flex-wrap gap-2">
                <Badge variant="secondary">20 Tests / Topic</Badge>
                <Badge variant="secondary">15 Questions / Test</Badge>
                <Badge variant="secondary">15s–30s Timer</Badge>
              </CardContent>
            </Card>
          </Link>

          <Link href="/subjects/english/idioms" className="group">
            <Card className="h-full border-amber-500/25 hover:border-amber-500/60 hover:shadow-qf transition-all overflow-hidden">
              <div className="h-1.5 bg-gradient-to-r from-amber-500 via-blue-600 to-emerald-500" />
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="h-11 w-11 rounded-2xl bg-amber-500/15 flex items-center justify-center text-amber-600 dark:text-amber-400">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <Badge variant="pro">350 Idioms</Badge>
                </div>
                <CardTitle className="flex items-center justify-between gap-2 text-xl">
                  <span>Idioms</span>
                  <ArrowRight className="h-5 w-5 text-amber-600 dark:text-amber-400 transition-transform group-hover:translate-x-1" />
                </CardTitle>
                <CardDescription>
                  350 ta inglizcha ibora — inglizcha ma&apos;nosi, o&apos;zbekcha izohi, misol gaplar va talaffuz audiosi.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0 flex flex-wrap gap-2">
                <Badge variant="secondary">A2–C1</Badge>
                <Badge variant="secondary">Favorites &amp; Learned</Badge>
                <Badge variant="secondary">Audio</Badge>
              </CardContent>
            </Card>
          </Link>
        </div>
      )}

      {/* Interactive Russian Modules — separate pages just like English */}
      {isRussian && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link href="/subjects/russian/grammar" className="group">
            <Card className="h-full border-primary/20 hover:border-primary/60 hover:shadow-qf transition-all overflow-hidden">
              <div className="h-1.5 bg-qf-primary" />
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="h-11 w-11 rounded-2xl bg-qf-soft flex items-center justify-center text-primary">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <Badge variant="pro">16 ta dars</Badge>
                </div>
                <CardTitle className="flex items-center justify-between gap-2 text-xl">
                  <span>Русская грамматика</span>
                  <ArrowRight className="h-5 w-5 text-primary transition-transform group-hover:translate-x-1" />
                </CardTitle>
                <CardDescription>So&apos;z turkumlari (A) va 6 ta kelishik (C) — qoida va misollar.</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/subjects/russian/vocabulary" className="group">
            <Card className="h-full border-primary/20 hover:border-primary/60 hover:shadow-qf transition-all overflow-hidden">
              <div className="h-1.5 bg-qf-primary" />
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="h-11 w-11 rounded-2xl bg-qf-soft flex items-center justify-center text-primary">
                    <Layers className="h-5 w-5" />
                  </div>
                  <Badge variant="pro">80 ta so&apos;z</Badge>
                </div>
                <CardTitle className="flex items-center justify-between gap-2 text-xl">
                  <span>Словарный запас</span>
                  <ArrowRight className="h-5 w-5 text-primary transition-transform group-hover:translate-x-1" />
                </CardTitle>
                <CardDescription>A1–B2 darajadagi urg&apos;uli interaktiv fleshkartalar.</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/subjects/russian/reading" className="group">
            <Card className="h-full border-emerald-500/25 hover:border-emerald-500/60 hover:shadow-qf transition-all overflow-hidden">
              <div className="h-1.5 bg-emerald-500" />
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="h-11 w-11 rounded-2xl bg-emerald-500/15 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                    <FileText className="h-5 w-5" />
                  </div>
                  <Badge variant="pro">A1–C2 • 6 ta matn</Badge>
                </div>
                <CardTitle className="flex items-center justify-between gap-2 text-xl">
                  <span>Понимание текста</span>
                  <ArrowRight className="h-5 w-5 text-emerald-600 dark:text-emerald-400 transition-transform group-hover:translate-x-1" />
                </CardTitle>
                <CardDescription>O&apos;qib tushunish matnlari, tarjima, lug&apos;at va savollar.</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/subjects/russian/tests" className="group">
            <Card className="h-full border-amber-500/25 hover:border-amber-500/60 hover:shadow-qf transition-all overflow-hidden">
              <div className="h-1.5 bg-amber-500" />
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="h-11 w-11 rounded-2xl bg-amber-500/15 flex items-center justify-center text-amber-600 dark:text-amber-400">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <Badge variant="pro">20 Tests • 400 Qs</Badge>
                </div>
                <CardTitle className="flex items-center justify-between gap-2 text-xl">
                  <span>Rus tili testlari</span>
                  <ArrowRight className="h-5 w-5 text-amber-600 dark:text-amber-400 transition-transform group-hover:translate-x-1" />
                </CardTitle>
                <CardDescription>20 ta test × 20 tadan mashq — interaktiv A/B/C/D tekshiruv bilan.</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/subjects/russian/syntax" className="group">
            <Card className="h-full border-primary/20 hover:border-primary/60 hover:shadow-qf transition-all overflow-hidden">
              <div className="h-1.5 bg-gradient-to-r from-primary to-emerald-500" />
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="h-11 w-11 rounded-2xl bg-qf-soft flex items-center justify-center text-primary">
                    <AlignLeft className="h-5 w-5" />
                  </div>
                  <Badge variant="pro">5 ta mavzu</Badge>
                </div>
                <CardTitle className="flex items-center justify-between gap-2 text-xl">
                  <span>Структура предложения</span>
                  <ArrowRight className="h-5 w-5 text-primary transition-transform group-hover:translate-x-1" />
                </CardTitle>
                <CardDescription>Ega, kesim, to&apos;ldiruvchi, aniqlovchi va hol tahlili.</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>
      )}

      {!isRussian && (
        <>
          <div className="space-y-3">
            <h2 className="text-lg font-semibold">{t.subjects.topicsTitle}</h2>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                if (subject.slug === "english" && cat.slug === "vocabulary") {
                  return (
                    <Link key={cat.id} href="/subjects/english/vocabulary">
                      <Badge className="px-3.5 py-1.5 text-sm font-medium bg-qf-soft text-primary hover:bg-primary hover:text-white transition-colors cursor-pointer">
                        <BookOpen className="h-3.5 w-3.5 mr-1.5" />
                        {localized(cat)}
                      </Badge>
                    </Link>
                  );
                }
                if (subject.slug === "english" && cat.slug === "grammar") {
                  return (
                    <Link key={cat.id} href="/subjects/english/grammar">
                      <Badge className="px-3.5 py-1.5 text-sm font-medium bg-qf-soft text-primary hover:bg-primary hover:text-white transition-colors cursor-pointer">
                        <GraduationCap className="h-3.5 w-3.5 mr-1.5" />
                        {localized(cat)}
                      </Badge>
                    </Link>
                  );
                }
                if (subject.slug === "english" && cat.slug === "idioms") {
                  return (
                    <Link key={cat.id} href="/subjects/english/idioms">
                      <Badge className="px-3.5 py-1.5 text-sm font-medium bg-amber-500/15 text-amber-700 dark:text-amber-300 hover:bg-amber-500 hover:text-white transition-colors cursor-pointer">
                        <Sparkles className="h-3.5 w-3.5 mr-1.5" />
                        {localized(cat)}
                      </Badge>
                    </Link>
                  );
                }
                return (
                  <Badge key={cat.id} variant="secondary" className="px-3.5 py-1.5 text-sm font-normal">
                    {localized(cat)}
                  </Badge>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold">{t.subjects.publishedQuizzesTitle}</h2>
            {quizzes.length === 0 ? (
              <Card>
                <CardContent className="py-10 text-center text-sm text-muted-foreground">
                  {t.subjects.noQuizzesYet}
                </CardContent>
              </Card>
            ) : (
              <div className="grid sm:grid-cols-2 gap-4">
                {quizzes.map((quiz) => (
                  <Link key={quiz.id} href={`/quiz/${quiz.id}`}>
                    <Card className="hover:border-primary/40 transition-colors h-full">
                      <CardHeader>
                        <div className="flex items-center justify-between gap-2">
                          <CardTitle className="text-base">{quiz.title}</CardTitle>
                          <Badge variant="outline" className="uppercase">{quiz.language}</Badge>
                        </div>
                        <CardDescription>{quiz.description || quiz.difficulty}</CardDescription>
                      </CardHeader>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}