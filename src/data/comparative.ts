import type { ComparativeTopic, FiqhComparisonRow, TafsirComparisonEntry } from '../types/encyclopedia';

export const COMPARATIVE_TOPICS: ComparativeTopic[] = [
  {
    id: 'concept-of-god',
    title: { ar: 'مفهوم الإله والتوحيد', en: 'Concept of God and Monotheism' },
    category: 'theology',
    summary: {
      ar: 'تلتقي الأديان الإبراهيمية الثلاثة عند عبادة إله واحد خالق متعالٍ، لكنها تختلف جذرياً في تصور الذات والصفات الإلهية (التوحيد المطلق مقابل الثالوث).',
      en: 'All three Abrahamic traditions worship one transcendent Creator, yet diverge fundamentally over divine unity and nature (strict unitarianism vs. Trinity).',
    },
    positions: [
      {
        religion: 'islam',
        stance: {
          ar: 'التوحيد الخالص (أحد، صمد، لم يلد ولم يولد)، ورفض الشرك والتثليث والتجسد تماماً.',
          en: 'Absolute monotheism (tawhid): indivisible, unbegotten, transcendent God; strict rejection of Trinity and incarnation.',
        },
        internalDiversity: {
          ar: 'تختلف المدارس الكلامية في تفسير الصفات الخبرية: الإثبات بلا تكييف (أهل الحديث)، التأويل (المعتزلة وبعض الشيعة)، التفويض/التأويل المعتدل (الأشاعرة والماتريدية).',
          en: 'Schools debate divine attributes: non-modal affirmation (Ahl al-Hadith), allegorical interpretation (Mu‘tazila, Shia), and Ash‘ari/Maturidi via media.',
        },
        keyTexts: { ar: 'سورة الإخلاص (112: 1–4)، آية الكرسي (2: 255).', en: 'Quran 112:1–4; Quran 2:255.' },
      },
      {
        religion: 'christianity',
        stance: {
          ar: 'إله واحد في ثلاثة أقانيم (الآب، الابن، الروح القدس) متساوية في الجوهر الأبدي (عقيدة الثالوث النيقية).',
          en: 'One God in three co-equal, co-eternal Persons (Father, Son, Holy Spirit) sharing one divine essence (Nicene Trinity).',
        },
        internalDiversity: {
          ar: 'خلاف الشرق والغرب حول انبثاق الروح القدس (Filioque)، ووجود أقليات توحيدية غير ثالوثية تاريخياً وحديثاً (كالآريوسية قديماً والموحّدين حديثاً).',
          en: 'East-West Filioque debate; minority non-Trinitarian currents historically (Arianism) and modern Unitarians.',
        },
        keyTexts: { ar: 'إنجيل متى 28: 19، إنجيل يوحنا 1: 1–14.', en: 'Matthew 28:19; John 1:1–14.' },
      },
      {
        religion: 'judaism',
        stance: {
          ar: 'التوحيد المطلق غير القابل للتجزئة (شِما إسرائيل)، وتنزيه الله عن الجسمية والصورة والمثيل.',
          en: 'Strict, indivisible monotheism (Shema Yisrael); God is utterly incorporeal and beyond physical form.',
        },
        internalDiversity: {
          ar: 'تتباين القراءات بين العقلانية الأرسطية (ابن ميمون: الصفات السلبية) والروحانية الصوفية في الكابالا (تجليات السفيروت العشرة).',
          en: 'Spans Maimonidean apophatic rationalism (negative theology) to Kabbalistic emanations (Sefirot).',
        },
        keyTexts: { ar: 'تثنية 6: 4 (اسمع يا إسرائيل)، إشعياء 45: 5.', en: 'Deuteronomy 6:4; Isaiah 45:5.' },
      },
    ],
    convergencePoints: { ar: 'الإيمان بخالق واحد أزلي حكيم عادل، مصدر الأخلاق والوحي والمساءلة.', en: 'Shared affirmation of one eternal, just, sovereign Creator.' },
    divergencePoints: { ar: 'مفهوم الثالوث والتجسد المسيحي يشكّل أبرز نقطة افتراق لاهوتي مع اليهودية والإسلام.', en: 'Trinity and incarnation constitute the primary theological divide between Christianity and Judaism/Islam.' },
    historicalAcademicView: { ar: 'يدرس مؤرخو الأديان تحول التوحيد من التوحيد العملي في الشرق الأدنى القديم إلى التوحيد الفلسفي المطلق وتفاعله مع الفلسفة الهلنستية.', en: 'Historians trace Abrahamic monotheism’s dialogue with ancient Near Eastern traditions and Hellenistic metaphysics.' },
    sources: ['maimonides-guide', 'macculloch-christianity', 'shahrastani-milal'],
  },
  {
    id: 'salvation-sin',
    title: { ar: 'الخطيئة والتوبة والخلاص', en: 'Sin, Repentance, and Salvation' },
    category: 'theology',
    summary: { ar: 'تتباين الأديان الثلاثة في مفهوم وراثة الخطيئة وحاجة البشرية إلى فداء كوني مقابل التوبة الشخصية والعمل الصالح.', en: 'Crucial differences separate inherited Original Sin and cosmic atonement from individual repentance and moral responsibility.' },
    positions: [
      {
        religion: 'islam',
        stance: { ar: 'لا توجد خطيئة أصلية موروثة؛ يُولد الإنسان على الفطرة، وآدم تاب فغفر الله له، والنجاة بالتوحيد والتوبة والعمل الصالح والرحمة الإلهية.', en: 'No inherited Original Sin; humans are born pure (fitra), Adam was forgiven, and salvation rests on faith, repentance, righteous action, and divine mercy.' },
        internalDiversity: { ar: 'خلاف كلامي حول دور الإيمان مقابل العمل (المرجئة مقابل المعتزلة والخوارج تاريخياً وتوسط أهل السنة والشيعة) وحول الشفاعة.', en: 'Debates over faith vs. works (Murji’a vs. Mu‘tazila) and the scope of prophetic/imamic intercession.' },
        keyTexts: { ar: 'سورة الأنعام 164 (ولا تزر وازرة وزر أخرى)، سورة البقرة 37.', en: 'Quran 6:164; Quran 2:37.' },
      },
      {
        religion: 'christianity',
        stance: { ar: 'آثار سقوط آدم (الخطيئة الأصلية/المتوارثة) تقتضي نعمة الخلاص والفداء بالمسيح، صلبه وقيامته.', en: 'Humanity stands affected by the Fall/Original Sin, redeemed through God’s grace in Christ’s crucifixion and resurrection.' },
        internalDiversity: { ar: 'تختلف الكاثوليكية (الإيمان والأعمال والنعمة) عن البروتستانتية (الإيمان وحده)، وعن الأرثوذكسية التي تؤكد "شفاء الطبيعة البشرية" أكثر من "الذنب القانوني الموروث".', en: 'Catholics emphasize faith working through love; Protestants stress faith alone; Orthodox frame salvation as healing and theosis rather than inherited legal guilt.' },
        keyTexts: { ar: 'رسالة رومية 3: 23–24، إنجيل يوحنا 3: 16.', en: 'Romans 3:23–24; John 3:16.' },
      },
      {
        religion: 'judaism',
        stance: { ar: 'لا وجود للخطيئة الأصلية؛ يمتلك الإنسان ميلين (الخير والشر)، والطريق الأساسي للغفران هو "تشوفاه" (التوبة) والصلوات وطلب السماح من البشر في يوم كيبور.', en: 'No Original Sin; humans possess both good and evil inclinations (yetzer tov/ra), attaining forgiveness through Teshuvah (repentance), charity, and reconciling wrongs.' },
        internalDiversity: { ar: 'تركيز مختلف بين الأرثوذكسية (أولوية الالتزام بالشريعة) والإصلاحية (أولوية الإصلاح الأخلاقي للعالم "تيكون عولام").', en: 'Orthodox stress halakhic repentance; Reform highlights ethical world-repair (Tikkun Olam).' },
        keyTexts: { ar: 'حزقيال 18: 20 (النفس التي تخطئ هي تموت)، لاويين 16.', en: 'Ezekiel 18:20; Leviticus 16.' },
      },
    ],
    convergencePoints: { ar: 'جميعها ترفع قيمة التوبة الصادقة والإحسان وتعتبر رحمة الله أوسع من خطايا الإنسان.', en: 'All uphold sincere repentance, mercy, and ethical transformation.' },
    divergencePoints: { ar: 'الوسيط الفدائي الكوني في المسيحية مقابل العلاقة المباشرة بالتوبة في الإسلام واليهودية.', en: 'Mediatorial cosmic atonement in Christianity vs. direct personal repentance in Judaism and Islam.' },
    historicalAcademicView: { ar: 'يلاحظ الباحثون تطور عقيدة الخطيئة الأصلية تحديداً مع القديس أوغسطينوس في الغرب اللاتيني في القرن الخامس الميلادي.', en: 'Historians trace Western Original Sin formulation prominently to Augustine of Hippo in the 5th century CE.' },
    sources: ['macculloch-christianity', 'schiffman-judaism'],
  },
  {
    id: 'prophecy-scriptures',
    title: { ar: 'النبوة والوحي والكتب المقدسة', en: 'Prophecy, Revelation, and Sacred Scriptures' },
    category: 'scripture',
    summary: { ar: 'كيف يفهم كل دين معنى الوحي الإلهي ومنزلة النص المقدس وسلسلة الأنبياء.', en: 'Contrasting concepts of divine revelation, textual inspiration, and the finality of prophecy.' },
    positions: [
      {
        religion: 'islam',
        stance: { ar: 'القرآن هو كلام الله المنزل لفظاً ومعنى على محمد خاتم النبيين، وما سبقه من كتب سماوية أصابها التحريف أو التغيير النصي/التأويلي وفق الآراء الإسلامية المتنوعة.', en: 'The Quran is God’s verbatim word revealed to Muhammad, seal of the prophets; earlier revelations are acknowledged with varying views on textual or interpretive alteration (tahrif).' },
        internalDiversity: { ar: 'خلاف تاريخي بين المفسرين حول مدى "التحريف": أهو تحريف للمعنى والتأويل فقط (رأي عدد من المتقدمين كابن عباس والرازي) أم للفظ والنص أيضاً.', en: 'Classical debate over whether tahrif means misinterpretation of meaning or textual alteration.' },
        keyTexts: { ar: 'الأحزاب 40، المائدة 48.', en: 'Quran 33:40; Quran 5:48.' },
      },
      {
        religion: 'christianity',
        stance: { ar: 'الكتاب المقدس موحى به من الله عبر كتّاب بشر (بدرجات فهم مختلفة للوحي اللفظي مقابل الفكري)، والوحي الأعلى هو شخص المسيح نفسه.', en: 'Scripture is divinely inspired through human authors; ultimate revelation is the person of Jesus Christ himself.' },
        internalDiversity: { ar: 'القراءة الحرفية عند بعض الإنجيليين مقابل القراءة التاريخية النقدية والرمزية لدى الكاثوليكية والأرثوذكسية والبروتستانتية الليبرالية.', en: 'Evangelical inerrancy contrasts with Catholic, Orthodox, and mainline historical-critical readings.' },
        keyTexts: { ar: '2 تيموثاوس 3: 16، عبرانيين 1: 1–2.', en: '2 Timothy 3:16; Hebrews 1:1–2.' },
      },
      {
        religion: 'judaism',
        stance: { ar: 'التوراة هي الوحي التأسيسي على جبل سيناء، ويتلوها الأنبياء والكتابات، ولا يُقبل يسوع ولا محمد كنبيين شرعيين.', en: 'Torah revealed at Sinai stands as the foundational covenant, followed by Prophets and Writings; neither Jesus nor Muhammad is accepted as a prophet.' },
        internalDiversity: { ar: 'الأرثوذكسية تؤكد التنزيل اللفظي المباشر، بينما تقرأ المحافظة والإصلاحية النص بوصفه لقاءً إلهياً إنسانياً تاريخياً.', en: 'Orthodoxy upholds direct Sinaitic dictation; Conservative and Reform emphasize human-divine encounter.' },
        keyTexts: { ar: 'تثنية 34: 10، عدد 12: 6–8.', en: 'Deuteronomy 34:10; Numbers 12:6–8.' },
      },
    ],
    convergencePoints: { ar: 'اعتبار الوحي مصدر هداية وتشريع وأخلاق يتجاوز العقل الفردي المحدود.', en: 'Revelation serves as a transcendent source of meaning, law, and ethics.' },
    divergencePoints: { ar: 'التصور اللفظي الحرفي للوحي القرآني مقابل التجسد والتدخل البشري في تدوين الكتاب المقدس.', en: 'Verbatim dictation model of the Quran vs. inspired human authorship and incarnational Word.' },
    historicalAcademicView: { ar: 'يعامل النقد التاريخي جميع النصوص الدينية كمصادر أدبية وتاريخية تشكلت في سياقاتها الثقافية واللغوية.', en: 'Historical-critical scholarship investigates all canons as historically situated textual traditions.' },
    sources: ['metzger-canon', 'suyuti-itqan', 'schiffman-judaism'],
  },
];

