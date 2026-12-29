import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { PERSONALITIES } from '../data/personalities';
import { ENCYCLOPEDIA_ARTICLES } from '../data/articles';
import { DENOMINATION_ENTRIES } from '../data/denominations';
import { COMPARATIVE_TOPICS } from '../data/comparative';
import { CONTROVERSY_ENTRIES } from '../data/controversies';
import { LIBRARY_SOURCES } from '../data/timelineAndLibrary';
import { useApp } from '../contexts/AppContext';
import type { PersonalityRole } from '../types/encyclopedia';

export function PersonalitiesView({ initialFilter = 'all' }: { initialFilter?: 'all' | 'prophets' | 'imams_companions' }) {
  const { t, bt, openDetail } = useApp();
  const [roleFilter, setRoleFilter] = useState<'all' | PersonalityRole | 'ahl_and_comp'>(
    initialFilter === 'prophets' ? 'prophet' : initialFilter === 'imams_companions' ? 'ahl_and_comp' : 'all',
  );

  const list = PERSONALITIES.filter((p) => {
    if (roleFilter === 'all') return true;
    if (roleFilter === 'ahl_and_comp') return Boolean(p.isAhlAlBayt || p.isCompanion || p.roles.includes('imam') || p.roles.includes('caliph'));
    return p.roles.includes(roleFilter);
  });

  const tabs: { id: typeof roleFilter; ar: string; en: string }[] = [
    { id: 'all', ar: 'الكل', en: 'All Figures' },
    { id: 'prophet', ar: 'الأنبياء والرسل', en: 'Prophets' },
    { id: 'ahl_and_comp', ar: 'الأئمة والصحابة والخلفاء', en: 'Imams & Companions' },
    { id: 'ahl_al_bayt', ar: 'أهل البيت', en: 'Ahl al-Bayt' },
    { id: 'companion', ar: 'الصحابة', en: 'Companions' },
    { id: 'philosopher', ar: 'الفلاسفة والفقهاء', en: 'Philosophers & Jurists' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="border-b border-[#E5DED2] dark:border-[#302B25] pb-8 space-y-3">
        <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B] font-medium">
          {t('موسوعة التراجم متعددة المدارس', 'Multi-School Biographical Archive')}
        </div>
        <h1 className="text-4xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
          {t('الشخصيات التاريخية والدينية', 'Historical & Religious Personalities')}
        </h1>
        <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] max-w-3xl leading-relaxed">
          {t(
            'كل شخصية تتضمن السيرة، والدور التاريخي، ومكانتها وتقييمها عند مختلف المذاهب الإسلامية والمسيحية واليهودية والبحث الأكاديمي.',
            'Each biography documents life, historical impact, debated points, and varying evaluations across Sunni, Shia, Ibadi, Christian, Jewish, and academic traditions.',
          )}
        </p>
      </div>

      <div className="flex flex-wrap gap-1 p-1 bg-[#F4F0E8] dark:bg-[#1C1916] border border-[#E5DED2] dark:border-[#302B25] w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setRoleFilter(tab.id)}
            className={`px-3.5 py-2 text-xs font-medium cursor-pointer whitespace-nowrap shrink-0 ${
              roleFilter === tab.id ? 'bg-white dark:bg-[#231F1B] text-[#1C1917] dark:text-[#F2EDE4] shadow-sm' : 'text-[#57534E] dark:text-[#C2B9AC]'
            }`}
          >
            {t(tab.ar, tab.en)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((p) => (
          <article
            key={p.id}
            onClick={() => openDetail('personality', p.id)}
            className="p-6 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] hover:border-[#1E3A5F] dark:hover:border-[#C9A36B] cursor-pointer flex flex-col justify-between gap-4 transition-colors"
          >
            <div className="space-y-2">
              <div className="text-xs text-[#78716C] dark:text-[#968D80] tabular-nums">
                {bt(p.era)} · {p.lifespan}
                {p.isAhlAlBayt ? ` · ${t('أهل البيت', 'Ahl al-Bayt')}` : ''}
                {p.isCompanion ? ` · ${t('صحابي', 'Companion')}` : ''}
              </div>
              <h2 className="text-2xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
                {bt(p.name)}
              </h2>
              <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">
                {bt(p.summary)}
              </p>
            </div>
            <div className="pt-3 border-t border-[#E5DED2] dark:border-[#302B25] text-xs font-semibold text-[#1E3A5F] dark:text-[#7DA2CE]">
              {p.schoolEvaluations.length} {t('تقييمات موثقة عبر المدارس', 'school evaluations')}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function LibraryView() {
  const { t, bt } = useApp();
  const [typeFilter, setTypeFilter] = useState<'all' | 'primary' | 'academic'>('all');
  const sources = LIBRARY_SOURCES.filter((s) => typeFilter === 'all' || s.type === typeFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="border-b border-[#E5DED2] dark:border-[#302B25] pb-8 space-y-3">
        <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B] font-medium">
          {t('التوثيق والموثوقية العلمية', 'Bibliography & Source Evaluation')}
        </div>
        <h1 className="text-4xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
          {t('المكتبة الرقمية والمراجع المعتمدة', 'Digital Library & References')}
        </h1>
        <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] max-w-3xl leading-relaxed">
          {t(
            'فصل واضح بين المصادر الدينية الأولية والمراجع الأكاديمية الثانوية، مع بيان المدرسة الفكرية وسياق الاستخدام وتجنب نشر الكتب المحمية بحقوق النشر.',
            'Catalog distinguishing primary religious scriptures/chronicles from secondary academic scholarship, with school affiliation and critical usage notes.',
          )}
        </p>
      </div>

      <div className="flex gap-1 p-1 bg-[#F4F0E8] dark:bg-[#1C1916] border border-[#E5DED2] dark:border-[#302B25] w-fit">
        {([
          { id: 'all', ar: 'جميع المصادر', en: 'All Sources' },
          { id: 'primary', ar: 'مصادر أولية وتراثية', en: 'Primary Sources' },
          { id: 'academic', ar: 'دراسات أكاديمية', en: 'Academic Studies' },
        ] as const).map((tab) => (
          <button
            key={tab.id}
            onClick={() => setTypeFilter(tab.id)}
            className={`px-4 py-2 text-xs font-medium cursor-pointer ${
              typeFilter === tab.id ? 'bg-white dark:bg-[#231F1B] text-[#1C1917] dark:text-[#F2EDE4] shadow-sm' : 'text-[#57534E] dark:text-[#C2B9AC]'
            }`}
          >
            {t(tab.ar, tab.en)}
          </button>
        ))}
      </div>

      <div className="divide-y divide-[#E5DED2] dark:divide-[#302B25] border-t border-b border-[#E5DED2] dark:border-[#302B25]">
        {sources.map((src) => (
          <div key={src.id} className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
            <div className="md:col-span-5 space-y-1">
              <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B]">
                {src.type === 'primary' ? t('مصدر أولي', 'Primary Source') : t('بحث أكاديمي', 'Academic Reference')} · <span className="tabular-nums">{src.year}</span>
              </div>
              <h2 className="text-xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
                {bt(src.title)}
              </h2>
              <div className="text-sm text-[#57534E] dark:text-[#C2B9AC]">{bt(src.author)}</div>
            </div>
            <div className="md:col-span-3 text-xs text-[#78716C] dark:text-[#968D80] pt-1">
              <strong className="text-[#1C1917] dark:text-[#F2EDE4] block mb-1">{t('المدرسة / الاتجاه', 'School / Orientation')}</strong>
              {bt(src.school)}
            </div>
            <div className="md:col-span-4 text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">
              <strong className="text-[#1C1917] dark:text-[#F2EDE4] text-xs block mb-1">{t('ملاحظة الموثوقية وسياق الاستخدام', 'Reliability & Context')}</strong>
              {bt(src.reliabilityNote)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SearchView() {
  const { lang, t, bt, searchQuery, setSearchQuery, openDetail, customArticles } = useApp();
  const [kindFilter, setKindFilter] = useState<'all' | 'article' | 'personality' | 'denomination' | 'comparative' | 'controversy'>('all');

  const results = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const match = (s: string) => !q || s.toLowerCase().includes(q);
    const all: { type: 'article' | 'personality' | 'denomination' | 'comparative' | 'controversy' | 'custom'; id: string; title: string; summary: string; label: string }[] = [];

    for (const a of ENCYCLOPEDIA_ARTICLES) {
      if (match(a.title.ar + a.title.en + a.summary.ar + a.summary.en)) {
        all.push({ type: 'article', id: a.id, title: bt(a.title), summary: bt(a.summary), label: t('مقال موسوعي', 'Article') });
      }
    }
    for (const c of customArticles) {
      if (match(c.titleAr + c.titleEn + c.summaryAr + c.summaryEn)) {
        all.push({ type: 'custom', id: c.id, title: lang === 'ar' ? c.titleAr : c.titleEn, summary: lang === 'ar' ? c.summaryAr : c.summaryEn, label: t('مقال محرر', 'Editorial Entry') });
      }
    }
    for (const p of PERSONALITIES) {
      if (match(p.name.ar + p.name.en + p.fullName.ar + p.summary.ar + p.summary.en)) {
        all.push({ type: 'personality', id: p.id, title: bt(p.name), summary: bt(p.summary), label: t('شخصية تاريخية', 'Figure') });
      }
    }
    for (const d of DENOMINATION_ENTRIES) {
      if (match(d.name.ar + d.name.en + d.summary.ar + d.summary.en + d.founder.ar)) {
        all.push({ type: 'denomination', id: d.id, title: bt(d.name), summary: bt(d.summary), label: t('مذهب / كنيسة', 'School / Church') });
      }
    }
    for (const tpc of COMPARATIVE_TOPICS) {
      if (match(tpc.title.ar + tpc.title.en + tpc.summary.ar + tpc.summary.en)) {
        all.push({ type: 'comparative', id: tpc.id, title: bt(tpc.title), summary: bt(tpc.summary), label: t('مقارنة أديان', 'Comparative') });
      }
    }
    for (const cv of CONTROVERSY_ENTRIES) {
      if (match(cv.title.ar + cv.title.en + cv.summary.ar + cv.summary.en)) {
        all.push({ type: 'controversy', id: cv.id, title: bt(cv.title), summary: bt(cv.summary), label: t('قضية خلافية', 'Controversy') });
      }
    }

    return all.filter((item) => kindFilter === 'all' || item.type === kindFilter || (kindFilter === 'article' && item.type === 'custom'));
  }, [searchQuery, kindFilter, lang, bt, t, customArticles]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-3">
        <h1 className="text-4xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
          {t('البحث الموسوعي المتقدم', 'Advanced Encyclopedic Search')}
        </h1>
        <div className="relative">
          <Search className={`w-5 h-5 text-[#78716C] absolute top-1/2 -translate-y-1/2 ${lang === 'ar' ? 'right-4' : 'left-4'}`} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('ابحث بالعربية أو الإنجليزية عن مذهب، نبي، إمام، صحابي، تفسير، أو حدث...', 'Search in Arabic or English for any school, prophet, imam, figure, or event...')}
            className={`w-full py-4 bg-white dark:bg-[#1C1916] border border-[#E5DED2] dark:border-[#302B25] text-base text-[#1C1917] dark:text-[#F2EDE4] focus:outline-none focus:border-[#1E3A5F] dark:focus:border-[#C9A36B] ${lang === 'ar' ? 'pr-12 pl-4' : 'pl-12 pr-4'}`}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {([
          { id: 'all', ar: 'الكل', en: 'All' },
          { id: 'article', ar: 'مقالات', en: 'Articles' },
          { id: 'personality', ar: 'شخصيات', en: 'Figures' },
          { id: 'denomination', ar: 'مذاهب وكنائس', en: 'Schools' },
          { id: 'controversy', ar: 'خلافات تاريخية', en: 'Controversies' },
          { id: 'comparative', ar: 'مقارنات', en: 'Comparative' },
        ] as const).map((k) => (
          <button
            key={k.id}
            onClick={() => setKindFilter(k.id)}
            className={`px-3 py-1.5 text-xs font-medium border cursor-pointer ${
              kindFilter === k.id ? 'bg-[#1E3A5F] dark:bg-[#C9A36B] text-white dark:text-[#141210] border-transparent' : 'border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] text-[#57534E] dark:text-[#C2B9AC]'
            }`}
          >
            {t(k.ar, k.en)}
          </button>
        ))}
      </div>

      <div className="text-xs text-[#78716C] tabular-nums">
        {results.length} {t('نتيجة مطابقة', 'matching entries')}
      </div>

      <div className="divide-y divide-[#E5DED2] dark:divide-[#302B25] border-t border-b border-[#E5DED2] dark:border-[#302B25]">
        {results.map((r) => (
          <button
            key={`${r.type}-${r.id}`}
            onClick={() => openDetail(r.type, r.id)}
            className="w-full text-start py-5 hover:bg-[#F4F0E8]/60 dark:hover:bg-[#1C1916] px-2 transition-colors cursor-pointer space-y-1"
          >
            <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B]">{r.label}</div>
            <div className="text-xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">{r.title}</div>
            <div className="text-sm text-[#57534E] dark:text-[#C2B9AC] line-clamp-2">{r.summary}</div>
          </button>
        ))}
        {results.length === 0 && (
          <div className="py-12 text-center text-sm text-[#78716C]">
            {t('لا توجد نتائج مطابقة لبحثك. جرب مصطلحاً أعم.', 'No matching entries found. Try a broader term.')}
          </div>
        )}
      </div>
    </div>
  );
}
