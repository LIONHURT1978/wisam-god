import type { EncyclopediaArticle } from '../types/encyclopedia';
import { ARCHIVAL_IMAGES } from './assets';

export const ENCYCLOPEDIA_ARTICLES: EncyclopediaArticle[] = [
  {
    id: 'islam-origins-history',
    religion: 'islam',
    category: 'history',
    title: {
      ar: 'نشأة الإسلام وتطور الدولة والتاريخ الإسلامي',
      en: 'Origins of Islam and Historical Evolution of Islamic Polities',
    },
    subtitle: {
      ar: 'من الجزيرة العربية في القرن السادس الميلادي حتى العصر الحديث',
      en: 'From 6th-Century Arabia to the Contemporary Muslim World',
    },
    summary: {
      ar: 'مسح تاريخي موثق يتناول البيئة العربية قبل الإسلام، والدعوة المكية والمدينة، والخلافة الراشدة، والدول الأموية والعباسية والأندلسية والعثمانية، مع التمييز بين المصادر الأولية والبحث الأكاديمي المعاصر.',
      en: 'A documented historical survey covering pre-Islamic Arabia, the Meccan and Medinan phases, the Rashidun Caliphate, the Umayyad, Abbasid, Andalusian, and Ottoman eras, distinguishing primary chronicles from modern historiography.',
    },
    era: '570 – 2026 م',
    readTimeMin: 18,
    image: ARCHIVAL_IMAGES.islamArchitecture,
    status: 'documented',
    relatedIds: ['prophet-muhammad-encyclopedia', 'saqifa-succession', 'first-fitna-jamal-siffin', 'karbala-event'],
    sources: [
      {
        id: 'tabari-tarikh',
        author: { ar: 'أبو جعفر محمد بن جرير الطبري', en: 'Abu Ja‘far al-Tabari' },
        title: { ar: 'تاريخ الرسل والملوك', en: 'History of the Prophets and Kings' },
        year: '915 م',
        type: 'primary',
        school: { ar: 'سني (مؤرخ ومفسر)', en: 'Sunni Historian & Exegete' },
        reliabilityNote: {
          ar: 'مصدر حولي أساسي يحفظ أسانيد متعددة متضاربة أحياناً دون فرض رواية واحدة.',
          en: 'Foundational annalistic chronicle preserving multiple, sometimes conflicting chains of transmission.',
        },
      },
      {
        id: 'ibn-hisham-sira',
        author: { ar: 'عبد الملك بن هشام (عن ابن إسحاق)', en: 'Ibn Hisham (redacting Ibn Ishaq)' },
        title: { ar: 'السيرة النبوية', en: 'The Life of the Prophet' },
        year: '833 م',
        type: 'primary',
        school: { ar: 'سيرة مبكرة', en: 'Early Sirah Tradition' },
        reliabilityNote: {
          ar: 'أقدم سيرة كاملة واصلتنا بتهذيب ابن هشام مع إشارات لمحذوفات من أصل ابن إسحاق.',
          en: 'Earliest extant comprehensive biography, edited by Ibn Hisham from Ibn Ishaq’s lost original.',
        },
      },
      {
        id: 'hodgson-venture',
        author: { ar: 'مارشال هودجسون', en: 'Marshall G. S. Hodgson' },
        title: { ar: 'مغامرة الإسلام (The Venture of Islam)', en: 'The Venture of Islam' },
        year: '1974 م',
        type: 'academic',
        school: { ar: 'أكاديمي تاريخي مقارن', en: 'Academic World Historian' },
        reliabilityNote: {
          ar: 'دراسة أكاديمية مرجعية لتمييز البعد الديني عن الحضاري في التاريخ الإسلامي.',
          en: 'Landmark academic study distinguishing religious faith from broader Islamicate civilization.',
        },
      },
    ],
    sections: [
      {
        id: 'pre-islamic',
        heading: { ar: '1. الجزيرة العربية قبل الإسلام', en: '1. Arabia Before Islam' },
        layer: 'historical_narrative',
        introText: {
          ar: 'شهدت الجزيرة العربية قبيل البعثة تنوعاً دينياً واجتماعياً واسعاً؛ فإلى جانب التعددية الدينية المحلية حول الكعبة، وجدت مجتمعات يهودية مؤثرة في يثرب وخيبر واليمن، ومجتمعات مسيحية في نجران والحيرة وشمال الجزيرة، فضلاً عن الحنفاء الموحّدين.',
          en: 'Arabia prior to Islam was religiously and socially diverse. Alongside local polytheistic practices centered around the Kaaba, established Jewish communities thrived in Yathrib, Khaybar, and Yemen, Christian communities flourished in Najran, al-Hira, and the north, and monotheistic Hanifs existed independently.',
        },
        advancedText: {
          ar: 'تؤكد النقوش السبئية والحميرية والنبطية المكتشفة في القرن العشرين أن فكرة الإله الواحد (الرحمنان في جنوب الجزيرة، ولفظ الجلالة الله في الشمال) كانت حاضرة في الفضاء الديني قبل القرن السابع، مما يجعل التحول الديني في مكة ممتداً في سياق إقليمي متفاعل مع إمبراطوريتي بيزنطة وفارس.',
          en: 'Twentieth-century epigraphic discoveries in South Arabian and Nabataean scripts demonstrate that monotheistic vocabulary (such as Rahmanan in South Arabia and Allah in the north) circulated well before the seventh century, situating Meccan religion within a late antique world shaped by Byzantium and Sasanian Persia.',
        },
      },
      {
        id: 'mecca-medina',
        heading: { ar: '2. الدعوة في مكة والهجرة وتأسيس المجتمع المدني', en: '2. Meccan Mission, Hijra, and the Medinan Polity' },
        layer: 'tradition',
        introText: {
          ar: 'بدأت الدعوة الإسلامية في مكة قرابة عام 610م بالتركيز على التوحيد واليوم الآخر والعدالة الاجتماعية، وواجهت معارضة متصاعدة من الزعامات القرشية. في عام 622م هاجر النبي محمد والمسلمون إلى يثرب (المدينة المنورة)، ويمثل هذا العام بداية التقويم الهجري، حيث وُضعت "صحيفة المدينة" التي نظمت العلاقة بين المهاجرين والأنصار والقبائل اليهودية.',
          en: 'Beginning around 610 CE in Mecca, the mission emphasized strict monotheism, accountability in the hereafter, and social equity, encountering mounting opposition from Qurayshi elites. The migration (Hijra) to Yathrib (Medina) in 622 CE inaugurated the Islamic calendar and produced the Constitution of Medina, regulating alliances among migrants, locals, and Jewish tribes.',
        },
        advancedText: {
          ar: 'يتناول المؤرخون المعاصرون "صحيفة المدينة" باعتبارها واحدة من أهم الوثائق التأسيسية المبكرة في تاريخ التنظيم السياسي، إذ تعرف "الأمة" في بنودها الأولى كتحالف سياسي ودفاعي تعددي يتسع لجماعات دينية مختلفة، بينما يختلف الباحثون حول تاريخ تحرير كل بند منها وترابطها الزمني.',
          en: 'Modern historians often treat the Constitution of Medina as a remarkably early constitutional text, initially defining the "ummah" as a pluralistic political and defensive confederation encompassing distinct religious communities, though scholars debate whether all clauses were drafted simultaneously or compiled over several years.',
        },
      },
      {
        id: 'caliphates-empires',
        heading: { ar: '3. من الخلافة الراشدة إلى الدولة العثمانية والعصر الحديث', en: '3. From the Rashidun Caliphate to the Ottoman & Modern Eras' },
        layer: 'academic',
        introText: {
          ar: 'بعد وفاة النبي عام 632م توالى عصر الخلافة الراشدة (632–661م)، ثم الدولة الأموية في دمشق (661–750م)، فالدولة العباسية في بغداد (750–1258م) التي شهدت ازدهار الترجمة والعلوم والفلسفة والفقه. وتزامناً مع ذلك قامت دول مستقلة في الأندلس والمغرب ومصر وإيران، وصولاً إلى الإمبراطورية العثمانية والصفوية والمغولية ثم عصر الدول الوطنية الحديثة.',
          en: 'Following Muhammad’s death in 632 CE came the Rashidun Caliphate (632–661), the Umayyad dynasty in Damascus (661–750), and the Abbasid dynasty in Baghdad (750–1258), a golden era of translation, sciences, philosophy, and jurisprudence. Parallel polities rose in al-Andalus, North Africa, Egypt, and Persia, followed by the Ottoman, Safavid, and Mughal empires, and later modern nation-states.',
        },
        advancedText: {
          ar: 'يرى مؤرخو القانون والسياسة أن فكرة "الخلافة الموحدة" كانت واقعاً سياسياً لفترة مبكرة قصيرة نسبياً، سرعان ما تعددت بعدها الشرعيات الدينية والسياسية بين خلافة عباسية، وخلافة أموية في قرطبة، وخلافة فاطمية إسماعيلية في القاهرة، وإمامة زيدية وإباضية. كما أفضى تفاعل الفقه مع العرف والإدارة إلى ظهور مؤسسات متمايزة كالقضاء والوقف والمدارس النظامية.',
          en: 'Legal and political historians note that unified caliphal sovereignty lasted a relatively brief period before multiple competing claims emerged simultaneously: Abbasids in Baghdad, Umayyads in Córdoba, Ismaili Fatimids in Cairo, alongside Zaydi and Ibadi imamates. Institutional evolution crystallized around endowments (waqf), judicial courts, and madrasa networks.',
        },
      },
    ],
  },
  {
    id: 'prophet-muhammad-encyclopedia',
    religion: 'islam',
    category: 'prophet',
    title: {
      ar: 'النبي محمد صلى الله عليه وسلم: السيرة والتاريخ والمصادر',
      en: 'Prophet Muhammad: Biography, History, and Source Analysis',
    },
    subtitle: {
      ar: 'دراسة موسوعية تجمع السيرة التقليدية والمصادر الإسلامية وغير الإسلامية',
      en: 'An encyclopedic study synthesizing traditional sirah with Islamic and non-Islamic sources',
    },
    summary: {
      ar: 'يتناول هذا المدخل نسب النبي محمد ونشأته، وبداية الوحي، ومراحل الدعوة، والهجرة، وأسرته، ودوره السياسي والاجتماعي، والسنة النبوية، ومكانته في الحضارة الإنسانية، مع تحليل نقدي للمصادر المبكرة والروايات غير الإسلامية.',
      en: 'Covers Muhammad’s lineage, upbringing, first revelation, phases of preaching, Hijra, family, political and social leadership, prophetic tradition (Sunnah), civilizational impact, and critical comparison of early Islamic and non-Islamic attestations.',
    },
    era: '570 – 632 م',
    readTimeMin: 22,
    image: ARCHIVAL_IMAGES.heroManuscripts,
    status: 'documented',
    relatedIds: ['islam-origins-history', 'quran-sciences-tafsir', 'hadith-sciences-canon', 'saqifa-succession'],
    sources: [
      {
        id: 'ibn-sad-tabaqat',
        author: { ar: 'محمد بن سعد البغدادي', en: 'Ibn Sa‘d' },
        title: { ar: 'الطبقات الكبرى', en: 'Kitab al-Tabaqat al-Kubra' },
        year: '845 م',
        type: 'primary',
        school: { ar: 'محدث ومؤرخ مبكر', en: 'Early Traditionist & Biographer' },
        reliabilityNote: {
          ar: 'مرجع أساسي للسيرة والأنساب وتراجم الصحابة والتابعين.',
          en: 'Essential biographical dictionary for the Prophet, companions, and successors.',
        },
      },
      {
        id: 'hoyland-seeing-islam',
        author: { ar: 'روبرت هولاند', en: 'Robert G. Hoyland' },
        title: { ar: 'رؤية الإسلام كما رآه الآخرون', en: 'Seeing Islam As Others Saw It' },
        year: '1997 م',
        type: 'academic',
        school: { ar: 'أكاديمي (مصادر سريانية ويونانية)', en: 'Academic (Non-Muslim Primary Texts)' },
        reliabilityNote: {
          ar: 'يجمع ويحلل أقدم الإشارات غير الإسلامية إلى النبي والفتوحات في القرن السابع.',
          en: 'Compiles and analyzes the earliest seventh-century non-Muslim references to Muhammad and the Arab conquests.',
        },
      },
    ],
    sections: [
      {
        id: 'lineage-youth',
        heading: { ar: '1. النسب والمولد والنشأة قبل البعثة', en: '1. Lineage, Birth, and Early Life' },
        layer: 'historical_narrative',
        introText: {
          ar: 'وُلد محمد بن عبد الله بن عبد المطلب في مكة من بني هاشم إحدى بطون قريش، وتؤرخ المصادر التقليدية ولادته في "عام الفيل" (حوالي 570م). نشأ يتيماً في كفالة جده عبد المطلب ثم عمه أبي طالب، وعمل في الرعي والتجارة، وعُرف قبل البعثة بـ"الصادق الأمين"، وتزوج خديجة بنت خويلد وهو في الخامسة والعشرين تقريباً.',
          en: 'Muhammad ibn Abd Allah ibn Abd al-Muttalib was born into the Banu Hashim clan of Quraysh in Mecca, traditionally dated to the Year of the Elephant (c. 570 CE). Orphaned early, he was raised by his grandfather and then his uncle Abu Talib. Known as trustworthy (al-Amin), he worked in trade and married Khadija bint Khuwaylid around age twenty-five.',
        },
        advancedText: {
          ar: 'يشير الباحثون الأكاديميون إلى أن تواريخ ما قبل الهجرة تعتمد على حسابات لاحقة تقريبية (مثل مطابقة عام الفيل مع حملة أبرهة)، في حين تحظى الخطوط العريضة لنسبه الهاشمي، ورعاية أبي طالب له، وزواجه من خديجة، ومكانته الأخلاقية قبل البعثة بقبول واسع في مختلف المدارس الإسلامية والبحث التاريخي.',
          en: 'Academic historians caution that pre-Hijra chronologies rest on retrospective synchronisms (such as linking the birth to Abraha’s campaign), whereas the core outline—Hashimite lineage, Abu Talib’s guardianship, marriage to Khadija, and respected standing in Mecca—enjoys broad convergence across Muslim traditions and scholarship.',
        },
      },
      {
        id: 'revelation-legacy',
        heading: { ar: '2. بداية الوحي والدعوة وأثره التاريخي', en: '2. Beginning of Revelation and Civilizational Impact' },
        layer: 'scripture',
        introText: {
          ar: 'وفق الرواية الإسلامية بدأ الوحي في غار حراء بنزول أوائل سورة العلق: ﴿اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ﴾ (العلق: 1). استمر نزول القرآن نحو ثلاث وعشرين سنة متفرقة بين مكة والمدينة، وجمع بين العقيدة والتشريع والأخلاق والإصلاح الاجتماعي والقصص القرآني.',
          en: 'According to Islamic tradition, revelation began in the cave of Hira with the opening verses of Surah al-Alaq (96:1). Over approximately twenty-three years in Mecca and Medina, the Quranic revelation addressed monotheism, ethics, law, social justice, and prophetic narratives.',
        },
        advancedText: {
          ar: 'يركز المؤرخون غير المسلمين على أن أقدم الوثائق المعاصرة من خارج التراث الإسلامي — مثل حولية توماس الكاهن السريانية (حوالي 640م) ورسالة سبوس الأرمني (حوالي 660م) — تؤكد وجود شخصية قيادية وتوحيدية عربية تدعى محمداً، أثرّت جذرياً في خارطة الشرق الأدنى القديم، حتى وإن صاغت تلك النصوص موقفها من منظور لاهوتي مسيحي معارض.',
          en: 'Seventh-century non-Muslim witnesses—such as the Syriac Chronicle of Thomas the Presbyter (c. 640 CE) and the Armenian history attributed to Sebeos (c. 660 CE)—independently attest to an influential Arabian monotheistic leader named Muhammad who dramatically reshaped Near Eastern geopolitics, albeit interpreted through Christian apologetic lenses.',
        },
      },
      {
        id: 'family-wives-variation',
        heading: { ar: '3. الأسرة والزوجات واختلاف الروايات في السيرة', en: '3. Household, Marriages, and Divergent Sirah Narratives' },
        layer: 'academic',
        introText: {
          ar: 'كان للنبي أربع بنات وفق الرواية الأكثر شهرة (زينب ورقية وأم كلثوم وفاطمة) وثلاثة أبناء توفوا صغاراً (القاسم وعبد الله وإبراهيم). وتعد زوجاته "أمهات المؤمنين"، ومن أبرزهن خديجة بنت خويلد، وعائشة بنت أبي بكر، وحفصة بنت عمر، وأم سلمة، وزينب بنت جحش.',
          en: 'According to the majority Sunni account, Muhammad had four daughters (Zaynab, Ruqayya, Umm Kulthum, and Fatima) and three sons who died in infancy (al-Qasim, Abd Allah, and Ibrahim). His wives, titled Mothers of the Believers, included Khadija, Aisha, Hafsa, Umm Salama, and Zaynab bint Jahsh.',
        },
        advancedText: {
          ar: 'تبرز خلافات تاريخية وعقدية مهمة بين المدارس حول تفاصيل محددة؛ فبينما يذهب جمهور أهل السنة إلى أن رقية وأم كلثوم وزينب بناته من صلبه من خديجة، تذكر بعض المصادر الشيعية رأياً يناقش احتمال كون بعضهن ربيبات، كما تختلف التقديرات التاريخية والحديثية حول عمر بعض الزوجات عند الزواج (خاصة عائشة بنت أبي بكر) استناداً إلى مقارنة الروايات الزمنية الأخرى بأحداث السيرة.',
          en: 'Significant intra-Muslim debates exist on biographical details: while most Sunni authorities regard all four daughters as biological children of Muhammad and Khadija, some Shia scholars debate whether certain elder daughters were stepdaughters. Likewise, historians compare chronological reports regarding Aisha’s age at marriage against parallel Sirah milestones, generating substantial modern academic discussion.',
        },
      },
    ],
  },
  {
    id: 'quran-sciences-tafsir',
    religion: 'islam',
    category: 'quran_tafsir',
    title: {
      ar: 'علوم القرآن ومناهج التفسير وتاريخ المصحف',
      en: 'Quranic Sciences, Exegetical Methods, and History of the Mushaf',
    },
    subtitle: {
      ar: 'من التدوين الأول والجمع العثماني إلى مدارس التفسير السنية والشيعية والكلامية',
      en: 'From early compilation and the Uthmanic codex to Sunni, Shia, and philosophical tafsir traditions',
    },
    summary: {
      ar: 'دراسة شاملة في جمع القرآن وتاريخ المصحف والقراءات المتواترة والشاذة، وأسباب النزول، والناسخ والمنسوخ، والمحكم والمتشابه، ومقارنة مناهج الطبري وابن كثير والقرطبي والزمخشري والرازي والطوسي والطباطبائي.',
      en: 'A comprehensive overview of Quranic compilation, canonical readings (qira’at), occasions of revelation (asbab al-nuzul), abrogation, clear and allegorical verses, and the exegetical methodologies of al-Tabari, Ibn Kathir, al-Qurtubi, al-Zamakhshari, al-Razi, al-Tusi, and Tabataba’i.',
    },
    era: '610 م – العصر الحديث',
    readTimeMin: 16,
    status: 'documented',
    relatedIds: ['hadith-sciences-canon', 'islam-origins-history'],
    sources: [
      {
        id: 'suyuti-itqan',
        author: { ar: 'جلال الدين السيوطي', en: 'Jalal al-Din al-Suyuti' },
        title: { ar: 'الإتقان في علوم القرآن', en: 'al-Itqan fi Ulum al-Quran' },
        year: '1505 م',
        type: 'primary',
        school: { ar: 'شافعي أشعري', en: 'Shafi‘i Ash‘ari' },
        reliabilityNote: { ar: 'أوسع موسوعة تراثية جامعة لعلوم القرآن الكلاسيكية.', en: 'Most comprehensive classical compendium of Quranic sciences.' },
      },
      {
        id: 'zarkashi-burhan',
        author: { ar: 'بدر الدين الزركشي', en: 'Badr al-Din al-Zarkashi' },
        title: { ar: 'البرهان في علوم القرآن', en: 'al-Burhan fi Ulum al-Quran' },
        year: '1392 م',
        type: 'primary',
        school: { ar: 'شافعي', en: 'Shafi‘i' },
        reliabilityNote: { ar: 'أصل منهجي متقدم في علوم النص القرآني.', en: 'Pioneering methodological treatise on Quranic sciences.' },
      },
    ],
    sections: [
      {
        id: 'mushaf-history',
        heading: { ar: '1. جمع القرآن وتاريخ المصحف والمخطوطات المبكرة', en: '1. Compilation, the Uthmanic Codex, and Early Manuscripts' },
        layer: 'academic',
        introText: {
          ar: 'تحكي الروايات الإسلامية المعتمدة أن القرآن حفظ في الصدور وكُتب متفرقاً في عهد النبي، ثم جُمع في صحف أيام أبي بكر الصديق، ووُحّد رسمه في مصاحف قياسية في عهد عثمان بن عفان لإزالة الخلاف حول القراءات الإقليمية، وأضيفت علامات النقط والتشكيل لاحقاً لتيسير القراءة.',
          en: 'Standard Islamic accounts report that the Quran was preserved orally and on scattered writing materials during Muhammad’s lifetime, gathered onto sheets under Abu Bakr, and standardized into official codices under Uthman ibn Affan to prevent regional recitation disputes, with diacritics and vowel marks added subsequently.',
        },
        advancedText: {
          ar: 'أظهرت الفحوص الكربونية لـ"مخطوطة برمنغهام" (التي تعود رقوقها تقريباً إلى 568–645م) ومخطوطات صنعاء (الطبقة السفلية والمحوة)، تطابقاً عالياً جداً مع البنية النصية السائدة للمصحف، مع رصد اختلافات إملائية وترتيبية محدودة في الطبقات الأقدم تغذي أبحاث النقد النصي والتاريخي حول مرحلة ما قبل التوحيد العثماني.',
          en: 'Radiocarbon testing of the Birmingham Quran manuscript (parchment dated c. 568–645 CE) and palimpsest studies of the Sana‘a manuscripts reveal remarkably close structural continuity with the standard text, alongside limited orthographic and ordering variants in pre-Uthmanic lower layers.',
        },
      },
      {
        id: 'tafsir-methods',
        heading: { ar: '2. مناهج التفسير الكبرى بين المأثور والرأي والفلسفة', en: '2. Major Exegetical Schools: Tradition, Reason, and Philosophy' },
        layer: 'tradition',
        introText: {
          ar: 'تنوعت مناهج المفسرين عبر العصور: فبرز "التفسير بالمأثور" (الطبري، ابن كثير) المعتمد على الآثار واللغة، و"التفسير اللغوي والاعتزالي" (الزمخشري)، و"التفسير الفقهي" (القرطبي)، و"التفسير الكلامي والفلسفي" (فخر الدين الرازي)، و"التفسير الإمامي الشيعي" (الطوسي في التبيان، الطبرسي في مجمع البيان، والطباطبائي في الميزان).',
          en: 'Classical tafsir branched into distinct methodologies: tradition-based exegesis (al-Tabari, Ibn Kathir), linguistic-Mu‘tazili analysis (al-Zamakhshari), legal exegesis (al-Qurtubi), philosophical-theological commentary (Fakhr al-Din al-Razi), and Twelver Shia exegesis (al-Tusi, al-Tabrisi, and Tabataba’i’s al-Mizan).',
        },
        advancedText: {
          ar: 'يمثل "الميزان في تفسير القرآن" للعلامة الطباطبائي نموذجاً بارزاً لمنهج "تفسير القرآن بالقرآن" مع توظيف فلسفي واجتماعي معاصر، كما يمثل "جامع البيان" للطبري نقلة حاسمة في توثيق القراءات والآثار والترجيح اللغوي، بينما يتجه "الكشاف" للزمخشري إلى البلاغة وتأويل المتشابه بما يوافق أصول العدل والتوحيد عند المعتزلة.',
          en: 'Tabataba’i’s al-Mizan exemplifies "interpreting the Quran through the Quran" coupled with philosophical engagement, al-Tabari’s Jami‘ al-Bayan pioneered systematic weighing of competing linguistic and transmitted views, and al-Zamakhshari’s al-Kashshaf shaped rhetorical exegesis across both Sunni and Shia scholarship despite its Mu‘tazili theological orientation.',
        },
      },
    ],
  },
  {
    id: 'hadith-sciences-canon',
    religion: 'islam',
    category: 'hadith',
    title: {
      ar: 'الحديث النبوي ومصادره وعلوم الرجال والدراية',
      en: 'Hadith Collections, Science of Men, and Critical Methodology',
    },
    subtitle: {
      ar: 'مقارنة الكتب الستة والموطأ والمسند والكتب الأربعة الشيعية ومعايير القبول والرد',
      en: 'Comparing Sunni canonical compilations, the Shia Four Books, and standards of authentication',
    },
    summary: {
      ar: 'استعراض موسوعي لنشأة تدوين الحديث النبوي، وأبرز المصادر السنية (البخاري ومسلم والسنن الأربع والموطأ ومسند أحمد) والشيعية (الكافي والفقيه والتهذيب والاستبصار)، ومنهج علم الرجال والجرح والتعديل.',
      en: 'Encyclopedic analysis of hadith codification, major Sunni works (Bukhari, Muslim, the four Sunan, Muwatta, Musnad Ahmad) and Twelver Shia works (al-Kafi, Man La Yahduruhu al-Faqih, al-Tahdhib, al-Istibsar), plus Ilm al-Rijal and authentication criteria.',
    },
    era: '750 – 1067 م',
    readTimeMin: 15,
    status: 'documented',
    relatedIds: ['quran-sciences-tafsir', 'islam-origins-history'],
    sources: [
      {
        id: 'ibn-salah-muqaddima',
        author: { ar: 'ابن الصلاح الشهرزوري', en: 'Ibn al-Salah' },
        title: { ar: 'مقدمة في علوم الحديث', en: 'Introduction to the Science of Hadith' },
        year: '1245 م',
        type: 'primary',
        school: { ar: 'شافعي محدث', en: 'Shafi‘i Hadith Theorist' },
        reliabilityNote: { ar: 'مرجع كلاسيكي معياري في تصنيف الصحيح والحسن والضعيف.', en: 'Classic reference defining sahih, hasan, and da‘if classifications.' },
      },
      {
        id: 'brown-hadith',
        author: { ar: 'جوناثان براون', en: 'Jonathan A. C. Brown' },
        title: { ar: 'الحديث: تراث النبي محمد في عالم العصور الوسطى والحديث', en: 'Hadith: Muhammad’s Legacy in the Medieval and Modern World' },
        year: '2009 م',
        type: 'academic',
        school: { ar: 'أكاديمي متخصص', en: 'Academic Specialist' },
        reliabilityNote: { ar: 'عرض أكاديمي متوازن لتطور علوم الحديث ومقارنة المنهجين التقليدي والاستشراقي.', en: 'Balanced academic survey comparing classical isnad criticism and modern Western scholarship.' },
      },
    ],
    sections: [
      {
        id: 'sunni-shia-canons',
        heading: { ar: '1. المدونات الحديثية الكبرى في المدارس الإسلامية', en: '1. Major Hadith Canons Across Traditions' },
        layer: 'tradition',
        introText: {
          ar: 'تعتمد المدرسة السنية بشكل مركزي على "الكتب الستة": صحيح البخاري وصحيح مسلم وسنن أبي داود والترمذي والنسائي وابن ماجه، إضافة إلى موطأ مالك ومسند أحمد. أما الإمامية الاثنا عشرية فتعتمد على "الكتب الأربعة": الكافي للكليني، ومن لا يحضره الفقيه للصدوق، وتهذيب الأحكام والاستبصار للطوسي. كما تعتمد الإباضية على "مسند الربيع بن حبيب".',
          en: 'Sunni scholarship centers on the Six Books (Sahih al-Bukhari, Sahih Muslim, and the Sunan of Abu Dawud, al-Tirmidhi, al-Nasa’i, and Ibn Majah), alongside Malik’s Muwatta and Ahmad’s Musnad. Twelver Shia jurisprudence relies on the Four Books (al-Kafi, Man La Yahduruhu al-Faqih, Tahdhib al-Ahkam, and al-Istibsar), while Ibadis preserve the Musnad of al-Rabi‘ ibn Habib.',
        },
        advancedText: {
          ar: 'يختلف مفهوم "الحديث" نفسه منهجياً: فعند أهل السنة يقتصر على المرفوع إلى النبي محمد (ص)، بينما يشمل عند الإمامية أقوال الأئمة الاثني عشر باعتبارهم امتداداً لبيان السنة النبوية. كما لا يعتبر الإمامية أي كتاب من الكتب الأربعة صحيحاً بأكمله (بخلاف مكانة الصحيحين عند جمهور السنة)، بل تخضع كل رواية فيه لفحص سندي ومتني مستقل.',
          en: 'The very scope of "hadith" differs methodologically: Sunni jurists restrict prophetic hadith to Muhammad, whereas Twelver Shia jurisprudence treats narrations of the Twelve Imams as authoritative transmissions of prophetic teaching. Notably, Twelver scholars explicitly reject declaring any of the Four Books wholly authentic, assessing each narration individually.',
        },
      },
      {
        id: 'rijal-criticism',
        heading: { ar: '2. علم الرجال والجرح والتعديل ومنهج القبول', en: '2. Biographical Evaluation (Ilm al-Rijal) and Grading' },
        layer: 'academic',
        introText: {
          ar: 'طوّر المسلمون منظومة نقدية دقيقة تُعرف بـ"الإسناد وعلم الرجال" لفحص عدالة الرواة وضبطهم واتصال السند، فصُنفت الأخبار إلى صحيح وحسن وضعيف وموضوع، وتطور لاحقاً نقد "المتن" ومقارنة الرواية بالقرآن والعقل والوقائع التاريخية.',
          en: 'Muslim scholars developed isnad criticism and biographical evaluation (Ilm al-Rijal) to examine narrators’ integrity, memory, and continuity of transmission, grading reports as sahih (sound), hasan (good), da‘if (weak), or fabricated, alongside content (matn) comparison with the Quran and historical consistency.',
        },
        advancedText: {
          ar: 'يدور نقاش أكاديمي واسع بين مدرسة "التشكيك المبكر" (مثل غولدزيهر وشاخت) ومدرسة "القبول الحذر وتحليل الأسانيد والمتون" (مثل موتزكي وشولر) حول مدى إمكانية إرجاع الأسانيد إلى القرن الهجري الأول، وكيف أسهمت الخلافات السياسية والعقدية في القرن الثاني في وضع أو توجيه بعض الأخبار.',
          en: 'Contemporary scholarship debates between early skeptical approaches (Goldziher, Schacht) and isnad-cum-matn analysis (Motzki, Schoeler) regarding how reliably chains trace back to the first Islamic century and how second-century doctrinal conflicts shaped transmitted materials.',
        },
      },
    ],
  },
  {
    id: 'christianity-history-jesus',
    religion: 'christianity',
    category: 'jesus',
    title: {
      ar: 'تاريخ المسيحية ويسوع المسيح والمجامع المسكونية',
      en: 'History of Christianity, Jesus of Nazareth, and the Ecumenical Councils',
    },
    subtitle: {
      ar: 'من فلسطين القرن الأول الميلادي إلى الانشقاق الكبير والإصلاح البروتستانتي',
      en: 'From 1st-century Palestine to the Great Schism and the Protestant Reformation',
    },
    summary: {
      ar: 'عرض علمي وتاريخي متوازن لحياة يسوع المسيح وفق الأناجيل والمصادر التاريخية والإسلامية، وانتشار المسيحية في الإمبراطورية الرومانية، والمجامع المسكونية الكبرى، وتبلور الطوائف الكاثوليكية والأرثوذكسية والبروتستانتية والمشرقية.',
      en: 'A balanced scholarly survey of Jesus of Nazareth across the Gospels, Roman-era sources, and Islam; the expansion of Christianity within Rome; major ecumenical councils; and the formation of Catholic, Orthodox, Oriental, and Protestant churches.',
    },
    era: '4 ق.م – 2026 م',
    readTimeMin: 18,
    image: ARCHIVAL_IMAGES.christianityArchitecture,
    status: 'documented',
    relatedIds: ['bible-canon-manuscripts', 'crucifixion-debate', 'christ-nature-debate'],
    sources: [
      {
        id: 'eusebius-history',
        author: { ar: 'يوسابيوس القيصري', en: 'Eusebius of Caesarea' },
        title: { ar: 'تاريخ الكنيسة', en: 'Ecclesiastical History' },
        year: '324 م',
        type: 'primary',
        school: { ar: 'مؤرخ كنيسة مبكر', en: 'Early Church Historian' },
        reliabilityNote: { ar: 'أقدم تاريخ متصل لانتشار المسيحية واضطهاداتها الأولى.', en: 'Earliest surviving narrative history of early Christianity.' },
      },
      {
        id: 'macculloch-christianity',
        author: { ar: 'ديارمايد ماكولوخ', en: 'Diarmaid MacCulloch' },
        title: { ar: 'المسيحية: ثلاثة آلاف سنة الأولى', en: 'Christianity: The First Three Thousand Years' },
        year: '2009 م',
        type: 'academic',
        school: { ar: 'أكاديمي تاريخي', en: 'Academic Historian' },
        reliabilityNote: { ar: 'مرجع أكاديمي شامل لتاريخ الكنائس الشرقية والغربية.', en: 'Sweeping academic history covering Eastern, Oriental, and Western traditions.' },
      },
    ],
    sections: [
      {
        id: 'jesus-perspectives',
        heading: { ar: '1. يسوع المسيح بين الرواية المسيحية والتاريخية والإسلامية', en: '1. Jesus Across Christian, Historical, and Islamic Perspectives' },
        layer: 'academic',
        introText: {
          ar: 'تقدّم الأناجيل القانونية الأربعة يسوع الناصري بوصفه المسيا وابن الله الذي عاش في فلسطين في القرن الأول الميلادي وبشّر بملكوت الله، وصلب وقام من بين الأموات. وفي الإسلام يُعد عيسى بن مريم رسولاً من أولي العزم وكلمة الله وروحاً منه وُلد من مريم العذراء بمعجزة، دون القول بألوهيته أو صلبه وفق القراءة السائدة.',
          en: 'The four canonical Gospels present Jesus of Nazareth as the Messiah and Son of God who proclaimed the Kingdom of God in 1st-century Palestine, was crucified, and rose from the dead. In Islam, Isa ibn Maryam is revered as a major prophet, Messiah, and miraculous birth of the Virgin Mary, while mainstream Islamic theology rejects his divinity and crucifixion.',
        },
        advancedText: {
          ar: 'يميز البحث التاريخي الأكاديمي بين "يسوع التاريخي" (الذي يتفق معظم المؤرخين غير اللاهوتيين على أنه كان معلماً يهودياً من الجليل تعمّد على يد يوحنا المعمدان وأعدمه الوالي الروماني بيلاطس البنطي صلباً قرابة 30–33م) وبين "مسيح الإيمان" الذي تشكلت صورته اللاهوتية الكاملة في رسائل بولس والأناجيل ومجامع القرون الأربعة الأولى.',
          en: 'Historical-critical scholarship distinguishes the "historical Jesus"—widely affirmed by historians as a first-century Galilean Jewish teacher baptized by John the Baptist and executed under Pontius Pilate around 30–33 CE—from the fully articulated theological Christology expressed in Pauline epistles, the Gospels, and the fourth-century councils.',
        },
      },
      {
        id: 'councils-schisms',
        heading: { ar: '2. المجامع المسكونية والانقسامات التاريخية الكبرى', en: '2. Ecumenical Councils and Historic Schisms' },
        layer: 'historical_narrative',
        introText: {
          ar: 'بعد اعتراف الإمبراطور قسطنطين بالمسيحية، انعقدت مجامع كبرى لتحديد العقيدة الرسمية: مجمع نيقية (325م)، والقسطنطينية (381م)، وأفسس (431م)، وخلقيدونية (451م). وأدت الخلافات حول طبيعة المسيح لاحقاً إلى تمايز كنيسة المشرق الآشورية والكنائس الأرثوذكسية المشرقية (القبطية والسريانية والأرمنية)، ثم الانشقاق الكبير بين روما والقسطنطينية عام 1054م، والإصلاح البروتستانتي عام 1517م.',
          en: 'Following Constantine’s legalization of Christianity, ecumenical councils defined orthodox doctrine: Nicaea (325), Constantinople (381), Ephesus (431), and Chalcedon (451). Christological debates produced enduring separations involving the Church of the East and Oriental Orthodox churches (Coptic, Syriac, Armenian), followed by the East–West Schism of 1054 and the Protestant Reformation of 1517.',
        },
        advancedText: {
          ar: 'يشير اللاهوتيون والمؤرخون المعاصرون إلى أن كثيراً من انقسامات أفسس وخلقيدونية لم تكن نابعة من خلاف جوهري بقدر ما تأثرت بالتوترات السياسية واللغوية بين الإسكندرية وأنطاكية والقسطنطينية وروما، مما يفسر نجاح الإعلانات المسكونية الحديثة في توقيع اتفاقيات تقارب حول صياغة طبيعة المسيح.',
          en: 'Modern historians and ecumenical theologians emphasize that many fifth-century fractures stemmed as much from imperial politics and Greek/Syriac/Coptic terminological misunderstandings as from irreconcilable theology, enabling landmark modern joint Christological declarations.',
        },
      },
    ],
  },
  {
    id: 'bible-canon-manuscripts',
    religion: 'christianity',
    category: 'bible',
    title: {
      ar: 'الكتاب المقدس: العهد القديم والجديد واختلاف القانون الكنسي',
      en: 'The Bible: Old and New Testaments, Manuscripts, and Canon Differences',
    },
    subtitle: {
      ar: 'الأسفار القانونية والأسفار القانونية الثانية وتاريخ المخطوطات والترجمات',
      en: 'Canonical and deuterocanonical books, textual transmission, and historical translations',
    },
    summary: {
      ar: 'تحليل موسوعي لبنية الكتاب المقدس، والأناجيل الأربعة، ورسائل بولس، وسفر الرؤيا، وأهم المخطوطات (السينائية والفاتيكانية ومخطوطات البحر الميت)، وأسباب اختلاف عدد الأسفار بين الكاثوليكية والأرثوذكسية والبروتستانتية.',
      en: 'Encyclopedic analysis of biblical structure, the four Gospels, Pauline epistles, Revelation, key manuscripts (Sinaiticus, Vaticanus, Dead Sea Scrolls), and canonical differences across Catholic, Orthodox, and Protestant traditions.',
    },
    era: '1000 ق.م – 400 م',
    readTimeMin: 14,
    status: 'documented',
    relatedIds: ['christianity-history-jesus', 'judaism-torah-talmud'],
    sources: [
      {
        id: 'metzger-canon',
        author: { ar: 'بروس متزغر', en: 'Bruce M. Metzger' },
        title: { ar: 'قانون العهد الجديد: أصله وتطوره وأهميته', en: 'The Canon of the New Testament' },
        year: '1987 م',
        type: 'academic',
        school: { ar: 'نقد نصي أكاديمي', en: 'Academic Textual Criticism' },
        reliabilityNote: { ar: 'مرجع كلاسيكي حول تاريخ تبلور أسفار العهد الجديد.', en: 'Authoritative academic study of New Testament canonization.' },
      },
    ],
    sections: [
      {
        id: 'canon-counts',
        heading: { ar: '1. اختلاف قانون الأسفار بين الكنائس', en: '1. Canonical Variations Across Churches' },
        layer: 'tradition',
        introText: {
          ar: 'تتفق جميع الكنائس على أسفار العهد الجديد الـ 27، لكنها تختلف في العهد القديم: تضم الكنيسة البروتستانتية 39 سفراً (مطابقة لترتيب التناخ العبري)، بينما تضم الكاثوليكية 46 سفراً بإضافة الأسفار القانونية الثانية المأخوذة من الترجمة السبعينية اليونانية، وتضم الأرثوذكسية الشرقية نحو 49–51 سفراً، وتحتفظ الكنيسة الإثيوبية بأوسع قانون يضم 81 سفراً.',
          en: 'All major Christian churches share the 27-book New Testament, yet Old Testament counts diverge: Protestant Bibles contain 39 books (matching the Hebrew Masoretic canon), Catholic Bibles include 46 (retaining the Septuagint deuterocanonical books), Eastern Orthodox canons hold roughly 49–51, and the Ethiopian Tewahedo canon encompasses 81 books.',
        },
        advancedText: {
          ar: 'يعود أصل هذا التفاوت إلى أن الكنيسة الأولى قرأت العهد القديم في غالبيتها باليونانية (السبعينية التي تُرجمت في الإسكندرية بدءاً من القرن الثالث ق.م)، في حين اعتمد الحاخامات بعد دمار الهيكل الثاني النص العبري الماسوري، وتبناه المصلحون البروتستانت في القرن السادس عشر.',
          en: 'This divergence traces back to antiquity: early Christians largely relied on the Greek Septuagint (translated in Alexandria from the 3rd century BCE), whereas rabbinic Judaism standardized the narrower Hebrew canon after 70 CE—a choice later echoed by 16th-century Protestant reformers.',
        },
      },
    ],
  },
  {
    id: 'judaism-torah-talmud',
    religion: 'judaism',
    category: 'torah',
    title: {
      ar: 'تاريخ اليهودية والتوراة والتلمود والمدارس الحاخامية',
      en: 'History of Judaism, Torah, Talmud, and Rabbinic Traditions',
    },
    subtitle: {
      ar: 'من عصر الهيكل الأول والثاني والشتات إلى التيارات الأرثوذكسية والمحافظة والإصلاحية',
      en: 'From the First and Second Temple periods and Diaspora to Orthodox, Conservative, and Reform movements',
    },
    summary: {
      ar: 'موسوعة متكاملة عن تاريخ بني إسرائيل، والتوراة والتناخ، والتلمود (المشناه والجمارا)، والمدراش والكابالا، والعقائد والشعائر اليهودية كالسبت والشريعة (الهلاخاه) والطعام الحلال (الكوشر)، وتنوع التيارات اليهودية المعاصرة.',
      en: 'A comprehensive overview of ancient Israelite history, Torah and Tanakh, Talmud (Mishnah and Gemara), Midrash, Kabbalah, core observances such as Shabbat, Halakha, and Kashrut, and modern Jewish denominations.',
    },
    era: '1200 ق.م – 2026 م',
    readTimeMin: 18,
    image: ARCHIVAL_IMAGES.judaismArchitecture,
    status: 'documented',
    relatedIds: ['bible-canon-manuscripts', 'islam-origins-history'],
    sources: [
      {
        id: 'schiffman-judaism',
        author: { ar: 'لورانس شيفمان', en: 'Lawrence H. Schiffman' },
        title: { ar: 'من النص إلى التقليد: تاريخ اليهودية في العصور القديمة', en: 'From Text to Tradition' },
        year: '1991 م',
        type: 'academic',
        school: { ar: 'أكاديمي متخصص في اليهودية', en: 'Academic Scholar of Judaism' },
        reliabilityNote: { ar: 'مرجع تاريخي حول تطور التوراة والتلمود وفرق الهيكل الثاني.', en: 'Foundational academic history of Second Temple and rabbinic Judaism.' },
      },
      {
        id: 'maimonides-guide',
        author: { ar: 'موسى بن ميمون (رمبام)', en: 'Moses Maimonides (Rambam)' },
        title: { ar: 'دلالة الحائرين', en: 'The Guide for the Perplexed' },
        year: '1190 م',
        type: 'primary',
        school: { ar: 'فلسفة يهودية أرسطية أندلسية', en: 'Andalusian Jewish Rationalism' },
        reliabilityNote: { ar: 'أبرز نص فلسفي ولاهوتي يهودي كُتب أصلاً بالعربية في العصر الوسيط.', en: 'Landmark medieval Jewish philosophical work originally composed in Judeo-Arabic.' },
      },
    ],
    sections: [
      {
        id: 'tanakh-talmud',
        heading: { ar: '1. النصوص المقدسة: التناخ والتلمود والمدراش والكابالا', en: '1. Sacred Texts: Tanakh, Talmud, Midrash, and Kabbalah' },
        layer: 'tradition',
        introText: {
          ar: 'يتكون الكتاب المقدس اليهودي (التناخ) من ثلاثة أقسام: التوراة (الأسفار الخمسة)، والأنبياء (نفيئيم)، والكتابات (كتوفيم). وتأتي "التوراة الشفوية" مدوّنة في المشناه (حوالي 200م) وشروحها في الجمارا، ليشكلا معاً "التلمود" (البابلي والأورشليمي). كما تشمل المكتبة اليهودية المدراش (التفسيرات القصصية والفقهية) والكابالا (التراث الصوفي الباطني).',
          en: 'The Hebrew Bible (Tanakh) comprises three divisions: Torah (Pentateuch), Nevi’im (Prophets), and Ketuvim (Writings). Rabbinic Judaism pairs this Written Torah with the Oral Torah codified in the Mishnah (c. 200 CE) and its commentary, the Gemara—together forming the Babylonian and Jerusalem Talmuds—supplemented by Midrash and mystical Kabbalah.',
        },
        advancedText: {
          ar: 'يتناول النقد التاريخي الحديث (مثل فرضية الوثائق المتعددة وتطوراتها المعاصرة) مراحل تحرير التوراة بين القرون العاشر والخامس قبل الميلاد لا سيما خلال السبي البابلي وبعده، بينما تتمسك الأرثوذكسية اليهودية بالتنزيل الإلهي المباشر للتوراة على موسى في سيناء. كما تجدر الإشارة إلى رفض "القرائين" لسلطة التلمود واقتصارهم على النص المكتوب.',
          en: 'Historical-critical scholarship examines the composition and redaction of the Pentateuch over several centuries culminating in the exilic and post-exilic eras, whereas Orthodox Judaism affirms direct Sinaitic revelation. Meanwhile, Karaite Judaism rejects the binding authority of the rabbinic Talmud, relying strictly on the Written Tanakh.',
        },
      },
      {
        id: 'jewish-history-golden-age',
        heading: { ar: '2. من الهيكلين والشتات إلى التفاعل الفكري مع العالم الإسلامي', en: '2. From the Temples and Diaspora to the Judeo-Arabic Synthesis' },
        layer: 'historical_narrative',
        introText: {
          ar: 'بعد السبي البابلي عام 586 ق.م وبناء الهيكل الثاني ثم تدميره على يد الرومان عام 70م، تحولت اليهودية من عبادة مركزية قائمة على الذبائح والكهنوت إلى "يهودية حاخامية" محورها الكنيس والصلاة ودراسة الشريعة. وخلال العصور الوسطى نشط فلاسفة يهود كبار في بغداد والأندلس ومصر مثل سعديا الفيومي وموسى بن ميمون.',
          en: 'Following the Babylonian Exile (586 BCE) and the Roman destruction of the Second Temple (70 CE), Judaism pivoted from temple sacrifice and priesthood to synagogal prayer, halakhic study, and rabbinic leadership. Medieval centers in Baghdad, al-Andalus, and Cairo produced seminal thinkers like Saadia Gaon and Maimonides writing in Judeo-Arabic.',
        },
        advancedText: {
          ar: 'يُظهر التفاعل الفلسفي بين المعتزلة والفلاسفة المسلمين من جهة والفلاسفة اليهود من جهة أخرى (كما يتجلى في أثر الفارابي وابن سينا في "دلالة الحائرين" لابن ميمون) أن الفضاء الفكري الإبراهيمي الوسيط كان مشتركاً ومتبادلاً لا جزر معزولة.',
          en: 'The deep philosophical exchange connecting Islamic kalam and falsafa (al-Farabi, Ibn Sina) with Jewish thinkers such as Maimonides demonstrates how deeply interwoven medieval Abrahamic intellectual life was across Arabic, Hebrew, and Latin spheres.',
        },
      },
    ],
  },
];
