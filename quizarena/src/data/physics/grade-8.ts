import type { PhysicsTest } from "@/types/physics";

export const GRADE_8_PHYSICS_TESTS: PhysicsTest[] = [
  {
    "id": "physics-g8-test-1",
    "grade": 8,
    "order": 1,
    "title": "1-test: Issiqlik va elektr hodisalari",
    "description": "8-sinf Fizika bo'yicha asosiy tushuncha va formulalarni tekshiruvchi test.",
    "durationMinutes": 15,
    "topic": "Issiqlik va elektr hodisalari",
    "questions": [
      {
        "id": "p8-q1",
        "question": "Zanjirning bir qismi uchun Om qonuni formulasini ko'rsating.",
        "options": [
          "I = U · R",
          "I = U / R",
          "I = R / U",
          "U = I / R"
        ],
        "correctIndex": 1,
        "explanation": "Om qonuniga ko'ra tok kuchi kuchlanishga to'g'ri, qarshilikka teskari proporsional: I = U / R.",
        "topic": "Elektr toki va Om qonuni",
        "difficulty": "easy"
      },
      {
        "id": "p8-q2",
        "question": "Elektr qarshiligining SI tizimidagi birligi nima?",
        "options": [
          "Amper (A)",
          "Volt (V)",
          "Om (Ω)",
          "Kulon (C)"
        ],
        "correctIndex": 2,
        "explanation": "Qarshilik birligi Om (Ω) hisoblanadi.",
        "topic": "Elektr toki va Om qonuni",
        "difficulty": "easy"
      },
      {
        "id": "p8-q3",
        "question": "Qattiq jismlarda issiqlik asosan qaysi usul bilan uzatiladi?",
        "options": [
          "Konveksiya",
          "Issiqlik o'tkazuvchanlik",
          "Bug'lanish",
          "Erish"
        ],
        "correctIndex": 1,
        "explanation": "Qattiq jismlarda zarralar ko'chib yurmaydi, issiqlik issiqlik o'tkazuvchanlik orqali uzatiladi.",
        "topic": "Issiqlik hodisalari",
        "difficulty": "medium"
      },
      {
        "id": "p8-q4",
        "question": "Tok kuchini o'lchaydigan asbob nima deb ataladi?",
        "options": [
          "Voltmetr",
          "Ampermetr",
          "Ommetr",
          "Termometr"
        ],
        "correctIndex": 1,
        "explanation": "Tok kuchi ampermetr bilan o'lchanadi va u zanjirga ketma-ket ulanadi.",
        "topic": "Elektr toki va Om qonuni",
        "difficulty": "easy"
      },
      {
        "id": "p8-q5",
        "question": "Suvning normal atmosfera bosimida qaynash temperaturasi necha gradus Selsiy?",
        "options": [
          "0 °C",
          "50 °C",
          "100 °C",
          "273 °C"
        ],
        "correctIndex": 2,
        "explanation": "Normal atmosfera bosimida suv 100 °C da qaynaydi.",
        "topic": "Agregat holat o'zgarishlari",
        "difficulty": "easy"
      }
    ]
  }
];