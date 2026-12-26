export type CefrLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
export type SchoolGrade = 7 | 8 | 9 | 10 | 11;

export interface RussianCategoryItem {
  id: string;
  slug: string;
  titleRu: string;
  titleUz: string;
  titleEn: string;
  isNew: boolean;
  type: "existing" | "grammar" | "vocabulary" | "reading" | "syntax";
}

// 6 ta mavjud kategoriya saqlanadi + 4 ta yangi qo'shiladi
export const RUSSIAN_CATEGORIES: RussianCategoryItem[] = [
  // Existing — DO NOT REMOVE
  { id: "ru-ortho", slug: "orthography", titleRu: "Орфография", titleUz: "Orfografiya", titleEn: "Spelling", isNew: false, type: "existing" },
  { id: "ru-punct", slug: "punctuation", titleRu: "Пунктуация", titleUz: "Punktuatsiya", titleEn: "Punctuation", isNew: false, type: "existing" },
  { id: "ru-cases", slug: "cases", titleRu: "Падежи", titleUz: "Kelishiklar", titleEn: "Cases", isNew: false, type: "existing" },
  { id: "ru-lit", slug: "literature", titleRu: "Литература", titleUz: "Adabiyot", titleEn: "Literature", isNew: false, type: "existing" },
  { id: "ru-practice", slug: "practice", titleRu: "Практика русского языка", titleUz: "Rus tili amaliyoti", titleEn: "Russian Language Practice", isNew: false, type: "existing" },
  { id: "ru-conj", slug: "conjugation", titleRu: "Спряжение глаголов", titleUz: "Fe'llarning tuslanishi", titleEn: "Verb Conjugation", isNew: false, type: "existing" },
  // New categories
  { id: "ru-grammar", slug: "grammar", titleRu: "Русская грамматика", titleUz: "Rus tili grammatikasi", titleEn: "Russian Grammar", isNew: true, type: "grammar" },
  { id: "ru-vocab", slug: "vocabulary", titleRu: "Словарный запас", titleUz: "So'z boyligi", titleEn: "Vocabulary", isNew: true, type: "vocabulary" },
  { id: "ru-reading", slug: "reading", titleRu: "Понимание текста", titleUz: "Matnni tushunish", titleEn: "Reading Comprehension", isNew: true, type: "reading" },
  { id: "ru-syntax", slug: "sentence-structure", titleRu: "Структура предложения", titleUz: "Gap qurilishi", titleEn: "Sentence Structure", isNew: true, type: "syntax" },
];

export const RUSSIAN_GRAMMAR_GROUPS = [
  {
    code: "A",
    titleRu: "Части речи",
    titleUz: "So'z turkumlari",
    topics: [
      "Имя существительное", "Имя прилагательное", "Имя числительное", "Местоимение",
      "Глагол", "Наречие", "Предлог", "Союз", "Частица", "Междометие",
    ],
  },
  {
    code: "B",
    titleRu: "Имя существительное",
    titleUz: "Ot",
    topics: [
      "Род существительных", "Число существительных",
      "Одушевлённые и неодушевлённые существительные",
      "Склонение существительных", "Собственные и нарицательные существительные",
    ],
  },
  {
    code: "C",
    titleRu: "Падежи",
    titleUz: "Kelishiklar",
    topics: [
      "Именительный падеж", "Родительный падеж", "Дательный падеж",
      "Винительный падеж", "Творительный падеж", "Предложный падеж",
      "Окончания существительных в разных падежах",
    ],
  },
  {
    code: "D",
    titleRu: "Глаголы",
    titleUz: "Fe'llar",
    topics: [
      "Виды глаголов", "Совершенный и несовершенный вид", "Времена глаголов",
      "Настоящее время", "Прошедшее время", "Будущее время",
      "Спряжение глаголов I и II типа", "Возвратные глаголы",
      "Переходные и непереходные глаголы", "Наклонения глаголов", "Повелительное наклонение",
    ],
  },
  {
    code: "E",
    titleRu: "Прилагательные",
    titleUz: "Sifatlar",
    topics: [
      "Разряды прилагательных", "Полные и краткие формы",
      "Степени сравнения", "Согласование с существительными",
    ],
  },
  {
    code: "F",
    titleRu: "Другие важные грамматические темы",
    titleUz: "Boshqa muhim grammatika mavzulari",
    topics: [
      "Склонение местоимений", "Числительные и их склонение", "Наречия",
      "Предлоги и их употребление", "Союзы", "Частицы", "Отрицание НЕ и НИ",
      "Правописание приставок", "Правописание суффиксов", "Н и НН",
      "Причастия", "Деепричастия", "Причастный оборот", "Деепричастный оборот",
      "Однородные члены предложения", "Сложносочинённые предложения",
      "Сложноподчинённые предложения", "Бессоюзные сложные предложения",
      "Прямая и косвенная речь",
    ],
  },
] as const;

export const SCHOOL_GRADES: SchoolGrade[] = [7, 8, 9, 10, 11];
export const TESTS_PER_GRADE = 25;
export const QUESTIONS_PER_TEST = 20;

export const SUBJECT_CURRICULUM_UZ: Record<"biology" | "physics" | "history", Record<SchoolGrade, string>> = {
  biology: {
    7: "O'simliklar va hayvonlar dunyosi, hujayra va tirik organizmlar xilma-xilligi",
    8: "Odam va uning salomatligi: anatomiya, fiziologiya va gigiyena",
    9: "Sitologiya, genetika, irsiyat va o'zgaruvchanlik asoslari",
    10: "Umumiy biologiya: molekulyar biologiya, metabolizm va hujayra sikli",
    11: "Evolyutsiya, ekologiya, biosfera va zamonaviy biotexnologiya",
  },
  physics: {
    7: "Fizik kattaliklar, o'lchashlar, mexanik harakat, kuchlar va bosim",
    8: "Issiqlik hodisalari, elektr toki, zanjirlar va magnit maydon",
    9: "Kinematika, dinamika, Nyuton qonunlari, ish, energiya va tebranishlar",
    10: "Molekulyar fizika, termodinamika, elektrostatika va doimiy tok",
    11: "Elektromagnit to'lqinlar, optika, atom va yadro fizikasi",
  },
  history: {
    7: "O'rta asrlar tarixi: O'zbekiston va Jahon tarixi (V–XV asrlar)",
    8: "Yangi davr boshlanishi: XVI–XIX asrlar O'zbekiston va Jahon tarixi",
    9: "XIX asr oxiri – XX asr boshlari: O'zbekiston va Jahon tarixi",
    10: "XX asr O'zbekiston va Jahon tarixi (1918–1991)",
    11: "Mustaqil O'zbekiston va zamonaviy Jahon tarixi (1991–bugun)",
  },
};