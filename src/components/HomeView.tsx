import { ArrowLeft, ArrowRight, Search, Scale, Clock, Map, BookOpen, GitBranch, Compass } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { ARCHIVAL_IMAGES } from '../data/assets';
import { ENCYCLOPEDIA_ARTICLES } from '../data/articles';
import { DENOMINATION_ENTRIES } from '../data/denominations';
import { PERSONALITIES } from '../data/personalities';
import { CONTROVERSY_ENTRIES } from '../data/controversies';
import { TIMELINE_EVENTS, LIBRARY_SOURCES } from '../data/timelineAndLibrary';
import { ArchivalImage } from './ArchivalImage';
import { useState } from 'react';

export function HomeView() {
  const { lang, t, bt, navigate, openDetail, setSearchQuery } = useApp();
  const [quickQuery, setQuickQuery] = useState('');
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(quickQuery.trim());
    navigate('search');
  };

  const featuredTraditions = [
    {
      id: 'islam' as const,
      image: ARCHIVAL_IMAGES.islamArchitecture,
      titleAr: 'الإسلام',
      titleEn: 'Islam',
      kickerAr: 'القسم الرئيسي الأوسع تفصيلاً',
      kickerEn: 'Primary Expanded Archive',
      descAr: 'السيرة النبوية، الصحابة وأهل البيت، الأئمة الاثنا عشر والزيدية والإسماعيلية، المذاهب الفقهية والكلامية، علوم القرآن والتفسير والحديث والفقه المقارن.',
      descEn: 'Prophetic biography, Companions and Ahl al-Bayt, Shia Imamates, Sunni & Ibadi schools, Quranic exegesis, Hadith canons, and comparative fiqh.',
      metaAr: '9 أبواب متخصصة · جدول فقه مقارن',
      metaEn: '9 specialized divisions · Comparative fiqh',
    },
    {
      id: 'christianity' as const,
      image: ARCHIVAL_IMAGES.christianityArchitecture,
      titleAr: 'المسيحية',
      titleEn: 'Christianity',
      kickerAr: 'تاريخ الكنائس والمجامع',
      kickerEn: 'Churches & Ecumenical Councils',
      descAr: 'فلسطين في القرن الأول، يسوع المسيح بين الأناجيل والتاريخ والإسلام، الكتاب المقدس وقوانين الكنائس، الكاثوليكية والأرثوذكسية والبروتستانتية والمشرقية.',
      descEn: 'First-century Palestine, Jesus across Gospels and history, biblical canon differences, Catholic, Orthodox, Oriental, and Protestant traditions.',
      metaAr: '5 أبواب متخصصة · مقارنة الأسفار',
      metaEn: '5 divisions · Canon comparisons',
    },
    {
      id: 'judaism' as const,
      image: ARCHIVAL_IMAGES.judaismArchitecture,
      titleAr: 'اليهودية',
      titleEn: 'Judaism',
      kickerAr: 'التوراة والتلمود والتيارات',
      kickerEn: 'Torah, Talmud & Movements',
      descAr: 'تاريخ بني إسرائيل والهيكلين والشتات، التناخ والتلمود والمدراش والكابالا، الأرثوذكسية والحسيدية والمحافظة والإصلاحية والقرائين والسامريين.',
      descEn: 'Ancient Israel, Temples and Diaspora, Tanakh, Talmud, Midrash, Kabbalah, Orthodox, Conservative, Reform, Karaite, and Samaritan communities.',
      metaAr: '4 أبواب متخصصة · النصوص والشعائر',
      metaEn: '4 divisions · Texts & observance',
    },
  ];

  const researchInstruments = [
    { id: 'comparative' as const, icon: Scale, ar: 'المقارنة بين الأديان', en: 'Comparative Religions', descAr: 'مصفوفة مقارنة في التوحيد والنبوة والخلاص والنصوص.', descEn: 'Side-by-side matrix on God, prophecy, salvation, and scripture.' },
    { id: 'controversies' as const, icon: Compass, ar: 'مختبر الخلافات التاريخية', en: 'Historical Controversies Lab', descAr: 'السقيفة، الفتنة، كربلاء، الصلب، وطبيعة المسيح بروايات متعددة.', descEn: 'Saqifa, First Fitna, Karbala, Crucifixion, and Christology.' },
    { id: 'denominations' as const, icon: GitBranch, ar: 'شجرة تطور المذاهب', en: 'Schools Evolution Tree', descAr: 'تفريق علمي بين الفقه والكلام والفرق التاريخية والتيارات الحديثة.', descEn: 'Distinguishing fiqh, kalam, historical sects, and modern movements.' },
    { id: 'timeline' as const, icon: Clock, ar: 'التاريخ الزمني التفاعلي', en: 'Interactive Timeline', descAr: 'تسلسل زمني يربط محطات الأديان الثلاثة بصفحات تفصيلية.', descEn: 'Chronological axis linking major milestones across three faiths.' },
    { id: 'maps' as const, icon: Map, ar: 'الخرائط التاريخية', en: 'Historical Maps', descAr: 'مواقع النشأة والمدارس الفكرية والحواضر العلمية الكبرى.', descEn: 'Origins, scholarly hubs, and capitals across centuries.' },
    { id: 'library' as const, icon: BookOpen, ar: 'المكتبة والمراجع', en: 'Digital Library', descAr: 'مصادر أولية وأكاديمية مع بطاقة تقييم الموثوقية والمدرسة.', descEn: 'Primary and academic references with reliability notes.' },
  ];

  return (
    <div className="space-y-20">
      {/* Tier 1: Museum Lead Story Hero Split (items-stretch balanced!) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch border-b border-[#E5DED2] dark:border-[#302B25] pb-14">
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#7C5A2C] dark:text-[#C9A36B] font-medium">
                <span>{t('الموسوعة العالمية للأديان والمذاهب والعقائد', 'World Encyclopedia of Religions & Denominations')}</span>
                <span aria-hidden="true">·</span>
                <span>{t('منهج أكاديمي محايد', 'Neutral Academic Method')}</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-editorial font-bold leading-[1.15] text-[#1C1917] dark:text-[#F2EDE4]">
                {t(
                  'موسوعة وسام للأديان والمذاهب',
                  'WISAM Religions Encyclopedia',
                )}
              </h1>
              <p className="text-base sm:text-lg text-[#57534E] dark:text-[#C2B9AC] leading-relaxed max-w-2xl">
                {t(
                  'مرجع معرفي وتاريخي متكامل لدراسة الإسلام والمسيحية واليهودية، يجمع النصوص المقدسة والمدارس الفقهية والكلامية والشخصيات التاريخية والمقارنة العلمية في منصة واحدة موثقة.',
                  'A comprehensive scholarly reference documenting Islam, Christianity, and Judaism—bringing together sacred texts, legal and theological schools, historical figures, and comparative historiography.',
                )}
              </p>
            </div>

            {/* Unified Search Bar */}
            <div className="space-y-5">
              <form onSubmit={handleQuickSearch} className="flex flex-col sm:flex-row gap-3 max-w-xl">
                <div className="relative flex-1">
                  <Search className={`w-4 h-4 text-[#78716C] absolute top-1/2 -translate-y-1/2 ${lang === 'ar' ? 'right-3.5' : 'left-3.5'}`} />
                  <input
                    type="text"
                    value={quickQuery}
                    onChange={(e) => setQuickQuery(e.target.value)}
                    placeholder={t('ابحث عن دين، مذهب، شخصية، تفسير، أو حدث تاريخي...', 'Search religions, schools, figures, tafsir, or events...')}
                    className={`w-full py-3 bg-white dark:bg-[#1C1916] border border-[#E5DED2] dark:border-[#302B25] text-sm text-[#1C1917] dark:text-[#F2EDE4] placeholder:text-[#78716C] focus:outline-none focus:border-[#1E3A5F] dark:focus:border-[#C9A36B] ${lang === 'ar' ? 'pr-10 pl-4' : 'pl-10 pr-4'}`}
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 text-sm font-semibold bg-[#1C1917] dark:bg-[#F2EDE4] text-[#FBF9F5] dark:text-[#141210] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t('بحث موسوعي', 'Search')}
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-5 text-sm">
                <button
                  onClick={() => navigate('islam')}
                  className="inline-flex items-center gap-2 font-semibold text-[#1E3A5F] dark:text-[#7DA2CE] hover:underline cursor-pointer"
                >
                  <span>{t('استكشف موسوعة الإسلام', 'Explore Islam Archive')}</span>
                  <ArrowIcon className="w-4 h-4" />
                </button>
                <span className="text-[#E5DED2] dark:text-[#302B25]">|</span>
                <button
                  onClick={() => navigate('controversies')}
                  className="text-[#57534E] dark:text-[#C2B9AC] hover:text-[#1C1917] dark:hover:text-[#F2EDE4] transition-colors cursor-pointer"
                >
                  {t('مختبر الخلافات التاريخية', 'Historical Controversies Lab')}
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ArchivalImage
              src={ARCHIVAL_IMAGES.heroManuscripts}
              alt={t('مخطوطات تاريخية قديمة وأدوات رصد أرشيفية', 'Antique illuminated archival manuscripts and brass astrolabe')}
              className="aspect-[4/3] lg:h-full lg:aspect-auto border border-[#E5DED2] dark:border-[#302B25]"
              caption={t(
                'صورة أرشيفية: التفاعل النصي والتاريخي بين تقاليد المخطوطات الإبراهيمية.',
                'Archival study: comparative manuscript traditions across late antiquity.',
              )}
            />
          </div>
        </div>

        {/* Full-Width Archive Metrics Ribbon (Below Hero Split) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-8 border-b border-[#E5DED2] dark:border-[#302B25] tabular-nums">
          <div>
            <div className="text-3xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
              {ENCYCLOPEDIA_ARTICLES.length}
            </div>
            <div className="text-xs text-[#78716C] dark:text-[#968D80] mt-1">
              {t('مداخل موسوعية معمّقة', 'Long-form core entries')}
            </div>
          </div>
          <div>
            <div className="text-3xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
              {DENOMINATION_ENTRIES.length}
            </div>
            <div className="text-xs text-[#78716C] dark:text-[#968D80] mt-1">
              {t('مذاهب وكنائس ومدارس موثقة', 'Classified schools & churches')}
            </div>
          </div>
          <div>
            <div className="text-3xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
              {PERSONALITIES.length}
            </div>
            <div className="text-xs text-[#78716C] dark:text-[#968D80] mt-1">
              {t('تراجم شخصيات متعددة الرؤى', 'Multi-school biographies')}
            </div>
          </div>
          <div>
            <div className="text-3xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
              {TIMELINE_EVENTS.length + LIBRARY_SOURCES.length}
            </div>
            <div className="text-xs text-[#78716C] dark:text-[#968D80] mt-1">
              {t('محطات زمنية ومصادر مرجعية', 'Timeline events & citations')}
            </div>
          </div>
        </div>
      </section>

      {/* Tier 2: Three Abrahamic Traditions Curatorial Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs text-[#7C5A2C] dark:text-[#C9A36B] font-medium mb-2">
              {t('الأقسام الأساسية', 'Core Traditions')}
            </p>
            <h2 className="text-3xl sm:text-4xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
              {t('الديانات الإبراهيمية الثلاث', 'The Three Abrahamic Traditions')}
            </h2>
          </div>
          <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] max-w-md">
            {t(
              'عرض محايد يحفظ التنوع الداخلي لكل دين ولا يختزل أي تراث في رأي واحد.',
              'Balanced documentation honoring internal diversity across every tradition.',
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredTraditions.map((item) => (
            <article
              key={item.id}
              onClick={() => navigate(item.id)}
              className="group flex flex-col border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] cursor-pointer hover:border-[#1E3A5F] dark:hover:border-[#C9A36B] transition-colors"
            >
              <div className="aspect-[4/3] overflow-hidden border-b border-[#E5DED2] dark:border-[#302B25]">
                <ArchivalImage src={item.image} alt={t(item.titleAr, item.titleEn)} className="h-full group-hover:scale-[1.02] transition-transform duration-500" />
              </div>
              <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                <div className="space-y-3">
                  <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B] font-medium">
                    {t(item.kickerAr, item.kickerEn)}
                  </div>
                  <h3 className="text-2xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
                    {t(item.titleAr, item.titleEn)}
                  </h3>
                  <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">
                    {t(item.descAr, item.descEn)}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E5DED2] dark:border-[#302B25] flex items-center justify-between text-xs text-[#78716C] dark:text-[#968D80]">
                  <span>{t(item.metaAr, item.metaEn)}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#1E3A5F] dark:text-[#7DA2CE]">
                    {t('دخول القسم', 'Enter')}
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Tier 3: Research Instruments Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-[#E5DED2] dark:border-[#302B25] pt-14">
          <div className="mb-10">
            <p className="text-xs text-[#7C5A2C] dark:text-[#C9A36B] font-medium mb-2">
              {t('أدوات الدراسة المقارنة', 'Research Instruments')}
            </p>
            <h2 className="text-3xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
              {t('مختبرات وأدوات موسوعة وسام', 'Interactive Reference Tools')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
            {researchInstruments.map((tool) => {
              const Icon = tool.icon;
              return (
                <button
                  key={tool.id}
                  onClick={() => navigate(tool.id)}
                  className="text-start pb-6 border-b border-[#E5DED2] dark:border-[#302B25] group cursor-pointer flex items-start gap-4"
                >
                  <Icon className="w-5 h-5 text-[#7C5A2C] dark:text-[#C9A36B] mt-1 shrink-0" />
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4] group-hover:text-[#1E3A5F] dark:group-hover:text-[#7DA2CE] transition-colors">
                      {t(tool.ar, tool.en)}
                    </h3>
                    <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">
                      {t(tool.descAr, tool.descEn)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Controversies & Library Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch border border-[#E5DED2] dark:border-[#302B25] bg-[#F4F0E8] dark:bg-[#1C1916]">
          <div className="lg:col-span-5">
            <ArchivalImage
              src={ARCHIVAL_IMAGES.comparativeLibrary}
              alt={t('قاعة مكتبة الأبحاث المقارنة', 'Comparative research library hall')}
              className="aspect-[16/10] lg:h-full lg:aspect-auto"
            />
          </div>
          <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B] font-medium">
                {t('منهجية التمييز المعرفي', 'Epistemic Distinction')}
              </div>
              <h2 className="text-3xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
                {t('مختبر الخلافات التاريخية والعقدية', 'Historical Controversies Laboratory')}
              </h2>
              <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">
                {t(
                  'مقارنة موثقة للروايات السنية والشيعية والإباضية والمسيحية واليهودية والبحث الأكاديمي حول القضايا الكبرى دون انحياز.',
                  'Documented side-by-side narratives from Sunni, Shia, Ibadi, Christian, Jewish, and academic historical perspectives.',
                )}
              </p>
            </div>
            <div className="space-y-2.5">
              {CONTROVERSY_ENTRIES.slice(0, 3).map((c) => (
                <button
                  key={c.id}
                  onClick={() => openDetail('controversy', c.id)}
                  className="w-full text-start flex items-center justify-between gap-4 py-2.5 border-b border-[#E5DED2] dark:border-[#302B25] hover:text-[#1E3A5F] dark:hover:text-[#7DA2CE] transition-colors cursor-pointer"
                >
                  <span className="text-sm font-medium">{bt(c.title)}</span>
                  <span className="text-xs text-[#78716C] dark:text-[#968D80] tabular-nums shrink-0">{c.period}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI Researcher Callout Band */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-b border-[#E5DED2] dark:border-[#302B25] py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
              {t('اسأل الباحث الذكي في الموسوعة', 'Consult the Encyclopedia AI Researcher')}
            </h2>
            <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">
              {t(
                'اطرح أسئلة مقارنة مثل: "ما الفرق بين الإمامة عند الاثني عشرية والزيدية؟" أو "كيف تتباين قوانين الأسفار القانونية بين الكنائس؟" واحصل على إجابة محايدة ومقسمة منهجياً بالمصادر.',
                'Ask complex comparative questions—such as differences between Twelver and Zaydi Imamate or biblical canon variations—for neutral, source-structured analysis.',
              )}
            </p>
          </div>
          <button
            onClick={() => navigate('assistant')}
            className="px-6 py-3 text-sm font-semibold bg-[#1E3A5F] dark:bg-[#C9A36B] text-[#FBF9F5] dark:text-[#141210] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer self-start md:self-center"
          >
            {t('فتح الباحث الذكي', 'Open AI Researcher')}
          </button>
        </div>
      </section>
    </div>
  );
}
