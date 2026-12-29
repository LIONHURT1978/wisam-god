import { useState } from 'react';
import { Send, Loader2, BookOpen } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

interface ResearchMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  mode?: string;
}

function SafeStructuredText({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-2.5 text-sm leading-relaxed text-[#1C1917] dark:text-[#F2EDE4]">
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={i} className="h-1" />;
        if (trimmed.startsWith('### ')) {
          return <h4 key={i} className="text-base font-editorial font-bold pt-2 text-[#1E3A5F] dark:text-[#C9A36B]">{trimmed.slice(4).replace(/\*\*/g, '')}</h4>;
        }
        if (trimmed.startsWith('## ')) {
          return <h3 key={i} className="text-lg font-editorial font-bold pt-3 text-[#1C1917] dark:text-[#F2EDE4]">{trimmed.slice(3).replace(/\*\*/g, '')}</h3>;
        }
        if (trimmed.startsWith('# ')) {
          return <h3 key={i} className="text-xl font-editorial font-bold pt-3 text-[#1C1917] dark:text-[#F2EDE4]">{trimmed.slice(2).replace(/\*\*/g, '')}</h3>;
        }
        if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
          return (
            <div key={i} className="flex items-start gap-2 ps-2">
              <span className="text-[#7C5A2C] dark:text-[#C9A36B] mt-1">•</span>
              <span>{trimmed.slice(2).replace(/\*\*/g, '')}</span>
            </div>
          );
        }
        return <p key={i}>{trimmed.replace(/\*\*/g, '')}</p>;
      })}
    </div>
  );
}

