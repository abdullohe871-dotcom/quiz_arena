import Link from "next/link";
import { redirect } from "next/navigation";
import { BookOpen, Atom, Landmark, Code2, Leaf, Calculator, Languages, Compass, ArrowRight } from "lucide-react";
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

export default async function StudentDashboardPage() {
  const { locale, t } = await getServerI18n();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const [{ data: profileData }, { data: subjectsData }, entitlements] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
    supabase.from("subjects").select("*").order("sort_order"),
    getUserEntitlements(user.id),
  ]);

  const profile = profileData as Profile | null;
  // unified dashboard: role redirect removed

  const displayName =
    profile?.full_name ||
    (user.user_metadata?.full_name as string | undefined) ||
    profile?.email ||
    user.email ||
    "User";

  const subjects = mergeAdditionalSubjects((subjectsData ?? []) as Subject[]);
  const getSubjectName = (s: Subject) =>
    locale === "ru" ? s.name_ru : locale === "en" ? s.name_en : s.name_uz;
  const getSubjectDesc = (s: Subject) =>
    locale === "ru" ? s.description_ru : locale === "en" ? s.description_en : s.description_uz;

  return (
    <div className="space-y-8 qf-reveal-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              {t.nav.overview}
            </h1>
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
        <div className="flex items-center gap-2.5">
          <Link href="/explore">
            <Button>
              <Compass className="h-4 w-4" />
              {t.nav.explore}
            </Button>
          </Link>
          <Link href="/subjects">
            <Button variant="outline">{t.subjects.title}</Button>
          </Link>
        </div>
      </div>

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