export const TAFSIR_COMPARISONS: TafsirComparisonEntry[] = [
  {
    id: 'ayat-kursi',
    verseRef: { ar: 'سورة البقرة: 255 (آية الكرسي)', en: 'Surah al-Baqarah 2:255 (Ayat al-Kursi)' },
    arabicText: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ... وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ',
    englishTranslation: 'God—there is no deity except Him, the Ever-Living, the Sustainer of existence. Neither drowsiness overtakes Him nor sleep... His Kursi extends over the heavens and the earth.',
    interpretations: [
      {
        exegete: { ar: 'الإمام الطبري', en: 'al-Tabari' },
        school: { ar: 'تفسير بالمأثور (سني)', en: 'Sunni Bil-Ma’thur' },
        method: 'bil_mathur',
        summary: { ar: 'يورد القولين المأثورين عن ابن عباس: أن "الكرسي" هو العلم، أو موضع القدمين، ويرجح معنى العلم في رواية مشهورة استناداً إلى سياق السعة والحفظ.', en: 'Presents classical reports glossing "Kursi" either as divine knowledge or footstool, highlighting the contextual link to encompassing knowledge and preservation.' },
      },
      {
        exegete: { ar: 'الزمخشري', en: 'al-Zamakhshari' },
        school: { ar: 'تفسير لغوي اعتزالي', en: 'Mu‘tazili Linguistic' },
        method: 'linguistic',
        summary: { ar: 'يؤكد أن "الكرسي" تمثيل وتصوير لعظمة الله وسلطانه دون جسمية أو مكان، تنزيهاً لذاته عن التشبيه.', en: 'Reads "Kursi" as a figurative representation of supreme sovereignty, ruling out any corporeal or spatial attribute.' },
      },
      {
        exegete: { ar: 'فخر الدين الرازي', en: 'Fakhr al-Din al-Razi' },
        school: { ar: 'تفسير فلسفي وكلامي (أشعري)', en: 'Ash‘ari Philosophical' },
        method: 'philosophical',
        summary: { ar: 'يستنبط براهين التوحيد والقيومية من كل اسم وصفة، ويربط "وسع كرسيه" بقدرة الله وعلمه الشامل الممتد على الموجودات.', en: 'Derives metaphysical proofs of necessary existence and omniscience from every divine attribute in the verse.' },
      },
      {
        exegete: { ar: 'العلامة الطباطبائي', en: 'Allamah Tabataba’i' },
        school: { ar: 'تفسير الميزان (إمامي)', en: 'Twelver Shia (al-Mizan)' },
        method: 'shia',
        summary: { ar: 'يشرح أن "الكرسي" مرتبة من مراتب العلم والتدبير الإلهي الحافظ للكون، ويفسره في ضوء منظومة آيات القرآن الأخرى لا بالمعنى الحسي.', en: 'Frames "Kursi" as a metaphysical domain of divine knowledge and cosmic governance interpreted intra-Quranically.' },
      },
    ],
  },
  {
    id: 'ayat-istawa',
    verseRef: { ar: 'سورة طه: 5 (الاستواء على العرش)', en: 'Surah Taha 20:5 (Istawa over the Throne)' },
    arabicText: 'الرَّحْمَٰنُ عَلَى الْعَرْشِ اسْتَوَىٰ',
    englishTranslation: 'The Most Merciful established/rose above the Throne.',
    interpretations: [
      {
        exegete: { ar: 'ابن كثير', en: 'Ibn Kathir' },
        school: { ar: 'أهل الحديث / سلفي', en: 'Ahl al-Hadith' },
        method: 'bil_mathur',
        summary: { ar: 'يمرّها كما جاءت من غير تكييف ولا تشبيه ولا تعطيل ولا تمثيل، مع الإشارة إلى قول مالك: الاستواء معلوم والكيف مجهول.', en: 'Affirms the phrasing without defining modality, likeness, or negation, echoing Imam Malik’s classic maxim.' },
      },
      {
        exegete: { ar: 'أبو جعفر الطوسي', en: 'al-Shaykh al-Tusi' },
        school: { ar: 'التبيان (إمامي كلامي)', en: 'Twelver Kalam' },
        method: 'shia',
        summary: { ar: 'يؤول الاستواء بمعنى الاستيلاء والملك والتدبير المطلق للكون، لاستحالة التحيز والمكان في حق الله عقلاً.', en: 'Interprets istawa metaphorically as absolute dominion and governance, excluding spatial location.' },
      },
      {
        exegete: { ar: 'القرطبي', en: 'al-Qurtubi' },
        school: { ar: 'مالكي أشعري', en: 'Maliki Ash‘ari' },
        method: 'bil_ray',
        summary: { ar: 'يعرض قولي السلف بالسكوت عن الكيف وقول المتأخرين بالتأويل بمعنى العلوّ المعنوي والسلطان، مع تنزيه الله عن الحيز.', en: 'Surveys both early non-modal affirmation and later figurative interpretation, insisting on divine transcendence beyond space.' },
      },
    ],
  },
];

