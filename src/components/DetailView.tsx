import { useState, useEffect } from 'react';
import { Bookmark, Check, ArrowRight, ArrowLeft, MessageSquare } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { ENCYCLOPEDIA_ARTICLES } from '../data/articles';
import { DENOMINATION_ENTRIES } from '../data/denominations';
import { PERSONALITIES } from '../data/personalities';
import { CONTROVERSY_ENTRIES } from '../data/controversies';
import { COMPARATIVE_TOPICS } from '../data/comparative';
import { fetchApprovedComments, submitComment, type CommentRecord } from '../services/firestoreService';
import type { DetailTarget, EpistemicLayer } from '../types/encyclopedia';
import { ArchivalImage } from './ArchivalImage';

function CommentsPanel({ targetType, targetId }: { targetType: CommentRecord['targetType']; targetId: string }) {
  const { t, user, signIn, showToast } = useApp();
  const [comments, setComments] = useState<CommentRecord[]>([]);
  const [body, setBody] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchApprovedComments(targetId)
      .then(setComments)
      .catch(() => setComments([]));
  }, [targetId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || body.trim().length < 10) return;
    setSubmitting(true);
    try {
      await submitComment(targetType, targetId, body);
      setBody('');
      showToast(
        t('أُرسل تعليقك العلمي للمراجعة التحريرية قبل النشر.', 'Submitted for editorial review before publication.'),
        'success',
      );
    } catch {
      showToast(t('تعذر إرسال التعليق حالياً.', 'Failed to submit comment.'), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="pt-10 border-t border-[#E5DED2] dark:border-[#302B25] space-y-6">
      <div className="flex items-center gap-2">
        <MessageSquare className="w-4 h-4 text-[#7C5A2C] dark:text-[#C9A36B]" />
        <h3 className="text-xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
          {t('التعليقات والمناقشات العلمية المعتمدة', 'Approved Scholarly Commentary')}
        </h3>
      </div>

      {comments.length === 0 ? (
        <p className="text-sm text-[#78716C] dark:text-[#968D80]">
          {t('لا توجد تعليقات منشورة بعد لهذا المدخل.', 'No approved comments published yet for this entry.')}
        </p>
      ) : (
        <div className="space-y-4">
          {comments.map((c) => (
            <div key={c.id} className="p-4 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] space-y-1.5">
              <div className="text-xs font-semibold text-[#7C5A2C] dark:text-[#C9A36B]">{c.authorName}</div>
              <p className="text-sm text-[#1C1917] dark:text-[#F2EDE4] leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>
      )}

      {user ? (
        <form onSubmit={handleSubmit} className="space-y-3">
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={3}
            minLength={10}
            maxLength={3000}
            placeholder={t('أضف ملاحظة علمية أو توثيقاً إضافياً (تُراجع تحريرياً قبل النشر)...', 'Contribute a scholarly note or citation (reviewed before publication)...')}
            className="w-full p-3 bg-white dark:bg-[#1C1916] border border-[#E5DED2] dark:border-[#302B25] text-sm text-[#1C1917] dark:text-[#F2EDE4] focus:outline-none focus:border-[#1E3A5F] dark:focus:border-[#C9A36B]"
          />
          <button
            type="submit"
            disabled={submitting || body.trim().length < 10}
            className="px-5 py-2 text-xs font-semibold bg-[#1C1917] dark:bg-[#F2EDE4] text-[#FBF9F5] dark:text-[#141210] disabled:opacity-50 cursor-pointer"
          >
            {submitting ? t('جاري الإرسال...', 'Submitting...') : t('إرسال للمراجعة التحريرية', 'Submit for Review')}
          </button>
        </form>
      ) : (
        <div className="p-4 bg-[#F4F0E8] dark:bg-[#1C1916] border border-[#E5DED2] dark:border-[#302B25] flex items-center justify-between gap-4">
          <span className="text-xs text-[#57534E] dark:text-[#C2B9AC]">
            {t('سجّل الدخول لإضافة تعليق علمي أو اقتراح مرجع.', 'Sign in to contribute moderated scholarly notes.')}
          </span>
          <button onClick={signIn} className="text-xs font-semibold text-[#1E3A5F] dark:text-[#7DA2CE] hover:underline cursor-pointer whitespace-nowrap shrink-0">
            {t('تسجيل الدخول', 'Sign In')}
          </button>
        </div>
      )}
    </section>
  );
}

export function DetailView({ target }: { target: DetailTarget }) {
  const { lang, t, bt, navigate, openDetail, isBookmarked, toggleBookmark, depthLevel, setDepthLevel, customArticles } = useApp();
  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;

  const layerLabel = (layer: EpistemicLayer) => {
    switch (layer) {
      case 'scripture': return t('نص ديني أولي', 'Primary Scripture');
      case 'tradition': return t('تفسير وتقليد ديني', 'Religious Tradition');
      case 'historical_narrative': return t('رواية تاريخية', 'Historical Narrative');
      case 'academic': return t('بحث أكاديمي تاريخي', 'Academic Scholarship');
    }
  };

  if (target.type === 'article') {
    const article = ENCYCLOPEDIA_ARTICLES.find((a) => a.id === target.id);
    if (!article) return null;
    const saved = isBookmarked(article.id);
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <button onClick={() => navigate(article.religion === 'comparative' ? 'comparative' : article.religion)} className="inline-flex items-center gap-2 text-xs text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F2EDE4] mb-6 cursor-pointer">
          <BackIcon className="w-3.5 h-3.5" />
          {t('العودة إلى القسم', 'Back to section')}
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* 70% Main Reading Canvas */}
          <article className="lg:col-span-8 space-y-8">
            <header className="space-y-4 border-b border-[#E5DED2] dark:border-[#302B25] pb-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B] font-medium tabular-nums">
                  {article.era} · {article.readTimeMin} {t('دقيقة قراءة', 'min read')}
                </div>
                <button
                  onClick={() =>
                    toggleBookmark({
                      itemType: 'article',
                      itemId: article.id,
                      titleAr: article.title.ar,
                      titleEn: article.title.en,
                      section: article.religion,
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A5F] dark:text-[#7DA2CE] cursor-pointer"
                >
                  {saved ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                  {saved ? t('محفوظ في المفضلة', 'Saved') : t('حفظ في المفضلة', 'Save')}
                </button>
              </div>
              <h1 className="text-4xl sm:text-5xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
                {bt(article.title)}
              </h1>
              <p className="text-lg text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">
                {bt(article.subtitle)}
              </p>

              {/* Cognitive Depth Toggle (Intro vs Specialized) */}
              <div className="pt-2 flex items-center gap-1 p-1 bg-[#F4F0E8] dark:bg-[#1C1916] border border-[#E5DED2] dark:border-[#302B25] w-fit">
                <button
                  onClick={() => setDepthLevel('intro')}
                  className={`px-4 py-1.5 text-xs font-medium cursor-pointer ${
                    depthLevel === 'intro' ? 'bg-white dark:bg-[#231F1B] text-[#1C1917] dark:text-[#F2EDE4] shadow-sm' : 'text-[#57534E] dark:text-[#C2B9AC]'
                  }`}
                >
                  {t('المستوى التمهيدي', 'Introductory Level')}
                </button>
                <button
                  onClick={() => setDepthLevel('advanced')}
                  className={`px-4 py-1.5 text-xs font-medium cursor-pointer ${
                    depthLevel === 'advanced' ? 'bg-white dark:bg-[#231F1B] text-[#1C1917] dark:text-[#F2EDE4] shadow-sm' : 'text-[#57534E] dark:text-[#C2B9AC]'
                  }`}
                >
                  {t('المستوى المتخصص', 'Specialized Research')}
                </button>
              </div>
            </header>

            {article.image && (
              <ArchivalImage src={article.image} alt={bt(article.title)} className="aspect-[16/9] border border-[#E5DED2] dark:border-[#302B25]" />
            )}

            <div className="space-y-10 reading-prose">
              {article.sections.map((sec) => (
                <section key={sec.id} className="space-y-3">
                  <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B] font-medium">
                    {layerLabel(sec.layer)}
                  </div>
                  <h2 className="text-2xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
                    {bt(sec.heading)}
                  </h2>
                  <p className="text-base text-[#1C1917] dark:text-[#E7E0D5]">
                    {bt(sec.introText)}
                  </p>
                  {depthLevel === 'advanced' && (
                    <div className="p-5 bg-[#F4F0E8] dark:bg-[#1C1916] border border-[#E5DED2] dark:border-[#302B25] space-y-1.5 mt-4">
                      <div className="text-xs font-semibold text-[#1E3A5F] dark:text-[#7DA2CE]">
                        {t('قراءة بحثية متخصصة', 'Specialized Academic Note')}
                      </div>
                      <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">
                        {bt(sec.advancedText)}
                      </p>
                    </div>
                  )}
                </section>
              ))}
            </div>

            <CommentsPanel targetType="article" targetId={article.id} />
          </article>

          {/* 30% Margin Rail: Sources & Cross-References */}
          <aside className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
            <div className="p-6 border border-[#E5DED2] dark:border-[#302B25] bg-[#F4F0E8] dark:bg-[#1C1916] space-y-4">
              <h3 className="text-sm font-semibold text-[#7C5A2C] dark:text-[#C9A36B]">
                {t('المصادر والمراجع الموثقة', 'Documented Sources')}
              </h3>
              <ul className="space-y-4 text-xs">
                {article.sources.map((s) => (
                  <li key={s.id} className="pb-3 border-b border-[#E5DED2] dark:border-[#302B25] last:border-b-0 last:pb-0 space-y-1">
                    <div className="font-semibold text-[#1C1917] dark:text-[#F2EDE4]">{bt(s.title)}</div>
                    <div className="text-[#57534E] dark:text-[#C2B9AC]">{bt(s.author)} · <span className="tabular-nums">{s.year}</span></div>
                    <div className="text-[#78716C] dark:text-[#968D80]">{bt(s.reliabilityNote)}</div>
                  </li>
                ))}
              </ul>
            </div>

            {article.relatedIds.length > 0 && (
              <div className="p-6 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] space-y-3">
                <h3 className="text-sm font-semibold text-[#1C1917] dark:text-[#F2EDE4]">
                  {t('إحالات وموضوعات مرتبطة', 'Cross-References')}
                </h3>
                <div className="space-y-2">
                  {article.relatedIds.map((rid) => {
                    const art = ENCYCLOPEDIA_ARTICLES.find((a) => a.id === rid);
                    const conv = CONTROVERSY_ENTRIES.find((c) => c.id === rid);
                    if (art) {
                      return (
                        <button key={rid} onClick={() => openDetail('article', rid)} className="block text-start text-sm text-[#1E3A5F] dark:text-[#7DA2CE] hover:underline cursor-pointer">
                          {bt(art.title)}
                        </button>
                      );
                    }
                    if (conv) {
                      return (
                        <button key={rid} onClick={() => openDetail('controversy', rid)} className="block text-start text-sm text-[#1E3A5F] dark:text-[#7DA2CE] hover:underline cursor-pointer">
                          {bt(conv.title)}
                        </button>
                      );
                    }
                    return null;
                  })}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    );
  }

  if (target.type === 'personality') {
    const p = PERSONALITIES.find((x) => x.id === target.id);
    if (!p) return null;
    const saved = isBookmarked(p.id);
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <button onClick={() => navigate('personalities')} className="inline-flex items-center gap-2 text-xs text-[#78716C] cursor-pointer">
          <BackIcon className="w-3.5 h-3.5" />
          {t('العودة إلى الشخصيات', 'Back to Personalities')}
        </button>

        <header className="space-y-3 border-b border-[#E5DED2] dark:border-[#302B25] pb-8">
          <div className="flex items-center justify-between gap-4">
            <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B] tabular-nums">
              {bt(p.era)} · {p.lifespan}
              {p.isAhlAlBayt ? ` · ${t('أهل البيت', 'Ahl al-Bayt')}` : ''}
              {p.isCompanion ? ` · ${t('صحابي', 'Companion')}` : ''}
            </div>
            <button onClick={() => toggleBookmark({ itemType: 'personality', itemId: p.id, titleAr: p.name.ar, titleEn: p.name.en, section: p.religion })} className="inline-flex items-center gap-1.5 text-xs text-[#1E3A5F] dark:text-[#7DA2CE] cursor-pointer">
              {saved ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
              {saved ? t('محفوظ', 'Saved') : t('حفظ', 'Save')}
            </button>
          </div>
          <h1 className="text-4xl sm:text-5xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">{bt(p.name)}</h1>
          <div className="text-sm text-[#78716C] dark:text-[#968D80]">{bt(p.fullName)}</div>
          <p className="text-base text-[#57534E] dark:text-[#C2B9AC] leading-relaxed pt-2">{bt(p.biography)}</p>
        </header>

        <section className="space-y-4">
          <h2 className="text-2xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
            {t('مكانتها وتقييمها عند المدارس المختلفة', 'Multi-School Evaluations')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {p.schoolEvaluations.map((ev, i) => (
              <div key={i} className="p-5 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] space-y-2">
                <div className="text-xs font-semibold text-[#7C5A2C] dark:text-[#C9A36B]">{bt(ev.school)}</div>
                <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">{bt(ev.perspective)}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="p-6 bg-[#F4F0E8] dark:bg-[#1C1916] border border-[#E5DED2] dark:border-[#302B25] space-y-2">
          <h3 className="text-sm font-semibold text-[#6B3423] dark:text-[#CC8A76]">{t('نقاط الخلاف التاريخي والعقدي', 'Historical & Doctrinal Debates')}</h3>
          <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">{bt(p.debatedPoints)}</p>
        </section>

        <CommentsPanel targetType="personality" targetId={p.id} />
      </div>
    );
  }

  if (target.type === 'denomination') {
    const d = DENOMINATION_ENTRIES.find((x) => x.id === target.id);
    if (!d) return null;
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <button onClick={() => navigate('denominations')} className="inline-flex items-center gap-2 text-xs text-[#78716C] cursor-pointer">
          <BackIcon className="w-3.5 h-3.5" />
          {t('العودة إلى المذاهب والفرق', 'Back to Schools')}
        </button>

        <header className="space-y-3 border-b border-[#E5DED2] dark:border-[#302B25] pb-8">
          <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B] tabular-nums">{d.taxonomy.replace(/_/g, ' ')} · {d.foundedEra}</div>
          <h1 className="text-4xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">{bt(d.name)}</h1>
          <div className="text-sm text-[#78716C]">{t('التأسيس / المنسوب إليه: ', 'Founder / Anchor: ')}{bt(d.founder)}</div>
          <div className="text-sm text-[#78716C]">{t('الانتشار التاريخي والجغرافي: ', 'Geography: ')}{bt(d.region)}</div>
          <p className="text-base text-[#57534E] dark:text-[#C2B9AC] leading-relaxed pt-2">{bt(d.summary)}</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] space-y-3">
            <h3 className="text-lg font-editorial font-bold">{t('الأصول والعقائد والمناهج', 'Core Tenets')}</h3>
            <ul className="space-y-2 text-sm text-[#57534E] dark:text-[#C2B9AC]">
              {d.coreBeliefs.map((b, i) => <li key={i}>• {bt(b)}</li>)}
            </ul>
          </div>
          <div className="p-6 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] space-y-3">
            <h3 className="text-lg font-editorial font-bold">{t('المصنفات والشخصيات البارزة', 'Major Works & Figures')}</h3>
            <ul className="space-y-2 text-sm text-[#57534E] dark:text-[#C2B9AC]">
              {d.majorWorks.map((w, i) => <li key={i}>• {bt(w)}</li>)}
              {d.keyFigures.map((f, i) => <li key={`f-${i}`} className="text-xs text-[#78716C] pt-1">{t('أبرز الأعلام: ', 'Figures: ')}{bt(f)}</li>)}
            </ul>
          </div>
        </div>

        <div className="p-6 bg-[#F4F0E8] dark:bg-[#1C1916] border border-[#E5DED2] dark:border-[#302B25] space-y-2 text-sm text-[#57534E] dark:text-[#C2B9AC]">
          <div><strong className="text-[#1C1917] dark:text-[#F2EDE4]">{t('التمييز التصنيفي: ', 'Taxonomy Note: ')}</strong>{bt(d.differencesNote)}</div>
          <div><strong className="text-[#1C1917] dark:text-[#F2EDE4]">{t('ملاحظة أكاديمية: ', 'Academic Note: ')}</strong>{bt(d.academicNote)}</div>
        </div>

        <CommentsPanel targetType="denomination" targetId={d.id} />
      </div>
    );
  }

  if (target.type === 'controversy') {
    const c = CONTROVERSY_ENTRIES.find((x) => x.id === target.id);
    if (!c) return null;
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <button onClick={() => navigate('controversies')} className="inline-flex items-center gap-2 text-xs text-[#78716C] cursor-pointer">
          <BackIcon className="w-3.5 h-3.5" />
          {t('العودة إلى مختبر الخلافات', 'Back to Controversies Lab')}
        </button>

        <header className="space-y-4 border-b border-[#E5DED2] dark:border-[#302B25] pb-8">
          <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B] tabular-nums">{c.period}</div>
          <h1 className="text-4xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">{bt(c.title)}</h1>
          <p className="text-base text-[#57534E] dark:text-[#C2B9AC] leading-relaxed max-w-3xl">{bt(c.neutralFraming)}</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {c.perspectives.map((persp, idx) => (
            <div key={idx} className="p-6 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] space-y-4">
              <h2 className="text-xl font-editorial font-bold text-[#1E3A5F] dark:text-[#C9A36B]">
                {bt(persp.label)}
              </h2>
              <p className="text-sm text-[#1C1917] dark:text-[#E7E0D5] leading-relaxed">{bt(persp.narrative)}</p>
              <div className="space-y-1 text-xs text-[#57534E] dark:text-[#C2B9AC]">
                <strong className="block text-[#1C1917] dark:text-[#F2EDE4]">{t('أبرز الحجج والاستدلالات:', 'Key Arguments:')}</strong>
                {persp.keyArguments.map((arg, ai) => <div key={ai}>• {bt(arg)}</div>)}
              </div>
              <div className="pt-3 border-t border-[#E5DED2] dark:border-[#302B25] text-xs text-[#78716C]">
                <strong>{t('المصادر الأولية: ', 'Sources: ')}</strong>
                {persp.primarySources.map((ps) => bt(ps)).join(' · ')}
              </div>
            </div>
          ))}
        </div>

        <CommentsPanel targetType="controversy" targetId={c.id} />
      </div>
    );
  }

  if (target.type === 'comparative') {
    const topic = COMPARATIVE_TOPICS.find((x) => x.id === target.id);
    if (topic) {
      return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
          <button onClick={() => navigate('comparative')} className="inline-flex items-center gap-2 text-xs text-[#78716C] cursor-pointer">
            <BackIcon className="w-3.5 h-3.5" />
            {t('عرض المصفوفة الكاملة', 'Open Comparative Matrix')}
          </button>
          <h1 className="text-4xl font-editorial font-bold">{bt(topic.title)}</h1>
          <p className="text-base text-[#57534E] dark:text-[#C2B9AC]">{bt(topic.summary)}</p>
          <div className="space-y-4">
            {topic.positions.map((pos) => (
              <div key={pos.religion} className="p-6 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] space-y-2">
                <h3 className="text-xl font-editorial font-bold capitalize">{pos.religion}</h3>
                <p className="text-sm leading-relaxed">{bt(pos.stance)}</p>
                <p className="text-xs text-[#78716C]">{bt(pos.internalDiversity)}</p>
              </div>
            ))}
          </div>
        </div>
      );
    }
  }

  if (target.type === 'custom') {
    const art = customArticles.find((c) => c.id === target.id);
    if (!art) return null;
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <button onClick={() => navigate('home')} className="inline-flex items-center gap-2 text-xs text-[#78716C] cursor-pointer">
          <BackIcon className="w-3.5 h-3.5" />
          {t('العودة', 'Back')}
        </button>
        <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B]">{art.section} · {art.category}</div>
        <h1 className="text-4xl font-editorial font-bold">{lang === 'ar' ? art.titleAr : art.titleEn}</h1>
        <p className="text-base text-[#57534E] dark:text-[#C2B9AC]">{lang === 'ar' ? art.summaryAr : art.summaryEn}</p>
        <div className="reading-prose text-base whitespace-pre-line pt-4 border-t border-[#E5DED2] dark:border-[#302B25]">
          {lang === 'ar' ? art.bodyAr : (art.bodyEn || art.bodyAr)}
        </div>
      </div>
    );
  }

  return null;
}
