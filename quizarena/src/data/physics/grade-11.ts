import type { PhysicsTest } from "@/types/physics";

export const GRADE_11_PHYSICS_TESTS: PhysicsTest[] = [
  {
    "id": "physics-g11-test-1",
    "grade": 11,
    "order": 1,
    "title": "1-test: Optika, kvant va yadro fizikasi",
    "description": "11-sinf Fizika bo'yicha asosiy tushuncha va formulalarni tekshiruvchi test.",
    "durationMinutes": 15,
    "topic": "Optika, kvant va yadro fizikasi",
    "questions": [
      {
        "id": "p11-q1",
        "question": "Yorug'likning vakuumdagi tezligi taxminan nechaga teng?",
        "options": [
          "3 · 10⁶ m/s",
          "3 · 10⁸ m/s",
          "3 · 10⁵ m/s",
          "3 · 10¹⁰ m/s"
        ],
        "correctIndex": 1,
        "explanation": "Yorug'likning vakuumdagi tezligi c ≈ 3 · 10⁸ m/s.",
        "topic": "Elektromagnit to'lqinlar",
        "difficulty": "easy"
      },
      {
        "id": "p11-q2",
        "question": "Foton energiyasining formulasi qaysi?",
        "options": [
          "E = h · ν",
          "E = m · v",
          "E = F · s",
          "E = U · I"
        ],
        "correctIndex": 0,
        "explanation": "Plank formulasiga ko'ra foton energiyasi E = h · ν.",
        "topic": "Kvant fizikasi",
        "difficulty": "easy"
      },
      {
        "id": "p11-q3",
        "question": "Yorug'likning to'lqin tabiatini tasdiqlovchi hodisa qaysi?",
        "options": [
          "Interferensiya",
          "Fotoeffekt",
          "Erish",
          "Bug'lanish"
        ],
        "correctIndex": 0,
        "explanation": "Interferensiya va difraksiya yorug'likning to'lqin xususiyatini namoyon etadi.",
        "topic": "To'lqin optikasi",
        "difficulty": "medium"
      },
      {
        "id": "p11-q4",
        "question": "Eynshteynning massa va energiya bog'lanish formulasi qaysi?",
        "options": [
          "E = mc",
          "E = mc²",
          "E = m/c²",
          "E = mv²"
        ],
        "correctIndex": 1,
        "explanation": "Eynshteyn formulasi: E = mc².",
        "topic": "Atom va yadro fizikasi",
        "difficulty": "easy"
      },
      {
        "id": "p11-q5",
        "question": "Atom yadrosi qaysi zarrachalardan tashkil topgan?",
        "options": [
          "Elektron va proton",
          "Proton va neytron",
          "Elektron va neytron",
          "Faqat proton"
        ],
        "correctIndex": 1,
        "explanation": "Atom yadrosi nuklonlar — protonlar va neytronlardan tashkil topgan.",
        "topic": "Atom va yadro fizikasi",
        "difficulty": "easy"
      }
    ]
  }
];