export function AssistantView() {
  const { lang, t } = useApp();
  const [question, setQuestion] = useState('');
  const [mode, setMode] = useState<'standard' | 'compare' | 'terminology'>('standard');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<ResearchMessage[]>([]);

  const suggestedPrompts =
    lang === 'ar'
      ? [
          'ما الفرق بين الإمامة عند الاثني عشرية والزيدية والإباضية؟',
          'قارن مفهوم الخطيئة والتوبة والخلاص بين الإسلام والمسيحية واليهودية.',
          'لماذا يختلف عدد أسفار العهد القديم بين الكنيسة الكاثوليكية والأرثوذكسية والبروتستانتية؟',
          'اشرح الفرق المنهجي بين التفسير بالمأثور والتفسير بالرأي مع أمثلة.',
        ]
      : [
          'Compare the concept of Imamate across Twelver Shia, Zaydi, and Ibadi traditions.',
          'How do Islam, Christianity, and Judaism differ on Original Sin and salvation?',
          'Why does the Old Testament canon differ among Catholic, Orthodox, and Protestant Bibles?',
          'Explain the methodological distinction between traditional and rationalist tafsir.',
        ];

  const askAssistant = async (promptText?: string) => {
    const q = (promptText ?? question).trim();
    if (!q || loading) return;
    setError(null);
    setLoading(true);
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text: q, mode }]);
    if (!promptText) setQuestion('');

    const assistantId = `a-${Date.now()}`;
    setMessages((prev) => [...prev, { id: assistantId, role: 'assistant', text: '' }]);

    try {
      const response = await fetch('/api/research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'text/event-stream' },
        body: JSON.stringify({ question: q, lang, mode }),
      });
      if (!response.ok || !response.body) {
        const data = await response.json().catch(() => ({}));
        setMessages((prev) => prev.filter((message) => message.id !== assistantId));
        setError(data?.error || t('تعذر الحصول على إجابة حالياً.', 'Failed to fetch response.'));
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let receivedText = false;
      const handleEvent = (rawEvent: string) => {
        const line = rawEvent.split('\\n').find((item) => item.startsWith('data: '));
        if (!line) return;
        const payload = JSON.parse(line.slice(6)) as { type: string; text?: string; error?: string };
        if (payload.type === 'chunk' && payload.text) {
          receivedText = true;
          setMessages((prev) => prev.map((message) =>
            message.id === assistantId ? { ...message, text: message.text + payload.text } : message
          ));
        } else if (payload.type === 'error') {
          setError(payload.error || t('تعذر الحصول على إجابة حالياً.', 'Failed to fetch response.'));
        }
      };

      while (true) {
        const { value, done } = await reader.read();
        buffer += decoder.decode(value || new Uint8Array(), { stream: !done });
        const events = buffer.split('\\n\\n');
        buffer = events.pop() || '';
        for (const event of events) handleEvent(event);
        if (done) break;
      }
      if (buffer.trim()) handleEvent(buffer);
      if (!receivedText) {
        setMessages((prev) => prev.filter((message) => message.id !== assistantId));
      }
    } catch {
      setError(t('تعذر الاتصال بخادم الباحث الذكي.', 'Could not reach the research assistant server.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-[#E5DED2] dark:border-[#302B25] pb-6 space-y-3">
        <div className="text-xs text-[#7C5A2C] dark:text-[#C9A36B] font-medium">
          {t('مساعد البحث المقارن', 'Comparative Research Assistant')}
        </div>
        <h1 className="text-4xl font-editorial font-bold text-[#1C1917] dark:text-[#F2EDE4]">
          {t('الباحث الذكي في موسوعة وسام', 'WISAM AI Researcher')}
        </h1>
        <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] leading-relaxed">
          {t(
            'مُبرمج للحياد العلمي التام، وعدم اختلاق الاقتباسات، والتمييز بين النص الديني والتفسير المذهبي والرواية التاريخية والبحث الأكاديمي.',
            'Guided for strict academic neutrality, zero fabricated quotations, and clear separation between scripture, confessional interpretation, historical narrative, and critical scholarship.',
          )}
        </p>
      </div>

      {/* Mode selector */}
      <div className="flex flex-wrap gap-1 p-1 bg-[#F4F0E8] dark:bg-[#1C1916] border border-[#E5DED2] dark:border-[#302B25] w-fit">
        {([
          { id: 'compare', ar: 'تحليل مقارن', en: 'Comparative' },
          { id: 'standard', ar: 'ملخص موسوعي', en: 'Encyclopedic Summary' },
          { id: 'terminology', ar: 'شرح مصطلح', en: 'Terminology' },
        ] as const).map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className={`px-4 py-2 text-xs font-medium cursor-pointer ${
              mode === m.id ? 'bg-white dark:bg-[#231F1B] text-[#1C1917] dark:text-[#F2EDE4] shadow-sm' : 'text-[#57534E] dark:text-[#C2B9AC]'
            }`}
          >
            {t(m.ar, m.en)}
          </button>
        ))}
      </div>

      {/* Suggestions */}
      {messages.length === 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {suggestedPrompts.map((sp) => (
            <button
              key={sp}
              onClick={() => askAssistant(sp)}
              className="text-start p-4 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] hover:border-[#1E3A5F] dark:hover:border-[#C9A36B] text-sm text-[#1C1917] dark:text-[#F2EDE4] transition-colors cursor-pointer"
            >
              {sp}
            </button>
          ))}
        </div>
      )}

      {/* Messages */}
      <div className="space-y-6">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`p-6 border ${
              msg.role === 'user'
                ? 'bg-[#F4F0E8] dark:bg-[#231F1B] border-[#E5DED2] dark:border-[#302B25]'
                : 'bg-white dark:bg-[#1C1916] border-[#E5DED2] dark:border-[#302B25]'
            }`}
          >
            <div className="text-xs font-semibold text-[#7C5A2C] dark:text-[#C9A36B] mb-2 flex items-center gap-2">
              {msg.role === 'assistant' && <BookOpen className="w-3.5 h-3.5" />}
              {msg.role === 'user' ? t('سؤال الباحث', 'Your Query') : t('إجابة الباحث الذكي', 'Research Synthesis')}
            </div>
            {msg.role === 'user' ? (
              <p className="text-sm font-medium text-[#1C1917] dark:text-[#F2EDE4]">{msg.text}</p>
            ) : (
              <SafeStructuredText text={msg.text} />
            )}
          </div>
        ))}
        {loading && (
          <div className="p-6 border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] flex items-center gap-3 text-sm text-[#57534E] dark:text-[#C2B9AC]">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>{t('جاري صياغة المقارنة العلمية وتوثيق المحاور...', 'Synthesizing neutral comparative analysis...')}</span>
          </div>
        )}
      </div>

      {error && (
        <div className="p-4 border border-[#6B3423]/40 bg-[#6B3423]/10 text-sm text-[#6B3423] dark:text-[#CC8A76]">
          {error}
        </div>
      )}

      {/* Input form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          askAssistant();
        }}
        className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#E5DED2] dark:border-[#302B25]"
      >
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={t('اكتب سؤالك الديني أو التاريخي أو المقارن...', 'Type your religious, historical, or comparative question...')}
          className="flex-1 px-4 py-3 bg-white dark:bg-[#1C1916] border border-[#E5DED2] dark:border-[#302B25] text-sm text-[#1C1917] dark:text-[#F2EDE4] focus:outline-none focus:border-[#1E3A5F] dark:focus:border-[#C9A36B]"
        />
        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="px-6 py-3 text-sm font-semibold bg-[#1E3A5F] dark:bg-[#C9A36B] text-white dark:text-[#141210] hover:opacity-90 disabled:opacity-50 inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
        >
          <Send className="w-4 h-4" />
          {t('إرسال السؤال', 'Submit')}
        </button>
      </form>
    </div>
  );
}
