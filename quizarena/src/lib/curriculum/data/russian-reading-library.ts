import type { ReadingPassage } from "../types";

export const RUSSIAN_READING_LIBRARY: ReadingPassage[] = [
  {
    id: "rr-a1-001",
    titleRu: "Утро Алишера",
    level: "A1",
    genre: "story",
    textRu:
      "Меня зовут Алишер. Я ученик восьмого класса. Каждый день я просыпаюсь в семь часов утра. Сначала я делаю зарядку и умываюсь. Потом я завтракаю с семьёй. В восемь часов я иду в школу. Моя школа находится недалеко от дома, поэтому я хожу пешком. Сегодня у нас пять уроков: математика, русский язык, биология, история и физика. Больше всего мне нравится биология, потому что я хочу стать врачом.",
    translationUz:
      "Mening ismim Alisher. Men sakkizinchi sinf o‘quvchisiman. Har kuni ertalab soat yettida uyg‘onaman. Avval badantarbiya qilaman va yuvinaman. Keyin oilam bilan nonushta qilaman. Soat sakkizda maktabga boraman. Maktabim uydan uzoq emas, shuning uchun piyoda boraman. Bugun bizda beshta dars bor: matematika, rus tili, biologiya, tarix va fizika. Menga eng ko‘p biologiya yoqadi, chunki shifokor bo‘lishni xohlayman.",
    vocabulary: [
      { wordRu: "просыпаться", translationUz: "uyg‘onmoq" },
      { wordRu: "зарядка", translationUz: "badantarbiya" },
      { wordRu: "пешком", translationUz: "piyoda" },
      { wordRu: "врач", translationUz: "shifokor" },
    ],
    questions: [
      {
        id: "rr-a1-q1",
        question: "Во сколько просыпается Алишер?",
        options: ["В шесть", "В семь", "В восемь", "В девять"],
        correctIndex: 1,
        explanation: "Он просыпается в семь часов утра.",
      },
      {
        id: "rr-a1-q2",
        question: "Как Алишер добирается до школы?",
        options: ["На автобусе", "На метро", "Пешком", "На велосипеде"],
        correctIndex: 2,
        explanation: "Школа рядом с домом, он ходит пешком.",
      },
      {
        id: "rr-a1-q3",
        question: "Какой предмет больше всего нравится Алишеру?",
        options: ["История", "Физика", "Математика", "Биология"],
        correctIndex: 3,
        explanation: "Он хочет стать врачом, поэтому любит биологию.",
      },
    ],
  },
  {
    id: "rr-a2-001",
    titleRu: "В библиотеке",
    level: "A2",
    genre: "dialogue",
    textRu:
      "— Здравствуйте! Скажите, пожалуйста, есть ли у вас книга по истории Узбекистана для девятого класса?\n— Добрый день! Да, она стоит на второй полке справа. Вы хотите читать её здесь или взять домой?\n— Я бы хотел взять её домой на одну неделю, чтобы подготовиться к контрольной работе.\n— Хорошо, покажите ваш читательский билет. Не забудьте вернуть книгу до следующей пятницы.",
    translationUz:
      "— Assalomu alaykum! Ayting-chi, sizda to‘qqizinchi sinf uchun O‘zbekiston tarixi kitobi bormi?\n— Xayrli kun! Ha, u o‘ng tomondagi ikkinchi javonda turibdi. Uni shu yerda o‘qimoqchimisiz yoki uyga olmoqchimisiz?\n— Nazorat ishiga tayyorlanish uchun bir haftaga uyga olmoqchi edim.\n— Yaxshi, o‘quvchi guvohnomangizni ko‘rsating. Kitobni kelasi juma kunigacha qaytarishni unutmang.",
    vocabulary: [
      { wordRu: "полка", translationUz: "javon" },
      { wordRu: "контрольная работа", translationUz: "nazorat ishi" },
      { wordRu: "читательский билет", translationUz: "kutubxona guvohnomasi" },
    ],
    questions: [
      {
        id: "rr-a2-q1",
        question: "Зачем ученику нужна книга?",
        options: [
          "Для подарка",
          "Для контрольной работы",
          "Для путешествия",
          "Для друга",
        ],
        correctIndex: 1,
        explanation: "Он берёт её, чтобы подготовиться к контрольной работе.",
      },
      {
        id: "rr-a2-q2",
        question: "На какой срок ученик берёт книгу?",
        options: ["На один день", "На неделю", "На месяц", "На год"],
        correctIndex: 1,
        explanation: "Он просит книгу на одну неделю.",
      },
      {
        id: "rr-a2-q3",
        question: "Где стоит книга?",
        options: [
          "На столе",
          "На второй полке справа",
          "У входа",
          "В другом зале",
        ],
        correctIndex: 1,
        explanation: "Библиотекарь сказал: на второй полке справа.",
      },
    ],
  },
  {
    id: "rr-b1-001",
    titleRu: "Почему важно повторять материал?",
    level: "B1",
    genre: "article",
    textRu:
      "Многие ученики готовятся к экзаменам только в последний вечер. Однако психологи доказали, что человеческий мозг лучше запоминает информацию, если повторять её небольшими частями в течение нескольких дней. Этот метод называется интервальным повторением. Например, если выучить двадцать новых слов сегодня, повторить их завтра, а затем через три дня, большинство слов перейдёт в долговременную память.",
    translationUz:
      "Ko‘p o‘quvchilar imtihonlarga faqat oxirgi kechada tayyorlanishadi. Biroq psixologlar inson miyasi ma’lumotni bir necha kun davomida kichik qismlarga bo‘lib takrorlasa yaxshiroq eslab qolishini isbotlashgan. Bu usul intervalli takrorlash deyiladi. Masalan, bugun yigirmata yangi so‘z yodlab, ertaga va uch kundan keyin takrorlansa, ko‘pchilik so‘zlar uzoq muddatli xotiraga o‘tadi.",
    vocabulary: [
      { wordRu: "интервальное повторение", translationUz: "intervalli takrorlash" },
      { wordRu: "долговременная память", translationUz: "uzoq muddatli xotira" },
      { wordRu: "доказать", translationUz: "isbotlamoq" },
    ],
    questions: [
      {
        id: "rr-b1-q1",
        question: "В чём главная идея текста?",
        options: [
          "Нужно учиться только ночью",
          "Интервальное повторение помогает лучше запоминать",
          "Экзамены не нужны",
          "Лучше учить 100 слов за раз",
        ],
        correctIndex: 1,
        explanation: "Основная мысль — польза интервального повторения.",
      },
      {
        id: "rr-b1-q2",
        question: "Куда переходят слова после регулярного повторения?",
        options: [
          "В тетрадь",
          "В долговременную память",
          "В словарь",
          "Они забываются",
        ],
        correctIndex: 1,
        explanation: "В тексте указано: в долговременную память.",
      },
      {
        id: "rr-b1-q3",
        question: "Какую ошибку часто допускают ученики?",
        options: [
          "Готовятся заранее",
          "Повторяют слова",
          "Готовятся только в последний вечер",
          "Спят слишком много",
        ],
        correctIndex: 2,
        explanation: "Первое предложение указывает на подготовку в последний вечер.",
      },
    ],
  },
  {
    id: "rr-b2-001",
    titleRu: "Обсерватория Улугбека",
    level: "B2",
    genre: "history",
    textRu:
      "В пятнадцатом веке правитель и выдающийся астроном Мирзо Улугбек построил в Самарканде одну из самых совершенных обсерваторий своего времени. Главным инструментом служил огромный мраморный секстант, позволявший с поразительной точностью измерять положение звёзд и Солнца. Результатом многолетних наблюдений стал знаменитый каталог «Зиджи джадиди Курагони», содержавший координаты более тысячи звёзд. Даже спустя столетия эти расчёты поражают современных учёных своей точностью.",
    translationUz:
      "XV asrda hukmdor va buyuk astronom Mirzo Ulug‘bek Samarqandda o‘z davrining eng mukammal rasadxonalaridan birini qurdirgan. Asosiy asbob ulkan marmar sekstant bo‘lib, u yulduzlar va Quyosh o‘rnini hayratlanarli aniqlikda o‘lchash imkonini bergan. Ko‘p yillik kuzatishlar natijasida mingdan ortiq yulduz koordinatalarini o‘z ichiga olgan mashhur «Ziji jadidi Ko‘ragoniy» katalogi yaratilgan.",
    vocabulary: [
      { wordRu: "обсерватория", translationUz: "rasadxona" },
      { wordRu: "точность", translationUz: "aniqlik" },
      { wordRu: "наблюдение", translationUz: "kuzatish" },
    ],
    questions: [
      {
        id: "rr-b2-q1",
        question: "Когда была построена обсерватория Улугбека?",
        options: ["В XIII веке", "В XIV веке", "В XV веке", "В XVII веке"],
        correctIndex: 2,
        explanation: "В тексте прямо указано: в пятнадцатом веке.",
      },
      {
        id: "rr-b2-q2",
        question: "Что содержал каталог «Зиджи джадиди Курагони»?",
        options: [
          "Карты дорог",
          "Координаты более тысячи звёзд",
          "Законы торговли",
          "Список книг",
        ],
        correctIndex: 1,
        explanation: "В нём были координаты более тысячи звёзд.",
      },
      {
        id: "rr-b2-q3",
        question: "Какой инструмент был главным в обсерватории?",
        options: ["Телескоп", "Компас", "Мраморный секстант", "Часы"],
        correctIndex: 2,
        explanation: "Главным инструментом был огромный мраморный секстант.",
      },
    ],
  },
  {
    id: "rr-c1-001",
    titleRu: "Роль возобновляемых источников энергии",
    level: "C1",
    genre: "science",
    textRu:
      "Переход к возобновляемым источникам энергии — солнечной, ветровой и гидроэнергетике — перестал быть исключительно экологической инициативой и превратился в стратегический экономический фактор. Снижение стоимости фотоэлектрических панелей и развитие систем накопления энергии позволяют странам с высокой солнечной активностью сокращать зависимость от ископаемого топлива, одновременно повышая устойчивость энергосистем.",
    translationUz:
      "Qayta tiklanuvchi energiya manbalariga — quyosh, shamol va gidroenergetikaga o‘tish faqat ekologik tashabbus bo‘lib qolmay, strategik iqtisodiy omilga aylandi. Fotoelektrik panellar narxining pasayishi va energiya saqlash tizimlarining rivojlanishi quyosh faolligi yuqori bo‘lgan davlatlarga qazib olinadigan yoqilg‘iga qaramlikni kamaytirish imkonini bermoqda.",
    vocabulary: [
      { wordRu: "возобновляемые источники", translationUz: "qayta tiklanuvchi manbalar" },
      { wordRu: "ископаемое топливо", translationUz: "qazib olinadigan yoqilg‘i" },
      { wordRu: "устойчивость", translationUz: "barqarorlik" },
    ],
    questions: [
      {
        id: "rr-c1-q1",
        question: "Чем стал переход к зелёной энергетике по мнению автора?",
        options: [
          "Временной модой",
          "Стратегическим экономическим фактором",
          "Ошибкой",
          "Только научной теорией",
        ],
        correctIndex: 1,
        explanation: "Он превратился в стратегический экономический фактор.",
      },
      {
        id: "rr-c1-q2",
        question: "Что снижает зависимость от ископаемого топлива?",
        options: [
          "Рост цен на уголь",
          "Снижение стоимости панелей и накопители энергии",
          "Увеличение числа машин",
          "Отказ от электричества",
        ],
        correctIndex: 1,
        explanation:
          "В тексте названы дешёвые фотоэлектрические панели и системы накопления энергии.",
      },
      {
        id: "rr-c1-q3",
        question: "Для каких стран это особенно выгодно?",
        options: [
          "С вечной зимой",
          "С высокой солнечной активностью",
          "Без рек и ветра",
          "Только для островов",
        ],
        correctIndex: 1,
        explanation: "Упомянуты страны с высокой солнечной активностью.",
      },
    ],
  },
  {
    id: "rr-c2-001",
    titleRu: "Академическая честность в цифровую эпоху",
    level: "C2",
    genre: "info",
    textRu:
      "Распространение генеративных алгоритмов ставит перед образовательными учреждениями нетривиальную задачу: разграничить продуктивное использование технологий и подмену самостоятельного мышления. Подлинная образовательная ценность заключается не в формальном воспроизведении готовых формулировок, а в способности критически верифицировать источники, выстраивать аргументацию и нести интеллектуальную ответственность за собственные выводы.",
    translationUz:
      "Generativ algoritmlarning keng tarqalishi ta’lim muassasalari oldiga murakkab vazifa qo‘ymoqda: texnologiyalardan samarali foydalanish bilan mustaqil fikrlashning o‘rnini bosib qo‘yishni farqlash. Haqiqiy ta’lim qiymati tayyor iboralarni shunchaki takrorlashda emas, balki manbalarni tanqidiy tekshirish, dalillash va o‘z xulosalari uchun intellektual mas’uliyatni his qilishda namoyon bo‘ladi.",
    vocabulary: [
      { wordRu: "нетривиальная задача", translationUz: "murakkab / nostandart vazifa" },
      { wordRu: "верифицировать", translationUz: "haqqoniyligini tekshirmoq" },
      { wordRu: "аргументация", translationUz: "dalillash" },
    ],
    questions: [
      {
        id: "rr-c2-q1",
        question: "В чём автор видит подлинную образовательную ценность?",
        options: [
          "В заучивании готовых текстов",
          "В критической проверке источников и аргументации",
          "В полном запрете технологий",
          "В скорости копирования",
        ],
        correctIndex: 1,
        explanation:
          "Ценность в верификации источников, аргументации и интеллектуальной ответственности.",
      },
      {
        id: "rr-c2-q2",
        question: "Какую задачу ставит распространение алгоритмов?",
        options: [
          "Снизить число школ",
          "Разграничить полезное применение и подмену мышления",
          "Отменить экзамены",
          "Сократить учебные часы",
        ],
        correctIndex: 1,
        explanation: "Это сформулировано в первом предложении текста.",
      },
      {
        id: "rr-c2-q3",
        question: "Что означает глагол «верифицировать»?",
        options: ["Удалить", "Перевести", "Проверить достоверность", "Опубликовать"],
        correctIndex: 2,
        explanation: "Верифицировать — проверять подлинность и точность данных.",
      },
    ],
  },
];