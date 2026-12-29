import { useState } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, Check } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { ARCHIVAL_IMAGES } from '../data/assets';
import { ENCYCLOPEDIA_ARTICLES } from '../data/articles';
import { DENOMINATION_ENTRIES } from '../data/denominations';
import { PERSONALITIES } from '../data/personalities';
import { CONTROVERSY_ENTRIES } from '../data/controversies';
import { FIQH_COMPARISON_ROWS, TAFSIR_COMPARISONS } from '../data/comparative';
import type { ReligionId } from '../types/encyclopedia';
import { ArchivalImage } from './ArchivalImage';

interface ReligionHubProps {
  religion: ReligionId;
  initialTab?: string;
}

export function ReligionHubView({ religion, initialTab = 'overview' }: ReligionHubProps) {
  const { lang, t, bt, openDetail, isBookmarked, toggleBookmark, customArticles } = useApp();
  const [activeTab, setActiveTab] = useState<string>(initialTab);
  const [selectedTafsirId, setSelectedTafsirId] = useState(TAFSIR_COMPARISONS[0].id);
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const articles = ENCYCLOPEDIA_ARTICLES.filter((a) => a.religion === religion);
  const customPublished = customArticles.filter((a) => a.section === religion);
  const denoms = DENOMINATION_ENTRIES.filter((d) => d.religion === religion);
  const people = PERSONALITIES.filter((p) => p.religion === religion || p.religion === 'shared');
  const controversies = CONTROVERSY_ENTRIES.filter((c) => c.religionScope === religion || c.religionScope === 'comparative');

  const meta =
    religion === 'islam'
      ? {
          titleAr: 'موسوعة الإسلام',
          titleEn: 'Islam Encyclopedia',
          kickerAr: 'القسم الرئيسي الموسّع',
          kickerEn: 'Expanded Primary Archive',
          descAr: 'مرجع شامل لنشأة الإسلام، والسيرة النبوية، والصحابة وأهل البيت (مع التمييز المنهجي الدقيق بين التصنيفين)، والأئمة، والمذاهب الفقهية والكلامية والفرق التاريخية، وعلوم القرآن والتفسير، والحديث، والفقه المقارن.',
          descEn: 'An expanded reference covering Islamic origins, prophetic biography, Companions and Ahl al-Bayt (carefully distinguished), Imamates, legal and theological schools, Quranic exegesis, Hadith canons, and comparative fiqh.',
          image: ARCHIVAL_IMAGES.islamArchitecture,
          tabs: [
            { id: 'overview', ar: 'نظرة عامة والتاريخ', en: 'Overview & History' },
            { id: 'schools', ar: 'المذاهب والفرق', en: 'Schools & Sects' },
            { id: 'figures', ar: 'الصحابة وأهل البيت والأئمة', en: 'Companions, Ahl al-Bayt & Imams' },
            { id: 'tafsir', ar: 'مقارنة التفاسير', en: 'Tafsir Comparison' },
            { id: 'fiqh', ar: 'جدول الفقه المقارن', en: 'Comparative Fiqh' },
            { id: 'controversies', ar: 'الخلافات التاريخية', en: 'Historical Debates' },
          ],
        }
      : religion === 'christianity'
        ? {
            titleAr: 'موسوعة المسيحية',
            titleEn: 'Christianity Encyclopedia',
            kickerAr: 'تاريخ الكنائس والمجامع والعقائد',
            kickerEn: 'Churches, Councils & Theology',
            descAr: 'دراسة علمية لتاريخ المسيحية منذ فلسطين القرن الأول، ويسوع المسيح بين الروايات المسيحية والتاريخية والإسلامية، وقانون الكتاب المقدس، والطوائف الكاثوليكية والأرثوذكسية والمشرقية والبروتستانتية.',
            descEn: 'Scholarly documentation of Christianity from first-century Palestine, Jesus across Gospels and history, biblical canon variations, and Catholic, Orthodox, Oriental, and Protestant churches.',
            image: ARCHIVAL_IMAGES.christianityArchitecture,
            tabs: [
              { id: 'overview', ar: 'التاريخ والكتاب المقدس', en: 'History & Bible' },
              { id: 'schools', ar: 'الطوائف والكنائس', en: 'Churches & Denominations' },
              { id: 'figures', ar: 'الشخصيات والآباء', en: 'Key Figures' },
              { id: 'canon', ar: 'جدول قانون الأسفار', en: 'Biblical Canon Matrix' },
              { id: 'controversies', ar: 'المجامع والخلافات', en: 'Councils & Debates' },
            ],
          }
        : {
            titleAr: 'موسوعة اليهودية',
            titleEn: 'Judaism Encyclopedia',
            kickerAr: 'التوراة والتلمود والتيارات المعاصرة',
            kickerEn: 'Torah, Talmud & Movements',
            descAr: 'موسوعة موثقة لتاريخ بني إسرائيل والهيكلين والشتات، والتناخ والتلمود (المشناه والجمارا) والمدراش والكابالا، والتيارات الأرثوذكسية والحسيدية والمحافظة والإصلاحية والقرائين والسامريين.',
            descEn: 'Documented archive of ancient Israel, the Temples and Diaspora, Tanakh, Talmud (Mishnah and Gemara), Midrash, Kabbalah, and Orthodox, Conservative, Reform, Karaite, and Samaritan traditions.',
            image: ARCHIVAL_IMAGES.judaismArchitecture,
            tabs: [
              { id: 'overview', ar: 'التاريخ والتوراة والتلمود', en: 'History, Torah & Talmud' },
              { id: 'schools', ar: 'الطوائف والتيارات', en: 'Movements & Communities' },
              { id: 'figures', ar: 'الأنبياء والحاخامات', en: 'Prophets & Rabbis' },
              { id: 'observance', ar: 'النصوص والشعائر', en: 'Texts & Observance' },
            ],
          };

  const currentTafsir = TAFSIR_COMPARISONS.find((x) => x.id === selectedTafsirId) || TAFSIR_COMPARISONS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pb-10 border-b border-[#E5DED2] dark:border-[#302B25]">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
          <div className="text-xs font-medium text-[#7C5A2C] dark:text-[#C9A36B]">
            {t(meta.kickerAr, meta.kickerEn)}
          </div>
          <h1 className="text-4xl sm:text-5xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
            {t(meta.titleAr, meta.titleEn)}
          </h1>
          <p className="text-base text-[#57534E] dark:text-[#C2B9AC] leading-relaxed max-w-2xl">
            {t(meta.descAr, meta.descEn)}
          </p>
        </div>
        <div className="lg:col-span-5">
          <ArchivalImage src={meta.image} alt={t(meta.titleAr, meta.titleEn)} className="aspect-[16/10] lg:h-full lg:aspect-auto border border-[#E5DED2] dark:border-[#302B25]" />
        </div>
      </div>

      {/* Functional Segmented Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F4F0E8] dark:bg-[#1C1916] border border-[#E5DED2] dark:border-[#302B25] w-fit">
        {meta.tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === tab.id
                ? 'bg-white dark:bg-[#231F1B] text-[#1C1917] dark:text-[#F2EDE4] shadow-sm'
                : 'text-[#57534E] dark:text-[#C2B9AC] hover:text-[#1C1917] dark:hover:text-[#F2EDE4]'
            }`}
          >
            {t(tab.ar, tab.en)}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {(activeTab === 'overview') && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {articles.map((article) => {
              const saved = isBookmarked(article.id);
              return (
                <article
                  key={article.id}
                  className="flex flex-col justify-between p-6 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#78716C] dark:text-[#968D80] tabular-nums">
                      <span>{article.era} · {article.readTimeMin} {t('دقيقة قراءة', 'min read')}</span>
                      <button
                        onClick={() =>
                          toggleBookmark({
                            itemType: 'article',
                            itemId: article.id,
                            titleAr: article.title.ar,
                            titleEn: article.title.en,
                            section: religion,
                          })
                        }
                        aria-label={t('حفظ في المفضلة', 'Bookmark')}
                        className="text-[#78716C] hover:text-[#1E3A5F] dark:hover:text-[#C9A36B] cursor-pointer"
                      >
                        {saved ? <Check className="w-4 h-4 text-[#1C4A3B] dark:text-[#6BA892]" /> : <Bookmark className="w-4 h-4" />}
                      </button>
                    </div>
                    <h2 className="text-2xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
                      {bt(article.title)}
                    </h2>
                    <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">
                      {bt(article.summary)}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#E5DED2] dark:border-[#302B25] flex items-center justify-between">
                    <span className="text-xs text-[#78716C] dark:text-[#968D80]">
                      {article.sources.length} {t('مصادر موثقة', 'documented sources')}
                    </span>
                    <button
                      onClick={() => openDetail('article', article.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A5F] dark:text-[#7DA2CE] hover:underline cursor-pointer"
                    >
                      <span>{t('قراءة المدخل الكامل', 'Read Full Entry')}</span>
                      <ArrowIcon className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}

            {/* Admin-published custom entries from Firestore */}
            {customPublished.map((c) => (
              <article
                key={c.id}
                className="flex flex-col justify-between p-6 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] space-y-5"
              >
                <div className="space-y-3">
                  <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B] font-medium">
                    {t('مقال محرر وموثق', 'Editorial Publication')} · {c.category}
                  </div>
                  <h2 className="text-2xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
                    {lang === 'ar' ? c.titleAr : c.titleEn}
                  </h2>
                  <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">
                    {lang === 'ar' ? c.summaryAr : c.summaryEn}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E5DED2] dark:border-[#302B25] flex justify-end">
                  <button
                    onClick={() => openDetail('custom', c.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A5F] dark:text-[#7DA2CE] hover:underline cursor-pointer"
                  >
                    <span>{t('قراءة المقال', 'Read Article')}</span>
                    <ArrowIcon className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'schools' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {denoms.map((d) => (
            <div
              key={d.id}
              onClick={() => openDetail('denomination', d.id)}
              className="p-6 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] hover:border-[#1E3A5F] dark:hover:border-[#C9A36B] transition-colors cursor-pointer space-y-3"
            >
              <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B]">
                {d.taxonomy.replace(/_/g, ' ')} · <span className="tabular-nums">{d.foundedEra}</span>
              </div>
              <h3 className="text-xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
                {bt(d.name)}
              </h3>
              <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">
                {bt(d.summary)}
              </p>
              <div className="text-xs text-[#78716C] dark:text-[#968D80] pt-2 border-t border-[#E5DED2] dark:border-[#302B25]">
                {bt(d.differencesNote)}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'figures' && (
        <div className="space-y-6">
          {religion === 'islam' && (
            <div className="p-5 bg-[#F4F0E8] dark:bg-[#1C1916] border border-[#E5DED2] dark:border-[#302B25] text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">
              <strong className="text-[#1C1917] dark:text-[#F2EDE4]">{t('تنبيه تصنيفي علمي: ', 'Classification Note: ')}</strong>
              {t(
                'تميّز الموسوعة بين تصنيف "الصحابي" وتصنيف "أهل البيت" وتصنيف "الإمام"؛ فبعض الشخصيات تجمع بين أكثر من وصف (مثل علي وفاطمة والحسن والحسين)، بينما ينتمي آخرون إلى تصنيف دون الآخر.',
                'This encyclopedia carefully distinguishes "Companion," "Ahl al-Bayt," and "Imam." Some figures hold overlapping designations (e.g., Ali, Fatima, Husayn), while others belong to distinct categories.',
              )}
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {people.map((p) => (
              <div
                key={p.id}
                onClick={() => openDetail('personality', p.id)}
                className="p-6 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] hover:border-[#1E3A5F] dark:hover:border-[#C9A36B] transition-colors cursor-pointer flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="text-xs text-[#78716C] dark:text-[#968D80] tabular-nums">
                    {bt(p.era)} · {p.lifespan}
                    {p.isAhlAlBayt ? ` · ${t('أهل البيت', 'Ahl al-Bayt')}` : ''}
                    {p.isCompanion ? ` · ${t('صحابي', 'Companion')}` : ''}
                  </div>
                  <h3 className="text-xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
                    {bt(p.name)}
                  </h3>
                  <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">
                    {bt(p.summary)}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#1E3A5F] dark:text-[#7DA2CE]">
                  {t('عرض تقييم المدارس المختلفة', 'View multi-school perspectives')}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'tafsir' && religion === 'islam' && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {TAFSIR_COMPARISONS.map((tc) => (
              <button
                key={tc.id}
                onClick={() => setSelectedTafsirId(tc.id)}
                className={`px-4 py-2 text-xs font-medium border cursor-pointer ${
                  selectedTafsirId === tc.id
                    ? 'border-[#1E3A5F] dark:border-[#C9A36B] bg-[#1E3A5F] dark:bg-[#C9A36B] text-white dark:text-[#141210]'
                    : 'border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] text-[#57534E] dark:text-[#C2B9AC]'
                }`}
              >
                {bt(tc.verseRef)}
              </button>
            ))}
          </div>

          <div className="p-8 border border-[#E5DED2] dark:border-[#302B25] bg-[#F4F0E8] dark:bg-[#1C1916] space-y-3 text-center">
            <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B] font-medium">
              {bt(currentTafsir.verseRef)}
            </div>
            <p className="text-2xl sm:text-3xl font-editorial text-[#1C1917] dark:text-[#F2EDE4] leading-loose" dir="rtl">
              {currentTafsir.arabicText}
            </p>
            <p className="text-sm italic text-[#57534E] dark:text-[#C2B9AC] max-w-3xl mx-auto">
              {currentTafsir.englishTranslation}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {currentTafsir.interpretations.map((interp, idx) => (
              <div key={idx} className="p-6 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] space-y-3">
                <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B]">
                  {bt(interp.school)}
                </div>
                <h3 className="text-xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
                  {bt(interp.exegete)}
                </h3>
                <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">
                  {bt(interp.summary)}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'fiqh' && religion === 'islam' && (
        <div className="space-y-4">
          <p className="text-sm text-[#57534E] dark:text-[#C2B9AC]">
            {t(
              'مقارنة موثقة لبعض المسائل الفقهية المشهورة عبر المذاهب السنية الأربعة والجعفري والزيدي والإباضي.',
              'Comparative jurisprudence table across the four Sunni schools, Ja‘fari, Zaydi, and Ibadi traditions.',
            )}
          </p>
          <div className="overflow-x-auto border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916]">
            <table className="w-full text-sm text-start border-collapse min-w-[900px]">
              <thead className="bg-[#F4F0E8] dark:bg-[#231F1B] text-xs font-semibold text-[#1C1917] dark:text-[#F2EDE4]">
                <tr>
                  <th className="p-3.5 text-start border-b border-[#E5DED2] dark:border-[#302B25]">{t('المسألة', 'Issue')}</th>
                  <th className="p-3.5 text-start border-b border-[#E5DED2] dark:border-[#302B25]">{t('الحنفي', 'Hanafi')}</th>
                  <th className="p-3.5 text-start border-b border-[#E5DED2] dark:border-[#302B25]">{t('المالكي', 'Maliki')}</th>
                  <th className="p-3.5 text-start border-b border-[#E5DED2] dark:border-[#302B25]">{t('الشافعي', 'Shafi‘i')}</th>
                  <th className="p-3.5 text-start border-b border-[#E5DED2] dark:border-[#302B25]">{t('الحنبلي', 'Hanbali')}</th>
                  <th className="p-3.5 text-start border-b border-[#E5DED2] dark:border-[#302B25]">{t('الجعفري', 'Ja‘fari')}</th>
                  <th className="p-3.5 text-start border-b border-[#E5DED2] dark:border-[#302B25]">{t('الزيدي', 'Zaydi')}</th>
                  <th className="p-3.5 text-start border-b border-[#E5DED2] dark:border-[#302B25]">{t('الإباضي', 'Ibadi')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DED2] dark:divide-[#302B25] text-xs text-[#57534E] dark:text-[#C2B9AC]">
                {FIQH_COMPARISON_ROWS.map((row) => (
                  <tr key={row.id} className="align-top">
                    <td className="p-3.5 font-semibold text-[#1C1917] dark:text-[#F2EDE4]">
                      <div>{bt(row.topic)}</div>
                      <div className="text-[11px] font-normal text-[#78716C] mt-1">{bt(row.sourceNote)}</div>
                    </td>
                    <td className="p-3.5">{bt(row.hanafi)}</td>
                    <td className="p-3.5">{bt(row.maliki)}</td>
                    <td className="p-3.5">{bt(row.shafii)}</td>
                    <td className="p-3.5">{bt(row.hanbali)}</td>
                    <td className="p-3.5">{bt(row.jaafari)}</td>
                    <td className="p-3.5">{bt(row.zaydi)}</td>
                    <td className="p-3.5">{bt(row.ibadi)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'canon' && religion === 'christianity' && (
        <div className="overflow-x-auto border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916]">
          <table className="w-full text-sm border-collapse min-w-[680px]">
            <thead className="bg-[#F4F0E8] dark:bg-[#231F1B] text-xs font-semibold">
              <tr>
                <th className="p-4 text-start border-b border-[#E5DED2] dark:border-[#302B25]">{t('التقليد الكنسي', 'Tradition')}</th>
                <th className="p-4 text-start border-b border-[#E5DED2] dark:border-[#302B25]">{t('العهد القديم', 'Old Testament')}</th>
                <th className="p-4 text-start border-b border-[#E5DED2] dark:border-[#302B25]">{t('العهد الجديد', 'New Testament')}</th>
                <th className="p-4 text-start border-b border-[#E5DED2] dark:border-[#302B25]">{t('المجموع', 'Total')}</th>
                <th className="p-4 text-start border-b border-[#E5DED2] dark:border-[#302B25]">{t('ملاحظة تاريخية', 'Historical Basis')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5DED2] dark:divide-[#302B25] text-sm tabular-nums text-[#57534E] dark:text-[#C2B9AC]">
              <tr><td className="p-4 font-semibold text-[#1C1917] dark:text-[#F2EDE4]">{t('الكاثوليكية الرومانية', 'Roman Catholic')}</td><td className="p-4">46</td><td className="p-4">27</td><td className="p-4 font-bold">73</td><td className="p-4 text-xs">{t('تعتمد الترجمة السبعينية (الأسفار القانونية الثانية).', 'Retains Septuagint deuterocanonical books.')}</td></tr>
              <tr><td className="p-4 font-semibold text-[#1C1917] dark:text-[#F2EDE4]">{t('الأرثوذكسية الشرقية', 'Eastern Orthodox')}</td><td className="p-4">49–51</td><td className="p-4">27</td><td className="p-4 font-bold">76–78</td><td className="p-4 text-xs">{t('تضيف أسفاراً مثل 1 و3 مكابيين وصلاة منسى.', 'Includes additional Septuagint texts such as 3 Maccabees.')}</td></tr>
              <tr><td className="p-4 font-semibold text-[#1C1917] dark:text-[#F2EDE4]">{t('البروتستانتية', 'Protestant')}</td><td className="p-4">39</td><td className="p-4">27</td><td className="p-4 font-bold">66</td><td className="p-4 text-xs">{t('تقتصر على القانون العبري الماسوري للعهد القديم.', 'Follows the Hebrew Masoretic canon for the Old Testament.')}</td></tr>
              <tr><td className="p-4 font-semibold text-[#1C1917] dark:text-[#F2EDE4]">{t('التوحيدية الإثيوبية (مشرقية)', 'Ethiopian Tewahedo')}</td><td className="p-4">46+</td><td className="p-4">35</td><td className="p-4 font-bold">81</td><td className="p-4 text-xs">{t('أوسع قانون مسيحي ويشمل سفر أخنوخ واليوبيل.', 'Broadest Christian canon including 1 Enoch and Jubilees.')}</td></tr>
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'observance' && religion === 'judaism' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { ar: 'السبت (Shabbat)', en: 'Shabbat', descAr: 'يوم الراحة المقدس من غروب الجمعة إلى غروب السبت تخليداً لإتمام الخلق وتحرير الخروج.', descEn: 'Weekly sacred day of rest from Friday sundown to Saturday sundown.' },
            { ar: 'الكوشر (Kashrut)', en: 'Kashrut (Dietary Laws)', descAr: 'أحكام الطعام الحلال المستندة إلى التوراة والتلمود، وتشمل الفصل بين اللحوم والألبان.', descEn: 'Torah and Talmud-derived dietary laws including separation of meat and dairy.' },
            { ar: 'الهلاخاه (Halakha)', en: 'Halakha (Jewish Law)', descAr: 'منظومة الشريعة اليهودية اليومية التي تختلف التيارات الحديثة والأرثوذكسية في درجة إلزاميتها.', descEn: 'Comprehensive rabbinic legal framework variously interpreted across movements.' },
            { ar: 'المسيا والآخرة', en: 'Messiah & Afterlife', descAr: 'انتظار عصر سلام وإصلاح كوني يقوده المسيا (مع رفض اعتبار يسوع مسيا) ووجود تصورات متعددة لعالم الآخرة.', descEn: 'Anticipation of a messianic era of peace and diverse views on the world to come.' },
          ].map((item) => (
            <div key={item.en} className="p-6 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] space-y-2">
              <h3 className="text-xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">{t(item.ar, item.en)}</h3>
              <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">{t(item.descAr, item.descEn)}</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'controversies' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {controversies.map((c) => (
            <div
              key={c.id}
              onClick={() => openDetail('controversy', c.id)}
              className="p-6 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] hover:border-[#1E3A5F] dark:hover:border-[#C9A36B] cursor-pointer space-y-3"
            >
              <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B] tabular-nums">{c.period}</div>
              <h3 className="text-xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">{bt(c.title)}</h3>
              <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">{bt(c.summary)}</p>
              <div className="text-xs font-semibold text-[#1E3A5F] dark:text-[#7DA2CE] pt-2">
                {c.perspectives.length} {t('وجهات نظر موثقة', 'documented perspectives')}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
