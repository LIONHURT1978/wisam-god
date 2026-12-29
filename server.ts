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
دليل استرشادي للمراجع (ليس قاعدة نصوص كاملة ولا دليلاً على أن النموذج فتح هذه الكتب):
- الإسلام والنصوص: القرآن الكريم؛ الموطأ لمالك؛ صحيح البخاري؛ صحيح مسلم؛ السنن الأربعة، مع بيان اختلاف مناهج التصنيف والحكم على الحديث بين المدارس.
- التفسير وعلوم القرآن: الطبري، جامع البيان؛ الزمخشري، الكشاف؛ القرطبي، الجامع لأحكام القرآن؛ ابن كثير، تفسير القرآن العظيم؛ الطبرسي، مجمع البيان؛ الطباطبائي، الميزان. لا تنسب رأياً إلى مفسر إلا إذا أمكن التحقق.
- التاريخ الإسلامي المبكر: ابن هشام، السيرة النبوية؛ الطبري، تاريخ الرسل والملوك؛ البلاذري، فتوح البلدان وأنساب الأشراف؛ مع مقابلة الروايات وعدم التعامل مع رواية واحدة بوصفها إجماعاً.
- الدراسات الأكاديمية الحديثة للإسلام: The Cambridge History of Islam؛ The New Cambridge History of Islam؛ Jonathan A. C. Brown, Hadith: Muhammad's Legacy in the Medieval and Modern World؛ Nicolai Sinai, The Qur'an: A Historical-Critical Introduction؛ Wael B. Hallaq, An Introduction to Islamic Law.
- المسيحية: الكتاب المقدس مع تحديد قانون الأسفار والترجمة/التقليد الكنسي؛ أعمال آباء الكنيسة والمجامع عند بحث تاريخ العقيدة؛ وتُقابل النصوص الأولية بالدراسات الأكاديمية المتخصصة، مع عدم اختزال الكاثوليك والأرثوذكس والبروتستانت في موقف واحد.
- اليهودية: التناخ/الكتاب العبري؛ المشناه والتلمودان عند بحث التراث الحاخامي؛ ويوسيفوس عند بحث التاريخ القديم، مع التمييز بين النص الديني والتقليد الحاخامي والدراسة التاريخية.
- المقارنة بين الأديان: The Oxford Handbook of the Abrahamic Religions، إلى جانب دراسات أكاديمية متخصصة بكل موضوع.
قواعد استخدام الدليل:
1. هذه عناوين للبحث والتحقق وليست اقتباسات جاهزة. لا تدّعِ أنك راجعت نصاً أو صفحة أو طبعة بعينها.
2. صنّف كل مرجع تذكره: نص أولي، مصدر تراثي/تقليدي، أو دراسة أكاديمية حديثة.
3. لا تخترع أرقام صفحات أو أجزاء أو أحاديث أو روابط أو DOI. إن لم تتأكد، اذكر العنوان والمؤلف فقط أو صرّح بأن بيانات الطبعة تحتاج تحققاً.
4. في نهاية الإجابة افصل بين "المصادر التي استندت إليها مباشرة" (فقط إذا كانت مادتها متاحة فعلاً في سياق الطلب) و"مراجع مقترحة للتوسع". لا تضع عنواناً يوحي بوجود إحالات مباشرة إذا لم تتوفر.
5. اذكر درجة الثقة والخلاف البحثي عند المسائل المختلف فيها، واطلب تحديد التقليد/المدرسة إذا كان السؤال يحتمل أكثر من معنى.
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

  const userPrompt = [\n    CURATED_RESEARCH_GUIDE,
    contextTopic && typeof contextTopic === 'string'
      ? `السياق/الموضوع الحالي: ${contextTopic.slice(0, 200)}`
      : null,
    modeNote,
    `السؤال: ${question.trim()}`,
  ]
    .filter(Boolean)
    .join('\n\n');

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: userPrompt,
      system_instruction: SCHOLARLY_SYSTEM_PROMPT,
      store: false,
    });

    const answer = interaction.output_text?.trim() || '';
    if (!answer) {
      res.status(502).json({
        error: lang === 'ar'
          ? 'لم يرجع الباحث الذكي نصاً. يرجى إعادة المحاولة.'
          : 'No response text was returned by the research assistant. Please try again.',
      });
      return;
    }

    res.json({
      answer,
      model: 'gemini-helium',
      generatedAt: new Date().toISOString(),
    });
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
