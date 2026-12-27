import type { BiologyGradeData, BiologyQuestion, BiologyTest } from "@/types/biology.ts";
import { BIOLOGY_GRADES_META, GRADE_CURRICULUM_TOPICS } from "./curriculum";

const TEST_1_QUESTIONS: BiologyQuestion[] = [
  {
    id: "bio-10-t01-q01",
    question: "Oqsil molekulasining polipeptid zanjiridagi aminokislotalar ketma-ketligi qaysi tuzilish darajasini belgilaydi?",
    options: ["Birlamchi tuzilish", "Ikkilamchi tuzilish", "Uchlamchi tuzilish", "To‘rtlamchi tuzilish"],
    correctIndex: 0,
    topic: "Oqsillarning strukturaviy darajalari va denaturatsiya",
    explanation: "Oqsilning birlamchi tuzilishi aminokislota qoldiqlarining peptid bog‘lari orqali chiziqli ketma-ketligidir.",
  },
  {
    id: "bio-10-t01-q02",
    question: "Yuqori harorat ta’sirida oqsilning tabiiy fazoviy tuzilishini yo‘qotishi nima deb ataladi?",
    options: ["Renaturatsiya", "Denaturatsiya", "Polymerizatsiya", "Transkripsiya"],
    correctIndex: 1,
    topic: "Oqsillarning strukturaviy darajalari va denaturatsiya",
    explanation: "Denaturatsiya vaqtida vodorod va boshqa kuchsiz bog‘lar uziladi, lekin peptid bog‘lar saqlanib qolishi mumkin.",
  },
  {
    id: "bio-10-t01-q03",
    question: "Fermentlarning kimyoviy tabiati asosan qanday moddadan iborat?",
    options: ["Polisaxarid", "Oqsil", "Lipid", "Mineral tuz"],
    correctIndex: 1,
    topic: "Fermentlar va biokataliz mexanizmi",
    explanation: "Fermentlar (biokatalizatorlar) biokimyoviy reaksiyalarning aktivlanish energiyasini kamaytiruvchi oqsillardir.",
  },
  {
    id: "bio-10-t01-q04",
    question: "DNK replikatsiyasi qaysi prinsip asosida amalga oshadi?",
    options: [
      "Tasodifiy birikish",
      "Yarim konservativ prinsip",
      "To‘liq parchalanish",
      "To‘g‘ridan-to‘g‘ri translyatsiya",
    ],
    correctIndex: 1,
    topic: "DNK replikatsiyasi va nuklein kislotalar tuzilishi",
    explanation: "Yangi hosil bo‘lgan har bir DNK qo‘sh spiralida bitta eski (ona) va bitta yangi sintezlangan zanjir bo‘ladi.",
  },
  {
    id: "bio-10-t01-q05",
    question: "Genetik kodda bitta aminokislota nechta ketma-ket nukleotid (triplet) bilan kodlanadi?",
    options: ["1 ta", "2 ta", "3 ta", "4 ta"],
    correctIndex: 2,
    topic: "RNK turlari va genetik kod xossalari",
    explanation: "4 xil nukleotidning 3 tadan kombinatsiyasi 64 ta kodonni hosil qiladi va 20 xil aminokislotani kodlashga yetadi.",
  },
  {
    id: "bio-10-t01-q06",
    question: "Aminokislotalarni ribosomaga tashib keltiruvchi RNK turi qaysi?",
    options: ["i-RNK (m-RNK)", "r-RNK", "t-RNK", "si-RNK"],
    correctIndex: 2,
    topic: "RNK turlari va genetik kod xossalari",
    explanation: "Transport RNK (t-RNK) antikodoni orqali i-RNK kodoniga mos keluvchi aminokislotani ribosomaga olib keladi.",
  },
  {
    id: "bio-10-t01-q07",
    question: "ATF energiyasi sarflanib, moddalarning konsentratsiya gradientiga qarshi membrana orqali o‘tishi qanday nomlanadi?",
    options: ["Diffuziya", "Osmos", "Faol transport", "Passiv filtratsiya"],
    correctIndex: 2,
    topic: "Hujayra membranasi va faol/passiv transport",
    explanation: "Faol transport (masalan, Na+/K+ nasosi) energiya sarflab moddalarni past konsentratsiyadan yuqoriga o‘tkazadi.",
  },
  {
    id: "bio-10-t01-q08",
    question: "Glikoliz jarayonida 1 molekula glyukozadan sof holda nechta ATF molekulasi hosil bo‘ladi?",
    options: ["2 ta", "18 ta", "36 ta", "38 ta"],
    correctIndex: 0,
    topic: "Hujayraviy nafas olish: glikoliz va Krebs sikli",
    explanation: "Sitoplazmada kechuvchi kislorodsiz parchalanish — glikolizda 1 molekula glyukoza 2 ta piruvat va 2 ta ATF beradi.",
  },
  {
    id: "bio-10-t01-q09",
    question: "Krebs sikli (limon kislota sikli) mitoxondriyaning qaysi qismida sodir bo‘ladi?",
    options: ["Tashqi membranada", "Matriksda", "Ribosomada", "Tilakoidda"],
    correctIndex: 1,
    topic: "Hujayraviy nafas olish: glikoliz va Krebs sikli",
    explanation: "Krebs sikli reaksiyalari mitoxondriyaning ichki suyuq muhiti — matriksda kechadi.",
  },
  {
    id: "bio-10-t01-q10",
    question: "Fotosintezning qorong‘ulik bosqichi (Kalvin sikli) xloroplastning qaysi qismida boradi?",
    options: ["Grana tilakoidlarida", "Stromada", "Tashqi qobiqda", "Vakuolada"],
    correctIndex: 1,
    topic: "Fotosintezning yorug‘lik va qorong‘ulik bosqichlari",
    explanation: "Yorug‘lik bosqichi tilakoidlarda, CO2 fiksatsiyasi (Kalvin sikli) esa xloroplast stromasida kechadi.",
  },
  {
    id: "bio-10-t01-q11",
    question: "Yorug‘lik energiyasisiz, anorganik moddalarning oksidlanish energiyasi hisobiga organik modda sintezlash nima deyiladi?",
    options: ["Fotosintez", "Xemosintez", "Glikoliz", "Bijg‘ish"],
    correctIndex: 1,
    topic: "Xemosintez va avtotrof oziqlanish",
    explanation: "Nitrifikatsiyalovchi va oltingugurt bakteriyalari xemosintez orqali organik modda hosil qiladi.",
  },
  {
    id: "bio-10-t01-q12",
    question: "Hujayra siklining qaysi davrida DNK molekulalari ikki baravar ortadi (replikatsiya)?",
    options: ["G1 davr", "S (sintetik) davr", "G2 davr", "Metafaza"],
    correctIndex: 1,
    topic: "Hujayra sikli, mitoz va uning boshqarilishi",
    explanation: "Interfazaning S davrida DNK replikatsiyasi ro‘y berib, xromosomalar ikki xromatidali holatga o‘tadi.",
  },
  {
    id: "bio-10-t01-q13",
    question: "Gomologik xromosomalar orasida gen qismlarining almashinuvi (krossingover) meyozning qaysi bosqichida yuz beradi?",
    options: ["Profaza I", "Metafaza I", "Anafaza II", "Telofaza I"],
    correctIndex: 0,
    topic: "Meyoz va krossingover ahamiyati",
    explanation: "Profaza I da konyugatsiya va krossingover sodir bo‘lib, kombinativ o‘zgaruvchanlikni ta’minlaydi.",
  },
  {
    id: "bio-10-t01-q14",
    question: "AaBb × aabb tahliliy chatishtirishda genlar mustaqil joylashgan bo‘lsa, avlodlar nisbati qanday bo‘ladi?",
    options: ["3:1", "9:3:3:1", "1:1:1:1", "1:2:1"],
    correctIndex: 2,
    topic: "Mendel qonuniyatlari va ehtimollar tahlili",
    explanation: "AaBb organizm 4 xil gametani teng nisbatda hosil qilgani uchun avlod 1:1:1:1 nisbatda ajraladi.",
  },
  {
    id: "bio-10-t01-q15",
    question: "Bir xromosomada joylashgan genlarning birgalikda irsiylanish qonunini kim kashf etgan?",
    options: ["G. Mendel", "T. Morgan", "L. Paster", "N. Vavilov"],
    correctIndex: 1,
    topic: "Birikkan irsiylanish va Morgan qonuni",
    explanation: "Tomas Morgan drozofila pashshasida tajribalar o‘tkazib, irsiyatning xromosoma nazariyasini yaratdi.",
  },
  {
    id: "bio-10-t01-q16",
    question: "Bir genning boshqa noallel gen ta’sirini bosib qo‘yishi nima deb ataladi?",
    options: ["Kodominantlik", "Epistaz", "Pleytropiya", "Polimeriya"],
    correctIndex: 1,
    topic: "Noallel genlarning o‘zaro ta’siri",
    explanation: "Epistazda bitta lokusdagi gen boshqa lokusdagi genning fenotipik namoyon bo‘lishini to‘sadi.",
  },
  {
    id: "bio-10-t01-q17",
    question: "DNK molekulasini ma’lum nukleotid ketma-ketligidan kesuvchi 'molekulyar qaychi' fermentlari qaysilar?",
    options: ["Ligazalar", "Restriktazalar", "Amilazalar", "Pepsinlar"],
    correctIndex: 1,
    topic: "Gen muhandisligi va molekulyar biotexnologiya",
    explanation: "Restriktazalar (restriksiya endonukleazalari) DNKni aniq saytlardan kesib, gen muhandisligida qo‘llaniladi.",
  },
  {
    id: "bio-10-t01-q18",
    question: "O‘simliklarning birinchi avlod duragaylarida ota-onaga nisbatan kuchliroq o‘sish va hosildorlik hodisasi nima?",
    options: ["Inbriding", "Geterozis", "Poliploidiya", "Degeneratsiya"],
    correctIndex: 1,
    topic: "O‘simliklar va hayvonlar seleksiyasi",
    explanation: "Geterozis (duragay kuchi) F1 avlodda dominant genlarning qulay birikishi hisobiga yuzaga keladi.",
  },
  {
    id: "bio-10-t01-q19",
    question: "Bir xil xromosomalar to‘plamining karra ortishi bilan bog‘liq genom mutatsiyasi nima deyiladi?",
    options: ["Delesiya", "Poliploidiya", "Duplikatsiya", "Inversiya"],
    correctIndex: 1,
    topic: "Mutatsiyalar tasnifi va mutagen omillar",
    explanation: "Poliploidiya o‘simliklar seleksiyasida yirik mevali va serhosil navlar yaratishda keng qo‘llaniladi.",
  },
  {
    id: "bio-10-t01-q20",
    question: "Bakteriyalarda asosiy xromosomadan tashqari uchraydigan halqasimon DNK bo‘lagi nima deb ataladi?",
    options: ["Plazmida", "Ribosoma", "Kapsula", "Mezosoma"],
    correctIndex: 0,
    topic: "Gen muhandisligi va molekulyar biotexnologiya",
    explanation: "Plazmidalar gen muhandisligida begona genlarni hujayraga kiritish uchun vektor sifatida ishlatiladi.",
  },
];

const topics = GRADE_CURRICULUM_TOPICS[10];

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

export const biologyGrade10: BiologyGradeData = {
  ...BIOLOGY_GRADES_META[10],
  tests,
};