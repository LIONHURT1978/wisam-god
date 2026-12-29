import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

const geminiApiKey = process.env.GEMINI_API_KEY;
const ai = geminiApiKey
  ? new GoogleGenAI({
      apiKey: geminiApiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

const CURATED_RESEARCH_GUIDE = `
إرشادات موجزة للمراجع والتحقق:
- الإسلام: القرآن؛ كتب الحديث والتفسير والتاريخ، مع مقابلة الروايات وعدم تعميم موقف مدرسة واحدة.
- المسيحية: الكتاب المقدس مع تحديد قانون الأسفار والتقليد الكنسي؛ وأعمال المجامع وآباء الكنيسة عند الحاجة.
- اليهودية: التناخ والمشناه والتلمود، مع التمييز بين النص الديني والتقليد الحاخامي.
- الدراسات المقارنة: استخدم دراسات أكاديمية متخصصة، وميّز بين المصادر الأولية والتراثية والبحث الحديث.
لا تدّعِ مراجعة كتاب أو صفحة لم تكن متاحة فعلاً. لا تخترع اقتباسات أو أرقام صفحات أو أحاديث أو روابط أو DOI. اذكر المراجع المقترحة المعروفة فقط، وصرّح عند عدم التأكد، وبيّن مواضع الخلاف ودرجة الثقة.
`;

const SCHOLARLY_SYSTEM_PROMPT = `أنت "الباحث الذكي" في "موسوعة وسام للأديان والمذاهب" (WISAM Religions Encyclopedia).
مهمتك مساعدة الباحثين والقراء في دراسة الديانات الإبراهيمية الثلاث: الإسلام، المسيحية، واليهودية، بدقة أكاديمية وحياد علمي تام.

المبادئ الصارمة للإجابة:
1. الحياد العلمي والاحترام الكامل لجميع الأديان والمذاهب والطوائف والفرق.
2. التمييز الواضح والمصرح به بين أربعة مستويات:
   - النص الديني الأولي (مع ذكر السورة/الآية أو السفر/الإصحاح بدقة عند التأكد فقط).
   - التفسير والتقليد الديني داخل كل مدرسة (عدم اختزال أي دين في رأي واحد).
   - الرواية التاريخية التقليدية.
   - البحث الأكاديمي التاريخي المقارن ودرجة الخلاف أو الإجماع.
3. عدم اختلاق النصوص أو الاقتباسات أو أرقام الأحاديث أو المصادر مطلقاً. إذا تعذر التحقق الدقيق من رقم آية أو مصدر بعينه، صرّح بذلك بوضوح.
4. عدم إصدار أي أحكام تكفيرية أو تحريضية أو قيمية تفضيلية.
5. عند المقارنة بين المذاهب (مثل السنة والشيعة والإباضية، أو الكاثوليك والأرثوذكس والبروتستانت، أو الأرثوذكس والمحافظين والإصلاحيين)، اعرض كل موقف كما يعرضه أصحابه أولاً بأمانة علمية، ثم بيّن نقاط الاتفاق والاختلاف.
6. نظم الإجابة بعناوين واضحة موجزة ونقاط دقيقة ومراجع مقترحة للرجوع إليها (اسم المؤلف وعنوان الكتاب المعروف).
7. أجب بلغة السؤال نفسها (العربية الفصحى السلسة إذا كان السؤال بالعربية، أو الإنجليزية الأكاديمية إذا كان السؤال بالإنجليزية).`;

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'wisam-religions-encyclopedia' });
});

