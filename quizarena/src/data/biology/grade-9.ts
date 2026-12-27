import type { BiologyGradeData, BiologyQuestion, BiologyTest } from "@/types/biology.ts";
import { BIOLOGY_GRADES_META, GRADE_CURRICULUM_TOPICS } from "./curriculum";

const TEST_1_QUESTIONS: BiologyQuestion[] = [
  {
    id: "bio-9-t01-q01",
    question: "Hujayra nazariyasining asoschilari qaysi olimlar hisoblanadi?",
    options: [
      "Ch. Darvin va J. Lamark",
      "T. Shvann va M. Shleyden",
      "G. Mendel va T. Morgan",
      "I. Pavlov va I. Mechnikov",
    ],
    correctIndex: 1,
    topic: "Hujayra nazariyasi va hujayra shakllari",
    explanation: "1838–1839-yillarda M. Shleyden va T. Shvann barcha tirik organizmlar hujayradan tuzilganini asoslab berdi.",
  },
  {
    id: "bio-9-t01-q02",
    question: "Hujayra tarkibida eng ko‘p uchraydigan anorganik modda qaysi?",
    options: ["Mineral tuzlar", "Suv", "Kislorod gazi", "Kremniy oksidi"],
    correctIndex: 1,
    topic: "Hujayraning anorganik moddalari: suv va mineral tuzlar",
    explanation: "Suv hujayra massasining o‘rtacha 70–80 foizini tashkil etib, universal erituvchi vazifasini bajaradi.",
  },
  {
    id: "bio-9-t01-q03",
    question: "Qaysi modda oqsillarning monomeri hisoblanadi?",
    options: ["Glyukoza", "Aminokislota", "Nukleotid", "Glitserin"],
    correctIndex: 1,
    topic: "Oqsillar tuzilishi va funksiyalari",
    explanation: "Oqsillar peptid bog‘lar bilan birikkan aminokislota qoldiqlaridan tashkil topgan biopolimerlardir.",
  },
  {
    id: "bio-9-t01-q04",
    question: "DNK molekulasida adenin (A) nukleotidiga komplementar nukleotid qaysi?",
    options: ["Guanin (G)", "Sitozin (S)", "Timin (T)", "Uratsil (U)"],
    correctIndex: 2,
    topic: "Nuklein kislotalar: DNK va RNK",
    explanation: "Chargaff qoidasiga ko‘ra, DNK qo‘sh spiralida adenin har doim timin bilan ikkita vodorod bog‘ orqali juftlashadi.",
  },
  {
    id: "bio-9-t01-q05",
    question: "RNK tarkibida timin o‘rniga qaysi azot asos uchraydi?",
    options: ["Adenin", "Guanin", "Sitozin", "Uratsil"],
    correctIndex: 3,
    topic: "Nuklein kislotalar: DNK va RNK",
    explanation: "RNK molekulasi bitta zanjirli bo‘lib, unda timin o‘rnida uratsil (U) bo‘ladi.",
  },
  {
    id: "bio-9-t01-q06",
    question: "Plazmatik membrananing asosini qaysi moddalar qo‘sh qavati tashkil etadi?",
    options: ["Kraxmal", "Fosfolipidlar", "Sellyuloza", "Glikogen"],
    correctIndex: 1,
    topic: "Plazmatik membrana va moddalar transporti",
    explanation: "Plazmatik membrana suyuq-mozaik modeliga ko‘ra fosfolipidlar qo‘sh qavati va oqsillardan tuzilgan.",
  },
  {
    id: "bio-9-t01-q07",
    question: "Hujayraning 'energetik stansiyasi' deb ataladigan organoid qaysi?",
    options: ["Ribosoma", "Golji majmuasi", "Mitoxondriya", "Lizosoma"],
    correctIndex: 2,
    topic: "Sitoplazma va membranali organoidlar",
    explanation: "Mitoxondriyalarda organik moddalar oksidlanib, hujayra uchun ATF energiyasi sintezlanadi.",
  },
  {
    id: "bio-9-t01-q08",
    question: "Oqsil sintezi bevosita qaysi membranasiz organoidda amalga oshadi?",
    options: ["Mitoxondriya", "Ribosoma", "Peroksisoma", "Vakuola"],
    correctIndex: 1,
    topic: "Membranasiz organoidlar va hujayra yadrosi",
    explanation: "Ribosomalar i-RNK matritsasi asosida aminokislotalardan oqsil zanjirini yig‘adi.",
  },
  {
    id: "bio-9-t01-q09",
    question: "Qaysi hujayra organoidi faqat o‘simliklarda uchrab, fotosintezni amalga oshiradi?",
    options: ["Xloroplast", "Sentrosoma", "Lizosoma", "Endoplazmatik to‘r"],
    correctIndex: 0,
    topic: "Sitoplazma va membranali organoidlar",
    explanation: "Xloroplastlar tarkibidagi xlorofill yorug‘lik energiyasini yutib, organik modda hosil qiladi.",
  },
  {
    id: "bio-9-t01-q10",
    question: "Shakllangan yadroga ega bo‘lmagan organizmlar qanday nomlanadi?",
    options: ["Eukariotlar", "Prokariotlar", "Zamburug‘lar", "Hayvonlar"],
    correctIndex: 1,
    topic: "Prokariot va eukariot hujayralarni taqqoslash",
    explanation: "Prokariotlarga bakteriyalar va sianobakteriyalar kirib, ularning DNKsi sitoplazmada erkin joylashadi.",
  },
  {
    id: "bio-9-t01-q11",
    question: "Hujayrada universal energiya manbayi vazifasini bajaruvchi molekula qaysi?",
    options: ["DNK", "ATF", "Kraxmal", "Xolesterol"],
    correctIndex: 1,
    topic: "ATF va hujayradagi energiya almashinuvi",
    explanation: "Adenozintrifosfat (ATF) makroergik bog‘lari uzilganda hujayra jarayonlari uchun energiya ajratadi.",
  },
  {
    id: "bio-9-t01-q12",
    question: "Fotosintezning yorug‘lik bosqichida qaysi gaz ajralib chiqadi?",
    options: ["Azot", "Kislorod", "Karbonat angidrid", "Metan"],
    correctIndex: 1,
    topic: "Fotosintez jarayoni bosqichlari",
    explanation: "Suv molekulalarining fotolizi natijasida atmosferaga kislorod gazi ajralib chiqadi.",
  },
  {
    id: "bio-9-t01-q13",
    question: "DNK asosida i-RNK molekulasining sintezlanishi qanday ataladi?",
    options: ["Translyatsiya", "Transkripsiya", "Replikatsiya", "Denaturatsiya"],
    correctIndex: 1,
    topic: "Oqsil biosintezi: transkripsiya va translyatsiya",
    explanation: "Transkripsiya hujayra yadrosida RNK-polimeraza fermenti ishtirokida sodir bo‘ladi.",
  },
  {
    id: "bio-9-t01-q14",
    question: "Mitoz bo‘linishi natijasida bitta diploid (2n) hujayradan nechta va qanday hujayra hosil bo‘ladi?",
    options: [
      "4 ta gaploid (n) hujayra",
      "2 ta diploid (2n) hujayra",
      "2 ta gaploid (n) hujayra",
      "4 ta diploid (2n) hujayra",
    ],
    correctIndex: 1,
    topic: "Mitoz va hujayra sikli",
    explanation: "Mitoz natijasida ona hujayraga genetik jihatdan aynan o‘xshash 2 ta diploid hujayra hosil bo‘ladi.",
  },
  {
    id: "bio-9-t01-q15",
    question: "Meyoz bo‘linishining asosiy biologik ahamiyati nimada?",
    options: [
      "Tana hujayralarini ko‘paytirish",
      "Xromosomalar sonini ikki baravar kamaytirish va gameta hosil qilish",
      "Yaralarni bitkazish",
      "Oqsillarni parchalash",
    ],
    correctIndex: 1,
    topic: "Meyoz va jinsiy hujayralarning shakllanishi",
    explanation: "Meyoz tufayli gametalar gaploid to‘plamga ega bo‘ladi va urug‘lanishda tur xromosoma soni saqlanadi.",
  },
  {
    id: "bio-9-t01-q16",
    question: "Organizmning barcha genlari yig‘indisi nima deb ataladi?",
    options: ["Fenotip", "Genotip", "Kariotip", "Allellar"],
    correctIndex: 1,
    topic: "Genetikaning asosiy tushunchalari",
    explanation: "Genotip organizmning irsiy belgilari yig‘indisi bo‘lsa, fenotip ularning tashqi namoyon bo‘lishidir.",
  },
  {
    id: "bio-9-t01-q17",
    question: "Mendelning birinchi qonuni qanday nomlanadi?",
    options: [
      "Belgilarning ajralish qonuni",
      "Birinchi avlod duragaylarining bir xilligi qonuni",
      "Mustaqil irsiylanish qonuni",
      "Birikkan irsiylanish qonuni",
    ],
    correctIndex: 1,
    topic: "Mendelning 1- va 2-qonunlari",
    explanation: "Gomozigota dominant va retsessiv formalar chatishtirilganda F1 avlodi bir xil (Aa) bo‘ladi.",
  },
  {
    id: "bio-9-t01-q18",
    question: "Aa × Aa monoduragay chatishtirishda F2 avlodda fenotip bo‘yicha ajralish nisbati qanday bo‘ladi?",
    options: ["1:1", "3:1", "9:3:3:1", "1:2:1:2"],
    correctIndex: 1,
    topic: "Mendelning 1- va 2-qonunlari",
    explanation: "To‘liq dominantlikda genotip 1:2:1, fenotip bo‘yicha esa 3:1 nisbatda ajralish kuzatiladi.",
  },
  {
    id: "bio-9-t01-q19",
    question: "DNK yoki xromosomalar tuzilishining to‘satdan irsiy o‘zgarishi nima deb ataladi?",
    options: ["Modifikatsiya", "Mutatsiya", "Aromorfoz", "Adaptatsiya"],
    correctIndex: 1,
    topic: "O‘zgaruvchanlik turlari: modifikatsion va mutatsion",
    explanation: "Mutatsiyalar genotipni o‘zgartirib, nasldan naslga o‘tishi mumkin.",
  },
  {
    id: "bio-9-t01-q20",
    question: "Odamning normal tana (somatik) hujayrasida nechta xromosoma bo‘ladi?",
    options: ["23 ta", "46 ta", "48 ta", "44 ta"],
    correctIndex: 1,
    topic: "Odam genetikasi va irsiy kasalliklar",
    explanation: "Odam somatik hujayralarida 46 ta (23 juft) xromosoma mavjud: 44 ta autosoma va 2 ta jinsiy xromosoma.",
  },
];

const topics = GRADE_CURRICULUM_TOPICS[9];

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

export const biologyGrade9: BiologyGradeData = {
  ...BIOLOGY_GRADES_META[9],
  tests,
};