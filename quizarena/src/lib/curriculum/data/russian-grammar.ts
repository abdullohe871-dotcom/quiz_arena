import type { GrammarLesson } from "../types";

export const RUSSIAN_GRAMMAR_LESSONS: GrammarLesson[] = [
  {
    id: "ru-a-noun",
    groupCode: "A",
    slug: "imya-sushchestvitelnoe",
    titleRu: "Имя существительное",
    titleUz: "Ot (Имя существительное)",
    explanationRu:
      "Имя существительное обозначает предмет, лицо, явление или понятие и отвечает на вопросы кто? что?",
    explanationUz:
      "Ot shaxs, narsa, hodisa yoki tushunchani bildiradi va «кто?» (kim?) hamda «что?» (nima?) savollariga javob beradi.",
    rules: [
      "Ot jinsga (мужской, женский, средний), songa (birlik/ko‘plik) va kelishikka (6 ta падеж) ega.",
      "Odam va hayvonlar «кто?», jonsiz narsalar «что?» savoliga javob beradi.",
    ],
    examples: [
      {
        ru: "Учитель объясняет правило.",
        uz: "O‘qituvchi qoidani tushuntiryapti.",
      },
      {
        ru: "На окне стоит цветок.",
        uz: "Derazada gul turibdi.",
      },
    ],
    commonMistakes: [
      "Rus tilida o‘zbek tilidan farqli o‘laroq har bir otning jinsi (род) bor.",
    ],
    quiz: [
      {
        id: "ru-a-n1",
        question: "На какие вопросы отвечает имя существительное?",
        options: ["какой? какая?", "кто? что?", "что делать?", "как? где?"],
        correctIndex: 1,
        explanation: "Существительное отвечает на вопросы кто? что?.",
      },
    ],
  },
  {
    id: "ru-a-adj",
    groupCode: "A",
    slug: "imya-prilagatelnoe",
    titleRu: "Имя прилагательное",
    titleUz: "Sifat (Имя прилагательное)",
    explanationRu:
      "Имя прилагательное обозначает признак предмета и отвечает на вопросы какой? какая? какое? какие? чей?",
    explanationUz:
      "Sifat narsaning belgisini bildiradi va «какой? какая? какое? какие?» (qanday? qaysi?) savollariga javob beradi.",
    rules: [
      "Sifat o‘zi bog‘langan ot bilan jins, son va kelishikda moslashadi.",
      "Masalan: новый дом (м.р.), новая книга (ж.р.), новое слово (ср.р.), новые книги (мн.ч.).",
    ],
    examples: [
      {
        ru: "Это интересный урок.",
        uz: "Bu qiziqarli dars.",
      },
      {
        ru: "Мы читаем новую книгу.",
        uz: "Biz yangi kitob o‘qiyapmiz.",
      },
    ],
    commonMistakes: [
      "Otning jinsiga qarab sifat qo‘shimchasini o‘zgartirmaslik (masalan: новый книга ❌ -> новая книга ✅).",
    ],
    quiz: [
      {
        id: "ru-a-adj1",
        question: "Выберите правильное согласование: ___ школа",
        options: ["большой", "большая", "большое", "большие"],
        correctIndex: 1,
        explanation: "«Школа» — женский род, поэтому правильно: большая школа.",
      },
    ],
  },
  {
    id: "ru-a-num",
    groupCode: "A",
    slug: "imya-chislitelnoe",
    titleRu: "Имя числительное",
    titleUz: "Son (Имя числительное)",
    explanationRu:
      "Имя числительное обозначает количество или порядок предметов при счёте и отвечает на вопросы сколько? который?",
    explanationUz:
      "Son narsaning miqdori yoki tartibini bildiradi va «сколько?» (qancha?), «который?» (nechanchi?) savollariga javob beradi.",
    rules: [
      "Miqdor sonlar (количественные): один, два, пять, сто.",
      "Tartib sonlar (порядковые): первый, второй, пятый.",
    ],
    examples: [
      {
        ru: "У меня три тетради.",
        uz: "Menda uchta daftar bor.",
      },
      {
        ru: "Сегодня первый день недели.",
        uz: "Bugun haftaning birinchi kuni.",
      },
    ],
    commonMistakes: [
      "«два, три, четыре» dan keyin birlik родительный (два стола), «пять» dan keyin ko‘plik родительный (пять столов) keladi.",
    ],
    quiz: [
      {
        id: "ru-a-num1",
        question: "Выберите правильную форму: пять ___",
        options: ["книга", "книги", "книг", "книгу"],
        correctIndex: 2,
        explanation:
          "После числительного «пять» используется родительный падеж множественного числа: пять книг.",
      },
    ],
  },
  {
    id: "ru-a-pron",
    groupCode: "A",
    slug: "mestoimenie",
    titleRu: "Местоимение",
    titleUz: "Olmosh (Местоимение)",
    explanationRu:
      "Местоимение указывает на предметы, признаки или количество, не называя их прямо (я, ты, он, она, мой, этот).",
    explanationUz:
      "Olmosh narsa, belgi yoki miqdorni nomini aytmasdan ko‘rsatadi: я, ты, он, она, мы, вы, они, мой, этот.",
    rules: [
      "Kishilik olmoshlari: я, ты, он, она, оно, мы, вы, они.",
      "Egalik olmoshlari: мой, твой, его, её, наш, ваш, их.",
    ],
    examples: [
      {
        ru: "Она учится в девятом классе.",
        uz: "U to‘qqizinchi sinfda o‘qiydi.",
      },
      {
        ru: "Это наш проект.",
        uz: "Bu bizning loyihamiz.",
      },
    ],
    commonMistakes: [
      "«Его», «её», «их» egalik olmoshlari kelishik va jins bo‘yicha o‘zgarmaydi.",
    ],
    quiz: [
      {
        id: "ru-a-p1",
        question: "Какое местоимение НЕ изменяется по родам и падежам?",
        options: ["мой", "твой", "её", "наш"],
        correctIndex: 2,
        explanation: "Притяжательные местоимения «его, её, их» не изменяются.",
      },
    ],
  },
  {
    id: "ru-a-verb",
    groupCode: "A",
    slug: "glagol",
    titleRu: "Глагол",
    titleUz: "Fe'l (Глагол)",
    explanationRu:
      "Глагол обозначает действие или состояние и отвечает на вопросы что делать? что сделать?",
    explanationUz:
      "Fe’l harakat yoki holatni bildiradi va «что делать?» (nima qilmoq?), «что сделать?» savollariga javob beradi.",
    rules: [
      "Fe’llarda 3 ta zamon bor: hozirgi (настоящее), o‘tgan (прошедшее), kelasi (будущее).",
      "Infinitiv shakli odatda -ть, -ти yoki -чь bilan tugaydi.",
    ],
    examples: [
      {
        ru: "Мы изучаем физику.",
        uz: "Biz fizika o‘rganayapmiz.",
      },
      {
        ru: "Он уже решил задачу.",
        uz: "U masalani allaqachon yechdi.",
      },
    ],
    commonMistakes: [
      "O‘tgan zamonda fe’l shaxsga emas, jins va songa qarab o‘zgaradi: читал, читала, читали.",
    ],
    quiz: [
      {
        id: "ru-a-v1",
        question: "Какой глагол стоит в форме прошедшего времени?",
        options: ["читаю", "прочитает", "читала", "читать"],
        correctIndex: 2,
        explanation: "Суффикс -л- указывает на прошедшее время: читала.",
      },
    ],
  },
  {
    id: "ru-a-adv",
    groupCode: "A",
    slug: "narechie",
    titleRu: "Наречие",
    titleUz: "Ravish (Наречие)",
    explanationRu:
      "Наречие — неизменяемая часть речи, которая обозначает признак действия и отвечает на вопросы как? где? когда? куда?",
    explanationUz:
      "Ravish o‘zgarmaydigan so‘z turkumi bo‘lib, harakatning belgisini bildiradi: как? (qanday?), где? (qayerda?), когда? (qachon?).",
    rules: [
      "Ravishlar jins, son va kelishik bo‘yicha o‘zgarmaydi.",
      "Ko‘p ravishlar -о / -е bilan tugaydi: быстро, хорошо, красиво.",
    ],
    examples: [
      {
        ru: "Он говорит по-русски свободно.",
        uz: "U rus tilida erkin gapiradi.",
      },
      {
        ru: "Вчера шёл дождь.",
        uz: "Kecha yomg‘ir yog‘di.",
      },
    ],
    commonMistakes: [
      "Sifat va ravishni adashtirish: «быстрая машина» (sifat) vs «едет быстро» (ravish).",
    ],
    quiz: [
      {
        id: "ru-a-adv1",
        question: "Найдите наречие в предложении: Ученик внимательно слушал учителя.",
        options: ["ученик", "внимательно", "слушал", "учителя"],
        correctIndex: 1,
        explanation:
          "«Внимательно» отвечает на вопрос «как?» и обозначает признак действия.",
      },
    ],
  },
  {
    id: "ru-a-prep",
    groupCode: "A",
    slug: "predlog",
    titleRu: "Предлог",
    titleUz: "Ko‘makchi / Predlog (Предлог)",
    explanationRu:
      "Предлог — служебная часть речи, выражающая связь слов в словосочетании и предложении (в, на, из, без, для, к, по, с, о).",
    explanationUz:
      "Predlog so‘zlarni bir-biriga bog‘laydigan yordamchi so‘z turkumi. O‘zbek tilida bular odatda qo‘shimcha yoki ko‘makchi bo‘lib keladi.",
    rules: [
      "Har bir predlog o‘zidan keyin ma’lum kelishikni talab qiladi.",
      "Masalan: без -> родительный, к -> дательный, о -> предложный.",
    ],
    examples: [
      {
        ru: "Книга на столе.",
        uz: "Kitob stol ustida.",
      },
      {
        ru: "Подарок для друга.",
        uz: "Do‘st uchun sovg‘a.",
      },
    ],
    commonMistakes: [
      "Predlogni otdan qo‘shib yozish xato — predlog har doim alohida yoziladi.",
    ],
    quiz: [
      {
        id: "ru-a-pr1",
        question: "Как пишутся предлоги с существительными?",
        options: ["Слитно", "Через дефис", "Раздельно", "Зависит от рода"],
        correctIndex: 2,
        explanation:
          "Предлоги всегда пишутся раздельно со следующими словами.",
      },
    ],
  },
  {
    id: "ru-a-conj",
    groupCode: "A",
    slug: "soyuz",
    titleRu: "Союз",
    titleUz: "Bog‘lovchi (Союз)",
    explanationRu:
      "Союз связывает однородные члены предложения или части сложного предложения (и, а, но, или, потому что, если, чтобы).",
    explanationUz:
      "Bog‘lovchi gapning uyushiq bo‘laklarini yoki qo‘shma gap qismlarini bog‘laydi: и (va), но (lekin), потому что (chunki), если (agar).",
    rules: [
      "«А» va «но» dan oldin har doim vergul qo‘yiladi.",
      "Ergashtiruvchi bog‘lovchilar (что, потому что, когда, если) oldidan ham vergul qo‘yiladi.",
    ],
    examples: [
      {
        ru: "Я учусь, потому что хочу знать больше.",
        uz: "Ko‘proq bilishni xohlaganim uchun o‘qiyapman.",
      },
    ],
    commonMistakes: [
      "«Потому что» va «но» oldidan vergulni tushirib qoldirish.",
    ],
    quiz: [
      {
        id: "ru-a-c1",
        question: "Перед каким союзом в сложном предложении ставится запятая?",
        options: [
          "только перед «или»",
          "перед «но» и «потому что»",
          "запятая никогда не ставится",
          "только в конце",
        ],
        correctIndex: 1,
        explanation: "Перед «но», «а» и «потому что» ставится запятая.",
      },
    ],
  },
  {
    id: "ru-a-part",
    groupCode: "A",
    slug: "chastitsa",
    titleRu: "Частица",
    titleUz: "Yuklama (Частица)",
    explanationRu:
      "Частица придаёт словам и предложениям дополнительные смысловые оттенки (не, ни, ли, бы, даже, только, же).",
    explanationUz:
      "Yuklama so‘z va gaplarga qo‘shimcha ma’no tusini beradi: inkor (не, ни), savol (ли), shart/istak (бы), ta’kid (даже, только).",
    rules: [
      "«бы», «ли», «же» yuklamalari odatda alohida yoziladi.",
      "«не» fe’llar bilan deyarli har doim alohida yoziladi (исключения: ненавижу, нездоровится).",
    ],
    examples: [
      {
        ru: "Я не знаю ответа.",
        uz: "Men javobni bilmayman.",
      },
      {
        ru: "Знаешь ли ты это правило?",
        uz: "Bu qoidani bilasanmi?",
      },
    ],
    commonMistakes: [
      "«не» ni fe’llarga qo‘shib yozish (незнаю ❌ -> не знаю ✅).",
    ],
    quiz: [
      {
        id: "ru-a-pt1",
        question: "Как обычно пишется частица «не» с глаголами?",
        options: ["Слитно", "Раздельно", "Через дефис", "В конце слова"],
        correctIndex: 1,
        explanation: "Частица «не» с глаголами почти всегда пишется раздельно.",
      },
    ],
  },
  {
    id: "ru-a-interj",
    groupCode: "A",
    slug: "mezhdometie",
    titleRu: "Междометие",
    titleUz: "Undov so‘z (Междометие)",
    explanationRu:
      "Междометие выражает чувства, эмоции и побуждение, но не называет их (ой, ах, ура, эй, спасибо, алло).",
    explanationUz:
      "Undov his-tuyg‘u, hayajon yoki chaqiriqni ifodalaydi: ой, ах, ура, эй, алло.",
    rules: [
      "Undovlar gapda vergul yoki undov belgisi (!) bilan ajratiladi.",
      "Masalan: Ура! Мы победили.",
    ],
    examples: [
      {
        ru: "Ура, наш класс выиграл!",
        uz: "Ura, bizning sinfimiz g‘olib bo‘ldi!",
      },
    ],
    commonMistakes: [
      "Undovdan keyin vergul yoki undov belgisini qo‘ymaslik.",
    ],
    quiz: [
      {
        id: "ru-a-i1",
        question: "Какое слово является междометием?",
        options: ["красивый", "ура", "быстро", "дом"],
        correctIndex: 1,
        explanation: "«Ура» выражает эмоцию радости — это междометие.",
      },
    ],
  },
  {
    id: "ru-c-nom",
    groupCode: "C",
    slug: "imenitelny-padezh",
    titleRu: "Именительный падеж",
    titleUz: "Bosh kelishik",
    explanationRu:
      "Именительный падеж отвечает на вопросы кто? что? и обозначает подлежащее. Всегда без предлогов.",
    explanationUz:
      "«Кто? что?» savollariga javob beradi, ega vazifasida keladi va predlogsiz ishlatiladi.",
    rules: ["Hech qachon predlog bilan kelmaydi."],
    examples: [
      {
        ru: "Студент решает задачу.",
        uz: "Talaba masalani yechyapti.",
      },
    ],
    commonMistakes: ["Predlog bilan ishlatish."],
    quiz: [
      {
        id: "ru-c-n1",
        question: "Какой падеж всегда употребляется без предлогов?",
        options: ["Именительный", "Родительный", "Дательный", "Предложный"],
        correctIndex: 0,
        explanation: "Именительный падеж всегда без предлогов.",
      },
    ],
  },
  {
    id: "ru-c-gen",
    groupCode: "C",
    slug: "roditelny-padezh",
    titleRu: "Родительный падеж",
    titleUz: "Qaratqich kelishigi",
    explanationRu:
      "Отвечает на вопросы кого? чего? Обозначает принадлежность, отсутствие (нет), количество; предлоги: из, от, у, без, для, до, после, около.",
    explanationUz:
      "«Кого? чего?» savollariga javob beradi. Yo‘qlik («нет»), egalik va miqdorni bildiradi.",
    rules: [
      "«Нет» dan keyin har doim родительный kelishigi ishlatiladi.",
      "г, к, х, ж, ч, ш, щ dan keyin -и yoziladi.",
    ],
    examples: [
      {
        ru: "У меня нет книги.",
        uz: "Menda kitob yo‘q.",
      },
      {
        ru: "Стакан воды.",
        uz: "Bir stakan suv.",
      },
    ],
    comparisons: [
      {
        wrong: "нет книгу",
        right: "нет книги",
        noteUz: "«нет» -> родительный падеж.",
      },
    ],
    commonMistakes: ["«нет» dan keyin винительный qo‘llash."],
    quiz: [
      {
        id: "ru-c-g1",
        question: "У меня нет ___ (ручка).",
        options: ["ручку", "ручки", "ручке", "ручкой"],
        correctIndex: 1,
        explanation: "После «нет» нужен родительный падеж: ручки.",
      },
    ],
  },
  {
    id: "ru-c-dat",
    groupCode: "C",
    slug: "datelny-padezh",
    titleRu: "Дательный падеж",
    titleUz: "Jo‘nalish kelishigi",
    explanationRu:
      "Отвечает на вопросы кому? чему? Обозначает адресат действия и возраст; предлоги: к, по.",
    explanationUz:
      "«Кому? чему?» savollariga javob beradi. Harakat yo‘nalgan shaxs va yoshni bildiradi.",
    rules: ["м.р./ср.р.: -у/-ю; ж.р.: -е/-и."],
    examples: [
      {
        ru: "Я дал книгу другу.",
        uz: "Men kitobni do‘stimga berdim.",
      },
    ],
    commonMistakes: ["«По» dan keyin -е qo‘yish (по городу ✅)."],
    quiz: [
      {
        id: "ru-c-d1",
        question: "Я позвонил ___ (мама).",
        options: ["маму", "мамы", "маме", "мамой"],
        correctIndex: 2,
        explanation: "Позвонить кому? — маме (дательный падеж).",
      },
    ],
  },
  {
    id: "ru-c-acc",
    groupCode: "C",
    slug: "vinitelny-padezh",
    titleRu: "Винительный падеж",
    titleUz: "Tushum kelishigi",
    explanationRu:
      "Отвечает на вопросы кого? что? Обозначает прямой объект и направление (куда?).",
    explanationUz:
      "«Кого? что?» savollariga javob beradi. To‘g‘ri to‘ldiruvchi va yo‘nalishni (куда?) bildiradi.",
    rules: ["Jonsiz м.р. o‘zgarmaydi; ж.р.: -а -> -у, -я -> -ю."],
    examples: [
      {
        ru: "Он идёт в библиотеку.",
        uz: "U kutubxonaga boryapti.",
      },
    ],
    commonMistakes: ["в школу (куда?) va в школе (где?) ni adashtirish."],
    quiz: [
      {
        id: "ru-c-a1",
        question: "Мы смотрим ___ (фильм).",
        options: ["фильма", "фильм", "фильме", "фильмом"],
        correctIndex: 1,
        explanation: "Неодушевлённое существительное м.р. не меняется.",
      },
    ],
  },
  {
    id: "ru-c-ins",
    groupCode: "C",
    slug: "tvoritelny-padezh",
    titleRu: "Творительный падеж",
    titleUz: "Vosita kelishigi",
    explanationRu:
      "Отвечает на вопросы кем? чем? Обозначает инструмент, совместность (с) и профессию после «стать/быть».",
    explanationUz:
      "«Кем? чем?» savollariga javob beradi. Qurol, birgalik («с») va kasbni bildiradi.",
    rules: ["м.р./ср.р.: -ом/-ем; ж.р.: -ой/-ей."],
    examples: [
      {
        ru: "Он хочет стать врачом.",
        uz: "U shifokor bo‘lishni xohlaydi.",
      },
    ],
    commonMistakes: ["«Стать» dan keyin bosh kelishik ishlatish."],
    quiz: [
      {
        id: "ru-c-i1",
        question: "Алишер хочет стать ___ (инженер).",
        options: ["инженер", "инженера", "инженером", "инженере"],
        correctIndex: 2,
        explanation: "После «стать» нужен творительный падеж: инженером.",
      },
    ],
  },
  {
    id: "ru-c-prep",
    groupCode: "C",
    slug: "predlozhny-padezh",
    titleRu: "Предложный падеж",
    titleUz: "O‘rin-payt kelishigi",
    explanationRu:
      "Отвечает на вопросы о ком? о чём? где? Употребляется только с предлогами (в, на, о, об, при).",
    explanationUz:
      "«О ком? о чём?» va «где?» savollariga javob beradi. Faqat predloglar bilan ishlatiladi.",
    rules: ["Odatda -е qo‘shiladi; -ий/-ие/-ия -> -ии."],
    examples: [
      {
        ru: "Мы живём в Ташкенте.",
        uz: "Biz Toshkentda yashaymiz.",
      },
    ],
    commonMistakes: [
      "в Ташкент (yo‘nalish) va в Ташкенте (joy) ni chalkashtirish.",
    ],
    quiz: [
      {
        id: "ru-c-p1",
        question: "Книга лежит на ___ (стол).",
        options: ["стол", "стола", "столе", "столом"],
        correctIndex: 2,
        explanation: "Вопрос «где?» требует предложного падежа: на столе.",
      },
    ],
  },
];