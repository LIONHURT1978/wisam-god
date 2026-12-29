import { useState } from 'react';
import { Menu, X, Search, Sun, Moon, Globe, User, ShieldCheck } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import type { RouteId } from '../types/encyclopedia';

export function Header() {
  const { lang, toggleLang, theme, toggleTheme, t, route, navigate, user, isAdmin } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  const primaryNav: { id: RouteId; ar: string; en: string }[] = [
    { id: 'islam', ar: 'الإسلام', en: 'Islam' },
    { id: 'christianity', ar: 'المسيحية', en: 'Christianity' },
    { id: 'judaism', ar: 'اليهودية', en: 'Judaism' },
    { id: 'comparative', ar: 'المقارنة', en: 'Comparative' },
    { id: 'controversies', ar: 'الخلافات', en: 'Controversies' },
  ];

  const directoryGroups: { titleAr: string; titleEn: string; items: { id: RouteId; ar: string; en: string }[] }[] = [
    {
      titleAr: 'الديانات الثلاث',
      titleEn: 'Three Faiths',
      items: [
        { id: 'islam', ar: 'موسوعة الإسلام', en: 'Islam Encyclopedia' },
        { id: 'christianity', ar: 'موسوعة المسيحية', en: 'Christianity Encyclopedia' },
        { id: 'judaism', ar: 'موسوعة اليهودية', en: 'Judaism Encyclopedia' },
        { id: 'comparative', ar: 'المقارنة بين الأديان', en: 'Comparative Studies' },
      ],
    },
    {
      titleAr: 'النصوص والعلوم',
      titleEn: 'Scriptures & Sciences',
      items: [
        { id: 'quran_tafsir', ar: 'القرآن والتفسير', en: 'Quran & Tafsir' },
        { id: 'hadith', ar: 'الحديث وعلومه', en: 'Hadith Sciences' },
        { id: 'bible', ar: 'الكتاب المقدس', en: 'The Bible' },
        { id: 'torah_talmud', ar: 'التوراة والتلمود', en: 'Torah & Talmud' },
      ],
    },
    {
      titleAr: 'الشخصيات والمذاهب',
      titleEn: 'Figures & Schools',
      items: [
        { id: 'denominations', ar: 'المذاهب والفرق', en: 'Schools & Denominations' },
        { id: 'personalities', ar: 'الشخصيات التاريخية', en: 'Historical Figures' },
        { id: 'prophets', ar: 'الأنبياء والرسل', en: 'Prophets & Messengers' },
        { id: 'imams_companions', ar: 'الأئمة والصحابة', en: 'Imams & Companions' },
      ],
    },
    {
      titleAr: 'الأدوات والبحث',
      titleEn: 'Research Tools',
      items: [
        { id: 'timeline', ar: 'التاريخ الزمني', en: 'Timeline' },
        { id: 'maps', ar: 'الخرائط التفاعلية', en: 'Historical Maps' },
        { id: 'library', ar: 'المكتبة الرقمية', en: 'Digital Library' },
        { id: 'search', ar: 'البحث الموسوعي', en: 'Advanced Search' },
        { id: 'articles', ar: 'المقالات والأبحاث', en: 'Articles' },
        { id: 'about', ar: 'عن الموسوعة', en: 'About' },
        { id: 'contact', ar: 'اتصل بنا', en: 'Contact' },
      ],
    },
  ];

  const handleGo = (id: RouteId) => {
    navigate(id);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FBF9F5]/95 dark:bg-[#141210]/95 backdrop-blur-sm border-b border-[#E5DED2] dark:border-[#302B25]">
      {/* Strict 3-Zone Top Bar Contract */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single wordmark */}
        <button
          onClick={() => handleGo('home')}
          className="text-xl font-editorial font-bold tracking-tight text-[#1C1917] dark:text-[#F2EDE4] whitespace-nowrap shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
        >
          {t('موسوعة وسام', 'WISAM Encyclopedia')}
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#57534E] dark:text-[#C2B9AC]">
          {primaryNav.map((item) => {
            const active = route === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleGo(item.id)}
                className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors cursor-pointer ${
                  active
                    ? 'text-[#1C1917] dark:text-[#F2EDE4] border-b border-[#1E3A5F] dark:border-[#C9A36B]'
                    : 'hover:text-[#1C1917] dark:hover:text-[#F2EDE4]'
                }`}
              >
                {t(item.ar, item.en)}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => handleGo('assistant')}
            className="px-4 py-2 text-xs font-semibold bg-[#1E3A5F] dark:bg-[#C9A36B] text-[#FBF9F5] dark:text-[#141210] rounded-sm hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t('الباحث الذكي', 'AI Researcher')}
          </button>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={t('فهرس الموسوعة', 'Directory menu')}
            className="p-2 text-[#1C1917] dark:text-[#F2EDE4] hover:bg-[#F4F0E8] dark:hover:bg-[#231F1B] rounded-sm transition-colors cursor-pointer shrink-0"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Full Encyclopedia Directory & Preferences Drawer */}
      {menuOpen && (
        <div className="border-t border-[#E5DED2] dark:border-[#302B25] bg-[#FBF9F5] dark:bg-[#141210]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {/* Compact Utility Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-[#E5DED2] dark:border-[#302B25]">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => handleGo('search')}
                  className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium border border-[#E5DED2] dark:border-[#302B25] text-[#1C1917] dark:text-[#F2EDE4] hover:bg-[#F4F0E8] dark:hover:bg-[#231F1B] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Search className="w-3.5 h-3.5" />
                  {t('البحث الموسوعي المتقدم', 'Advanced Search')}
                </button>
                <button
                  onClick={toggleLang}
                  className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium border border-[#E5DED2] dark:border-[#302B25] text-[#1C1917] dark:text-[#F2EDE4] hover:bg-[#F4F0E8] dark:hover:bg-[#231F1B] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5" />
                  {lang === 'ar' ? 'English (LTR)' : 'العربية (RTL)'}
                </button>
                <button
                  onClick={toggleTheme}
                  className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium border border-[#E5DED2] dark:border-[#302B25] text-[#1C1917] dark:text-[#F2EDE4] hover:bg-[#F4F0E8] dark:hover:bg-[#231F1B] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                  {theme === 'light' ? t('الوضع الليلي', 'Dark Mode') : t('الوضع النهاري', 'Light Mode')}
                </button>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleGo('account')}
                  className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium border border-[#E5DED2] dark:border-[#302B25] text-[#1C1917] dark:text-[#F2EDE4] hover:bg-[#F4F0E8] dark:hover:bg-[#231F1B] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <User className="w-3.5 h-3.5" />
                  {user ? (user.displayName || t('حسابي', 'Account')) : t('الحساب والمفضلة', 'Account & Saved')}
                </button>
                {isAdmin && (
                  <button
                    onClick={() => handleGo('admin')}
                    className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium bg-[#1C4A3B] text-white hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {t('لوحة الإدارة', 'Admin Panel')}
                  </button>
                )}
              </div>
            </div>

            {/* Full 21-page Index Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {directoryGroups.map((group) => (
                <div key={group.titleEn}>
                  <h4 className="text-xs font-semibold text-[#7C5A2C] dark:text-[#C9A36B] mb-3 tracking-wide">
                    {t(group.titleAr, group.titleEn)}
                  </h4>
                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li key={item.id}>
                        <button
                          onClick={() => handleGo(item.id)}
                          className={`text-sm transition-colors cursor-pointer ${
                            route === item.id
                              ? 'font-semibold text-[#1E3A5F] dark:text-[#7DA2CE]'
                              : 'text-[#57534E] dark:text-[#C2B9AC] hover:text-[#1C1917] dark:hover:text-[#F2EDE4]'
                          }`}
                        >
                          {t(item.ar, item.en)}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
