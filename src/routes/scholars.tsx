import { createFileRoute } from "@tanstack/react-router";

import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/site-chrome";

export const Route = createFileRoute("/scholars")({
  head: () => ({
    meta: [
      { title: "روّادُ المرصد — مِرصاد" },
      {
        name: "description",
        content:
          "من الفزَاريّ إلى تقيِّ الدّين: تسعةُ رجالٍ صاغوا الآلاتِ من نحاسٍ وقيسوا النجوم، فبقيت أسماؤهم في سماءِ العالم. ومَراصدُ أربعةٌ غيّرتْ تاريخَ الرصد.",
      },
      { property: "og:title", content: "روّادُ المرصد — مِرصاد" },
      {
        property: "og:description",
        content: "تسعةُ قرونٍ من الرصدِ العربي: أسماءٌ، وآلات، ومَراصدَ ما زالت أسماؤُها في السماء.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Scholars,
});

const SCHOLARS = [
  {
    name: "محمّد بن إبراهيم الفزَاريّ",
    dates: "تُوفّي نحو ٨٠٦م",
    place: "العراق العبّاسيّ",
    work: "الزيج والسند هند والأسطرلاب المسطّح",
    body: "كان من روّاد تشكّل التقليد الفلكي العربي في العصر العبّاسي المبكر، وأسهم في نقل الحسابات الفلكيّة الهنديّة وتطوير الجداول الفلكيّة. وتنسب إليه مصادر تراثيّة ريادة صناعة الأسطرلاب المسطّح؛ لكن تفاصيل سيرته ونسبة بعض المؤلّفات إليه ليست محسومة تمامًا.",
  },
  {
    name: "محمد بن جابر البَتّانيّ",
    dates: "نحو ٨٥٠ – ٩٢٩م",
    place: "حَرّان والرَّقّة",
    work: "الزيج الصابئ",
    body: "أجرى أرصادًا دقيقة للشمس والقمر والكواكب في الرَّقّة على مدى عقود، وصحّح عددًا من المعلمات الفلكيّة البطلميّة، ومنها ميل فلك البروج وطول السنة. تُرجم عمله إلى اللاتينيّة، وأثّرت قياساته في علماء فلك لاحقين.",
  },
  {
    name: "عبد الرحمن بن عمر الصُّوفيّ",
    dates: "٩٠٣ – ٩٨٦م",
    place: "الرَّيّ وبلاط البويهيين",
    work: "كتاب صور الكواكب الثابتة",
    body: "جمع بين وصف الكوكبات في التراث اليوناني وأسماء النجوم العربيّة، وأضاف أرصاده وملاحظاته إلى فهرس النجوم وإحداثيّاتها وأقدار لمعانها. ويُعدّ وصفه للسحابة في كوكبة أندروميدا من أقدم الإشارات الفلكيّة المحفوظة إلى مجرّة أندروميدا.",
  },
  {
    name: "أبو الحسن ابن يونس المصريّ",
    dates: "تُوفّي ١٠٠٩م",
    place: "مصر الفاطميّة",
    work: "الزيج الحاكميّ الكبير",
    body: "سجّل أرصادًا للكسوف والخسوف واقترانات الكواكب والاعتدالات، وجمع في الزيج الحاكمي الكبير ملاحظاته وملاحظات فلكيين سابقين. وتشير دراسات متخصّصة إلى أن تفاصيل مكان رصده وأدواته ليست واضحة بما يكفي لتأكيد الروايات الشائعة عن مرصد مجهّز بعينه.",
  },
  {
    name: "أبو الريحان البيرونيّ",
    dates: "٩٧٣ – ١٠٤٨م",
    place: "خوارزم ثم غَزنة",
    work: "القانون المسعوديّ",
    body: "شرح طريقة هندسيّة لتقدير نصف قطر الأرض بقياس ارتفاع جبل وزاوية انخفاض الأفق، وناقش مسائل فلكيّة وجغرافيّة دقيقة، كما تناول إمكان دوران الأرض حول محورها بوصفه سؤالًا طبيعيًّا قابلًا للبحث لا حقيقةً أثبتها تجريبيًّا.",
  },
  {
    name: "إبراهيم بن يحيّى الزرقاليّ",
    dates: "تُوفّي ١١٠٠م",
    place: "قُرطبة وطليطلة",
    work: "الصفيحة الزرقالية والجداول الطليطليّة",
    body: "كان صانع أدوات فلكيّة وراصدًا في طليطلة، واشتهر بتطوير الصفيحة الزرقالية، وهي أسطرلاب كونيّ لا يحتاج إلى صفائح منفصلة لكل خط عرض. وأسهم مع جماعة من علماء طليطلة في الجداول الطليطليّة التي انتقلت إلى اللاتينيّة واستُخدمت في أوروبا.",
  },
  {
    name: "نصير الدين الطوسيّ",
    dates: "١٢٠١ – ١٢٧٤م",
    place: "طوس ثم مَراغة",
    work: "مرصد مَراغة",
    body: "أشرف على تأسيس مرصد مراغة الذي أصبح مركزًا كبيرًا للرصد والبحث الرياضي الفلكي، وجمع فريقًا من العلماء والمهندسين لإعداد الزيج الإيلخاني ودراسة النماذج الكوكبيّة. ومن أشهر إسهاماته الرياضيّة ما يُعرف اليوم بـ«مزدوجة الطوسي».",
  },
  {
    name: "ابن الشاطر الدِّمشقيّ",
    dates: "نحو ١٣٠٥ – ١٣٧٥م",
    place: "دمشق",
    work: "نهاية السول في تصحيح الأصول والزيج الجديد",
    body: "كان الموقّت الرئيس في الجامع الأموي، وأهم إسهاماته نماذج كوكبيّة أعادت بناء بعض عناصر الفلك البطلمي باستخدام تدويرات بديلة. تتطابق نماذجه الرياضيّة في جوانب مهمّة مع نماذج ظهرت لاحقًا عند كوبرنيكوس؛ أمّا مسار انتقال هذه الأفكار إلى أوروبا فما زال موضوع بحث تاريخي.",
  },
  {
    name: "تقيّ الدّين الراصد",
    dates: "١٥٢٦ – ١٥٨٥م",
    place: "اسطنبول",
    work: "مرصد اسطنبول",
    body: "قاد إنشاء مرصد إسطنبول العثماني في سبعينيات القرن السادس عشر، وجهّزه بأدوات رصد كبيرة وساعة ميكانيكيّة متقدّمة. تابع المذنب العظيم سنة ١٥٧٧م، ثم هُدم المرصد بأمر سلطاني في يناير ١٥٨٠م وسط تداخل عوامل سياسيّة ودينيّة وفلكيّة.",
  },
];

const OBSERVATORIES = [
  {
    name: "مَرصدُ الشَّمّاسيّة",
    place: "بغداد",
    when: "القرنُ الثّالثُ الهجريّ",
    body: "شهدت الشمّاسيّة في بغداد برنامجًا منظّمًا للأرصاد بأمر الخليفة المأمون نحو ٨٢٨–٨٢٩م، وتركّزت القياسات على الشمس والقمر، وشارك فيها يحيى بن أبي منصور والخوارزمي وآخرون. وكانت هذه الأرصاد من البدايات المؤسّسيّة المهمّة للرصد في العصر العبّاسي.",
  },
  {
    name: "مَرصدُ مَراغة",
    place: "أذربيجان",
    when: "١٢٥٩م",
    body: "بدأ إنشاؤه سنة ١٢٥٩م بإشراف نصير الدين الطوسي، ودخل العمل فيه نحو ١٢٦١–١٢٦٢م. ضمّ فريقًا من علماء ومهندسين ومكتبة كبيرة، وأنتج الزيج الإيلخاني وأسهم في تطوير نماذج رياضيّة لحركة الكواكب. لا نعتمد هنا أرقامًا متداولة غير موثّقة عن حجم مكتبته.",
  },
  {
    name: "مَرصدُ سمرقند",
    place: "أوزبكستان",
    when: "١٤٢٠م",
    body: "أنشأه أولوغ بيك في عشرينيّات القرن الخامس عشر، وكان أبرز أجهزته قوسًا مرصديًّا هائلًا بنصف قطر يقارب أربعين مترًا، ثُبّت جزء منه في شقّ محفور بالأرض. وأنتج فريقه فهرسًا يضم نحو ١٠١٨ نجمًا في الزيج السلطاني.",
  },
  {
    name: "مَرصدُ اسطنبول",
    place: "تركيا",
    when: "١٥٧٥–١٥٨٠م",
    body: "أُنشئ في عهد السلطان مراد الثالث بإشراف تقي الدين، وكان من أبرز المراصد العثمانيّة في عصره. رُصد فيه المذنب العظيم سنة ١٥٧٧م، ثم صدر أمر بهدمه في ٢٢ يناير ١٥٨٠م؛ ولا يصح وصفه بأنه آخر مراصد الحضارة الإسلاميّة على الإطلاق.",
  },
];

const INSTRUMENTS = [
  { ar: "الأَسطُرلاب", note: "قرصٌ نحاسيّ يَحملُ السماءَ في جيبك: العَرضُ، والسَّاعةُ، واتّجاهُ القِبلة." },
  { ar: "الرُّبعُ المُجَدَّر", note: "رُبعُ دائرةٍ مُدرَّجٌ لقياسِ ارتفاعِ النجمِ فوقَ الأفق." },
  { ar: "ذاتُ الحَلَق", note: "حلَقٌ مُتداخلةٌ تُمثِّلُ أُفُقَ السماءِ وأبراجَها ومَدارَ الشمس." },
  { ar: "المِزوَلة", note: "عصا أو لوحٌ يَحسِبُ السَّاعةَ من ظِلٍّ، ويُحدِّدُ أوقاتِ الصَّلاة." },
];

function Scholars() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-14">
      <Reveal>
        <SectionHeading
          eyebrow="البابُ الثّالث"
          title="روّادُ المِرصاد"
          lede="لم يَكُنْ علمُ الفَلَكِ عند العربِ تَرفيَهًا: كان السَّاعةَ والقِبلةَ والتّقويمَ والمطر. ولذلك رَصَدوا من بغدادَ إلى سمرقند، وحَفَروا درجاتِ القياسِ في الصَّخر."
        />
      </Reveal>

      <ol className="relative mt-14 space-y-4 border-r border-border/70 pr-8 md:pr-12">
        {SCHOLARS.map((s, i) => (
          <li key={s.name} className="relative">
            <span className="absolute -right-[calc(2rem+7px)] top-9 h-3 w-3 rounded-full border border-gold bg-night-deep md:-right-[calc(3rem+7px)]" />
            <Reveal delay={(i % 3) * 90}>
              <article className="rounded-xl border border-border/70 bg-card/50 p-7 transition-colors hover:border-gold/40">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h2 className="font-display text-2xl text-gold">{s.name}</h2>
                  <span className="tabular text-[0.75rem] text-muted-foreground">{s.dates}</span>
                </div>
                <p className="mt-2 text-[0.72rem] text-gold-dim">
                  {s.place} · <span className="text-muted-foreground">{s.work}</span>
                </p>
                <p className="mt-5 text-[0.9rem] leading-9 text-muted-foreground">{s.body}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="mt-20">
        <SectionHeading
          eyebrow="مَواسِمُ الرصد"
          title="أربعةُ نماذجَ من تاريخِ المراصد"
          lede="من برامج الرصد العبّاسيّة إلى المؤسّسات الكبرى في مراغة وسمرقند وإسطنبول؛ اختلفت أدواتها ورعايتها، واشتركت في تحويل مراقبة السماء إلى عمل علمي منظّم."
        />
      </Reveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {OBSERVATORIES.map((o, i) => (
          <Reveal key={o.name} delay={(i % 2) * 100}>
            <div className="h-full rounded-xl border border-border/70 bg-night p-7 transition-colors hover:border-gold/40">
              <h3 className="font-display text-xl text-foreground">{o.name}</h3>
              <p className="mt-2 text-[0.72rem] text-gold-dim">
                {o.place} · {o.when}
              </p>
              <p className="mt-5 text-[0.88rem] leading-8 text-muted-foreground">{o.body}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16">
        <SectionHeading
          eyebrow="مراجعُ للتحقّق"
          title="مصادرُ تاريخيّةٌ مختارة"
          lede="أُضيفت هذه المراجع لتكون نقطة بداية للتحقّق من التراجم وتاريخ المراصد. بعض التفاصيل، مثل تواريخ الميلاد أو انتقال النماذج الرياضيّة بين الحضارات، تبقى موضع نقاش بين الباحثين."
        />
      </Reveal>
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {[
          { title: "الفزاريّ — معهد ماكس بلانك لتاريخ العلوم", href: "https://ismi.mpiwg-berlin.mpg.de/biography/Fazari_BEA.htm", note: "ينبّه إلى اضطراب بعض تفاصيل هويته ونسبة أعماله إليه." },
          { title: "البَتّانيّ — معهد ماكس بلانك لتاريخ العلوم", href: "https://ismi.mpiwg-berlin.mpg.de/biography/Battani_BEA.htm", note: "ترجمة علميّة موثّقة لأرصاده في الرقّة وأثر زِيجه." },
          { title: "الصوفيّ — Encyclopaedia Iranica", href: "https://www.iranicaonline.org/articles/abd-al-rahman-b-omar-sufi/", note: "دراسة مرجعيّة لكتاب صور الكواكب الثابتة وفهرس النجوم." },
          { title: "ابن يونس — معهد ماكس بلانك لتاريخ العلوم", href: "https://ismi.mpiwg-berlin.mpg.de/index.php/node/402357", note: "سجل الأرصاد والزيج الحاكمي، مع التنبيه إلى حدود ما نعرفه عن أدواته ومكان عمله." },
          { title: "الطوسيّ ومرصد مراغة — Encyclopaedia Iranica", href: "https://www.iranicaonline.org/articles/tusi-nasir-al-din-mathematician-astronomer/", note: "تاريخ تأسيس المرصد ومجموعة العلماء والزيج الإيلخاني." },
          { title: "مرصد مراغة — Cambridge University Press", href: "https://www.cambridge.org/core/books/abs/astronomy-and-astrology-in-the-islamic-world/observatory-in-maragha/06B9C503746F498F59D0DD929A76CFDA", note: "دراسة أكاديميّة عن المؤسسة ومكتبتها وفريقها العلمي." },
          { title: "برنامج الرصد المأموني — Cambridge University Press", href: "https://www.cambridge.org/core/books/abs/astronomy-and-astrology-in-the-islamic-world/observatory-in-isfahan/B829DA28EC9E9EEC4A2F7110CBC95808", note: "تؤرّخ لأرصاد الشمّاسيّة ببغداد وقاسيون قرب دمشق في القرن التاسع." },
          { title: "ابن الشاطر — معهد ماكس بلانك لتاريخ العلوم", href: "https://ismi.mpiwg-berlin.mpg.de/biography/Ibn_al-Shatir_BEA.htm", note: "تفاصيل النماذج الكوكبيّة ومسألة علاقتها بأعمال كوبرنيكوس." },
          { title: "الزرقاليّ — معهد ماكس بلانك لتاريخ العلوم", href: "https://ismi.mpiwg-berlin.mpg.de/biography/Zarqali_BEA.htm", note: "الصفيحة الزرقالية والجداول الطليطليّة والأرصاد الأندلسيّة." },
          { title: "مرصد سمرقند — دراسة اليونسكو للتراث الفلكي", href: "https://whc.unesco.org/uploads/activities/documents/activity-631-1.pdf", note: "وصف الجهاز المرصدي ذي نصف القطر البالغ نحو أربعين مترًا." },
          { title: "مرصد إسطنبول — بوابة تراث الفلك", href: "https://web.astronomicalheritage.net/index.php/show-entity?action=map&identity=184&idsubentity=1", note: "تاريخ المرصد العثماني وهدمه سنة ١٥٨٠م." },
        ].map((source) => (
          <a key={source.href} href={source.href} target="_blank" rel="noreferrer" className="rounded-lg border border-border/70 bg-card/40 p-4 transition-colors hover:border-gold/40">
            <span className="font-medium text-gold">{source.title}</span>
            <span className="mt-2 block text-xs leading-6 text-muted-foreground">{source.note}</span>
          </a>
        ))}
      </div>

      <Reveal className="mt-16">
        <SectionHeading
          eyebrow="صِناعةُ النُّحاس"
          title="آلاتٌ تَحملُ السماءَ في اليَد"
          lede="لم يَكفِ الرصدُ بالعين؛ احتاجَ إلى آلةٍ تُثبِّتُ الزّاويةَ وتُخبِرُكَ بالسَّاعة. فكانَت هذه أربعَتُها."
        />
      </Reveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {INSTRUMENTS.map((ins, i) => (
          <Reveal key={ins.ar} delay={(i % 4) * 80}>
            <div className="h-full rounded-xl border border-border/70 bg-card/50 p-5">
              <h3 className="font-display text-lg text-gold">{ins.ar}</h3>
              <p className="mt-3 text-[0.82rem] leading-7 text-muted-foreground">{ins.note}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
