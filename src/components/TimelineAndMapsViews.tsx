import { useState } from 'react';
import { MapPin, ArrowLeft, ArrowRight } from 'lucide-react';
import { TIMELINE_EVENTS, HISTORICAL_MAP_SITES } from '../data/timelineAndLibrary';
import { useApp } from '../contexts/AppContext';
import type { ReligionId } from '../types/encyclopedia';

export function TimelineView() {
  const { t, bt, openDetail, lang } = useApp();
  const [filterRel, setFilterRel] = useState<'all' | ReligionId | 'comparative'>('all');
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const events = TIMELINE_EVENTS.filter((e) => filterRel === 'all' || e.religion === filterRel).sort(
    (a, b) => a.yearSort - b.yearSort,
  );

  const relLabel = (r: string) =>
    r === 'islam' ? t('الإسلام', 'Islam') : r === 'christianity' ? t('المسيحية', 'Christianity') : r === 'judaism' ? t('اليهودية', 'Judaism') : t('تاريخ مشترك / مقارن', 'Shared / Comparative');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="border-b border-[#E5DED2] dark:border-[#302B25] pb-8 space-y-3">
        <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B] font-medium">
          {t('التسلسل الزمني الموحّد', 'Unified Chronology')}
        </div>
        <h1 className="text-4xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
          {t('الخط الزمني لتاريخ الأديان الثلاثة', 'Timeline of the Three Abrahamic Religions')}
        </h1>
        <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] max-w-3xl leading-relaxed">
          {t(
            'اضغط على أي محطة زمنية للانتقال إلى المدخل التفصيلي أو المختبر التاريخي المرتبط بها.',
            'Select any historical milestone to open its full encyclopedic entry or controversy dossier.',
          )}
        </p>
      </div>

      <div className="flex flex-wrap gap-1 p-1 bg-[#F4F0E8] dark:bg-[#1C1916] border border-[#E5DED2] dark:border-[#302B25] w-fit">
        {([
          { id: 'all', ar: 'جميع المحطات', en: 'All Eras' },
          { id: 'islam', ar: 'الإسلام', en: 'Islam' },
          { id: 'christianity', ar: 'المسيحية', en: 'Christianity' },
          { id: 'judaism', ar: 'اليهودية', en: 'Judaism' },
          { id: 'comparative', ar: 'محطات مشتركة', en: 'Shared Milestones' },
        ] as const).map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilterRel(tab.id)}
            className={`px-4 py-2 text-xs font-medium cursor-pointer ${
              filterRel === tab.id ? 'bg-white dark:bg-[#231F1B] text-[#1C1917] dark:text-[#F2EDE4] shadow-sm' : 'text-[#57534E] dark:text-[#C2B9AC]'
            }`}
          >
            {t(tab.ar, tab.en)}
          </button>
        ))}
      </div>

      <div className="divide-y divide-[#E5DED2] dark:divide-[#302B25] border-t border-b border-[#E5DED2] dark:border-[#302B25]">
        {events.map((ev) => (
          <div
            key={ev.id}
            onClick={() => ev.targetType && ev.targetId && openDetail(ev.targetType, ev.targetId)}
            className={`py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start transition-colors ${
              ev.targetId ? 'cursor-pointer hover:bg-[#F4F0E8]/60 dark:hover:bg-[#1C1916] px-2' : ''
            }`}
          >
            <div className="md:col-span-3 space-y-1">
              <div className="text-lg font-editorial font-bold text-[#1E3A5F] dark:text-[#7DA2CE] tabular-nums">
                {bt(ev.yearLabel)}
              </div>
              <div className="text-xs text-[#78716C] dark:text-[#968D80]">{relLabel(ev.religion)}</div>
            </div>
            <div className="md:col-span-7 space-y-1.5">
              <h2 className="text-xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
                {bt(ev.title)}
              </h2>
              <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">
                {bt(ev.summary)}
              </p>
              <div className="text-xs text-[#78716C] dark:text-[#968D80]">
                {t('الموقع: ', 'Location: ')}{bt(ev.location)}
              </div>
            </div>
            <div className="md:col-span-2 flex md:justify-end items-center pt-1">
              {ev.targetId && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#7C5A2C] dark:text-[#C9A36B]">
                  {t('التفاصيل', 'Details')}
                  <ArrowIcon className="w-3.5 h-3.5" />
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MapsView() {
  const { t, bt, openDetail } = useApp();
  const [selectedId, setSelectedId] = useState(HISTORICAL_MAP_SITES[2].id); // Jerusalem default
  const [filterRel, setFilterRel] = useState<'all' | ReligionId | 'comparative'>('all');

  const visibleSites = HISTORICAL_MAP_SITES.filter((s) => filterRel === 'all' || s.religion === filterRel);
  const activeSite = HISTORICAL_MAP_SITES.find((s) => s.id === selectedId) || visibleSites[0] || HISTORICAL_MAP_SITES[0];

  const pinColor = (r: string) =>
    r === 'islam' ? '#1C4A3B' : r === 'christianity' ? '#1E3A5F' : r === 'judaism' ? '#7C5A2C' : '#6B3423';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="border-b border-[#E5DED2] dark:border-[#302B25] pb-8 space-y-3">
        <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B] font-medium">
          {t('الجغرافيا الدينية والتاريخية', 'Historical Cartography')}
        </div>
        <h1 className="text-4xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
          {t('الخرائط التفاعلية للحواضر والمدارس الدينية', 'Interactive Map of Historic Centers')}
        </h1>
        <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] max-w-3xl leading-relaxed">
          {t(
            'استعرض أهم العواصم والمدارس العلمية والدينية في حوض المتوسط والشرق الأوسط والجزيرة العربية والأندلس.',
            'Explore major centers of scripture, jurisprudence, philosophy, and interfaith exchange across Arabia, the Levant, Mesopotamia, the Mediterranean, and al-Andalus.',
          )}
        </p>
      </div>

      <div className="flex flex-wrap gap-1 p-1 bg-[#F4F0E8] dark:bg-[#1C1916] border border-[#E5DED2] dark:border-[#302B25] w-fit">
        {([
          { id: 'all', ar: 'جميع المواقع', en: 'All Centers' },
          { id: 'islam', ar: 'حواضر إسلامية', en: 'Islamic Centers' },
          { id: 'christianity', ar: 'حواضر مسيحية', en: 'Christian Centers' },
          { id: 'comparative', ar: 'مراكز مشتركة', en: 'Shared Crossroads' },
        ] as const).map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilterRel(tab.id)}
            className={`px-4 py-2 text-xs font-medium cursor-pointer ${
              filterRel === tab.id ? 'bg-white dark:bg-[#231F1B] text-[#1C1917] dark:text-[#F2EDE4] shadow-sm' : 'text-[#57534E] dark:text-[#C2B9AC]'
            }`}
          >
            {t(tab.ar, tab.en)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Stylized Archival Vector Map */}
        <div className="lg:col-span-8 border border-[#E5DED2] dark:border-[#302B25] bg-[#EAE3D5] dark:bg-[#1C1916] p-4 relative overflow-hidden">
          <svg viewBox="0 0 1000 500" className="w-full h-auto block" role="img" aria-label={t('خريطة تاريخية للشرق الأوسط والمتوسط', 'Historical map of the Middle East and Mediterranean')}>
            {/* Sea backdrop */}
            <rect x="0" y="0" width="1000" height="500" fill="currentColor" className="text-[#D9E2E8] dark:text-[#1D252C]" />
            {/* Stylized landmass silhouettes: Southern Europe, Anatolia, Levant, Arabia, North Africa, Persia */}
            <g className="fill-[#F6F1E7] dark:fill-[#2B2621] stroke-[#CFC5B4] dark:stroke-[#3F3830]" strokeWidth="1.5">
              {/* Iberia & Southern Europe */}
              <path d="M20,40 L480,35 L520,100 L440,120 L380,105 L335,155 L290,145 L260,110 L190,125 L145,190 L60,195 L20,150 Z" />
              {/* North Africa */}
              <path d="M20,230 L170,225 L340,245 L460,265 L540,275 L560,460 L20,460 Z" />
              {/* Anatolia & Persia & Mesopotamia */}
              <path d="M510,115 L630,90 L790,75 L960,85 L970,340 L840,295 L770,260 L660,240 L595,215 L520,165 Z" />
              {/* Levant & Arabia */}
              <path d="M555,215 L645,215 L730,240 L820,305 L885,375 L825,435 L650,455 L585,380 L550,285 Z" />
            </g>

            {/* Subtle scholarly grid lines */}
            <g stroke="#78716C" strokeOpacity="0.14" strokeDasharray="4 6">
              <line x1="0" y1="125" x2="1000" y2="125" />
              <line x1="0" y1="250" x2="1000" y2="250" />
              <line x1="0" y1="375" x2="1000" y2="375" />
              <line x1="250" y1="0" x2="250" y2="500" />
              <line x1="500" y1="0" x2="500" y2="500" />
              <line x1="750" y1="0" x2="750" y2="500" />
            </g>

            {/* Route arc connecting Mecca -> Medina -> Jerusalem -> Baghdad -> Cordoba */}
            <g fill="none" stroke="#7C5A2C" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="5 5">
              <path d="M645,392 Q635,362 632,332 Q610,285 590,238 Q655,225 722,222" />
              <path d="M590,238 Q550,250 515,262 Q330,230 118,175" />
            </g>

            {/* Interactive Pins */}
            {visibleSites.map((site) => {
              const selected = site.id === activeSite?.id;
              return (
                <g
                  key={site.id}
                  onClick={() => setSelectedId(site.id)}
                  className="cursor-pointer"
                >
                  {selected && (
                    <circle cx={site.x} cy={site.y} r="18" fill={pinColor(site.religion)} fillOpacity="0.18" />
                  )}
                  <circle
                    cx={site.x}
                    cy={site.y}
                    r={selected ? 9 : 6.5}
                    fill={pinColor(site.religion)}
                    stroke="#FBF9F5"
                    strokeWidth="2"
                  />
                  <text
                    x={site.x}
                    y={site.y - 14}
                    textAnchor="middle"
                    className="fill-[#1C1917] dark:fill-[#F2EDE4] text-[12px] font-semibold"
                  >
                    {bt(site.name)}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected Center Dossier */}
        <div className="lg:col-span-4 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] p-6 flex flex-col justify-between gap-6">
          {activeSite && (
            <>
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs text-[#7C5A2C] dark:text-[#C9A36B] font-medium">
                  <MapPin className="w-3.5 h-3.5" />
                  <span className="tabular-nums">{activeSite.era}</span>
                </div>
                <h2 className="text-3xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
                  {bt(activeSite.name)}
                </h2>
                <div className="text-sm font-semibold text-[#1E3A5F] dark:text-[#7DA2CE]">
                  {bt(activeSite.role)}
                </div>
                <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">
                  {bt(activeSite.description)}
                </p>
              </div>
              {activeSite.relatedId && (() => {
                const rid = activeSite.relatedId;
                const targetType =
                  rid === 'hanafi' ||
                  rid === 'catholic' ||
                  rid === 'eastern-orthodox' ||
                  rid === 'oriental-orthodox' ||
                  rid === 'ibadi'
                    ? 'denomination'
                    : rid === 'ibn-rushd'
                      ? 'personality'
                      : rid === 'concept-of-god'
                        ? 'comparative'
                        : 'article';
                return (
                  <button
                    onClick={() => openDetail(targetType, rid)}
                    className="w-full py-2.5 px-4 text-xs font-semibold bg-[#1E3A5F] dark:bg-[#C9A36B] text-white dark:text-[#141210] hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    {t('فتح المدخل المرتبط بالموقع', 'Open Associated Entry')}
                  </button>
                );
              })()}
            </>
          )}
        </div>
      </div>

      {/* Quick site legend list */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
        {visibleSites.map((s) => (
          <button
            key={s.id}
            onClick={() => setSelectedId(s.id)}
            className={`text-start p-3 border cursor-pointer transition-colors ${
              s.id === activeSite?.id
                ? 'border-[#1E3A5F] dark:border-[#C9A36B] bg-[#F4F0E8] dark:bg-[#231F1B] font-semibold'
                : 'border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] text-[#57534E] dark:text-[#C2B9AC]'
            }`}
          >
            {bt(s.name)}
          </button>
        ))}
      </div>
    </div>
  );
}
