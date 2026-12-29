import { useState, useEffect } from 'react';
import { Check, X, Trash2 } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import {
  deleteCustomArticle,
  fetchAllCommentsAdmin,
  fetchAllContributionsAdmin,
  fetchAllCustomArticlesAdmin,
  fetchAuditLogsAdmin,
  fetchContactMessagesAdmin,
  logAdminAction,
  moderateComment,
  reviewContribution,
  saveCustomArticle,
  type AuditLogRecord,
  type CommentRecord,
  type ContactMessageRecord,
  type ContributionRecord,
} from '../services/firestoreService';
import type { CustomArticleRecord } from '../types/encyclopedia';

export function AdminView() {
  const { t, isAdmin, user, signIn, showToast, refreshCustomArticles } = useApp();
  const [tab, setTab] = useState<'articles' | 'comments' | 'contributions' | 'messages' | 'logs'>('articles');

  const [articles, setArticles] = useState<CustomArticleRecord[]>([]);
  const [comments, setComments] = useState<CommentRecord[]>([]);
  const [contributions, setContributions] = useState<ContributionRecord[]>([]);
  const [messages, setMessages] = useState<ContactMessageRecord[]>([]);
  const [logs, setLogs] = useState<AuditLogRecord[]>([]);

  // New Article form
  const [slug, setSlug] = useState('');
  const [section, setSection] = useState<CustomArticleRecord['section']>('islam');
  const [category, setCategory] = useState('history');
  const [titleAr, setTitleAr] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [summaryAr, setSummaryAr] = useState('');
  const [summaryEn, setSummaryEn] = useState('');
  const [bodyAr, setBodyAr] = useState('');

  const loadAll = async () => {
    try {
      const [a, c, ct, m, l] = await Promise.all([
        fetchAllCustomArticlesAdmin(),
        fetchAllCommentsAdmin(),
        fetchAllContributionsAdmin(),
        fetchContactMessagesAdmin(),
        fetchAuditLogsAdmin(),
      ]);
      setArticles(a);
      setComments(c);
      setContributions(ct);
      setMessages(m);
      setLogs(l);
    } catch (err) {
      console.error('Admin load error:', err);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      loadAll();
    }
  }, [isAdmin]);

  if (!user || !isAdmin) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-5">
        <h1 className="text-3xl font-editorial font-bold">{t('لوحة إدارة الموسوعة', 'Encyclopedia Admin Console')}</h1>
        <p className="text-sm text-[#57534E] dark:text-[#C2B9AC]">
          {t('هذا القسم مخصص للمدير العام وهيئة التحرير المعتمدة فقط.', 'Restricted to verified administrators and senior editors.')}
        </p>
        {!user && (
          <button onClick={signIn} className="px-6 py-2.5 text-sm font-semibold bg-[#1E3A5F] text-white cursor-pointer">
            {t('تسجيل الدخول', 'Sign In')}
          </button>
        )}
      </div>
    );
  }

  const handlePublishArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const id = await saveCustomArticle({
        slug: slug || `article-${Date.now()}`,
        section,
        category,
        titleAr,
        titleEn,
        summaryAr,
        summaryEn,
        bodyAr,
        bodyEn: summaryEn,
        sources: [],
        status: 'published',
      });
      await logAdminAction('publish_article', 'customArticles', id, titleAr);
      setSlug(''); setTitleAr(''); setTitleEn(''); setSummaryAr(''); setSummaryEn(''); setBodyAr('');
      showToast(t('تم نشر المقال الجديد في الموسوعة.', 'New article published.'), 'success');
      await refreshCustomArticles();
      await loadAll();
    } catch {
      showToast(t('تعذر نشر المقال.', 'Failed to publish article.'), 'error');
    }
  };

  const handleModerate = async (id: string, status: 'approved' | 'rejected') => {
    await moderateComment(id, status);
    await logAdminAction(`comment_${status}`, 'comments', id);
    setComments((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
    showToast(t('تم تحديث حالة التعليق.', 'Comment status updated.'), 'success');
  };

  const handleReviewContrib = async (id: string, status: ContributionRecord['status']) => {
    await reviewContribution(id, status, status === 'approved' ? 'Verified by editor' : 'Reviewed');
    await logAdminAction(`contribution_${status}`, 'contributions', id);
    setContributions((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
    showToast(t('تم تحديث حالة المساهمة.', 'Contribution reviewed.'), 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-[#E5DED2] dark:border-[#302B25] pb-6 space-y-2">
        <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B] font-medium">{t('الإدارة والتحرير', 'Editorial Administration')}</div>
        <h1 className="text-4xl font-editorial font-bold">{t('لوحة التحكم وإدارة المحتوى', 'Admin & Editorial Dashboard')}</h1>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 tabular-nums">
        <div className="p-5 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916]">
          <div className="text-2xl font-editorial font-bold">{articles.length}</div>
          <div className="text-xs text-[#78716C]">{t('مقالات محررة', 'Custom Articles')}</div>
        </div>
        <div className="p-5 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916]">
          <div className="text-2xl font-editorial font-bold">{comments.filter((c) => c.status === 'pending').length}</div>
          <div className="text-xs text-[#78716C]">{t('تعليقات بانتظار المراجعة', 'Pending Comments')}</div>
        </div>
        <div className="p-5 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916]">
          <div className="text-2xl font-editorial font-bold">{contributions.filter((c) => c.status === 'pending').length}</div>
          <div className="text-xs text-[#78716C]">{t('مساهمات جديدة', 'Pending Contributions')}</div>
        </div>
        <div className="p-5 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916]">
          <div className="text-2xl font-editorial font-bold">{messages.length}</div>
          <div className="text-xs text-[#78716C]">{t('رسائل التواصل', 'Contact Inquiries')}</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1 p-1 bg-[#F4F0E8] dark:bg-[#1C1916] border border-[#E5DED2] dark:border-[#302B25] w-fit">
        {([
          { id: 'articles', ar: 'إدارة المقالات', en: 'Articles' },
          { id: 'comments', ar: 'مراجعة التعليقات', en: 'Comments' },
          { id: 'contributions', ar: 'المساهمات المقترحة', en: 'Contributions' },
          { id: 'messages', ar: 'رسائل الزوار', en: 'Messages' },
          { id: 'logs', ar: 'سجل النشاطات', en: 'Audit Log' },
        ] as const).map((item) => (
          <button
            key={item.id}
            onClick={() => setTab(item.id)}
            className={`px-4 py-2 text-xs font-medium cursor-pointer ${
              tab === item.id ? 'bg-white dark:bg-[#231F1B] text-[#1C1917] dark:text-[#F2EDE4] shadow-sm' : 'text-[#57534E] dark:text-[#C2B9AC]'
            }`}
          >
            {t(item.ar, item.en)}
          </button>
        ))}
      </div>

      {tab === 'articles' && (
        <div className="space-y-8">
          <form onSubmit={handlePublishArticle} className="p-6 border border-[#E5DED2] dark:border-[#302B25] bg-[#F4F0E8] dark:bg-[#1C1916] grid grid-cols-1 md:grid-cols-2 gap-4">
            <h2 className="md:col-span-2 text-lg font-editorial font-bold">{t('نشر مدخل موسوعي جديد', 'Publish New Encyclopedia Entry')}</h2>
            <input required value={titleAr} onChange={(e) => setTitleAr(e.target.value)} placeholder={t('العنوان بالعربية', 'Title (Arabic)')} className="px-3 py-2 bg-white dark:bg-[#231F1B] border border-[#E5DED2] dark:border-[#302B25] text-sm" />
            <input required value={titleEn} onChange={(e) => setTitleEn(e.target.value)} placeholder="Title (English)" className="px-3 py-2 bg-white dark:bg-[#231F1B] border border-[#E5DED2] dark:border-[#302B25] text-sm" />
            <select value={section} onChange={(e) => setSection(e.target.value as CustomArticleRecord['section'])} className="px-3 py-2 bg-white dark:bg-[#231F1B] border border-[#E5DED2] dark:border-[#302B25] text-sm">
              <option value="islam">{t('الإسلام', 'Islam')}</option>
              <option value="christianity">{t('المسيحية', 'Christianity')}</option>
              <option value="judaism">{t('اليهودية', 'Judaism')}</option>
              <option value="comparative">{t('المقارنة', 'Comparative')}</option>
            </select>
            <input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="slug-example" className="px-3 py-2 bg-white dark:bg-[#231F1B] border border-[#E5DED2] dark:border-[#302B25] text-sm" />
            <input required value={summaryAr} onChange={(e) => setSummaryAr(e.target.value)} placeholder={t('ملخص بالعربية', 'Summary (Arabic)')} className="px-3 py-2 bg-white dark:bg-[#231F1B] border border-[#E5DED2] dark:border-[#302B25] text-sm" />
            <input required value={summaryEn} onChange={(e) => setSummaryEn(e.target.value)} placeholder="Summary (English)" className="px-3 py-2 bg-white dark:bg-[#231F1B] border border-[#E5DED2] dark:border-[#302B25] text-sm" />
            <textarea required rows={4} value={bodyAr} onChange={(e) => setBodyAr(e.target.value)} placeholder={t('النص الكامل للمدخل...', 'Full article body...')} className="md:col-span-2 px-3 py-2 bg-white dark:bg-[#231F1B] border border-[#E5DED2] dark:border-[#302B25] text-sm" />
            <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder={t('التصنيف الفرعي', 'Subcategory')} className="px-3 py-2 bg-white dark:bg-[#231F1B] border border-[#E5DED2] dark:border-[#302B25] text-sm" />
            <button type="submit" className="px-5 py-2.5 text-xs font-semibold bg-[#1E3A5F] dark:bg-[#C9A36B] text-white dark:text-[#141210] cursor-pointer justify-self-start">
              {t('نشر المقال الآن', 'Publish Article')}
            </button>
          </form>

          <div className="space-y-3">
            {articles.map((a) => (
              <div key={a.id} className="p-4 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] flex items-center justify-between">
                <div>
                  <div className="text-xs text-[#7C5A2C]">{a.section} · {a.status}</div>
                  <div className="font-semibold text-sm">{a.titleAr} / {a.titleEn}</div>
                </div>
                <button
                  onClick={async () => {
                    await deleteCustomArticle(a.id);
                    await logAdminAction('delete_article', 'customArticles', a.id, a.titleAr);
                    setArticles((prev) => prev.filter((x) => x.id !== a.id));
                    refreshCustomArticles();
                  }}
                  className="text-[#6B3423] cursor-pointer p-2"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'comments' && (
        <div className="space-y-3">
          {comments.map((c) => (
            <div key={c.id} className="p-4 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs text-[#7C5A2C]">{c.authorName} · {c.targetId} · {c.status}</div>
                <p className="text-sm">{c.body}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => handleModerate(c.id, 'approved')} className="px-3 py-1.5 text-xs bg-[#1C4A3B] text-white inline-flex items-center gap-1 cursor-pointer"><Check className="w-3.5 h-3.5" />{t('اعتماد', 'Approve')}</button>
                <button onClick={() => handleModerate(c.id, 'rejected')} className="px-3 py-1.5 text-xs bg-[#6B3423] text-white inline-flex items-center gap-1 cursor-pointer"><X className="w-3.5 h-3.5" />{t('رفض', 'Reject')}</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'contributions' && (
        <div className="space-y-3">
          {contributions.map((c) => (
            <div key={c.id} className="p-4 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] space-y-2">
              <div className="flex justify-between gap-4">
                <div>
                  <div className="text-xs text-[#7C5A2C]">{c.authorName} · {c.contributionType} · {c.status}</div>
                  <div className="font-semibold text-sm">{c.targetTitle}</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleReviewContrib(c.id, 'approved')} className="px-3 py-1 text-xs bg-[#1C4A3B] text-white cursor-pointer">{t('قبول', 'Approve')}</button>
                  <button onClick={() => handleReviewContrib(c.id, 'rejected')} className="px-3 py-1 text-xs bg-[#6B3423] text-white cursor-pointer">{t('رفض', 'Reject')}</button>
                </div>
              </div>
              <p className="text-sm text-[#57534E] dark:text-[#C2B9AC]">{c.body}</p>
              {c.sourceCitation && <div className="text-xs text-[#78716C]">{t('المصدر: ', 'Source: ')}{c.sourceCitation}</div>}
            </div>
          ))}
        </div>
      )}

      {tab === 'messages' && (
        <div className="space-y-3">
          {messages.map((m) => (
            <div key={m.id} className="p-4 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] space-y-1">
              <div className="text-xs text-[#7C5A2C]">{m.name} · {m.email}</div>
              <div className="font-semibold text-sm">{m.subject}</div>
              <p className="text-sm text-[#57534E] dark:text-[#C2B9AC]">{m.message}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'logs' && (
        <div className="space-y-2 text-xs">
          {logs.map((l) => (
            <div key={l.id} className="p-3 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] flex justify-between tabular-nums">
              <span className="font-semibold">{l.action}</span>
              <span className="text-[#78716C]">{l.targetType} · {l.details}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
