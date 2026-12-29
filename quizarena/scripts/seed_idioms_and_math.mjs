import fs from "fs";
import path from "path";
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
  process.exit(1);
}

const supabase = createClient(url, key, { auth: { persistSession: false } });
const root = process.cwd();

async function seedIdioms() {
  const idioms = JSON.parse(fs.readFileSync(path.join(root, "src/data/english/idioms.json"), "utf-8"));
  for (let i = 0; i < idioms.length; i += 100) {
    const batch = idioms.slice(i, i + 100).map((x) => ({
      slug: x.slug,
      idiom: x.idiom,
      meaning_en: x.meaning_en,
      meaning_uz: x.meaning_uz,
      example_en: x.example_en,
      example_uz: x.example_uz,
      cefr_level: x.cefr_level,
      sort_order: x.sort_order,
    }));
    const { error } = await supabase.from("idioms").upsert(batch, { onConflict: "slug" });
    if (error) throw new Error("Idioms seed error: " + error.message);
  }
  console.log(`[OK] Seeded ${idioms.length} idioms.`);
}

async function seedMathQuestions() {
  const subjects = JSON.parse(fs.readFileSync(path.join(root, "src/data/math/subjects.json"), "utf-8"));
  const { data: subjRows, error: se } = await supabase.from("math_subjects").select("id, slug, subject_type");
  if (se || !subjRows?.length) {
    throw new Error("Run supabase/seed/seed_math_catalog.sql first! " + (se?.message || ""));
  }
  const subjMap = new Map(subjRows.map((s) => [s.slug, s]));
  let totalQ = 0;

  for (const s of subjects) {
    const sRow = subjMap.get(s.slug);
    if (!sRow) continue;
    const grades = s.type === "class_based" ? [1, 2, 3, 4, 5, 6, 7, 8, 9] : [null];
    for (const g of grades) {
      const file = g
        ? path.join(root, `src/data/math/${s.slug}-grade-${g}.json`)
        : path.join(root, `src/data/math/${s.slug}.json`);
      const tests = JSON.parse(fs.readFileSync(file, "utf-8"));

      let tQuery = supabase.from("math_tests").select("id, test_number").eq("subject_id", sRow.id);
      tQuery = g ? tQuery.eq("grade", g) : tQuery.is("grade", null);
      const { data: testRows } = await tQuery;
      const testMap = new Map((testRows ?? []).map((t) => [t.test_number, t.id]));

      for (const test of tests) {
        const testId = testMap.get(test.test_number);
        if (!testId) continue;

        const qPayload = test.questions.map((q) => ({
          test_id: testId,
          question_number: q.question_number,
          question_type: q.question_type,
          prompt: q.prompt,
          correct_answer: String(q.correct_answer),
          explanation: q.explanation,
          pairs_json: q.pairs ?? null,
        }));
        const { data: insertedQ, error: qe } = await supabase
          .from("math_questions")
          .upsert(qPayload, { onConflict: "test_id,question_number" })
          .select("id, question_number");
        if (qe) throw new Error(`Question seed error (${s.slug}): ` + qe.message);
        totalQ += qPayload.length;

        const qIdMap = new Map((insertedQ ?? []).map((r) => [r.question_number, r.id]));
        const ansPayload = [];
        for (const q of test.questions) {
          const qid = qIdMap.get(q.question_number);
          if (!qid || !Array.isArray(q.answers) || q.answers.length === 0) continue;
          for (const a of q.answers) {
            ansPayload.push({
              question_id: qid,
              option_label: a.option_label,
              option_text: String(a.option_text),
              is_correct: Boolean(a.is_correct),
            });
          }
        }
        if (ansPayload.length > 0) {
          const { error: ae } = await supabase
            .from("math_answers")
            .upsert(ansPayload, { onConflict: "question_id,option_label" });
          if (ae) throw new Error("Answer seed error: " + ae.message);
        }
      }
    }
    console.log(`[OK] Seeded math subject: ${s.slug}`);
  }
  console.log(`[OK] Total math questions seeded: ${totalQ}`);
}

await seedIdioms();
await seedMathQuestions();
