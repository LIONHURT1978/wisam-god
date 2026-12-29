import { useState } from 'react';
import { ENCYCLOPEDIA_ARTICLES } from '../data/articles';
import { submitContactMessage } from '../services/firestoreService';
import { useApp } from '../contexts/AppContext';

export function ArticlesArchiveView() {
  const { lang, t, bt, openDetail, customArticles } = useApp();
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="border-b border-[#E5DED2] dark:border-[#302B25] pb-6 space-y-2">
        <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B] font-medium">{t('أرشيف الأبحاث والمقالات', 'Research Archive')}</div>
        <h1 className="text-4xl font-editorial font-bold">{t('المقالات والأبحاث الموسوعية', 'Encyclopedic Articles & Essays')}</h1>
      </div>

      <div className="divide-y divide-[#E5DED2] dark:divide-[#302B25] border-t border-b border-[#E5DED2] dark:border-[#302B25]">
        {ENCYCLOPEDIA_ARTICLES.map((a) => (
          <button key={a.id} onClick={() => openDetail('article', a.id)} className="w-full text-start py-6 hover:bg-[#F4F0E8]/60 dark:hover:bg-[#1C1916] px-2 cursor-pointer space-y-2">
            <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B] tabular-nums">{a.religion} · {a.era} · {a.readTimeMin} {t('دقيقة', 'min')}</div>
            <h2 className="text-2xl font-editorial font-bold">{bt(a.title)}</h2>
            <p className="text-sm text-[#57534E] dark:text-[#C2B9AC]">{bt(a.summary)}</p>
          </button>
        ))}
        {customArticles.map((c) => (
          <button key={c.id} onClick={() => openDetail('custom', c.id)} className="w-full text-start py-6 hover:bg-[#F4F0E8]/60 dark:hover:bg-[#1C1916] px-2 cursor-pointer space-y-2">
            <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B]">{c.section} · {c.category}</div>
            <h2 className="text-2xl font-editorial font-bold">{lang === 'ar' ? c.titleAr : c.titleEn}</h2>
            <p className="text-sm text-[#57534E] dark:text-[#C2B9AC]">{lang === 'ar' ? c.summaryAr : c.summaryEn}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

export function AboutView() {
  const { t } = useApp();
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="border-b border-[#E5DED2] dark:border-[#302B25] pb-8 space-y-3">
        <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B] font-medium">{t('الميثاق المنهجي والأكاديمي', 'Editorial Charter')}</div>
        <h1 className="text-4xl font-editorial font-bold">{t('عن موسوعة وسام للأديان والمذاهب', 'About WISAM Religions Encyclopedia')}</h1>
      </div>

      <div className="reading-prose space-y-6 text-base text-[#1C1917] dark:text-[#E7E0D5]">
        <p>
          {t(
            'موسوعة وسام للأديان والمذاهب هي منصة معرفية رقمية متخصصة في توثيق ودراسة الديانات الإبراهيمية الثلاث: الإسلام والمسيحية واليهودية، وتقديم عرض متوازن وشامل لمدارسها ومذاهبها وطوائفها وكتبها المقدسة وشخصياتها التاريخية.',
            'WISAM Religions Encyclopedia is a scholarly digital reference dedicated to documenting Islam, Christianity, and Judaism with depth, neutrality, and mutual respect.',
          )}
        </p>
        <h2 className="text-2xl font-editorial font-bold pt-4">{t('المبادئ المنهجية الأربعة', 'Four Core Epistemic Principles')}</h2>
        <ul className="space-y-3 text-sm text-[#57534E] dark:text-[#C2B9AC]">
          <li>• {t('الفصل الواضح بين النص الديني الأولي، والتفسير الديني التقليدي، والرواية التاريخية، والبحث الأكاديمي.', 'Clear distinction between primary scripture, religious interpretation, historical narrative, and academic scholarship.')}</li>
          <li>• {t('عدم اختزال أي دين في رأي واحد أو مذهب واحد عند وجود خلاف معتبر.', 'Avoiding reduction of any tradition to a single voice where legitimate diversity exists.')}</li>
          <li>• {t('تقييم المصادر وفق طبيعتها وتاريخها ومدرستها الفكرية دون منح أحكام مطلقة.', 'Evaluating sources by genre, date, and affiliation rather than absolute uncritical endorsement.')}</li>
          <li>• {t('احترام جميع الأديان والمعتقدات والامتناع الكامل عن الإساءة أو التحريض أو الأحكام التكفيرية.', 'Respectful academic language free of polemics, disparagement, or sectarian bias.')}</li>
        </ul>
      </div>
    </div>
  );
}

