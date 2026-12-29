import { useState, useEffect } from 'react';
import { Trash2, Plus, LogOut } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import {
  createReadingList,
  deleteReadingList,
  fetchUserContributions,
  fetchUserReadingLists,
  submitContribution,
  type ContributionRecord,
  type ReadingListRecord,
} from '../services/firestoreService';

export function AccountView() {
  const { lang, t, user, signIn, signOut, bookmarks, toggleBookmark, openDetail, showToast } = useApp();
  const [lists, setLists] = useState<ReadingListRecord[]>([]);
  const [contributions, setContributions] = useState<ContributionRecord[]>([]);
  const [newListTitle, setNewListTitle] = useState('');

  // Contribution form
  const [cType, setCType] = useState<ContributionRecord['contributionType']>('correction');
  const [cTitle, setCTitle] = useState('');
  const [cBody, setCBody] = useState('');
  const [cSource, setCSource] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!user) return;
    fetchUserReadingLists(user.uid).then(setLists).catch(() => {});
    fetchUserContributions(user.uid).then(setContributions).catch(() => {});
  }, [user]);

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center space-y-6">
        <h1 className="text-4xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
          {t('حساب الباحث والمفضلة والمساهمات', 'Researcher Account & Saved Archive')}
        </h1>
        <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">
          {t(
            'سجّل الدخول بحساب Google لحفظ المقالات والشخصيات في المفضلة، وإنشاء قوائم القراءة، وإرسال التصحيحات والمراجع للمراجعة التحريرية.',
            'Sign in with Google to save bookmarks, build reading lists, and submit corrections, references, or articles for editorial review.',
          )}
        </p>
        <button
          onClick={signIn}
          className="px-6 py-3 text-sm font-semibold bg-[#1E3A5F] dark:bg-[#C9A36B] text-white dark:text-[#141210] hover:opacity-90 cursor-pointer"
        >
          {t('تسجيل الدخول عبر Google', 'Sign in with Google')}
        </button>
      </div>
    );
  }

  const handleAddList = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newListTitle.trim()) return;
    try {
      const id = await createReadingList(newListTitle);
      setLists((prev) => [{ id, userId: user.uid, title: newListTitle.trim(), itemIds: [] }, ...prev]);
      setNewListTitle('');
      showToast(t('أُنشئت قائمة القراءة.', 'Reading list created.'), 'success');
    } catch {
      showToast(t('تعذر إنشاء القائمة.', 'Could not create list.'), 'error');
    }
  };

  const handleDeleteList = async (id: string) => {
    try {
      await deleteReadingList(id);
      setLists((prev) => prev.filter((l) => l.id !== id));
    } catch {
      showToast(t('تعذر حذف القائمة.', 'Could not delete list.'), 'error');
    }
  };

  const handleContribution = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cTitle.trim().length < 3 || cBody.trim().length < 15) return;
    setSubmitting(true);
    try {
      const id = await submitContribution({
        contributionType: cType,
        targetTitle: cTitle,
        body: cBody,
        sourceCitation: cSource,
      });
      setContributions((prev) => [
        {
          id,
          userId: user.uid,
          authorName: user.displayName || 'Contributor',
          contributionType: cType,
          targetTitle: cTitle,
          body: cBody,
          sourceCitation: cSource,
          status: 'pending',
        },
        ...prev,
      ]);
      setCTitle('');
      setCBody('');
      setCSource('');
      showToast(t('أُرسلت مساهمتك للمراجعة التحريرية بنجاح.', 'Contribution submitted for editorial review.'), 'success');
    } catch {
      showToast(t('تعذر إرسال المساهمة.', 'Failed to submit contribution.'), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const statusText = (s: string) =>
    s === 'approved' ? t('معتمد ومنشور', 'Approved') : s === 'rejected' ? t('مرفوض', 'Rejected') : s === 'in_review' ? t('قيد المراجعة', 'In Review') : t('بانتظار المراجعة', 'Pending Review');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5DED2] dark:border-[#302B25] pb-8">
        <div>
          <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B]">{t('ملف الباحث', 'Researcher Profile')}</div>
          <h1 className="text-3xl font-editorial font-bold">{user.displayName || user.email}</h1>
          <div className="text-xs text-[#78716C] mt-1">{user.email}</div>
        </div>
        <button
          onClick={signOut}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-[#E5DED2] dark:border-[#302B25] hover:bg-[#F4F0E8] dark:hover:bg-[#231F1B] cursor-pointer self-start"
        >
          <LogOut className="w-3.5 h-3.5" />
          {t('تسجيل الخروج', 'Sign Out')}
        </button>
      </div>

      {/* Bookmarks */}
      <section className="space-y-4">
        <h2 className="text-2xl font-editorial font-bold">{t('المفضلة والمحفوظات', 'Saved Bookmarks')} ({bookmarks.length})</h2>
        {bookmarks.length === 0 ? (
          <p className="text-sm text-[#78716C]">{t('لم تحفظ أي مدخلات بعد.', 'No saved bookmarks yet.')}</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bookmarks.map((bm) => (
              <div key={bm.id} className="p-4 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] flex items-center justify-between gap-4">
                <button
                  onClick={() => openDetail(bm.itemType === 'source' || bm.itemType === 'scripture' ? 'article' : bm.itemType, bm.itemId)}
                  className="text-start cursor-pointer"
                >
                  <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B]">{bm.section}</div>
                  <div className="font-semibold text-sm text-[#1C1917] dark:text-[#F2EDE4]">
                    {lang === 'ar' ? bm.titleAr : bm.titleEn}
                  </div>
                </button>
                <button
                  onClick={() => toggleBookmark(bm)}
                  className="p-1.5 text-[#78716C] hover:text-[#6B3423] cursor-pointer"
                  aria-label={t('إزالة', 'Remove')}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Reading Lists */}
      <section className="space-y-4 pt-6 border-t border-[#E5DED2] dark:border-[#302B25]">
        <h2 className="text-2xl font-editorial font-bold">{t('قوائم القراءة', 'Reading Lists')}</h2>
        <form onSubmit={handleAddList} className="flex gap-3 max-w-md">
          <input
            type="text"
            value={newListTitle}
            onChange={(e) => setNewListTitle(e.target.value)}
            placeholder={t('اسم قائمة قراءة جديدة...', 'New reading list title...')}
            className="flex-1 px-3 py-2 bg-white dark:bg-[#1C1916] border border-[#E5DED2] dark:border-[#302B25] text-sm"
          />
          <button type="submit" className="px-4 py-2 text-xs font-semibold bg-[#1C1917] dark:bg-[#F2EDE4] text-[#FBF9F5] dark:text-[#141210] inline-flex items-center gap-1 cursor-pointer">
            <Plus className="w-3.5 h-3.5" />
            {t('إنشاء', 'Add')}
          </button>
        </form>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {lists.map((l) => (
            <div key={l.id} className="p-4 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] flex items-center justify-between">
              <span className="text-sm font-medium">{l.title}</span>
              <button onClick={() => handleDeleteList(l.id)} className="text-[#78716C] hover:text-[#6B3423] cursor-pointer">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Submit Contributions */}
      <section className="space-y-6 pt-6 border-t border-[#E5DED2] dark:border-[#302B25]">
        <div>
          <h2 className="text-2xl font-editorial font-bold">{t('إرسال مساهمة أو تصحيح أو مرجع', 'Submit Editorial Contribution')}</h2>
          <p className="text-xs text-[#78716C] mt-1">
            {t('لا يُنشر أي محتوى تلقائياً؛ جميع المقترحات تمر بعملية تدقيق ومراجعة تحريرية.', 'No user content is published directly; all submissions undergo editorial verification.')}
          </p>
        </div>

        <form onSubmit={handleContribution} className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6 border border-[#E5DED2] dark:border-[#302B25] bg-[#F4F0E8] dark:bg-[#1C1916]">
          <div className="space-y-1">
            <label className="text-xs font-medium">{t('نوع المساهمة', 'Type')}</label>
            <select
              value={cType}
              onChange={(e) => setCType(e.target.value as ContributionRecord['contributionType'])}
              className="w-full px-3 py-2 bg-white dark:bg-[#231F1B] border border-[#E5DED2] dark:border-[#302B25] text-sm"
            >
              <option value="correction">{t('اقتراح تصحيح معلومة', 'Factual Correction')}</option>
              <option value="reference">{t('اقتراح مرجع علمي', 'Proposed Reference')}</option>
              <option value="article">{t('مسودة بحث أو مقال', 'Draft Article')}</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium">{t('عنوان الموضوع', 'Target Topic / Title')}</label>
            <input
              required
              minLength={3}
              value={cTitle}
              onChange={(e) => setCTitle(e.target.value)}
              className="w-full px-3 py-2 bg-white dark:bg-[#231F1B] border border-[#E5DED2] dark:border-[#302B25] text-sm"
            />
          </div>
          <div className="md:col-span-2 space-y-1">
            <label className="text-xs font-medium">{t('نص المساهمة أو التصحيح', 'Details / Content')}</label>
            <textarea
              required
              minLength={15}
              rows={4}
              value={cBody}
              onChange={(e) => setCBody(e.target.value)}
              className="w-full px-3 py-2 bg-white dark:bg-[#231F1B] border border-[#E5DED2] dark:border-[#302B25] text-sm"
            />
          </div>
          <div className="md:col-span-2 space-y-1">
            <label className="text-xs font-medium">{t('المصدر الموثق (إن وجد)', 'Source Citation')}</label>
            <input
              value={cSource}
              onChange={(e) => setCSource(e.target.value)}
              placeholder={t('مثال: الطبري، تاريخ الرسل والملوك...', 'e.g., al-Tabari, History of the Prophets and Kings')}
              className="w-full px-3 py-2 bg-white dark:bg-[#231F1B] border border-[#E5DED2] dark:border-[#302B25] text-sm"
            />
          </div>
          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 text-xs font-semibold bg-[#1E3A5F] dark:bg-[#C9A36B] text-white dark:text-[#141210] cursor-pointer"
            >
              {submitting ? t('جاري الإرسال...', 'Sending...') : t('إرسال إلى هيئة التحرير', 'Submit to Editorial Board')}
            </button>
          </div>
        </form>

        {contributions.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">{t('مساهماتك السابقة', 'Your Submissions')}</h3>
            {contributions.map((c) => (
              <div key={c.id} className="p-4 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B]">{c.contributionType} · {statusText(c.status)}</div>
                  <div className="text-sm font-semibold">{c.targetTitle}</div>
                  {c.reviewerNote && <div className="text-xs text-[#57534E] dark:text-[#C2B9AC]">{t('ملاحظة المحرر: ', 'Reviewer note: ')}{c.reviewerNote}</div>}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
