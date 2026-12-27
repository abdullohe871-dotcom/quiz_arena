import type { BiologyGradeData, BiologyQuestion, BiologyTest } from "@/types/biology.ts";
import { BIOLOGY_GRADES_META, GRADE_CURRICULUM_TOPICS } from "./curriculum";

const TEST_1_QUESTIONS: BiologyQuestion[] = [
  {
    id: "bio-8-t01-q01",
    question: "Odam organizmida qaysi to‘qima qisqarish va qo‘zg‘alish xususiyatiga ega?",
    options: ["Epiteliy to‘qimasi", "Biriktiruvchi to‘qima", "Mushak to‘qimasi", "Suyak to‘qimasi"],
    correctIndex: 2,
    topic: "Odam organizmi: hujayra, to‘qima va organlar",
    explanation: "Mushak to‘qimasi aktin va miozin oqsillari tufayli qo‘zg‘alish va qisqarish xususiyatiga ega.",
  },
  {
    id: "bio-8-t01-q02",
    question: "Naysimon suyaklarning eniga o‘sishi qaysi qavat hisobiga amalga oshadi?",
    options: ["Tog‘ay qavati", "Suyak usti pardasi (periost)", "Sariq ilik", "Qizil ilik"],
    correctIndex: 1,
    topic: "Tayanch-harakat tizimi: suyaklar va skelet",
    explanation: "Suyak usti pardasining ichki qavatidagi hujayralar bo‘linib, suyakning eniga o‘sishini ta’minlaydi.",
  },
  {
    id: "bio-8-t01-q03",
    question: "Odam umurtqa pog‘onasida nechta umurtqa bo‘ladi?",
    options: ["28–29 ta", "33–34 ta", "38–40 ta", "24–25 ta"],
    correctIndex: 1,
    topic: "Tayanch-harakat tizimi: suyaklar va skelet",
    explanation: "Umurtqa pog‘onasi 7 bo‘yin, 12 ko‘krak, 5 bel, 5 dumg‘aza va 4–5 dum umurtqalaridan tuzilgan.",
  },
  {
    id: "bio-8-t01-q04",
    question: "Qonning qaysi shaklli elementlari kislorod tashish vazifasini bajaradi?",
    options: ["Leykotsitlar", "Trombotsitlar", "Eritrotsitlar", "Limfotsitlar"],
    correctIndex: 2,
    topic: "Organizmning ichki muhiti: qon, limfa, to‘qima suyuqligi",
    explanation: "Eritrotsitlar tarkibidagi gemoglobin oqsili o‘pkadan kislorodni biriktirib to‘qimalarga tashiydi.",
  },
  {
    id: "bio-8-t01-q05",
    question: "Qonning ivish jarayonida bevosita ishtirok etuvchi qon plastinkalari qaysi?",
    options: ["Eritrotsitlar", "Trombotsitlar", "Fagotsitlar", "Neytrofillar"],
    correctIndex: 1,
    topic: "Qon guruhlari, immunitet va qon ivishi",
    explanation: "Trombotsitlar shikastlangan tomir sohasida parchalanib, fibrinogenning fibringa aylanishini boshlab beradi.",
  },
  {
    id: "bio-8-t01-q06",
    question: "Odam yuragining qaysi qismidan katta qon aylanish doirasi boshlanadi?",
    options: ["O‘ng bo‘lmachadan", "O‘ng qorinchadan", "Chap bo‘lmachadan", "Chap qorinchadan"],
    correctIndex: 3,
    topic: "Yurakning tuzilishi va ishi",
    explanation: "Katta qon aylanish doirasi chap qorinchadan aorta orqali boshlanib, o‘ng bo‘lmachaga qaytadi.",
  },
  {
    id: "bio-8-t01-q07",
    question: "Kichik qon aylanish doirasida qon qaysi organdan o‘tib kislorodga boyiydi?",
    options: ["Jigar", "Buyrak", "O‘pka", "Taloq"],
    correctIndex: 2,
    topic: "Qon tomirlari va qon aylanish doiralari",
    explanation: "O‘ng qorinchadan chiqqan venoz qon o‘pkada karbonat angidridni chiqarib, kislorod bilan to‘yinadi.",
  },
  {
    id: "bio-8-t01-q08",
    question: "Gazlar almashinuvi sodir bo‘ladigan o‘pka pufakchalari nima deb ataladi?",
    options: ["Bronxiola", "Alveola", "Traxeya", "Plevra"],
    correctIndex: 1,
    topic: "O‘pkada va to‘qimalarda gazlar almashinuvi",
    explanation: "Alveolalar devori bir qavat epiteliy va zich kapillyarlar to‘ri bilan qoplangan.",
  },
  {
    id: "bio-8-t01-q09",
    question: "Ovoz paylari nafas olish tizimining qaysi qismida joylashgan?",
    options: ["Burun bo‘shlig‘i", "Hiqildoq", "Traxeya", "Bronxlar"],
    correctIndex: 1,
    topic: "Nafas olish organlari tuzilishi",
    explanation: "Hiqildoq tog‘aylari ichida cho‘zilgan ovoz paylari havo o‘tganda tebranib tovush hosil qiladi.",
  },
  {
    id: "bio-8-t01-q10",
    question: "Og‘iz bo‘shlig‘ida so‘lak fermenti (amilaza) qaysi moddani parchalaydi?",
    options: ["Oqsillarni", "Yog‘larni", "Kraxmalni", "Vitaminlarni"],
    correctIndex: 2,
    topic: "Ovqat hazm qilish tizimi: og‘iz bo‘shlig‘i va oshqozon",
    explanation: "So‘lak tarkibidagi amilaza fermenti murakkab uglevod — kraxmalni maltozagacha parchalaydi.",
  },
  {
    id: "bio-8-t01-q11",
    question: "Oshqozon shirasida oqsillarni parchalovchi asosiy ferment qaysi?",
    options: ["Tripsin", "Pepsin", "Lipaza", "Maltaza"],
    correctIndex: 1,
    topic: "Ovqat hazm qilish tizimi: og‘iz bo‘shlig‘i va oshqozon",
    explanation: "Pepsin xlorid kislota muhitida faollashib, oqsillarni polipeptidlarga parchalaydi.",
  },
  {
    id: "bio-8-t01-q12",
    question: "Hazm qilingan oziq moddalar qaysi ichakda asosan qonga so‘riladi?",
    options: ["Yo‘g‘on ichakda", "Ingichka ichakda", "Oshqozonda", "Qizilo‘ngachda"],
    correctIndex: 1,
    topic: "Ichaklarda hazm bo‘lish va so‘rilish",
    explanation: "Ingichka ichak vorsinkalari so‘rilish yuzasini keskin kengaytiradi.",
  },
  {
    id: "bio-8-t01-q13",
    question: "C vitamini yetishmasligi qaysi kasallikka olib keladi?",
    options: ["Raxit", "Singa", "Shabko‘rlik", "Beri-beri"],
    correctIndex: 1,
    topic: "Vitaminlar va ovqatlanish gigiyenasi",
    explanation: "C vitamini (askorbin kislota) yetishmovchiligi milklarning qonashi bilan kechuvchi singa kasalligini chaqiradi.",
  },
  {
    id: "bio-8-t01-q14",
    question: "Buyrakning tarkibiy va funksional birligi nima deb ataladi?",
    options: ["Neyron", "Nefron", "Alveola", "Osteon"],
    correctIndex: 1,
    topic: "Ayirish tizimi: buyraklar tuzilishi va ishi",
    explanation: "Har bir buyrakda taxminan 1 million nefron bo‘lib, ular qonni filtrlab siydik hosil qiladi.",
  },
  {
    id: "bio-8-t01-q15",
    question: "Odam terisining eng tashqi himoya qavati nima deb ataladi?",
    options: ["Derma", "Epidermis", "Gipoderma", "Fassiya"],
    correctIndex: 1,
    topic: "Teri tuzilishi, vazifasi va issiqlik boshqarilishi",
    explanation: "Epidermis ko‘p qavatli epiteliy hujayralaridan iborat bo‘lib, terining sirtqi qatlamini tashkil qiladi.",
  },
  {
    id: "bio-8-t01-q16",
    question: "Nerv tizimining asosiy tarkibiy birligi qaysi?",
    options: ["Nefron", "Neyron", "Miyotsit", "Gepatotsit"],
    correctIndex: 1,
    topic: "Nerv tizimining umumiy tuzilishi va reflekslar",
    explanation: "Neyron tana, dendritlar va akson o‘simtalaridan tashkil topgan nerv hujayrasidir.",
  },
  {
    id: "bio-8-t01-q17",
    question: "Harakat muvozanatini va koordinatsiyasini bosh miyaning qaysi bo‘limi boshqaradi?",
    options: ["Uzunchoq miya", "Miyacha", "Oraliq miya", "O‘rta miya"],
    correctIndex: 1,
    topic: "Orqa miya va bosh miya bo‘limlari",
    explanation: "Miyacha mushaklar tonusi, tana muvozanati va aniq harakatlarni muvofiqlashtiradi.",
  },
  {
    id: "bio-8-t01-q18",
    question: "Ko‘zning yorug‘likni sezuvchi ichki qavati nima deb ataladi?",
    options: ["Oqsil parda", "Tomirli parda", "To‘r parda (retina)", "Shox parda"],
    correctIndex: 2,
    topic: "Ko‘rish analizatori",
    explanation: "To‘r pardada yorug‘likni qabul qiluvchi tayoqcha va kolbacha retseptor hujayralari joylashgan.",
  },
  {
    id: "bio-8-t01-q19",
    question: "Tovush tebranishlarini ichki quloqqa uzatuvchi eshitish suyakchalari qaysilar?",
    options: [
      "Bolg‘acha, sandoncha, uzangi",
      "Chanoq, son, boldir",
      "O‘mrov, kurak, to‘sh",
      "Peshona, tepa, chakka",
    ],
    correctIndex: 0,
    topic: "Eshitish va muvozanat analizatorlari",
    explanation: "O‘rta quloqdagi bolg‘acha, sandoncha va uzangi suyakchalari tovush tebranishlarini kuchaytirib uzatadi.",
  },
  {
    id: "bio-8-t01-q20",
    question: "Qondagi qand (glyukoza) miqdorini pasaytiruvchi gormon qaysi?",
    options: ["Adrenalin", "Tiroksin", "Insulin", "Somatotropin"],
    correctIndex: 2,
    topic: "Ichki sekretsiya bezlari (endokrin tizim)",
    explanation: "Oshqozon osti bezi ishlab chiqaradigan insulin gormoni qondagi glyukoza miqdorini kamaytiradi.",
  },
];

const topics = GRADE_CURRICULUM_TOPICS[8];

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

export const biologyGrade8: BiologyGradeData = {
  ...BIOLOGY_GRADES_META[8],
  tests,
};