export function ContactView() {
  const { t, user, signIn, showToast } = useApp();
  const [name, setName] = useState(user?.displayName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSending(true);
    try {
      await submitContactMessage({ name, email, subject, message });
      setSubject('');
      setMessage('');
      showToast(t('وصلت رسالتك إلى إدارة الموسوعة بنجاح.', 'Your inquiry has been delivered.'), 'success');
    } catch {
      showToast(t('تعذر إرسال الرسالة حالياً.', 'Failed to send message.'), 'error');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="border-b border-[#E5DED2] dark:border-[#302B25] pb-6 space-y-2">
        <h1 className="text-4xl font-editorial font-bold">{t('اتصل بنا', 'Contact Us')}</h1>
        <p className="text-sm text-[#57534E] dark:text-[#C2B9AC]">
          {t('للتعاون البحثي، أو اقتراح المصادر والمخطوطات، أو التواصل مع هيئة التحرير.', 'For academic collaboration, source proposals, or editorial inquiries.')}
        </p>
      </div>

      {!user ? (
        <div className="p-6 border border-[#E5DED2] dark:border-[#302B25] bg-[#F4F0E8] dark:bg-[#1C1916] space-y-4">
          <p className="text-sm text-[#57534E] dark:text-[#C2B9AC]">
            {t('يرجى تسجيل الدخول لإرسال رسالة موثقة إلى إدارة الموسوعة.', 'Please sign in to send a verified inquiry to the editorial team.')}
          </p>
          <button onClick={signIn} className="px-5 py-2.5 text-xs font-semibold bg-[#1E3A5F] text-white cursor-pointer">
            {t('تسجيل الدخول عبر Google', 'Sign in with Google')}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 p-6 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916]">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input required value={name} onChange={(e) => setName(e.target.value)} placeholder={t('الاسم الكامل', 'Full Name')} className="px-3 py-2.5 bg-[#FBF9F5] dark:bg-[#231F1B] border border-[#E5DED2] dark:border-[#302B25] text-sm" />
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t('البريد الإلكتروني', 'Email')} className="px-3 py-2.5 bg-[#FBF9F5] dark:bg-[#231F1B] border border-[#E5DED2] dark:border-[#302B25] text-sm" />
          </div>
          <input required value={subject} onChange={(e) => setSubject(e.target.value)} placeholder={t('موضوع الرسالة', 'Subject')} className="w-full px-3 py-2.5 bg-[#FBF9F5] dark:bg-[#231F1B] border border-[#E5DED2] dark:border-[#302B25] text-sm" />
          <textarea required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} placeholder={t('تفاصيل الرسالة...', 'Your message...')} className="w-full px-3 py-2.5 bg-[#FBF9F5] dark:bg-[#231F1B] border border-[#E5DED2] dark:border-[#302B25] text-sm" />
          <button type="submit" disabled={sending} className="px-6 py-2.5 text-sm font-semibold bg-[#1E3A5F] dark:bg-[#C9A36B] text-white dark:text-[#141210] cursor-pointer">
            {sending ? t('جاري الإرسال...', 'Sending...') : t('إرسال الرسالة', 'Send Message')}
          </button>
        </form>
      )}
    </div>
  );
}
