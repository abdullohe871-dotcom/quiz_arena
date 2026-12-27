import type { PhysicsTest } from "@/types/physics";

export const GRADE_9_PHYSICS_TESTS: PhysicsTest[] = [
  {
    "id": "physics-g9-test-1",
    "grade": 9,
    "order": 1,
    "title": "1-test: Kinematika va Nyuton qonunlari",
    "description": "9-sinf Fizika bo'yicha asosiy tushuncha va formulalarni tekshiruvchi test.",
    "durationMinutes": 15,
    "topic": "Kinematika va Nyuton qonunlari",
    "questions": [
      {
        "id": "p9-q1",
        "question": "Nyutonning ikkinchi qonuni formulasini ko'rsating.",
        "options": [
          "F = m / a",
          "F = m · a",
          "F = a / m",
          "F = m · v"
        ],
        "correctIndex": 1,
        "explanation": "Jism olgan tezlanish unga ta'sir etuvchi kuchga to'g'ri, massaga teskari proporsional: F = m · a.",
        "topic": "Nyuton qonunlari",
        "difficulty": "easy"
      },
      {
        "id": "p9-q2",
        "question": "Jism impulsining formulasi qaysi?",
        "options": [
          "p = m · v",
          "p = m · a",
          "p = F · t",
          "p = m · g · h"
        ],
        "correctIndex": 0,
        "explanation": "Jism impulsi massa va tezlik ko'paytmasiga teng: p = m · v.",
        "topic": "Saqlanish qonunlari",
        "difficulty": "easy"
      },
      {
        "id": "p9-q3",
        "question": "Erkin tushish tezlanishi g taxminan nechaga teng?",
        "options": [
          "6,67 m/s²",
          "9,8 m/s²",
          "3,14 m/s²",
          "1,6 m/s²"
        ],
        "correctIndex": 1,
        "explanation": "Yer sirtiga yaqin joyda erkin tushish tezlanishi g ≈ 9,8 m/s².",
        "topic": "Kinematika asoslari",
        "difficulty": "easy"
      },
      {
        "id": "p9-q4",
        "question": "Tebranish chastotasining SI tizimidagi birligi nima?",
        "options": [
          "Sekund (s)",
          "Metr (m)",
          "Gers (Hz)",
          "Nyuton (N)"
        ],
        "correctIndex": 2,
        "explanation": "Chastota birligi Gers (Hz), 1 Hz = 1 s⁻¹.",
        "topic": "Mexanik tebranishlar",
        "difficulty": "easy"
      },
      {
        "id": "p9-q5",
        "question": "Kinetik energiya formulasini toping.",
        "options": [
          "E = mgh",
          "E = mv² / 2",
          "E = kx² / 2",
          "E = Fs"
        ],
        "correctIndex": 1,
        "explanation": "Harakatdagi jismning kinetik energiyasi E = mv² / 2.",
        "topic": "Saqlanish qonunlari",
        "difficulty": "medium"
      }
    ]
  }
];