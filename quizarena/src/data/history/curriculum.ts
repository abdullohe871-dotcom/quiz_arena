import type { HistoryGradeMeta, GradeLevel } from "@/types/history";

export const HISTORY_GRADES_META: Record<GradeLevel, HistoryGradeMeta> = {
  7: {
    grade: 7,
    slug: "7-sinf",
    title: "7-sinf",
    courseName: "O'zbekiston tarixi va o'rta asrlar jahon tarixi",
    subtitle: "Ilk o'rta asr davlatlari, Islom tamadduni, Somoniylar, Qoraxoniylar, Xorazmshohlar va Amir Temur davri",
    totalTests: 25,
    questionsPerTest: 20,
    accentGradient: "from-amber-500 to-orange-600",
    badgeClasses:
      "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800",
    topicsPreview: [
      "Turk xoqonligi va ilk o'rta asrlar",
      "Arab xalifaligi va Movarounnahr",
      "Somoniylar va Qoraxoniylar davlati",
      "Amir Temur saltanati",
      "Yevropa o'rta asrlar tarixi",
    ],
  },
  8: {
    grade: 8,
    slug: "8-sinf",
    title: "8-sinf",
    courseName: "Temuriylardan xonliklar davrigacha va Yangi tarix boshlanishi",
    subtitle: "Temuriylar renessansi, Shayboniylar, Buxoro, Xiva, Qo'qon xonliklari va Buyuk geografik kashfiyotlar",
    totalTests: 25,
    questionsPerTest: 20,
    accentGradient: "from-orange-500 to-rose-600",
    badgeClasses:
      "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/50 dark:text-orange-300 dark:border-orange-800",
    topicsPreview: [
      "Mirzo Ulug'bek va Temuriylar madaniyati",
      "Shayboniylar va Ashtarxoniylar",
      "Buxoro, Xiva va Qo'qon xonliklari",
      "Buyuk geografik kashfiyotlar",
      "Uyg'onish davri va islohotchilik",
    ],
  },
  9: {
    grade: 9,
    slug: "9-sinf",
    title: "9-sinf",
    courseName: "XIX asr — XX asr boshlari: O'zbekiston va Jahon tarixi",
    subtitle: "Turkiston, jadidchilik harakati, sanoat inqilobi va Birinchi jahon urushi arafasi",
    totalTests: 25,
    questionsPerTest: 20,
    accentGradient: "from-rose-500 to-amber-600",
    badgeClasses:
      "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800",
    topicsPreview: [
      "XIX asrda O'zbekiston xonliklari",
      "Turkiston general-gubernatorligi",
      "Jadidchilik harakati va ma'rifatparvarlar",
      "Sanoat inqilobi va Yevropa davlatlari",
      "Birinchi jahon urushi boshlanishi",
    ],
  },
  10: {
    grade: 10,
    slug: "10-sinf",
    title: "10-sinf",
    courseName: "Eng yangi tarix (1918–1945) va O'zbekiston SSR davri",
    subtitle: "Birinchi jahon urushi yakuni, urushlararo davr, Ikkinchi jahon urushi va O'zbekiston hissasi",
    totalTests: 25,
    questionsPerTest: 20,
    accentGradient: "from-yellow-500 to-amber-600",
    badgeClasses:
      "bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-950/50 dark:text-yellow-300 dark:border-yellow-800",
    topicsPreview: [
      "Versal-Vashington tizimi",
      "Buyuk depressiya va Yangi kurs",
      "O'zbekistonda 1920–1930-yillar",
      "Ikkinchi jahon urushi frontlari",
      "O'zbekistonning g'alabaga hissasi",
    ],
  },
  11: {
    grade: 11,
    slug: "11-sinf",
    title: "11-sinf",
    courseName: "Zamonaviy jahon tarixi va Mustaqil O'zbekiston",
    subtitle: "Sovuq urush, BMT, xalqaro munosabatlar, O'zbekiston mustaqilligi va Yangi O'zbekiston taraqqiyoti",
    totalTests: 25,
    questionsPerTest: 20,
    accentGradient: "from-amber-600 to-red-600",
    badgeClasses:
      "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/50 dark:text-red-300 dark:border-red-800",
    topicsPreview: [
      "BMT va Sovuq urush davri",
      "Mustaqillik e'lon qilinishi (1991)",
      "Konstitutsiya va davlat ramzlari",
      "O'zbekistonning xalqaro tashkilotlardagi o'rni",
      "Yangi O'zbekiston islohotlari",
    ],
  },
};

export const HISTORY_CURRICULUM_TOPICS: Record<GradeLevel, readonly string[]> = {
  7: [
    "O'zbekiston: ilk o'rta asrlar va Buyuk ipak yo'li",
    "O'rta asrlar jahon tarixi: Yevropa va Osiyo",
  ],
  8: [
    "Temuriylar davri va O'zbekiston xonliklari",
    "Yangi davr boshlanishi: Jahon tarixi",
  ],
  9: [
    "XIX asrda O'zbekiston va jadidchilik",
    "XIX asr — XX asr boshlarida Jahon tarixi",
  ],
  10: [
    "Urushlararo davr va Ikkinchi jahon urushi",
    "1918–1945-yillarda O'zbekiston",
  ],
  11: [
    "Sovuq urush va zamonaviy jahon tarixi",
    "Mustaqil O'zbekiston tarixi (1991–bugun)",
  ],
};
