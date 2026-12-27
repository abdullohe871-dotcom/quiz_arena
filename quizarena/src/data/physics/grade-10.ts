import type { PhysicsTest } from "@/types/physics";

export const GRADE_10_PHYSICS_TESTS: PhysicsTest[] = [
  {
    "id": "physics-g10-test-1",
    "grade": 10,
    "order": 1,
    "title": "1-test: Molekulyar fizika va elektrodinamika",
    "description": "10-sinf Fizika bo'yicha asosiy tushuncha va formulalarni tekshiruvchi test.",
    "durationMinutes": 15,
    "topic": "Molekulyar fizika va elektrodinamika",
    "questions": [
      {
        "id": "p10-q1",
        "question": "Ideal gaz holat tenglamasi (Mendeleyev-Klapeyron) qaysi?",
        "options": [
          "PV = νRT",
          "P/V = νRT",
          "PV = m/M",
          "P = ρgh"
        ],
        "correctIndex": 0,
        "explanation": "Ideal gaz holat tenglamasi PV = νRT (yoki PV = (m/M)RT).",
        "topic": "Molekulyar-kinetik nazariya",
        "difficulty": "medium"
      },
      {
        "id": "p10-q2",
        "question": "Termodinamikaning birinchi qonuni formulasi qaysi?",
        "options": [
          "Q = ΔU + A",
          "Q = ΔU · A",
          "A = Q + ΔU",
          "ΔU = Q · A"
        ],
        "correctIndex": 0,
        "explanation": "Sistemaga berilgan issiqlik miqdori uning ichki energiyasi o'zgarishi va bajargan ishiga sarflanadi: Q = ΔU + A.",
        "topic": "Termodinamika qonunlari",
        "difficulty": "medium"
      },
      {
        "id": "p10-q3",
        "question": "Elektr sig'imining SI tizimidagi birligi nima?",
        "options": [
          "Farad (F)",
          "Genri (H)",
          "Tesla (T)",
          "Veber (Wb)"
        ],
        "correctIndex": 0,
        "explanation": "Kondensator elektr sig'imining birligi Farad (F).",
        "topic": "Elektrostatika",
        "difficulty": "easy"
      },
      {
        "id": "p10-q4",
        "question": "Magnit induksiya vektorining birligi qaysi?",
        "options": [
          "Veber",
          "Tesla",
          "Amper",
          "Volt"
        ],
        "correctIndex": 1,
        "explanation": "Magnit induksiya vektori B ning SI birligi Tesla (T).",
        "topic": "Magnit maydon",
        "difficulty": "easy"
      },
      {
        "id": "p10-q5",
        "question": "Izotermik jarayonda qaysi kattalik o'zgarmas qoladi?",
        "options": [
          "Bosim",
          "Hajm",
          "Temperatura",
          "Zichlik"
        ],
        "correctIndex": 2,
        "explanation": "Izotermik jarayon — temperatura o'zgarmas (T = const) bo'lgan jarayon.",
        "topic": "Molekulyar-kinetik nazariya",
        "difficulty": "easy"
      }
    ]
  }
];