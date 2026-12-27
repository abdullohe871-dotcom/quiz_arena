import type { BiologyGradeData, BiologyQuestion, BiologyTest } from "@/types/biology.ts";
import { BIOLOGY_GRADES_META, GRADE_CURRICULUM_TOPICS } from "./curriculum";

const TEST_1_QUESTIONS: BiologyQuestion[] = [
  {
    id: "bio-11-t01-q01",
    question: "Ch. Darvin ta’limotiga ko‘ra evolyutsiyaning asosiy harakatlantiruvchi kuchi nima?",
    options: [
      "Organlarning mashq qilinishi",
      "Tabiiy tanlanish",
      "To‘g‘ridan-to‘g‘ri maqsadli o‘zgarish",
      "Hayot kuchi",
    ],
    correctIndex: 1,
    topic: "Ch. Darvin evolyutsion ta’limoti",
    explanation: "Darvin irsiy o‘zgaruvchanlik, yashash uchun kurash va tabiiy tanlanishni evolyutsiyaning asosiy omillari sifatida ko‘rsatgan.",
  },
  {
    id: "bio-11-t01-q02",
    question: "Sintetik evolyutsiya nazariyasiga ko‘ra evolyutsiyaning elementar birligi nima?",
    options: ["Individual organizm", "Populyatsiya", "Hujayra", "Biosfera"],
    correctIndex: 1,
    topic: "Populyatsiya — evolyutsiyaning elementar birligi",
    explanation: "Genetik tuzilishning o‘zgarishi alohida organizmda emas, balki populyatsiya genofondida kechadi.",
  },
  {
    id: "bio-11-t01-q03",
    question: "Populyatsiyada allellar chastotasining tasodifiy ravishda o‘zgarishi nima deb ataladi?",
    options: ["Genlar dreyfi", "Aromorfoz", "Konvergensiya", "Mimikriya"],
    correctIndex: 0,
    topic: "Mutatsion jarayon va genlar dreyfi",
    explanation: "Genlar dreyfi ayniqsa kichik sonli populyatsiyalarda kuchli namoyon bo‘ladi.",
  },
  {
    id: "bio-11-t01-q04",
    question: "O‘zgarmas muhit sharoitida belgining o‘rtacha qiymatini saqlab qoluvchi tanlanish shakli qaysi?",
    options: [
      "Harakatlantiruvchi tanlanish",
      "Barqarorlashtiruvchi tanlanish",
      "Dizruptiv (ajratuvchi) tanlanish",
      "Sun’iy tanlanish",
    ],
    correctIndex: 1,
    topic: "Tabiiy tanlanish shakllari",
    explanation: "Barqarorlashtiruvchi tanlanish o‘rtacha fenotipni saqlab, chetki o‘zgarishlarni chetlatadi.",
  },
  {
    id: "bio-11-t01-q05",
    question: "Zaharli bo‘lmagan organizmning zaharli turga tashqi jihatdan o‘xshab ketishi qanday moslanishdir?",
    options: ["Mimikriya", "Maskirovka", "Ogohlantiruvchi rang", "Degeneratsiya"],
    correctIndex: 0,
    topic: "Moslanishlar (adaptatsiya) va ularning turlari",
    explanation: "Mimikriya yirtqichlardan himoyalanish uchun himoyasiz turning xavfli turga taqlid qilishidir.",
  },
  {
    id: "bio-11-t01-q06",
    question: "Geografik to‘siqlar tufayli populyatsiyalarning ajralishi natijasida yuz beradigan tur hosil bo‘lish qaysi?",
    options: ["Simpatrik", "Allopatrik", "Sun’iy", "Poliploid"],
    correctIndex: 1,
    topic: "Tur mezonlari va tur hosil bo‘lish usullari",
    explanation: "Allopatrik tur hosil bo‘lishda tog‘, daryo yoki cho‘l kabi geografik to‘siqlar genlar almashinuvini to‘xtatadi.",
  },
  {
    id: "bio-11-t01-q07",
    question: "Kelib chiqishi bir xil, lekin vazifasi har xil bo‘lgan organlar (masalan, odam qo‘li va ko‘rshapalak qanoti) nima deyiladi?",
    options: ["Analog organlar", "Gomolog organlar", "Rudimentlar", "Atavizmlar"],
    correctIndex: 1,
    topic: "Makroevolyutsiya dalillari va yo‘nalishlari",
    explanation: "Gomolog organlar divergensiya natijasida umumiy ajdoddan kelib chiqqanligini isbotlaydi.",
  },
  {
    id: "bio-11-t01-q08",
    question: "Tuzilish darajasini tubdan yuksaltiruvchi yirik evolyutsion o‘zgarish nima deb ataladi?",
    options: ["Idioadaptatsiya", "Aromorfoz", "Umumiy degeneratsiya", "Modifikatsiya"],
    correctIndex: 1,
    topic: "Aromorfoz, idioadaptatsiya va umumiy degeneratsiya",
    explanation: "Aromorfozga misol sifatida issiqqonlilik, to‘rt kamerali yurak va gulning paydo bo‘lishini keltirish mumkin.",
  },
  {
    id: "bio-11-t01-q09",
    question: "Parazit hayot tarziga o‘tish natijasida ba’zi organlarning soddalashuvi qanday yo‘nalishdir?",
    options: ["Aromorfoz", "Umumiy degeneratsiya", "Biologik progress", "Konvergensiya"],
    correctIndex: 1,
    topic: "Aromorfoz, idioadaptatsiya va umumiy degeneratsiya",
    explanation: "Masalan, qoramol tasmasimon chuvalchangida hazm tizimi yo‘qolishi umumiy degeneratsiyaga misoldir.",
  },
  {
    id: "bio-11-t01-q10",
    question: "Odam evolyutsiyasida qaysi omillar biologik omillar bilan birga hal qiluvchi rol o‘ynagan?",
    options: ["Geografik omillar", "Ijtimoiy omillar (mehnat, nutq, tafakkur)", "Magnit bo‘ronlari", "Suv bosimi"],
    correctIndex: 1,
    topic: "Odam evolyutsiyasi (antropogenez)",
    explanation: "Antropogenezda mehnat faoliyati, jamoa bo‘lib yashash, nutq va tafakkur asosiy ijtimoiy omillardir.",
  },
  {
    id: "bio-11-t01-q11",
    question: "Ekologik omillardan qaysi biri abiotik omillar guruhiga kiradi?",
    options: ["Raqobat", "Yorug‘lik va harorat", "Parazitizm", "Inson faoliyati"],
    correctIndex: 1,
    topic: "Abiotik va biotik ekologik omillar",
    explanation: "Abiotik omillar jonsiz tabiat sharoitlari: yorug‘lik, harorat, namlik, bosim va tuproq tarkibidir.",
  },
  {
    id: "bio-11-t01-q12",
    question: "Ekotizimda quyosh energiyasidan foydalanib organik modda sintezlovchi organizmlar qanday ataladi?",
    options: ["Konsumentlar", "Redutsentlar", "Produtsentlar", "Saprotroflar"],
    correctIndex: 2,
    topic: "Biotsenoz va oziq zanjirlari",
    explanation: "Produtsentlar (yashil o‘simliklar va fotosintezlovchi bakteriyalar) oziq zanjirining birinchi bo‘g‘inini tashkil qiladi.",
  },
  {
    id: "bio-11-t01-q13",
    question: "Lindeman qoidasiga ko‘ra, bir trofik darajadan keyingisiga taxminan necha foiz energiya o‘tadi?",
    options: ["1%", "10%", "50%", "90%"],
    correctIndex: 1,
    topic: "Ekotizimlarda energiya oqimi va ekologik piramida",
    explanation: "O‘rtacha 90% energiya issiqlik va hayot faoliyati sarfiga ketib, keyingi darajaga atigi ~10% o‘tadi.",
  },
  {
    id: "bio-11-t01-q14",
    question: "Bakteriya va zamburug‘lar oziq zanjirida asosan qaysi vazifani bajaradi?",
    options: ["Produtsent", "Birlamchi konsument", "Redutsent", "Ikkilamchi konsument"],
    correctIndex: 2,
    topic: "Biotsenoz va oziq zanjirlari",
    explanation: "Redutsentlar nobud bo‘lgan organik qoldiqlarni mineral moddalargacha parchalab tabiatga qaytaradi.",
  },
  {
    id: "bio-11-t01-q15",
    question: "Vaqt o‘tishi bilan bir biotsenozning boshqasi bilan qonuniy almashinuvi nima deb ataladi?",
    options: ["Suksessiya", "Konvergensiya", "Sirkadiya", "Evolyutsiya"],
    correctIndex: 0,
    topic: "Ekologik suksessiya va agrotizimlar",
    explanation: "Masalan, yong‘indan keyingi yaylovning butazor va o‘rmonga aylanishi ikkilamchi suksessiyadir.",
  },
  {
    id: "bio-11-t01-q16",
    question: "Biosfera haqidagi yaxlit ta’limotni qaysi olim yaratgan?",
    options: ["V.I. Vernadskiy", "A. Oparin", "K. Linney", "E. Gekkel"],
    correctIndex: 0,
    topic: "Biosfera haqida V.I. Vernadskiy ta’limoti",
    explanation: "V.I. Vernadskiy tirik moddaning geologik rolini ochib berib, biosfera va noosfera tushunchalarini asosladi.",
  },
  {
    id: "bio-11-t01-q17",
    question: "Havodagi erkin azotni o‘simliklar o‘zlashtira oladigan shaklga aylantiruvchi organizmlar qaysilar?",
    options: ["Tugunak bakteriyalar", "Lishayniklar", "Yashil o‘tlar", "Viruslar"],
    correctIndex: 0,
    topic: "Tabiatda moddalar aylanishi (uglerod, azot)",
    explanation: "Dukkakli o‘simliklar ildizidagi tugunak bakteriyalar atmosfera azotini fiksatsiya qiladi.",
  },
  {
    id: "bio-11-t01-q18",
    question: "Ozon qatlamining yemirilishiga asosiy sabab bo‘luvchi moddalar qaysilar?",
    options: ["Suv bug‘i", "Xlorftoruglerodlar (freonlar)", "Kislorod", "Inert gazlar"],
    correctIndex: 1,
    topic: "Global ekologik muammolar va iqlim o‘zgarishi",
    explanation: "Freonlar stratosferada ozon molekulalarini parchalab, ultrabinafsha nurlar oqimini kuchaytiradi.",
  },
  {
    id: "bio-11-t01-q19",
    question: "Kamayib ketayotgan va yo‘qolib ketish xavfi ostidagi turlarni ro‘yxatga oluvchi hujjat qaysi?",
    options: ["Yashil kitob", "Qizil kitob", "O‘simliklar atlasi", "Geografik xarita"],
    correctIndex: 1,
    topic: "O‘zbekistonda bioxilma-xillik va Qizil kitob",
    explanation: "O‘zbekiston Respublikasi Qizil kitobi noyob o‘simlik va hayvon turlarini muhofaza qilishga xizmat qiladi.",
  },
  {
    id: "bio-11-t01-q20",
    question: "Ekosistemalarda 'issiqxona effekti' kuchayishining asosiy sababi qaysi gaz miqdorining ortishidir?",
    options: ["Kislorod", "Azot", "Karbonat angidrid (CO2)", "Geliy"],
    correctIndex: 2,
    topic: "Global ekologik muammolar va iqlim o‘zgarishi",
    explanation: "CO2 va metan kabi issiqxona gazlari Yer yuzidan qaytuvchi issiqlik nurlanishini ushlab qoladi.",
  },
];

const topics = GRADE_CURRICULUM_TOPICS[11];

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

export const biologyGrade11: BiologyGradeData = {
  ...BIOLOGY_GRADES_META[11],
  tests,
};