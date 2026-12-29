import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Brain,
  Calculator,
  Dice5,
  Equal,
  Puzzle,
  Shapes,
  Sigma,
  TrendingUp,
  Variable,
} from "lucide-react";
import { getAllMathSubjects } from "@/lib/math/catalog";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Calculator,
  Variable,
  Shapes,
  TrendingUp,
  BarChart3,
  Sigma,
  Equal,
  Brain,
  Puzzle,
  Dice5,
};

export default function MathematicsHubPage() {
  const subjects = getAllMathSubjects();
  const standard = subjects.filter((s) => s.type === "standard");
  const classBased = subjects.filter((s) => s.type === "class_based");

  const renderCard = (s: (typeof subjects)[number]) => {
    const Icon = ICON_MAP[s.icon] ?? Calculator;
    return (
      <Link key={s.slug} href={`/subjects/mathematics/${s.slug}`} className="group">
        <Card className="h-full border-border hover:border-primary/50 hover:shadow-qf transition-all overflow-hidden">
          <div className="h-1.5" style={{ backgroundColor: s.accent_color }} />
          <CardHeader className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="h-11 w-11 rounded-2xl bg-qf-soft flex items-center justify-center text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <Badge variant={s.type === "class_based" ? "pro" : "secondary"}>
                {s.type === "class_based" ? "1–9 sinflar" : "15 ta test"}
              </Badge>
            </div>
            <CardTitle className="flex items-center justify-between text-xl">
              <span>{s.name_uz}</span>
              <ArrowRight className="h-5 w-5 text-primary transition-transform group-hover:translate-x-1" />
            </CardTitle>
            <CardDescription>{s.description_uz}</CardDescription>
          </CardHeader>
          <CardContent className="pt-0 flex flex-wrap gap-2">
            <Badge variant="outline">
              {s.type === "class_based" ? "135 ta test • 2 700 savol" : "15 ta test • 300 savol"}
            </Badge>
            <Badge variant="outline">20 savol / test</Badge>
            <Badge variant="outline">15s–30s taymer</Badge>
          </CardContent>
        </Card>
      </Link>
    );
  };

  return (
    <div className="space-y-8 qf-reveal-in">
      <div className="space-y-3">
        <Link
          href="/subjects"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Ta&apos;lim fanlari
        </Link>

        <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-qf-card">
          <div className="h-2 bg-gradient-to-r from-blue-700 via-blue-600 to-emerald-500" />
          <div className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight">Matematika</h1>
                <Badge variant="pro">10 bo&apos;lim • 630 ta test</Badge>
              </div>
              <p className="text-sm text-muted-foreground max-w-2xl">
                6 ta umumiy bo&apos;lim (har birida 15 ta test) va 4 ta sinflar bo&apos;yicha
                (1–9-sinflar) bo&apos;lim — jami 12 600 ta tekshirilgan matematik savol.
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Asosiy bo&apos;limlar (6 ta)</h2>
          <p className="text-xs text-muted-foreground">
            Har bir bo&apos;limda darhol 15 ta bosqichma-bosqich test (har birida 20 ta savol)
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{standard.map(renderCard)}</div>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Sinflar bo&apos;yicha bo&apos;limlar (1–9-sinflar)</h2>
          <p className="text-xs text-muted-foreground">
            Avval sinfingizni tanlang — har bir sinfda 15 ta test (20 ta savol / test)
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4">{classBased.map(renderCard)}</div>
      </section>
    </div>
  );
}