export const FIQH_COMPARISON_ROWS: FiqhComparisonRow[] = [
  {
    id: 'wudu-touch',
    topic: { ar: 'انتقاض الوضوء بلمس المرأة', en: 'Does touching the opposite sex nullify wudu?' },
    category: 'worship',
    hanafi: { ar: 'لا ينقض إلا إذا كان فاحشاً مع حصول الملامسة المحددة.', en: 'Does not nullify under ordinary contact.' },
    maliki: { ar: 'ينقض إذا قُصدت اللذة أو وُجدت.', en: 'Nullifies if accompanied by desire or pleasure.' },
    shafii: { ar: 'ينقض بمجرد التقاء البشرتين لغير المحارم.', en: 'Nullifies upon direct skin contact with non-mahrams.' },
    hanbali: { ar: 'ينقض إن كان لشهوة (المعتمد).', en: 'Nullifies if accompanied by desire (standard view).' },
    jaafari: { ar: 'لا ينقض الوضوء مطلقاً.', en: 'Does not nullify wudu.' },
    zaydi: { ar: 'لا ينقض بمجرد اللمس.', en: 'Ordinary contact does not nullify.' },
    ibadi: { ar: 'لا ينقض إلا ما أوجب الجنابة أو الشهوة المعتبرة عند بعضهم.', en: 'Ordinary contact does not nullify.' },
    sourceNote: { ar: 'بداية المجتهد لابن رشد؛ الفقه على المذاهب الأربعة؛ شرائع الإسلام.', en: 'Ibn Rushd’s Bidayat al-Mujtahid; Shara’i al-Islam.' },
  },
  {
    id: 'basmala-fatiha',
    topic: { ar: 'الجهر بالبسملة في الصلاة الجهرية', en: 'Aloud recitation of the Basmala in loud prayers' },
    category: 'worship',
    hanafi: { ar: 'تُقرأ سراً دائماً.', en: 'Always recited silently.' },
    maliki: { ar: 'لا تُقرأ في الفرض عند المشهور (وتُستحب عند البعض في النفل).', en: 'Omitted in obligatory prayers in the standard Maliki view.' },
    shafii: { ar: 'آية من الفاتحة، يُجهر بها في الجهرية.', en: 'Considered part of al-Fatiha and recited aloud.' },
    hanbali: { ar: 'يُسرّ بها غالباً.', en: 'Generally recited silently.' },
    jaafari: { ar: 'جزء من كل سورة ويُجهر بها وجوباً أو استحباباً مؤكداً.', en: 'Integral to each surah; recited aloud.' },
    zaydi: { ar: 'يُجهر بها (أو قول بالإسرار في رواية).', en: 'Aloud in the prominent Zaydi position.' },
    ibadi: { ar: 'تُقرأ سراً على المشهور (وفيه قول بالترك).', en: 'Silently in the common Ibadi view.' },
    sourceNote: { ar: 'المجموع للنووي؛ المغني لابن قدامة؛ الخلاف للطوسي.', en: 'al-Nawawi; Ibn Qudama; al-Tusi’s al-Khilaf.' },
  },
  {
    id: 'marriage-wali',
    topic: { ar: 'اشتراط الولي في زواج المرأة البالغة العاقلة', en: 'Guardian (wali) requirement for adult woman’s marriage' },
    category: 'family',
    hanafi: { ar: 'يصح العقد بعبارتها دون ولي (مع حق الاعتراض للكفاءة).', en: 'Valid without guardian consent (with suitability caveats).' },
    maliki: { ar: 'يشترط الولي لصحة العقد.', en: 'Guardian required for validity.' },
    shafii: { ar: 'يشترط الولي لصحة العقد.', en: 'Guardian required for validity.' },
    hanbali: { ar: 'يشترط الولي لصحة العقد.', en: 'Guardian required for validity.' },
    jaafari: { ar: 'لا يُشترط للثيب، وفي البكر خلاف والمشهور اشتراطه احتياطاً.', en: 'Not required for previously married women; widely cautioned for virgins.' },
    zaydi: { ar: 'يشترط الولي على المذهب الهادوي.', en: 'Required in the Hadawi Zaydi view.' },
    ibadi: { ar: 'يشترط الولي لصحة العقد.', en: 'Required for validity.' },
    sourceNote: { ar: 'الهداية للمرغيناني؛ تحرير الوسيلة؛ شرح النيل.', en: 'al-Hidaya; Sharh al-Nil.' },
  },
];
