/**
 * Sky chart data.
 *
 * Coordinates live in a 100 x 62 abstract field (x east→west, y north→south).
 * They are chart positions, not true RA/Dec — chosen so the eight figures read
 * clearly on screen without colliding.
 */

export type StarPoint = {
  x: number;
  y: number;
  /** Illustrative brightness value for dot sizing; not a catalog magnitude. */
  mag: number;
  name?: string;
  /** Optional illustrative tint; not a measured spectral classification. */
  tint?: string;
};

export type Constellation = {
  id: string;
  ar: string;
  latin: string;
  story: string;
  brightest: string;
  season: string;
  stars: StarPoint[];
  lines: [number, number][];
};

export const SKY_FIELD = { width: 100, height: 62 } as const;

export const CONSTELLATIONS: Constellation[] = [
  {
    id: "ursa-major",
    ar: "الدَّبّ الأَكبَر",
    latin: "Ursa Major",
    story:
      "عربُ الجاهلية سمّوه «بَنات نَشر» وسبعةُ كواكبَ تَشرَب من البِئر. وهي أشهر ما في سماء الشمال، ودَليلُ المسافر إلى القطب.",
    brightest: "الدُّبَّ — Dubhe",
    season: "الربيع",
    stars: [
      { x: 7, y: 21, mag: 1.8, name: "القائد" },
      { x: 12, y: 17, mag: 2.2, name: "المِئزَر" },
      { x: 16, y: 15.5, mag: 1.8, name: "العَليَّث" },
      { x: 20, y: 15, mag: 3.3, name: "المَغرِز" },
      { x: 21, y: 21, mag: 2.4, name: "الفَخر" },
      { x: 26, y: 20.5, mag: 2.4, name: "المارِق" },
      { x: 26, y: 14.5, mag: 1.8, name: "الدُّبَّ", tint: "#ffd7a8" },
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 3],
    ],
  },
  {
    id: "cassiopeia",
    ar: "ذاتُ الكُرسِيّ",
    latin: "Cassiopeia",
    story:
      "عرشُ الملكة في السماء، لا يَغيب أبدًا عن سماء الجزيرة العربية. قال فيها العرب: «كأنّها خطّامُ سفّودٍ» لشدّة استقامتها.",
    brightest: "سِيف — Cih",
    season: "الصيف والخريف",
    stars: [
      { x: 77, y: 13, mag: 3.4 },
      { x: 81.5, y: 8.5, mag: 2.2, tint: "#ffe6c2" },
      { x: 86, y: 12, mag: 2.3 },
      { x: 90.5, y: 7.5, mag: 2.7 },
      { x: 95, y: 11, mag: 3.4 },
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
  },
  {
    id: "gemini",
    ar: "الجَوزاء",
    latin: "Gemini",
    story:
      "التوأمان الشَّعرَى والوَسِيم. سمّاهما العرب «الجَوزاء» وبنى عليهما تقويمَ أنواءِ المطر: إذا طَلَعَتا اشتدّ البرد.",
    brightest: "الصُّقعَة — Pollux",
    season: "الشتاء",
    stars: [
      { x: 37, y: 6, mag: 1.6, name: "الشَّعرَى" },
      { x: 41, y: 8, mag: 1.2, name: "الوَسِيم" },
      { x: 36, y: 13, mag: 2.9 },
      { x: 43, y: 14, mag: 2.9 },
      { x: 35, y: 18, mag: 2.1 },
      { x: 45, y: 19, mag: 2.0 },
      { x: 38, y: 21, mag: 3.0 },
      { x: 47, y: 22, mag: 2.9 },
    ],
    lines: [
      [0, 2],
      [1, 3],
      [2, 4],
      [3, 5],
      [4, 6],
      [5, 7],
      [2, 3],
    ],
  },
  {
    id: "leo",
    ar: "الأَسَد",
    latin: "Leo",
    story:
      " «المِنبَر» عند العرب: أربعُ كواكبَ في صُدره وأربعٌ في ذُراه. فيه قلبُ الأسد، وهو من أنواءِ المطر الأربعة.",
    brightest: "القلب — Regulus",
    season: "الربيع",
    stars: [
      { x: 9, y: 44, mag: 1.4, name: "قَلب الأَسَد", tint: "#cfe0ff" },
      { x: 10, y: 38, mag: 3.5 },
      { x: 13, y: 34.5, mag: 3.3 },
      { x: 17, y: 33, mag: 2.6, name: "الجَبهَة" },
      { x: 20, y: 36, mag: 3.9 },
      { x: 24, y: 41, mag: 2.1, name: "ذَنَب الأَسَد" },
      { x: 16, y: 42, mag: 3.3, name: "البَرَص" },
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [0, 6],
      [6, 5],
      [5, 4],
      [6, 2],
    ],
  },
  {
    id: "orion",
    ar: "الجَبّار",
    latin: "Orion",
    story:
      " «الجَوزاء الكُبرى» و «المِنطَقَة»: ثلاثةُ كواكبَ صَفٌّ لا يَزيغ، بها كان العربُ يَهدُون قوافلَهم في الظَّلماء.",
    brightest: "رِجل الجَبّار — Rigel",
    season: "الشتاء",
    stars: [
      { x: 44, y: 31, mag: 0.5, name: "يَد الجَوزاء", tint: "#ffc9a0" },
      { x: 55, y: 33, mag: 1.6, name: "المِنكَب" },
      { x: 46, y: 40, mag: 1.8, name: "النِّظام" },
      { x: 49, y: 41.5, mag: 1.7, name: "النَّبط" },
      { x: 52, y: 43, mag: 2.2, name: "العَرائب" },
      { x: 43, y: 50, mag: 2.1, name: "السَّيف" },
      { x: 56, y: 49, mag: 0.1, name: "رِجل الجَبّار", tint: "#bcd4ff" },
      { x: 49, y: 36, mag: 3.3, name: "الرَّأَس" },
    ],
    lines: [
      [7, 0],
      [7, 1],
      [0, 2],
      [1, 4],
      [2, 3],
      [3, 4],
      [2, 5],
      [4, 6],
    ],
  },
  {
    id: "scorpius",
    ar: "العَقرَب",
    latin: "Scorpius",
    story:
      " «العيّوق» وقَلبُه الأحمَر. إذا طَلَع العَقرَب صَبَح الهَواءُ لَيِّنًا، ولذلك قالوا: «إذا طَلَع العَقرَب فَاقتُلِ العَقارِب».",
    brightest: "قَلب العَقرَب — Antares",
    season: "الصيف",
    stars: [
      { x: 64, y: 26, mag: 2.6 },
      { x: 67, y: 24, mag: 2.9 },
      { x: 66, y: 29, mag: 2.3, name: "الإِكليل" },
      { x: 69, y: 31, mag: 1.0, name: "قَلب العَقرَب", tint: "#ffb59a" },
      { x: 70, y: 36, mag: 2.8 },
      { x: 72, y: 40, mag: 3.0 },
      { x: 76, y: 42, mag: 2.7 },
      { x: 80, y: 41, mag: 2.4 },
      { x: 83, y: 37, mag: 2.3 },
      { x: 85, y: 42, mag: 2.7, name: "الشَّوكة" },
    ],
    lines: [
      [0, 2],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 8],
      [8, 9],
    ],
  },
  {
    id: "libra",
    ar: "المِيزان",
    latin: "Libra",
    story:
      "كانه العربُ «الزُّبانَى» — أي المَخالِب، لأنّه كان في أصله كِفّتي العَقرَب. وفيه يُقال: «إذا طَلَع الزُّبانَى امسَكوا عن أكلِ الرُّطَب».",
    brightest: "الزُّبانَى القِبلِيَّة — Zubenelgenubi",
    season: "الصيف",
    stars: [
      { x: 32, y: 56, mag: 2.7, name: "الزُّبانَى القِبلِيَّة" },
      { x: 35, y: 60, mag: 3.9 },
      { x: 40, y: 58, mag: 3.3 },
      { x: 44, y: 55, mag: 2.7, name: "الزُّبانَى الشَّامِيَّة", tint: "#c8f0d8" },
      { x: 38, y: 54, mag: 3.9 },
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
      [2, 4],
    ],
  },
  {
    id: "capricornus",
    ar: "الجَدْي",
    latin: "Capricornus",
    story:
      " «أَجرِبَة» و «سَعد البَوارِي» في سَمائه. سَعدُ البَوارِي من أنواءِ المَطر الكِرام، وبه يُعرَف أولُ الشِّتاء عند العرب.",
    brightest: "سَعد البَوارِي — Deneb Algedi",
    season: "الخريف",
    stars: [
      { x: 63, y: 52, mag: 3.7 },
      { x: 67, y: 50, mag: 3.1 },
      { x: 72, y: 51, mag: 3.6 },
      { x: 76, y: 54, mag: 3.9 },
      { x: 80, y: 57, mag: 3.7 },
      { x: 74, y: 58, mag: 2.9, name: "سَعد البَوارِي" },
      { x: 68, y: 57, mag: 4.1 },
      { x: 64, y: 56, mag: 4.0 },
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 0],
    ],
  },
];

