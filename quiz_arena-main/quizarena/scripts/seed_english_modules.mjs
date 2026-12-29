/**
 * QuizArena Seeder: Uploads 60 Vocabulary Sets (6,000 words)
 * and 30 Grammar Topics (600 tests, 9,000 questions, 36,000 answers) to Supabase.
 *
 * Usage:
 *   NEXT_PUBLIC_SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... node scripts/seed_english_modules.mjs
 */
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
const DATA_DIR = path.join(process.cwd(), "src", "data");

async function seedVocabulary() {
  const sets = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "vocabulary", "sets.json"), "utf-8"));
  console.log(`Seeding ${sets.length} vocabulary sets...`);

  const { error: setErr } = await supabase
    .from("vocabulary_sets")
    .upsert(sets, { onConflict: "slug" });
  if (setErr) throw setErr;

  const { data: setRows } = await supabase.from("vocabulary_sets").select("id, slug");
  const slugToId = new Map(setRows.map((r) => [r.slug, r.id]));

  for (const s of sets) {
    const words = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "vocabulary", `${s.slug}.json`), "utf-8"));
    const payload = words.map((w) => ({
      set_id: slugToId.get(s.slug),
      word: w.word,
      translation_uz: w.translation_uz,
      definition_en: w.definition_en,
      example_en: w.example_en,
      example_uz: w.example_uz,
      cefr_level: w.cefr_level,
      sort_order: w.sort_order,
    }));
    const { error } = await supabase.from("vocabulary_words").upsert(payload, { onConflict: "word" });
    if (error) throw error;
    console.log(`  Set ${s.set_number}: ${payload.length} words synced`);
  }
}

async function seedGrammar() {
  const topics = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "grammar", "topics.json"), "utf-8"));
  console.log(`Seeding ${topics.length} grammar topics...`);

  const { error: tErr } = await supabase
    .from("grammar_topics")
    .upsert(topics, { onConflict: "slug" });
  if (tErr) throw tErr;

  const { data: topicRows } = await supabase.from("grammar_topics").select("id, slug");
  const slugToId = new Map(topicRows.map((r) => [r.slug, r.id]));

  for (const topic of topics) {
    const topicId = slugToId.get(topic.slug);
    const tests = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "grammar", `${topic.slug}.json`), "utf-8"));

    const testPayload = tests.map((t) => ({
      topic_id: topicId,
      test_number: t.test_number,
      title: t.title,
      difficulty: t.difficulty,
      questions_count: 15,
    }));
    const { error: tstErr } = await supabase
      .from("grammar_tests")
      .upsert(testPayload, { onConflict: "topic_id,test_number" });
    if (tstErr) throw tstErr;

    const { data: dbTests } = await supabase
      .from("grammar_tests")
      .select("id, test_number")
      .eq("topic_id", topicId);
    const numToTestId = new Map(dbTests.map((t) => [t.test_number, t.id]));

    for (const test of tests) {
      const testId = numToTestId.get(test.test_number);
      const qPayload = test.questions.map((q) => ({
        test_id: testId,
        question_number: q.question_number,
        prompt: q.prompt,
        explanation: q.explanation,
      }));
      const { error: qErr } = await supabase
        .from("grammar_questions")
        .upsert(qPayload, { onConflict: "test_id,question_number" });
      if (qErr) throw qErr;

      const { data: dbQs } = await supabase
        .from("grammar_questions")
        .select("id, question_number")
        .eq("test_id", testId);
      const numToQId = new Map(dbQs.map((q) => [q.question_number, q.id]));

      const ansPayload = [];
      for (const q of test.questions) {
        const qid = numToQId.get(q.question_number);
        for (const a of q.answers) {
          ansPayload.push({
            question_id: qid,
            option_label: a.option_label,
            option_text: a.option_text,
            is_correct: a.is_correct,
          });
        }
      }
      const { error: aErr } = await supabase
        .from("grammar_answers")
        .upsert(ansPayload, { onConflict: "question_id,option_label" });
      if (aErr) throw aErr;
    }
    console.log(`  Topic ${topic.slug}: 20 tests (300 questions) synced`);
  }
}

(async () => {
  await seedVocabulary();
  await seedGrammar();
  console.log("ALL ENGLISH MODULES SEEDED SUCCESSFULLY!");
})();
