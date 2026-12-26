import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { RUSSIAN_TESTS_20 } from "@/lib/curriculum/data/russian-tests-400";
import { RussianTestRunner } from "@/components/russian/russian-test-runner";

export default function RussianTestsPage() {
  return (
    <div className="space-y-6 qf-reveal-in">
      <div className="space-y-3">
        <Link
          href="/subjects/russian"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Rus tili bo&apos;limiga qaytish
        </Link>
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <CheckCircle2 className="h-6 w-6 text-emerald-500" />
            Rus tili testlari (400 ta mashq)
          </h1>
          <p className="text-sm text-muted-foreground">
            20 ta mustaqil test blokidan iborat interaktiv tizim. Har bir testda 20 tadan savol.
          </p>
        </div>
      </div>

      <RussianTestRunner tests={RUSSIAN_TESTS_20} />
    </div>
  );
}