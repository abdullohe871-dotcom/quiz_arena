import Link from "next/link";
import { ArrowLeft, AlignLeft } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RUSSIAN_SYNTAX_LESSONS } from "@/lib/curriculum/data/russian-syntax";

export default function RussianSyntaxPage() {
  return (
    <div className="space-y-6 qf-reveal-in">
      <div className="space-y-3">
        <Link
          href="/subjects/russian"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Rus tili bo'limiga qaytish
        </Link>
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">Структура предложения</h1>
          <p className="text-sm text-muted-foreground">
            Gap bo'laklari, sintaktik tahlil va rus tilida so'z tartibi.
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {RUSSIAN_SYNTAX_LESSONS.map((syn) => (
          <Card key={syn.id} className="hover:border-primary/40 transition-colors">
            <CardContent className="p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-base flex items-center gap-2">
                  <AlignLeft className="h-4 w-4 text-primary" />
                  {syn.titleRu}
                </span>
                <Badge variant="secondary">{syn.questionRu}</Badge>
              </div>
              <p className="text-sm font-semibold text-primary">{syn.titleUz}</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {syn.explanationUz}
              </p>
              <div className="rounded-lg bg-muted/60 p-3 text-xs space-y-1">
                <p className="font-medium text-foreground">{syn.exampleRu}</p>
                <p className="text-muted-foreground">{syn.exampleUz}</p>
                <p className="text-[11px] text-primary pt-1">
                  Belgilingan qism: <span className="underline decoration-wavy">{syn.highlight}</span>
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}