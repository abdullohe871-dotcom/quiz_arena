import type { PhysicsTest } from "@/types/physics";

export const GRADE_7_PHYSICS_TESTS: PhysicsTest[] = [
  {
    "id": "physics-g7-test-1",
    "grade": 7,
    "order": 1,
    "title": "1-test: Mexanik harakat va kuchlar",
    "description": "7-sinf Fizika bo'yicha asosiy tushuncha va formulalarni tekshiruvchi test.",
    "durationMinutes": 15,
    "topic": "Mexanik harakat va kuchlar",
    "questions": [
      {
        "id": "p7-q1",
        "question": "Xalqaro birliklar tizimida (SI) tezlikning birligi qaysi?",
        "options": [
          "km/soat",
          "m/s",
          "sm/s",
          "m/min"
        ],
        "correctIndex": 1,
        "explanation": "SI tizimida uzunlik metrda (m), vaqt sekundda (s) o'lchanadi, shuning uchun tezlik birligi m/s.",
        "topic": "Mexanik harakat",
        "difficulty": "easy"
      },
      {
        "id": "p7-q2",
        "question": "Zichlikni topish formulasini ko'rsating.",
        "options": [
          "ρ = m · V",
          "ρ = V / m",
          "ρ = m / V",
          "ρ = m + V"
        ],
        "correctIndex": 2,
        "explanation": "Moddaning zichligi uning massasini hajmiga bo'lish orqali topiladi: ρ = m / V.",
        "topic": "Massa va zichlik",
        "difficulty": "easy"
      },
      {
        "id": "p7-q3",
        "question": "Kuchning SI tizimidagi o'lchov birligi nima?",
        "options": [
          "Joul (J)",
          "Vatt (W)",
          "Nyuton (N)",
          "Paskal (Pa)"
        ],
        "correctIndex": 2,
        "explanation": "Kuch birligi ingliz olimi Isaak Nyuton sharafiga Nyuton (N) deb ataladi.",
        "topic": "Kuch va ishqalanish",
        "difficulty": "easy"
      },
      {
        "id": "p7-q4",
        "question": "Jism 10 sekundda 50 metr masofani tekis bosib o'tdi. Uning tezligi qancha?",
        "options": [
          "5 m/s",
          "10 m/s",
          "50 m/s",
          "500 m/s"
        ],
        "correctIndex": 0,
        "explanation": "v = s / t = 50 / 10 = 5 m/s.",
        "topic": "Mexanik harakat",
        "difficulty": "easy"
      },
      {
        "id": "p7-q5",
        "question": "Bosim qaysi birlikda o'lchanadi?",
        "options": [
          "Nyuton",
          "Paskal",
          "Joul",
          "Vatt"
        ],
        "correctIndex": 1,
        "explanation": "Bosim birligi Paskal (Pa), 1 Pa = 1 N/m².",
        "topic": "Bosim",
        "difficulty": "easy"
      }
    ]
  }
];