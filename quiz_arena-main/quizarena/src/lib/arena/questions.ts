import { getHistoryTestsByGrade } from "@/data/history";
import { getPhysicsTestsByGrade } from "@/data/physics";
import { getAllBiologyGrades } from "@/data/biology";

// Matematika (4 variantli multiple_choice savollar)
import mathAlgebra from "@/data/math/algebra.json";
import mathArifmetika from "@/data/math/arifmetika.json";
import mathGeometriya from "@/data/math/geometriya.json";
import mathAnaliz from "@/data/math/matematik-analiz.json";
import mathStatistika from "@/data/math/statistika.json";
import mathTrigonometriya from "@/data/math/trigonometriya.json";

// Ingliz tili (4 variantli grammar savollar)
import engArticles from "@/data/grammar/articles.json";
import engPresentSimple from "@/data/grammar/present-simple.json";
import engPresentContinuous from "@/data/grammar/present-continuous.json";
import engPastSimple from "@/data/grammar/past-simple.json";
import engPastContinuous from "@/data/grammar/past-continuous.json";
import engPresentPerfect from "@/data/grammar/present-perfect.json";
import engFutureSimple from "@/data/grammar/future-simple.json";
import engConditionals from "@/data/grammar/conditionals.json";
import engModalVerbs from "@/data/grammar/modal-verbs.json";
import engPassiveVoice from "@/data/grammar/passive-voice.json";
import engPrepositions from "@/data/grammar/prepositions.json";
import engRelativeClauses from "@/data/grammar/relative-clauses.json";
import engReportedSpeech from "@/data/grammar/reported-speech.json";
import engPhrasalVerbs from "@/data/grammar/phrasal-verbs.json";
import engGerunds from "@/data/grammar/gerunds-infinitives.json";

export type ArenaSubject =
  | "Mixed"
  | "Mathematics"
  | "English"
  | "Physics"
  | "Biology"
  | "History";

export type CoreArenaSubject = Exclude<ArenaSubject, "Mixed">;

export interface ArenaQuestion {
  id: string;
  subject: CoreArenaSubject;
  topic: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation?: string;
}

const CORE_SUBJECTS: CoreArenaSubject[] = [
  "Mathematics",
  "English",
  "Physics",
  "Biology",
  "History",
];

interface JsonAnswer {
  option_label?: string;
  option_text: string;
  is_correct: boolean;
}

interface JsonQuestion {
  question_number?: number;
  question_type?: string;
  prompt: string;
  explanation?: string;
  answers?: JsonAnswer[];
}

interface JsonTest {
  test_number?: number;
  title?: string;
  questions?: JsonQuestion[];
}

// Fisher-Yates aralashtirish
function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// A, B, C, D variantlarni ham aralashtirib, to'g'ri indeksni yangilash
function shuffleOptions(q: ArenaQuestion): ArenaQuestion {
  const indexed = q.options.map((text, idx) => ({
    text,
    isCorrect: idx === q.correctIndex,
  }));
  const mixed = shuffle(indexed);
  const newCorrect = mixed.findIndex((x) => x.isCorrect) as 0 | 1 | 2 | 3;
  return {
    ...q,
    options: [mixed[0].text, mixed[1].text, mixed[2].text, mixed[3].text],
    correctIndex: newCorrect,
  };
}

/**
 * Bir nechta test bucket'laridan NAVBATMA-NAVBAT (round-robin) savol tanlaydi.
 * Shunda bitta testning hamma savollari tushmaydi!
 */
function pickAcrossBuckets(buckets: ArenaQuestion[][], count: number): ArenaQuestion[] {
  const shuffledBuckets = shuffle(
    buckets
      .filter((b) => b.length > 0)
      .map((b) => shuffle(b))
  );

  const picked: ArenaQuestion[] = [];
  let round = 0;

  while (picked.length < count) {
    let addedInRound = false;
    for (const bucket of shuffledBuckets) {
      if (picked.length >= count) break;
      if (round < bucket.length) {
        picked.push(shuffleOptions(bucket[round]));
        addedInRound = true;
      }
    }
    if (!addedInRound) break;
    round++;
  }

  return shuffle(picked);
}

function fromJsonTests(
  sources: Array<{ topic: string; tests: JsonTest[] }>,
  subject: CoreArenaSubject,
  onlyMultipleChoice: boolean
): ArenaQuestion[][] {
  const buckets: ArenaQuestion[][] = [];

  for (const src of sources) {
    for (const test of src.tests) {
      const testQuestions: ArenaQuestion[] = [];
      for (const q of test.questions ?? []) {
        if (onlyMultipleChoice && q.question_type !== "multiple_choice") continue;
        const answers = q.answers ?? [];
        if (answers.length !== 4) continue;
        const correctIdx = answers.findIndex((a) => a.is_correct);
        if (correctIdx < 0 || correctIdx > 3) continue;

        testQuestions.push({
          id: `${subject.toLowerCase().slice(0, 3)}-${src.topic}-t${test.test_number ?? 0}-q${q.question_number ?? 0}`,
          subject,
          topic: src.topic,
          question: q.prompt,
          options: [
            answers[0].option_text,
            answers[1].option_text,
            answers[2].option_text,
            answers[3].option_text,
          ],
          correctIndex: correctIdx as 0 | 1 | 2 | 3,
          explanation: q.explanation,
        });
      }
      if (testQuestions.length > 0) {
        buckets.push(testQuestions);
      }
    }
  }

  return buckets;
}

