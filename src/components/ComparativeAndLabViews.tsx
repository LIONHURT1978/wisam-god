import { useState } from 'react';
import { COMPARATIVE_TOPICS } from '../data/comparative';
import { CONTROVERSY_ENTRIES } from '../data/controversies';
import { DENOMINATION_ENTRIES } from '../data/denominations';
import { useApp } from '../contexts/AppContext';
import type { TaxonomyKind } from '../types/encyclopedia';

export function ComparativeView() {
  const { t, bt } = useApp();
  const [selectedId, setSelectedId] = useState(COMPARATIVE_TOPICS[0].id);
  const topic = COMPARATIVE_TOPICS.find((c) => c.id === selectedId) || COMPARATIVE_TOPICS[0];

  const religionLabel = (r: string) =>
    r === 'islam' ? t('الإسلام', 'Islam') : r === 'christianity' ? t('المسيحية', 'Christianity') : t('اليهودية', 'Judaism');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="border-b border-[#E5DED2] dark:border-[#302B25] pb-8 space-y-3">
        <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B] font-medium">
          {t('الدراسات الإبراهيمية المقارنة', 'Comparative Abrahamic Studies')}
        </div>
        <h1 className="text-4xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
          {t('المقارنة العلمية بين الأديان الثلاثة', 'Comparative Religions Matrix')}
        </h1>
        <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] max-w-3xl leading-relaxed">
          {t(
            'مقارنة موضوعية تبرز الموقف الأساسي لكل دين مع حفظ التنوع الداخلي للمدارس وعدم اختزال أي دين في قول واحد، وفصل الرؤية الإيمانية عن التحليل التاريخي الأكاديمي.',
            'Structured side-by-side comparison capturing core stances, internal school diversity, primary texts, and historical-critical context without reducing any faith to a single voice.',
          )}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {COMPARATIVE_TOPICS.map((item) => (
          <button
            key={item.id}
            onClick={() => setSelectedId(item.id)}
            className={`px-4 py-2 text-xs font-medium border transition-colors cursor-pointer ${
              selectedId === item.id
                ? 'bg-[#1E3A5F] dark:bg-[#C9A36B] text-white dark:text-[#141210] border-[#1E3A5F] dark:border-[#C9A36B]'
                : 'bg-white dark:bg-[#1C1916] border-[#E5DED2] dark:border-[#302B25] text-[#57534E] dark:text-[#C2B9AC]'
            }`}
          >
            {bt(item.title)}
          </button>
        ))}
      </div>

      <div className="space-y-8">
        <div className="space-y-2">
          <h2 className="text-3xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
            {bt(topic.title)}
          </h2>
          <p className="text-base text-[#57534E] dark:text-[#C2B9AC] max-w-3xl leading-relaxed">
            {bt(topic.summary)}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {topic.positions.map((pos) => (
            <div key={pos.religion} className="p-6 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] flex flex-col gap-5">
              <div className="pb-3 border-b border-[#E5DED2] dark:border-[#302B25]">
                <h3 className="text-2xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
                  {religionLabel(pos.religion)}
                </h3>
              </div>
              <div className="space-y-2">
                <div className="text-xs font-semibold text-[#7C5A2C] dark:text-[#C9A36B]">
                  {t('الموقف الرئيسي', 'Core Position')}
                </div>
                <p className="text-sm text-[#1C1917] dark:text-[#F2EDE4] leading-relaxed">
                  {bt(pos.stance)}
                </p>
              </div>
              <div className="space-y-2">
                <div className="text-xs font-semibold text-[#7C5A2C] dark:text-[#C9A36B]">
                  {t('الاختلافات الداخلية', 'Internal Diversity')}
                </div>
                <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">
                  {bt(pos.internalDiversity)}
                </p>
              </div>
              <div className="pt-3 border-t border-[#E5DED2] dark:border-[#302B25] text-xs text-[#78716C] dark:text-[#968D80]">
                <strong className="text-[#1C1917] dark:text-[#F2EDE4]">{t('النصوص المرجعية: ', 'Key Texts: ')}</strong>
                {bt(pos.keyTexts)}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 bg-[#F4F0E8] dark:bg-[#1C1916] border border-[#E5DED2] dark:border-[#302B25]">
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-[#1C4A3B] dark:text-[#6BA892]">{t('أوجه الاتفاق', 'Points of Convergence')}</h4>
            <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">{bt(topic.convergencePoints)}</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-[#6B3423] dark:text-[#CC8A76]">{t('أوجه الاختلاف', 'Points of Divergence')}</h4>
            <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">{bt(topic.divergencePoints)}</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-[#1E3A5F] dark:text-[#7DA2CE]">{t('المنظور التاريخي والأكاديمي', 'Historical-Academic View')}</h4>
            <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">{bt(topic.historicalAcademicView)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ControversiesLabView() {
  const { t, bt, openDetail } = useApp();
  const [scope, setScope] = useState<'all' | 'islam' | 'christianity' | 'comparative'>('all');

  const items = CONTROVERSY_ENTRIES.filter((c) => scope === 'all' || c.religionScope === scope);

  const certaintyText = (level: string) =>
    level === 'high_consensus'
      ? t('إجماع واسع على الوقائع الأساسية مع خلاف في التفسير', 'Broad factual consensus, interpretive debate')
      : level === 'partial_consensus'
        ? t('توافق جزئي وتقارب مسكوني حديث', 'Partial consensus with modern dialogue')
        : t('خلاف تاريخي وعقدي كبير موثّق', 'Major historical & doctrinal disagreement');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="border-b border-[#E5DED2] dark:border-[#302B25] pb-8 space-y-3">
        <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B] font-medium">
          {t('مختبر الروايات المتعددة', 'Multi-Narrative Historiography')}
        </div>
        <h1 className="text-4xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
          {t('مختبر الخلافات التاريخية والعقدية', 'Historical Controversies Lab')}
        </h1>
        <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] max-w-3xl leading-relaxed">
          {t(
            'عرض علمي غير منحاز للقضايا الخلافية الكبرى (السقيفة، الفتنة، كربلاء، الصلب، وطبيعة المسيح) عبر الروايات السنية والشيعية والإباضية والمسيحية والبحث الأكاديمي.',
            'Neutral side-by-side analysis of pivotal historical controversies across Sunni, Shia, Ibadi, Christian, and academic perspectives.',
          )}
        </p>
      </div>

      <div className="flex flex-wrap gap-1 p-1 bg-[#F4F0E8] dark:bg-[#1C1916] border border-[#E5DED2] dark:border-[#302B25] w-fit">
        {([
          { id: 'all', ar: 'الكل', en: 'All' },
          { id: 'islam', ar: 'التاريخ الإسلامي', en: 'Islamic History' },
          { id: 'christianity', ar: 'تاريخ المسيحية', en: 'Christian History' },
          { id: 'comparative', ar: 'مقارنة بين الأديان', en: 'Comparative' },
        ] as const).map((tab) => (
          <button
            key={tab.id}
            onClick={() => setScope(tab.id)}
            className={`px-4 py-2 text-xs font-medium cursor-pointer ${
              scope === tab.id ? 'bg-white dark:bg-[#231F1B] text-[#1C1917] dark:text-[#F2EDE4] shadow-sm' : 'text-[#57534E] dark:text-[#C2B9AC]'
            }`}
          >
            {t(tab.ar, tab.en)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((entry) => (
          <article
            key={entry.id}
            onClick={() => openDetail('controversy', entry.id)}
            className="p-6 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] hover:border-[#1E3A5F] dark:hover:border-[#C9A36B] cursor-pointer space-y-4 transition-colors"
          >
            <div className="text-xs text-[#78716C] dark:text-[#968D80] tabular-nums">
              {entry.period} · {certaintyText(entry.certaintyLevel)}
            </div>
            <h2 className="text-2xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
              {bt(entry.title)}
            </h2>
            <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">
              {bt(entry.summary)}
            </p>
            <div className="pt-3 border-t border-[#E5DED2] dark:border-[#302B25] flex items-center justify-between text-xs">
              <span className="text-[#7C5A2C] dark:text-[#C9A36B]">
                {entry.perspectives.map((p) => bt(p.label)).join(' · ')}
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function DenominationsTreeView() {
  const { t, bt, openDetail } = useApp();
  const [filterTaxonomy, setFilterTaxonomy] = useState<'all' | TaxonomyKind>('all');

  const taxonomyLabels: Record<TaxonomyKind, { ar: string; en: string }> = {
    fiqh_school: { ar: 'مذاهب فقهية سنية', en: 'Sunni Legal Schools' },
    shia_branch: { ar: 'فروع شيعية', en: 'Shia Branches' },
    kalam_school: { ar: 'مدارس كلامية', en: 'Theological (Kalam)' },
    historical_sect: { ar: 'مدارس تاريخية مستقلة', en: 'Independent Historical' },
    mystical_tradition: { ar: 'تيارات روحية صوفية', en: 'Mystical Traditions' },
    modern_movement: { ar: 'حركات حديثة', en: 'Modern Movements' },
    christian_church: { ar: 'كنائس مسيحية', en: 'Christian Churches' },
    jewish_movement: { ar: 'تيارات يهودية', en: 'Jewish Movements' },
  };

  const filtered = DENOMINATION_ENTRIES.filter((d) => filterTaxonomy === 'all' || d.taxonomy === filterTaxonomy);

  // Interactive visual evolution diagram (compact clean SVG tree)
  const treeGroups = [
    { titleAr: 'الجذر الإسلامي (القرن 1–4 هـ)', titleEn: 'Islamic Lineage (7th–10th c.)', nodes: ['hanafi', 'maliki', 'shafii', 'hanbali', 'zahiri', 'twelver', 'zaydi', 'ismaili', 'ibadi', 'mutazila', 'ashari-maturidi', 'sufism'] },
    { titleAr: 'العائلات الكنسية المسيحية', titleEn: 'Christian Church Families', nodes: ['catholic', 'eastern-orthodox', 'oriental-orthodox', 'protestant'] },
    { titleAr: 'التيارات والمجتمعات اليهودية', titleEn: 'Jewish Movements & Communities', nodes: ['orthodox-judaism', 'conservative-reform-judaism', 'karaite-samaritan'] },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="border-b border-[#E5DED2] dark:border-[#302B25] pb-8 space-y-3">
        <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B] font-medium">
          {t('التصنيف العلمي وشجرة التطور', 'Taxonomy & Evolution Tree')}
        </div>
        <h1 className="text-4xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
          {t('المذاهب والفرق والمدارس والكنائس', 'Schools, Denominations & Sects')}
        </h1>
        <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] max-w-3xl leading-relaxed">
          {t(
            'تميّز الموسوعة منهجياً بين المذاهب الفقهية، والمدارس الكلامية، والفروع الإمامية، والطرق الصوفية، والكنائس المسيحية، والتيارات اليهودية، لأنها تصنيفات من مستويات مختلفة وليست أقساماً متوازية من النوع نفسه.',
            'This catalog carefully distinguishes legal madhhabs, kalam theological schools, Shia branches, Sufi traditions, Christian churches, and Jewish movements—avoiding treating distinct categories as identical types.',
          )}
        </p>
      </div>

      {/* Interactive Branch Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6 bg-[#F4F0E8] dark:bg-[#1C1916] border border-[#E5DED2] dark:border-[#302B25]">
        {treeGroups.map((g) => (
          <div key={g.titleEn} className="space-y-3">
            <h3 className="text-sm font-semibold text-[#7C5A2C] dark:text-[#C9A36B] pb-2 border-b border-[#E5DED2] dark:border-[#302B25]">
              {t(g.titleAr, g.titleEn)}
            </h3>
            <div className="space-y-1.5">
              {g.nodes.map((nid) => {
                const d = DENOMINATION_ENTRIES.find((x) => x.id === nid);
                if (!d) return null;
                return (
                  <button
                    key={nid}
                    onClick={() => openDetail('denomination', nid)}
                    className="w-full text-start flex items-center justify-between py-1.5 px-2 hover:bg-white dark:hover:bg-[#231F1B] transition-colors cursor-pointer text-sm"
                  >
                    <span className="font-medium text-[#1C1917] dark:text-[#F2EDE4]">{bt(d.name)}</span>
                    <span className="text-[11px] text-[#78716C] tabular-nums">{d.foundedEra.split('/')[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Taxonomy Filter */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFilterTaxonomy('all')}
          className={`px-3 py-1.5 text-xs font-medium border cursor-pointer ${
            filterTaxonomy === 'all' ? 'bg-[#1C1917] dark:bg-[#F2EDE4] text-white dark:text-[#141210] border-transparent' : 'border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] text-[#57534E] dark:text-[#C2B9AC]'
          }`}
        >
          {t('جميع التصنيفات', 'All Categories')}
        </button>
        {(Object.keys(taxonomyLabels) as TaxonomyKind[]).filter((k) => k !== 'modern_movement').map((k) => (
          <button
            key={k}
            onClick={() => setFilterTaxonomy(k)}
            className={`px-3 py-1.5 text-xs font-medium border cursor-pointer ${
              filterTaxonomy === k ? 'bg-[#1E3A5F] dark:bg-[#C9A36B] text-white dark:text-[#141210] border-transparent' : 'border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] text-[#57534E] dark:text-[#C2B9AC]'
            }`}
          >
            {t(taxonomyLabels[k].ar, taxonomyLabels[k].en)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((d) => (
          <article
            key={d.id}
            onClick={() => openDetail('denomination', d.id)}
            className="p-6 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] hover:border-[#1E3A5F] dark:hover:border-[#C9A36B] cursor-pointer space-y-3 transition-colors"
          >
            <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B]">
              {t(taxonomyLabels[d.taxonomy].ar, taxonomyLabels[d.taxonomy].en)} · <span className="tabular-nums">{d.foundedEra}</span>
            </div>
            <h3 className="text-xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
              {bt(d.name)}
            </h3>
            <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">
              {bt(d.summary)}
            </p>
            <div className="text-xs text-[#78716C] dark:text-[#968D80] pt-2 border-t border-[#E5DED2] dark:border-[#302B25]">
              {bt(d.founder)}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
