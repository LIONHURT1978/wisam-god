import { useApp } from '../contexts/AppContext';
import type { RouteId } from '../types/encyclopedia';

export function Footer() {
  const { t, navigate, toggleLang, lang } = useApp();

  const cols: { titleAr: string; titleEn: string; links: { id: RouteId; ar: string; en: string }[] }[] = [
    {
      titleAr: 'الأقسام الرئيسية',
      titleEn: 'Primary Sections',
      links: [
        { id: 'islam', ar: 'الإسلام', en: 'Islam' },
        { id: 'christianity', ar: 'المسيحية', en: 'Christianity' },
        { id: 'judaism', ar: 'اليهودية', en: 'Judaism' },
        { id: 'comparative', ar: 'المقارنة بين الأديان', en: 'Comparative Religions' },
      ],
    },
    {
      titleAr: 'الأرشيف المعرفي',
      titleEn: 'Archival Reference',
      links: [
        { id: 'denominations', ar: 'شجرة المذاهب والفرق', en: 'Schools & Branches' },
        { id: 'personalities', ar: 'موسوعة الشخصيات', en: 'Historical Figures' },
        { id: 'controversies', ar: 'مختبر الخلافات التاريخية', en: 'Controversies Lab' },
        { id: 'library', ar: 'المكتبة والمراجع', en: 'Digital Library' },
      ],
    },
    {
      titleAr: 'حول المنصة',
      titleEn: 'Institutional',
      links: [
        { id: 'about', ar: 'عن الموسوعة ومنهجيتها', en: 'About & Methodology' },
        { id: 'timeline', ar: 'التاريخ الزمني', en: 'Chronological Timeline' },
        { id: 'maps', ar: 'الخرائط التفاعلية', en: 'Historical Maps' },
        { id: 'contact', ar: 'اتصل بنا', en: 'Contact Us' },
      ],
    },
  ];

  return (
    <footer className="mt-20 border-t border-[#E5DED2] dark:border-[#302B25] bg-[#F4F0E8] dark:bg-[#1C1916]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#E5DED2] dark:border-[#302B25]">
          <div className="md:col-span-5">
            <h3 className="text-2xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4] mb-3">
              {t('موسوعة وسام للأديان والمذاهب', 'WISAM Religions Encyclopedia')}
            </h3>
            <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed max-w-md mb-5">
              {t(
                'منصة موسوعية علمية محايدة لدراسة وتوثيق الإسلام والمسيحية واليهودية، مع التمييز الصارم بين النص الديني والتفسير والتقليد والرواية التاريخية والبحث الأكاديمي.',
                'A neutral scholarly encyclopedia documenting Islam, Christianity, and Judaism, carefully distinguishing primary scripture, religious tradition, historical narrative, and academic research.',
              )}
            </p>
            <button
              onClick={toggleLang}
              className="text-xs font-medium text-[#1E3A5F] dark:text-[#7DA2CE] hover:underline cursor-pointer"
            >
              {lang === 'ar' ? 'Switch edition to English (LTR)' : 'الانتقال إلى النسخة العربية (RTL)'}
            </button>
          </div>
          {cols.map((col) => (
            <div key={col.titleEn} className="md:col-span-2">
              <h4 className="text-xs font-semibold text-[#7C5A2C] dark:text-[#C9A36B] mb-4">
                {t(col.titleAr, col.titleEn)}
              </h4>
              <ul className="space-y-2.5 text-sm text-[#57534E] dark:text-[#C2B9AC]">
                {col.links.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => navigate(link.id)}
                      className="hover:text-[#1C1917] dark:hover:text-[#F2EDE4] transition-colors cursor-pointer"
                    >
                      {t(link.ar, link.en)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#78716C] dark:text-[#968D80]">
          <span>
            {t(
              '© 2026 موسوعة وسام للأديان والمذاهب. جميع المحتويات مقدمة لأغراض البحث والمعرفة.',
              '© 2026 WISAM Religions Encyclopedia. Published for neutral scholarly research.',
            )}
          </span>
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('about')} className="hover:underline cursor-pointer">
              {t('المنهجية العلمية', 'Methodology')}
            </button>
            <span aria-hidden="true">·</span>
            <button onClick={() => navigate('account')} className="hover:underline cursor-pointer">
              {t('المساهمات والمفضلة', 'Contributions')}
            </button>
            <span aria-hidden="true">·</span>
            <button onClick={() => navigate('assistant')} className="hover:underline cursor-pointer">
              {t('الباحث الذكي', 'AI Researcher')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
