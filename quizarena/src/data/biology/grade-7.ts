import type { BiologyGradeData, BiologyQuestion, BiologyTest } from "@/types/biology.ts";
import { BIOLOGY_GRADES_META, GRADE_CURRICULUM_TOPICS } from "./curriculum";

const TEST_1_QUESTIONS: BiologyQuestion[] = [
  {
    id: "bio-7-t01-q01",
    question: "Zoologiya fani nimani o‘rganadi?",
    options: [
      "O‘simliklar tuzilishi va ko‘payishini",
      "Hayvonlarning tuzilishi, hayot faoliyati va xilma-xilligini",
      "Faqat bakteriya va zamburug‘larni",
      "Yer qobig‘i va minerallarni",
    ],
    correctIndex: 1,
    topic: "Zoologiyaga kirish va sodda hayvonlar",
    explanation: "Zoologiya (yunoncha 'zoon' — hayvon, 'logos' — fan) hayvonot olamini o‘rganuvchi biologiya bo‘limidir.",
  },
  {
    id: "bio-7-t01-q02",
    question: "Oddiy amyoba qaysi organoidi yordamida harakatlanadi?",
    options: ["Xivchin", "Kiprikcha", "Soxta oyoq (psevdopodiya)", "Qanot"],
    correctIndex: 2,
    topic: "Zoologiyaga kirish va sodda hayvonlar",
    explanation: "Oddiy amyoba sitoplazmaning oqishi natijasida hosil bo‘ladigan soxta oyoqlari yordamida harakatlanadi.",
  },
  {
    id: "bio-7-t01-q03",
    question: "Yashil evglenaning yorug‘likka intilib suzishini ta’minlovchi qismi qaysi?",
    options: ["Hazm qiluvchi vakuola", "Qizil ko‘zcha (stigma)", "Qisqaruvchi vakuola", "Yadro"],
    correctIndex: 1,
    topic: "Zoologiyaga kirish va sodda hayvonlar",
    explanation: "Qizil ko‘zcha (stigma) yorug‘likni sezib, evglenaning yorug‘ tomonga harakatlanishiga yordam beradi.",
  },
  {
    id: "bio-7-t01-q04",
    question: "Infuzoriya-tufelkada nechta yadro bo‘ladi?",
    options: ["1 ta", "2 ta (katta va kichik)", "3 ta", "Yadrosi bo‘lmaydi"],
    correctIndex: 1,
    topic: "Zoologiyaga kirish va sodda hayvonlar",
    explanation: "Infuzoriya-tufelkada katta yadro (makronukleus) va kichik yadro (mikronukleus) mavjud.",
  },
  {
    id: "bio-7-t01-q05",
    question: "Noqulay sharoitda amyoba qanday himoya qobig‘i hosil qiladi?",
    options: ["Sista", "Spora", "Chig‘anoq", "Pilla"],
    correctIndex: 0,
    topic: "Zoologiyaga kirish va sodda hayvonlar",
    explanation: "Sovuq yoki qurg‘oqchilik sharoitida amyoba soxta oyoqlarini tortib, qalin sista qobig‘i bilan o‘raladi.",
  },
  {
    id: "bio-7-t01-q06",
    question: "Chuchuk suv gidrasi qaysi tipga mansub?",
    options: ["Sodda hayvonlar", "Bo‘shliqichlilar", "Yassi chuvalchanglar", "Molluskalar"],
    correctIndex: 1,
    topic: "Bo‘shliqichlilar tipi",
    explanation: "Gidra tanasida yagona ichki bo‘shliq — tana bo‘shlig‘i bo‘lgani uchun bo‘shliqichlilar tipiga kiradi.",
  },
  {
    id: "bio-7-t01-q07",
    question: "Bo‘shliqichlilarning qaysi hujayralari o‘ljani falajlash va himoyalanish vazifasini bajaradi?",
    options: ["Hazm hujayralari", "Otiluvchi hujayralar", "Oraliq hujayralar", "Nerv hujayralari"],
    correctIndex: 1,
    topic: "Bo‘shliqichlilar tipi",
    explanation: "Otiluvchi hujayralar paypaslagichlarda ko‘p bo‘lib, o‘ljaga zaharli ipchasini otib falajlaydi.",
  },
  {
    id: "bio-7-t01-q08",
    question: "Oq planariya qaysi chuvalchanglar tipiga kiradi?",
    options: ["Halqali chuvalchanglar", "To‘garak chuvalchanglar", "Yassi chuvalchanglar", "Lentasimon chuvalchanglar"],
    correctIndex: 2,
    topic: "Yassi chuvalchanglar tipi",
    explanation: "Oq planariya erkin yashovchi kiprikli yassi chuvalchanglar sinfiga mansub.",
  },
  {
    id: "bio-7-t01-q09",
    question: "Yomg‘ir chuvalchangida qon aylanish tizimi qanday tuzilgan?",
    options: ["Ochiq", "Yopiq", "Qon aylanish tizimi yo‘q", "Faqat bitta tomirdan iborat"],
    correctIndex: 1,
    topic: "Halqali chuvalchanglar tipi",
    explanation: "Yomg‘ir chuvalchangida qon faqat tomirlar ichida oqqani uchun qon aylanish tizimi yopiq tipda.",
  },
  {
    id: "bio-7-t01-q10",
    question: "Odam askaridasi qaysi tip vakili?",
    options: ["Halqali chuvalchanglar", "Yassi chuvalchanglar", "To‘garak chuvalchanglar", "Bo‘shliqichlilar"],
    correctIndex: 2,
    topic: "To‘garak chuvalchanglar tipi",
    explanation: "Odam askaridasi ingichka ichakda parazitlik qiluvchi to‘garak chuvalchangdir.",
  },
  {
    id: "bio-7-t01-q11",
    question: "Molluskalarning chig‘anog‘ini hosil qiluvchi teri burmasi nima deb ataladi?",
    options: ["Mantiya", "Kutikula", "Xitin", "Oyoq"],
    correctIndex: 0,
    topic: "Molluskalar tipi",
    explanation: "Mantiya molluskalar tanasini qoplab, tashqi ohak chig‘anoqni ishlab chiqaradi.",
  },
  {
    id: "bio-7-t01-q12",
    question: "Bo‘g‘imoyoqlilarning tashqi skeleti qanday moddadan tuzilgan?",
    options: ["Kraxmal", "Xitin", "Sellyuloza", "Glikogen"],
    correctIndex: 1,
    topic: "Bo‘g‘imoyoqlilar tipi",
    explanation: "Xitinli kutikula bo‘g‘imoyoqlilar tanasini mexanik ta’sirlar va qurib qolishdan saqlaydi.",
  },
  {
    id: "bio-7-t01-q13",
    question: "Daryo qisqichbaqasining nafas olish organi qaysi?",
    options: ["O‘pka", "Traxeya", "Jabra", "Butun tana yuzasi"],
    correctIndex: 2,
    topic: "Qisqichbaqasimonlar",
    explanation: "Qisqichbaqasimonlar suvda erigan kislorod bilan jabralar orqali nafas oladi.",
  },
  {
    id: "bio-7-t01-q14",
    question: "O‘rgimchaksimonlarda nechta juft yurish oyog‘i bo‘ladi?",
    options: ["3 juft", "4 juft", "5 juft", "6 juft"],
    correctIndex: 1,
    topic: "O‘rgimchaksimonlar",
    explanation: "O‘rgimchaksimonlarning bosh-ko‘kragida 4 juft (jami 8 ta) yurish oyog‘i joylashgan.",
  },
  {
    id: "bio-7-t01-q15",
    question: "Hasharotlarning tanasi qaysi bo‘limlardan iborat?",
    options: [
      "Bosh-ko‘krak va qorin",
      "Bosh, ko‘krak va qorin",
      "Bosh va tana",
      "Faqat bo‘g‘imlardan",
    ],
    correctIndex: 1,
    topic: "Hasharotlar sinfi",
    explanation: "Hasharotlar tanasi aniq ajralib turadigan bosh, ko‘krak va qorin qismlaridan tashkil topgan.",
  },
  {
    id: "bio-7-t01-q16",
    question: "Baliqlarning yuragi nechta kamerali?",
    options: ["1 kamerali", "2 kamerali", "3 kamerali", "4 kamerali"],
    correctIndex: 1,
    topic: "Baliqlarning tashqi va ichki tuzilishi",
    explanation: "Baliqlar yuragi bitta bo‘lmacha va bitta qorinchadan iborat bo‘lib, undan venoz qon oqadi.",
  },
  {
    id: "bio-7-t01-q17",
    question: "Baqaning lichinkasi — itbaliq qaysi organi bilan nafas oladi?",
    options: ["O‘pka", "Jabra", "Traxeya", "Havo xaltasi"],
    correctIndex: 1,
    topic: "Amfibiyalar",
    explanation: "Itbaliq suvda yashagani uchun jabralar yordamida nafas oladi.",
  },
  {
    id: "bio-7-t01-q18",
    question: "Sudralib yuruvchilarning terisi nima bilan qoplangan?",
    options: ["Shilimshiq pardalar bilan", "Shoxsimon tangachalar bilan", "Patlar bilan", "Jun bilan"],
    correctIndex: 1,
    topic: "Sudralib yuruvchilar sinfi",
    explanation: "Quruqlikda suvni tejash uchun sudralib yuruvchilar terisi quruq shoxsimon tangachalar bilan qoplangan.",
  },
  {
    id: "bio-7-t01-q19",
    question: "Qushlarda qo‘shaloq nafas olishni qaysi tuzilma ta’minlaydi?",
    options: ["Havo xaltalari", "Jabra yoriqlari", "Diafragma", "Yelkan suyaklari"],
    correctIndex: 0,
    topic: "Qushlarning tashqi va ichki tuzilishi",
    explanation: "O‘pka bilan bog‘langan havo xaltalari tufayli havo nafas olganda ham, chiqarganda ham o‘pkadan o‘tadi.",
  },
  {
    id: "bio-7-t01-q20",
    question: "Sutemizuvchilarga xos bo‘lgan qaysi belgi ko‘krak va qorin bo‘shliqlarini ajratib turadi?",
    options: ["Ko‘krak toji", "Diafragma", "Mantiya", "Plevra pardasi"],
    correctIndex: 1,
    topic: "Sutemizuvchilarning umumiy tuzilishi",
    explanation: "Mushakli diafragma faqat sutemizuvchilarda bo‘lib, nafas olish harakatida muhim rol o‘ynaydi.",
  },
];

const topics = GRADE_CURRICULUM_TOPICS[7];

const tests: BiologyTest[] = topics.map((topic, index) => {
  const number = index + 1;
  const isReady = number === 1;
  return {
    id: `test-${number}`,
    number,
    title: `Test ${number}`,
    topic,
    description: isReady
      ? `${topic} mavzusi bo‘yicha 20 ta savoldan iborat to‘liq test.`
      : `${topic} mavzusi bo‘yicha savollar ushbu bo‘limga qo‘shiladi.`,
    questions: isReady ? TEST_1_QUESTIONS : [],
  };
});

export const biologyGrade7: BiologyGradeData = {
  ...BIOLOGY_GRADES_META[7],
  tests,
};