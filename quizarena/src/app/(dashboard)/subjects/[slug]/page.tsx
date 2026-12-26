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
  FlaskConical,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getServerI18n } from "@/lib/i18n/server";
import { REMOVED_ENGLISH_CATEGORY_SLUGS } from "@/config/site";
import { findFallbackSubject, isFallbackSubjectId } from "@/lib/subjects/catalog";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RUSSIAN_GRAMMAR_LESSONS } from "@/lib/curriculum/data/russian-grammar";
import { RUSSIAN_VOCAB_STARTER_80 } from "@/lib/curriculum/data/russian-vocab-batches";
import { RUSSIAN_READING_LIBRARY } from "@/lib/curriculum/data/russian-reading-library";
import { RUSSIAN_SYNTAX_LESSONS } from "@/lib/curriculum/data/russian-syntax";
import {
  BIOLOGY_TESTS_META,
  BIOLOGY_QUESTIONS_BY_TEST_ID,
} from "@/lib/curriculum/data/biology";
import type { Subject } from "@/types/database";
import type { Category, Quiz } from "@/types/quiz";

export default async function SubjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "mathematics") redirect("/subjects/mathematics");
  const { locale, t } = await getServerI18n();
  const supabase = await createClient();

  const { data: subjectData } = await supabase
    .from("subjects")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  const subject = (subjectData as Subject | null) ?? findFallbackSubject(slug);
  if (!subject) notFound();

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
    (cat) => !(subject.slug === "english" && removedSet.has(cat.slug))
  );
  const quizzes = (quizData ?? []) as Quiz[];
  const localized = (item: { name_uz: string; name_ru: string; name_en: string }) =>
    locale === "ru" ? item.name_ru : locale === "en" ? item.name_en : item.name_uz;

  const isRussian =
    subject.slug === "russian" ||
    subject.slug === "russian-language" ||
    subject.slug === "rus-tili";
  const isBiology = subject.slug === "biology" || subject.slug === "biologiya";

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
                  <Badge variant="pro">30 Sets • 3,000 Words</Badge>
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
              <div className="h-1.5 bg-qf-deep" />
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

      {/* Russian Language Modules */}
      {isRussian && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <a href="#ru-grammar" className="group">
              <Card className="h-full border-primary/20 hover:border-primary/60 transition-all overflow-hidden">
                <div className="h-1.5 bg-qf-deep" />
                <CardHeader className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="h-10 w-10 rounded-xl bg-qf-soft flex items-center justify-center text-primary">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <Badge variant="pro">{RUSSIAN_GRAMMAR_LESSONS.length} ta dars</Badge>
                  </div>
                  <CardTitle className="text-lg">Русская грамматика</CardTitle>
                  <CardDescription>So&apos;z turkumlari (A) va 6 ta kelishik (C)</CardDescription>
                </CardHeader>
              </Card>
            </a>

            <a href="#ru-vocab" className="group">
              <Card className="h-full border-primary/20 hover:border-primary/60 transition-all overflow-hidden">
                <div className="h-1.5 bg-qf-primary" />
                <CardHeader className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="h-10 w-10 rounded-xl bg-qf-soft flex items-center justify-center text-primary">
                      <Layers className="h-5 w-5" />
                    </div>
                    <Badge variant="pro">{RUSSIAN_VOCAB_STARTER_80.length} ta so&apos;z</Badge>
                  </div>
                  <CardTitle className="text-lg">Словарный запас</CardTitle>
                  <CardDescription>A1–B2 urg&apos;uli fleshkartalar</CardDescription>
                </CardHeader>
              </Card>
            </a>

            <a href="#ru-reading" className="group">
              <Card className="h-full border-primary/20 hover:border-primary/60 transition-all overflow-hidden">
                <div className="h-1.5 bg-emerald-500" />
                <CardHeader className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="h-10 w-10 rounded-xl bg-emerald-500/15 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                      <FileText className="h-5 w-5" />
                    </div>
                    <Badge variant="pro">{RUSSIAN_READING_LIBRARY.length} ta matn</Badge>
                  </div>
                  <CardTitle className="text-lg">Понимание текста</CardTitle>
                  <CardDescription>A1–C2 matnlar va savollar</CardDescription>
                </CardHeader>
              </Card>
            </a>

            <a href="#ru-syntax" className="group">
              <Card className="h-full border-primary/20 hover:border-primary/60 transition-all overflow-hidden">
                <div className="h-1.5 bg-amber-500" />
                <CardHeader className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="h-10 w-10 rounded-xl bg-amber-500/15 flex items-center justify-center text-amber-600 dark:text-amber-400">
                      <AlignLeft className="h-5 w-5" />
                    </div>
                    <Badge variant="pro">{RUSSIAN_SYNTAX_LESSONS.length} ta mavzu</Badge>
                  </div>
                  <CardTitle className="text-lg">Структура предложения</CardTitle>
                  <CardDescription>Gap bo&apos;laklari va tahlil</CardDescription>
                </CardHeader>
              </Card>
            </a>
          </div>

          {/* 1. Russian Grammar */}
          <section id="ru-grammar" className="space-y-3">
            <h2 className="text-lg font-semibold">Русская грамматика ({RUSSIAN_GRAMMAR_LESSONS.length} ta dars)</h2>
            <div className="space-y-2">
              {RUSSIAN_GRAMMAR_LESSONS.map((lesson) => (
                <details
                  key={lesson.id}
                  className="rounded-xl border border-border bg-card p-4"
                >
                  <summary className="cursor-pointer font-medium flex items-center justify-between gap-2">
                    <span>
                      {lesson.titleRu}{" "}
                      <span className="text-muted-foreground font-normal">— {lesson.titleUz}</span>
                    </span>
                    <Badge variant="secondary">Guruh {lesson.groupCode}</Badge>
                  </summary>
                  <div className="mt-3 space-y-2 text-sm">
                    <p>{lesson.explanationUz}</p>
                    <p className="text-muted-foreground">{lesson.explanationRu}</p>
                    <ul className="list-disc pl-5 space-y-1">
                      {lesson.rules.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                    <div className="rounded-lg bg-muted/50 p-3 space-y-1">
                      {lesson.examples.map((ex, i) => (
                        <p key={i}>
                          <strong>{ex.ru}</strong> — {ex.uz}
                        </p>
                      ))}
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </section>

          {/* 2. Russian Vocabulary */}
          <section id="ru-vocab" className="space-y-3">
            <h2 className="text-lg font-semibold">Словарный запас ({RUSSIAN_VOCAB_STARTER_80.length} ta so&apos;z)</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {RUSSIAN_VOCAB_STARTER_80.map((item) => (
                <Card key={item.id}>
                  <CardContent className="p-4 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-base">{item.stressRu}</span>
                      <Badge variant="outline">{item.level}</Badge>
                    </div>
                    <p className="text-sm font-medium text-primary">{item.translationUz}</p>
                    <p className="text-xs text-muted-foreground">{item.exampleRu}</p>
                    <p className="text-xs text-muted-foreground">{item.exampleUz}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* 3. Russian Reading */}
          <section id="ru-reading" className="space-y-3">
            <h2 className="text-lg font-semibold">Понимание текста ({RUSSIAN_READING_LIBRARY.length} ta matn)</h2>
            <div className="space-y-2">
              {RUSSIAN_READING_LIBRARY.map((passage) => (
                <details
                  key={passage.id}
                  className="rounded-xl border border-border bg-card p-4"
                >
                  <summary className="cursor-pointer font-medium flex items-center justify-between gap-2">
                    <span>{passage.titleRu}</span>
                    <Badge variant="secondary">{passage.level}</Badge>
                  </summary>
                  <div className="mt-3 space-y-3 text-sm">
                    <p className="whitespace-pre-line">{passage.textRu}</p>
                    <p className="text-muted-foreground whitespace-pre-line">{passage.translationUz}</p>
                    <div className="flex flex-wrap gap-2">
                      {passage.vocabulary.map((v, i) => (
                        <Badge key={i} variant="outline">
                          {v.wordRu} — {v.translationUz}
                        </Badge>
                      ))}
                    </div>
                    <div className="space-y-2 pt-2 border-t border-border">
                      {passage.questions.map((q, qi) => (
                        <div key={q.id} className="space-y-1">
                          <p className="font-medium">
                            {qi + 1}. {q.question}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            To&apos;g&apos;ri javob: <strong>{q.options[q.correctIndex]}</strong> — {q.explanation}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </section>

          {/* 4. Russian Syntax */}
          <section id="ru-syntax" className="space-y-3">
            <h2 className="text-lg font-semibold">Структура предложения ({RUSSIAN_SYNTAX_LESSONS.length} ta mavzu)</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {RUSSIAN_SYNTAX_LESSONS.map((syn) => (
                <Card key={syn.id}>
                  <CardContent className="p-4 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">{syn.titleRu}</span>
                      <Badge variant="secondary">{syn.questionRu}</Badge>
                    </div>
                    <p className="text-sm text-primary">{syn.titleUz}</p>
                    <p className="text-xs text-muted-foreground">{syn.explanationUz}</p>
                    <p className="text-xs pt-1">
                      <strong>{syn.exampleRu}</strong> ({syn.highlight}) — {syn.exampleUz}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Biology Grades 7–11 Modules */}
      {isBiology && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <FlaskConical className="h-5 w-5 text-primary" />
              Biologiya testlari (7–11-sinflar)
            </h2>
            <Badge variant="pro">5 ta test • 100 ta savol</Badge>
          </div>
          <div className="space-y-3">
            {BIOLOGY_TESTS_META.map((meta) => {
              const testQuestions = BIOLOGY_QUESTIONS_BY_TEST_ID[meta.id] ?? [];
              return (
                <details
                  key={meta.id}
                  className="rounded-xl border border-border bg-card p-4"
                >
                  <summary className="cursor-pointer font-medium flex items-center justify-between gap-2">
                    <span>{meta.title}</span>
                    <Badge variant="secondary">{testQuestions.length} ta savol</Badge>
                  </summary>
                  <div className="mt-4 space-y-3 text-sm">
                    <p className="text-muted-foreground">{meta.topic}</p>
                    <div className="space-y-3">
                      {testQuestions.map((q, idx) => (
                        <div key={q.id} className="rounded-lg border border-border/70 p-3 space-y-1.5">
                          <p className="font-medium">
                            {idx + 1}. {q.question}
                          </p>
                          <ul className="grid sm:grid-cols-2 gap-1 text-xs text-muted-foreground">
                            {q.options.map((opt, oi) => (
                              <li
                                key={oi}
                                className={
                                  oi === q.correctIndex
                                    ? "font-semibold text-emerald-600 dark:text-emerald-400"
                                    : ""
                                }
                              >
                                {String.fromCharCode(65 + oi)}) {opt}
                              </li>
                            ))}
                          </ul>
                          <p className="text-xs text-muted-foreground">Izoh: {q.explanation}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      )}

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
    </div>
  );
}