function getSubjectBuckets(subject: CoreArenaSubject): ArenaQuestion[][] {
  switch (subject) {
    case "History": {
      const buckets: ArenaQuestion[][] = [];
      for (const grade of [7, 8, 9, 10, 11]) {
        for (const test of getHistoryTestsByGrade(grade)) {
          const qs: ArenaQuestion[] = test.questions.map((q) => ({
            id: q.id,
            subject: "History",
            topic: `${grade}-sinf • ${q.topic}`,
            question: q.question,
            options: q.options,
            correctIndex: q.correctIndex,
            explanation: q.explanation,
          }));
          if (qs.length > 0) buckets.push(qs);
        }
      }
      return buckets;
    }

    case "Physics": {
      const buckets: ArenaQuestion[][] = [];
      for (const grade of [7, 8, 9, 10, 11]) {
        for (const test of getPhysicsTestsByGrade(grade)) {
          const qs: ArenaQuestion[] = test.questions.map((q) => ({
            id: q.id,
            subject: "Physics",
            topic: `${grade}-sinf • ${q.topic}`,
            question: q.question,
            options: q.options,
            correctIndex: q.correctIndex,
            explanation: q.explanation,
          }));
          if (qs.length > 0) buckets.push(qs);
        }
      }
      return buckets;
    }

    case "Biology": {
      const buckets: ArenaQuestion[][] = [];
      for (const gradeData of getAllBiologyGrades()) {
        for (const test of gradeData.tests) {
          const qs: ArenaQuestion[] = test.questions.map((q) => ({
            id: q.id,
            subject: "Biology",
            topic: `${gradeData.grade}-sinf • ${q.topic}`,
            question: q.question,
            options: q.options,
            correctIndex: q.correctIndex,
            explanation: q.explanation,
          }));
          if (qs.length > 0) buckets.push(qs);
        }
      }
      return buckets;
    }

    case "Mathematics":
      return fromJsonTests(
        [
          { topic: "Algebra", tests: mathAlgebra as unknown as JsonTest[] },
          { topic: "Arifmetika", tests: mathArifmetika as unknown as JsonTest[] },
          { topic: "Geometriya", tests: mathGeometriya as unknown as JsonTest[] },
          { topic: "Matematik analiz", tests: mathAnaliz as unknown as JsonTest[] },
          { topic: "Statistika", tests: mathStatistika as unknown as JsonTest[] },
          { topic: "Trigonometriya", tests: mathTrigonometriya as unknown as JsonTest[] },
        ],
        "Mathematics",
        true
      );

    case "English":
      return fromJsonTests(
        [
          { topic: "Articles", tests: engArticles as unknown as JsonTest[] },
          { topic: "Present Simple", tests: engPresentSimple as unknown as JsonTest[] },
          { topic: "Present Continuous", tests: engPresentContinuous as unknown as JsonTest[] },
          { topic: "Past Simple", tests: engPastSimple as unknown as JsonTest[] },
          { topic: "Past Continuous", tests: engPastContinuous as unknown as JsonTest[] },
          { topic: "Present Perfect", tests: engPresentPerfect as unknown as JsonTest[] },
          { topic: "Future Simple", tests: engFutureSimple as unknown as JsonTest[] },
          { topic: "Conditionals", tests: engConditionals as unknown as JsonTest[] },
          { topic: "Modal Verbs", tests: engModalVerbs as unknown as JsonTest[] },
          { topic: "Passive Voice", tests: engPassiveVoice as unknown as JsonTest[] },
          { topic: "Prepositions", tests: engPrepositions as unknown as JsonTest[] },
          { topic: "Relative Clauses", tests: engRelativeClauses as unknown as JsonTest[] },
          { topic: "Reported Speech", tests: engReportedSpeech as unknown as JsonTest[] },
          { topic: "Phrasal Verbs", tests: engPhrasalVerbs as unknown as JsonTest[] },
          { topic: "Gerunds & Infinitives", tests: engGerunds as unknown as JsonTest[] },
        ],
        "English",
        false
      );
  }
}

export function getArenaQuestions(
  subject: ArenaSubject,
  requestedCount = 15
): ArenaQuestion[] {
  const count = Math.max(5, Math.min(50, requestedCount));

  if (subject !== "Mixed") {
    return pickAcrossBuckets(getSubjectBuckets(subject), count);
  }

  // Mixed: barcha 5 ta fandan teng taqsimlab olamiz
  const shuffledSubjects = shuffle(CORE_SUBJECTS);
  const perSubject = Math.floor(count / shuffledSubjects.length);
  const remainder = count % shuffledSubjects.length;

  const combined: ArenaQuestion[] = [];
  shuffledSubjects.forEach((subj, idx) => {
    const target = perSubject + (idx < remainder ? 1 : 0);
    if (target > 0) {
      combined.push(...pickAcrossBuckets(getSubjectBuckets(subj), target));
    }
  });

  return shuffle(combined);
}