app.post('/api/research', async (req: Request, res: Response) => {
  const { question, lang = 'ar', contextTopic, mode = 'standard' } = req.body ?? {};

  if (!question || typeof question !== 'string' || question.trim().length < 3) {
    res.status(400).json({
      error: lang === 'ar'
        ? 'يرجى كتابة سؤال بحثي واضح (3 أحرف على الأقل).'
        : 'Please provide a clear research question (at least 3 characters).',
    });
    return;
  }

  if (question.length > 2000) {
    res.status(400).json({
      error: lang === 'ar'
        ? 'السؤال أطول من الحد المسموح به (2000 حرف).'
        : 'Question exceeds the maximum length (2000 characters).',
    });
    return;
  }

  if (!ai) {
    res.status(503).json({
      error: lang === 'ar'
        ? 'مفتاح Gemini API غير مهيأ في بيئة الخادم. يرجى إضافته عبر لوحة الإعدادات.'
        : 'GEMINI_API_KEY is not configured on the server environment.',
    });
    return;
  }

  const modeNote =
    mode === 'compare'
      ? lang === 'ar'
        ? 'المطلوب: إجابة مقارنة منظمة توضح موقف كل دين/مذهب، ثم أوجه الاتفاق والاختلاف، ثم المصادر.'
        : 'Task: Provide a structured comparative analysis detailing each tradition/school, points of convergence and divergence, and primary/academic references.'
      : mode === 'terminology'
        ? lang === 'ar'
          ? 'المطلوب: شرح المصطلح الديني أو التاريخي لغوياً واصطلاحياً وعند المدارس المختلفة مع أمثلة موثقة.'
          : 'Task: Explain the religious or historical term linguistically, conceptually, and across differing schools with documented context.'
        : lang === 'ar'
          ? 'المطلوب: ملخص موسوعي موثق ومحايد مع التمييز بين النص الديني والرواية التاريخية والرأي الأكاديمي.'
          : 'Task: Provide a neutral, documented encyclopedic synthesis distinguishing scripture, religious tradition, historical narrative, and academic scholarship.';

  const userPrompt = [
    CURATED_RESEARCH_GUIDE,
    contextTopic && typeof contextTopic === 'string'
      ? `السياق/الموضوع الحالي: ${contextTopic.slice(0, 200)}`
      : null,
    modeNote,
    `السؤال: ${question.trim()}`,
  ]
    .filter(Boolean)
    .join('\n\n');

  try {
    // Stream text as soon as Gemini produces it; use minimal thinking for routine Q&A.
    res.status(200);
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    const sendEvent = (payload: Record<string, unknown>) => {
      if (!res.writableEnded) res.write(`data: ${JSON.stringify(payload)}\\n\\n`);
    };

    try {
      const responseStream = await ai.interactions.create({
        model: 'gemini-helium',
        input: userPrompt,
        system_instruction: SCHOLARLY_SYSTEM_PROMPT,
        generation_config: {
          thinking_level: 'minimal',
          max_output_tokens: mode === 'compare' ? 1800 : 1100,
        },
        store: false,
        stream: true,
      });

      let hasText = false;
      for await (const event of responseStream) {
        if (event.event_type === 'step.delta' && event.delta && 'text' in event.delta) {
          const chunk = String(event.delta.text ?? '');
          if (chunk) {
            hasText = true;
            sendEvent({ type: 'chunk', text: chunk });
          }
        }
      }

      if (!hasText) {
        sendEvent({
          type: 'error',
          error: lang === 'ar'
            ? 'لم يرجع الباحث الذكي نصاً. يرجى إعادة المحاولة.'
            : 'No response text was returned. Please try again.',
        });
      } else {
        sendEvent({ type: 'done', model: 'gemini-helium', generatedAt: new Date().toISOString() });
      }
      res.end();
    } catch (streamError: unknown) {
      console.error('Gemini streaming research API error:', streamError);
      const streamMessage = streamError instanceof Error ? streamError.message : String(streamError);
      let message = lang === 'ar' ? 'حدث خطأ أثناء معالجة السؤال البحثي. يرجى إعادة المحاولة.' : 'An error occurred while processing the research query.';
      if (streamMessage.includes('API_KEY_INVALID') || streamMessage.includes('PERMISSION_DENIED') || streamMessage.includes('403')) {
        message = lang === 'ar' ? 'تعذر التحقق من مفتاح Gemini API.' : 'Unable to authenticate with Gemini API.';
      } else if (streamMessage.includes('RESOURCE_EXHAUSTED') || streamMessage.includes('429')) {
        message = lang === 'ar' ? 'تم تجاوز حد الطلبات مؤقتاً. يرجى المحاولة بعد قليل.' : 'Rate limit reached temporarily. Please try again shortly.';
      }
      sendEvent({ type: 'error', error: message });
      res.end();
    }
  } catch (error: unknown) {
    console.error('Gemini research API error:', error);
    const msg = error instanceof Error ? error.message : String(error);
    if (msg.includes('API_KEY_INVALID') || msg.includes('PERMISSION_DENIED') || msg.includes('403')) {
      res.status(403).json({
        error: lang === 'ar'
          ? 'تعذر التحقق من مفتاح Gemini API. يرجى مراجعته في Settings > Secrets.'
          : 'Unable to authenticate with Gemini API. Please check your key in Settings > Secrets.',
      });
      return;
    }
    if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')) {
      res.status(429).json({
        error: lang === 'ar'
          ? 'تم تجاوز حد الطلبات مؤقتاً. يرجى المحاولة بعد قليل.'
          : 'Rate limit reached temporarily. Please try again shortly.',
      });
      return;
    }
    res.status(500).json({
      error: lang === 'ar'
        ? 'حدث خطأ أثناء معالجة السؤال البحثي. يرجى إعادة المحاولة.'
        : 'An error occurred while processing the research query. Please try again.',
    });
  }
});

async function startServer() {
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`WISAM Religions Encyclopedia server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
