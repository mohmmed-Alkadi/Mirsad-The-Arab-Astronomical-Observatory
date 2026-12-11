import mercury from "@/assets/planet-mercury.jpg";
import venus from "@/assets/planet-venus.jpg";
import earth from "@/assets/planet-earth.jpg";
import mars from "@/assets/planet-mars.jpg";
import jupiter from "@/assets/planet-jupiter.jpg";
import saturn from "@/assets/planet-saturn.jpg";
import uranus from "@/assets/planet-uranus.jpg";
import neptune from "@/assets/planet-neptune.jpg";

export const PLANETS = [
  { id: "mercury", gravity: 3.7, name: "عطارد", image: mercury, kind: "صخري", diameter: 4879, distance: 0.387, orbit: 88, intro: "أصغر الكواكب وأقربها إلى الشمس.", fact: "تغطي سطحه فوهات كثيرة، وقد يبقى الجليد داخل فوهات قطبية لا تصلها أشعة الشمس.", observation: "يظهر قريبًا من الأفق قبل الشروق أو بعد الغروب، ويصعب رصده بسبب قربه الظاهري من الشمس." },
  { id: "venus", gravity: 8.9, name: "الزهرة", image: venus, kind: "صخري", diameter: 12104, distance: 0.723, orbit: 224.7, intro: "كوكب شديد اللمعان تحجبه سحب كثيفة.", fact: "غلافه الجوي الكثيف يحبس الحرارة، ولذلك هو أشد الكواكب حرارة، رغم أن عطارد أقرب إلى الشمس.", observation: "من ألمع الأجرام في السماء؛ يظهر مساءً أو صباحًا بحسب موقعه في مداره." },
  { id: "earth", gravity: 9.8, name: "الأرض", image: earth, kind: "صخري", diameter: 12756, distance: 1, orbit: 365.2, intro: "موطننا الأزرق، والعالم الوحيد المعروف بوجود الحياة.", fact: "تغطي المياه معظم سطح الأرض، ويساعد غلافها الجوي ومجالها المغناطيسي على حماية الحياة.", observation: "من الأرض نرصد السماء؛ أما صورتها كقرص كامل فتحتاج إلى منظور من الفضاء." },
  { id: "mars", gravity: 3.7, name: "المريخ", image: mars, kind: "صخري", diameter: 6792, distance: 1.524, orbit: 687, intro: "الكوكب الأحمر، بلون تمنحه أكاسيد الحديد.", fact: "يضم جبل أوليمبوس، أكبر بركان في المجموعة الشمسية، وتظهر على سطحه آثار مياه قديمة.", observation: "يبدو كنقطة محمرة بالعين المجردة، وتتحسن رؤيته عندما يقترب من الأرض حول التقابل." },
  { id: "jupiter", gravity: 23.1, name: "المشتري", image: jupiter, kind: "عملاق غازي", diameter: 142984, distance: 5.2, orbit: 4331, intro: "أكبر كواكب المجموعة الشمسية.", fact: "البقعة الحمراء العظيمة عاصفة ضخمة طويلة العمر، وتحرك السحب أحزمة واضحة حول الكوكب.", observation: "يمكن رؤيته بالعين المجردة، وقد تكشف المناظير المثبتة أقماره الأربعة الكبيرة." },
  { id: "saturn", gravity: 9.0, name: "زحل", image: saturn, kind: "عملاق غازي", diameter: 120536, distance: 9.57, orbit: 10747, intro: "عالم تحيط به حلقات من الجليد والصخر.", fact: "ليست حلقاته قرصًا صلبًا؛ إنها أعداد هائلة من الجسيمات التي تدور حوله.", observation: "يُرى بالعين المجردة كنقطة مضيئة، لكن تمييز حلقاته يحتاج إلى تلسكوب." },
  { id: "uranus", gravity: 8.7, name: "أورانوس", image: uranus, kind: "عملاق جليدي", diameter: 51118, distance: 19.17, orbit: 30589, intro: "عملاق بلون أزرق مخضر ودوران مائل بشدة.", fact: "يميل محور دورانه بنحو ٩٨ درجة، فيبدو كأنه يدور على جانبه، ويمنحه الميثان لونه المميز.", observation: "خافت جدًا؛ يُفضّل استخدام منظار أو تلسكوب مع خريطة دقيقة لتحديد موضعه." },
  { id: "neptune", gravity: 11.0, name: "نبتون", image: neptune, kind: "عملاق جليدي", diameter: 49528, distance: 30.18, orbit: 59800, intro: "أبعد الكواكب الثمانية عن الشمس.", fact: "تجتاح غلافه الجوي رياح شديدة السرعة، ويستغرق دورانه حول الشمس نحو ١٦٤ سنة أرضية.", observation: "لا يُرى بالعين المجردة؛ يحتاج إلى أدوات رصد وخريطة دقيقة لموقعه." },
] as const;

export type Planet = (typeof PLANETS)[number];