export type ArabicStarName = {
  arabic: string;
  latin: string;
  meaning: string;
};

/**
 * Star names still spoken by astronomy today that were born in Arabic.
 * These are the ones you actually meet on any modern chart.
 */
export const ARABIC_STAR_NAMES: ArabicStarName[] = [
  { arabic: "النَّسر الوَاقِع", latin: "Vega", meaning: "النسر الهابط على الأرض" },
  { arabic: "النَّسر الطَّائِر", latin: "Altair", meaning: "النسر المُحلِّق" },
  { arabic: "ذَنَب الدَّجاجة", latin: "Deneb", meaning: "ذَنَبُ الدَّجاجة" },
  { arabic: "يَد الجَوزاء", latin: "Betelgeuse", meaning: "يدُ الجوزاء" },
  { arabic: "رِجل الجَوزاء", latin: "Rigel", meaning: "قَدَمُ الجوزاء" },
  { arabic: "الدَّبَران", latin: "Aldebaran", meaning: "التي تَتبَع الثُّريّا" },
  { arabic: "الزُّبانَى الجنوبيّة", latin: "Zubenelgenubi", meaning: "المِخلب الجنوبيّ للعَقرَب" },
  { arabic: "فَم الحُوت", latin: "Fomalhaut", meaning: "فم الحوت الجنوبيّ" },
  { arabic: "النِّطاق", latin: "Alnitak", meaning: "حزامُ الجوزاء" },
  { arabic: "رَأس الغُول", latin: "Algol", meaning: "رأس الغول" },
  { arabic: "النِّظام", latin: "Alnilam", meaning: "عِقدُ اللآلئ أو الشيء المنظوم" },
  { arabic: "كاهِل الدُّبّ", latin: "Dubhe", meaning: "مَنكِبُ الدُّبّ أو كاهِلُه" },
];

/** The twelve zodiac signs in Arabic, in wheel order from Aries. */
export const ZODIAC_AR = [
  "الحَمَل",
  "الثَّور",
  "الجَوزاء",
  "السَّرَطان",
  "الأَسَد",
  "العَذرَاء",
  "المِيزان",
  "العَقرَب",
  "القَوس",
  "الجَدْي",
  "الدَّلو",
  "الحُوت",
] as const;
