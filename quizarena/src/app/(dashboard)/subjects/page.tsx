import Link from "next/link";
import { BookOpen, Atom, Landmark, Leaf, Calculator, Languages } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getServerI18n } from "@/lib/i18n/server";
import { mergeAdditionalSubjects } from "@/lib/subjects/catalog";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Subject } from "@/types/database";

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
  const nameUz = (subject.name_uz || "").trim().toLowerCase();
  const nameEn = (subject.name_en || "").trim().toLowerCase();
  return (
    REMOVED_SUBJECT_SLUGS.has(slug) ||
    nameUz === "o'zbek tili" ||
    nameUz === "ozbek tili" ||
    nameUz === "ona tili" ||
    nameUz === "informatika" ||
    nameEn === "uzbek" ||
    nameEn === "uzbek language" ||
    nameEn === "informatics" ||
    nameEn === "computer science (informatics)"
  );
}

function renderSubjectIcon(slug: string, color: string) {
  const props = { className: "h-5 w-5", style: { color } };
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

export default async function SubjectsPage() {
  const { locale, t } = await getServerI18n();
  const supabase = await createClient();
  const { data } = await supabase.from("subjects").select("*").order("sort_order");
  const subjects = mergeAdditionalSubjects((data ?? []) as Subject[]).filter(
    (subject) => !isRemovedSubject(subject)
  );

  const getName = (s: Subject) =>
    locale === "ru" ? s.name_ru : locale === "en" ? s.name_en : s.name_uz;
  const getDesc = (s: Subject) =>
    locale === "ru" ? s.description_ru : locale === "en" ? s.description_en : s.description_uz;

  return (
    <div className="space-y-6 qf-reveal-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{t.subjects.title}</h1>
        <p className="text-sm text-muted-foreground">{t.subjects.subtitle}</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {subjects.map((subject) => (
          <Link key={subject.id} href={`/subjects/${subject.slug}`}>
            <Card className="overflow-hidden hover:border-primary/50 hover:shadow-qf transition-all h-full">
              <div className="h-1.5" style={{ backgroundColor: subject.accent_color }} />
              <CardHeader className="flex flex-row items-start gap-3.5 space-y-0">
                <div
                  className="h-11 w-11 rounded-xl flex items-center justify-center shrink-0 border"
                  style={{
                    backgroundColor: `${subject.accent_color}1A`,
                    borderColor: `${subject.accent_color}38`,
                  }}
                >
                  {renderSubjectIcon(subject.slug, subject.accent_color)}
                </div>
                <div className="space-y-1 min-w-0">
                  <CardTitle className="text-base">{getName(subject)}</CardTitle>
                  <CardDescription>{getDesc(subject)}</CardDescription>
                </div>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}