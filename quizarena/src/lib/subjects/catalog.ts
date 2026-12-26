import type { Subject } from "@/types/database";

export const ADDITIONAL_SUBJECTS: Subject[] = [
  {
    id: "builtin-biology",
    slug: "biology",
    name_uz: "Biologiya",
    name_ru: "Биология",
    name_en: "Biology",
    description_uz: "Hujayra, genetika, ekologiya va tirik organizmlar asoslari.",
    description_ru: "Клетка, генетика, экология и основы живых организмов.",
    description_en: "Cells, genetics, ecology, and the fundamentals of living organisms.",
    accent_color: "#059669",
    sort_order: 3,
    is_active: true,
  },
  {
    id: "builtin-physics",
    slug: "physics",
    name_uz: "Fizika",
    name_ru: "Физика",
    name_en: "Physics",
    description_uz: "Mexanika, elektr, optika va zamonaviy fizika qonunlari.",
    description_ru: "Механика, электричество, оптика и законы современной физики.",
    description_en: "Mechanics, electricity, optics, and laws of modern physics.",
    accent_color: "#2563EB",
    sort_order: 4,
    is_active: true,
  },
  {
    id: "builtin-history",
    slug: "history",
    name_uz: "Tarix",
    name_ru: "История",
    name_en: "History",
    description_uz: "O'zbekiston va jahon tarixi bo'yicha asosiy davrlar hamda voqealar.",
    description_ru: "Ключевые эпохи и события истории Узбекистана и мира.",
    description_en: "Key eras and events from the history of Uzbekistan and the world.",
    accent_color: "#D97706",
    sort_order: 5,
    is_active: true,
  },
  {
    id: "builtin-informatics",
    slug: "informatics",
    name_uz: "Informatika",
    name_ru: "Информатика",
    name_en: "Computer Science (Informatics)",
    description_uz: "Algoritmlar, dasturlash asoslari, ma'lumotlar tuzilmasi va axborot texnologiyalari.",
    description_ru: "Алгоритмы, основы программирования, структуры данных и ИТ.",
    description_en: "Algorithms, programming fundamentals, data structures, and information technology.",
    accent_color: "#0EA5E9",
    sort_order: 6,
    is_active: true,
  },
];

export const ADDITIONAL_SUBJECT_SLUGS = new Set(ADDITIONAL_SUBJECTS.map((s) => s.slug));

const HIDDEN_SUBJECT_SLUGS = new Set(["russian", "ru", "rus-tili"]);

export function mergeAdditionalSubjects(existing: Subject[]): Subject[] {
  const filtered = existing.filter((s) => {
    const slug = (s.slug || "").toLowerCase();
    const nameUz = (s.name_uz || "").toLowerCase();
    const nameEn = (s.name_en || "").toLowerCase();
    return (
      !HIDDEN_SUBJECT_SLUGS.has(slug) &&
      nameUz !== "rus tili" &&
      nameEn !== "russian" &&
      nameEn !== "russian language"
    );
  });

  const existingSlugs = new Set(filtered.map((s) => s.slug));
  const merged = [...filtered];
  for (const subject of ADDITIONAL_SUBJECTS) {
    if (!existingSlugs.has(subject.slug)) {
      merged.push(subject);
    }
  }
  return merged.sort((a, b) => a.sort_order - b.sort_order);
}

export function findFallbackSubject(slug: string): Subject | null {
  return ADDITIONAL_SUBJECTS.find((s) => s.slug === slug) ?? null;
}

export function isFallbackSubjectId(id: string): boolean {
  return id.startsWith("builtin-");
}