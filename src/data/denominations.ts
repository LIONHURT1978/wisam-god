import type { DenominationEntry } from '../types/encyclopedia';

export const DENOMINATION_ENTRIES: DenominationEntry[] = [
  // === ISLAM: SUNNI FIQH SCHOOLS (المذاهب الفقهية السنية) ===
  {
    id: 'hanafi',
    religion: 'islam',
    taxonomy: 'fiqh_school',
    parentId: 'ahl-al-ray',
    name: { ar: 'المذهب الحنفي', en: 'Hanafi School' },
    foundedEra: '767 م / القرن 2 هـ',
    founder: { ar: 'أبو حنيفة النعمان', en: 'Abu Hanifa al-Nu‘man' },
    region: { ar: 'الكوفة تاريخياً؛ تركيا ووسط وجنوب آسيا والبلقان والعراق ومصر', en: 'Kufa historically; Turkey, Central/South Asia, Balkans, Iraq, Egypt' },
    summary: {
      ar: 'أقدم المذاهب الفقهية السنية الأربعة تدويناً، عُرف باتساع استخدام الرأي والقياس والاستحسان، وتبنته الدولة العباسية والعثمانية تاريخياً.',
      en: 'Oldest codified Sunni legal school, renowned for extensive use of legal reasoning (ra’y), analogical deduction (qiyas), and juristic preference (istihsan); historically dominant under the Abbasids and Ottomans.',
    },
    coreBeliefs: [
      { ar: 'يرتبط عقائدياً في غالبه بالمدرسة الماتريدية', en: 'Historically paired most closely with Maturidi theology' },
      { ar: 'تأكيد اعتبار المقاصد والعرف في المعاملات والعقود', en: 'Strong emphasis on custom (urf) and practical equity in contracts' },
    ],
    distinctivePractices: [
      { ar: 'توسيع باب الاستحسان في الفروع الفقهية', en: 'Broad application of istihsan (juristic preference)' },
      { ar: 'اشتراط الولاية بالرأي في مسائل الأحوال الشخصية بأوجه مغايرة للشافعية', en: 'Distinct rulings permitting adult women to contract marriage directly' },
    ],
    majorWorks: [
      { ar: 'الأصل (المبسوط) لمحمد بن الحسن الشيباني', en: 'al-Asl by Muhammad al-Shaybani' },
      { ar: 'الهداية للمرغيناني، وحاشية ابن عابدين', en: 'al-Hidaya by al-Marghinani; Hashiyat Ibn Abidin' },
    ],
    keyFigures: [
      { ar: 'أبو يوسف، ومحمد بن الحسن الشيباني، وزفر، والسرخسي', en: 'Abu Yusuf, al-Shaybani, Zufar, al-Sarakhsi' },
    ],
    differencesNote: {
      ar: 'مذهب فقهي عملي في الأحكام وليس فرقة عقدية منفصلة عن سائر أهل السنة.',
      en: 'A jurisprudential methodology rather than a separate theological sect.',
    },
    academicNote: {
      ar: 'يمثل التبلور المؤسسي لمدرسة الرأي في العراق العباسي.',
      en: 'Represents the institutionalization of Iraq’s rationalist legal circle.',
    },
    citations: ['ibn-abidin', 'schacht-origins'],
  },
  {
    id: 'maliki',
    religion: 'islam',
    taxonomy: 'fiqh_school',
    parentId: 'ahl-al-hadith-medina',
    name: { ar: 'المذهب المالكي', en: 'Maliki School' },
    foundedEra: '795 م / القرن 2 هـ',
    founder: { ar: 'مالك بن أنس', en: 'Malik ibn Anas' },
    region: { ar: 'المدينة المنورة تاريخياً؛ المغرب العربي والأندلس وغرب إفريقيا ومصر', en: 'Medina historically; North/West Africa, historical al-Andalus, Upper Egypt' },
    summary: {
      ar: 'يتميز باعتماد "عمل أهل المدينة" والمصالح المرسلة وسد الذرائع مصدراً تشريعياً مهماً إلى جانب الكتاب والسنة.',
      en: 'Distinctive for elevating the living practice of Medina (amal ahl al-Madina), public interest (maslaha mursala), and blocking harmful means (sadd al-dhara’i).',
    },
    coreBeliefs: [
      { ar: 'يرتبط تاريخياً في الغالب بالعقيدة الأشعرية', en: 'Predominantly associated historically with Ash‘ari theology' },
      { ar: 'تقدير المصلحة العامة وحفظ نظام المجتمع', en: 'High weight assigned to public welfare in governance and law' },
    ],
    distinctivePractices: [
      { ar: 'حجية عمل أهل المدينة المتصل', en: 'Evidentiary authority of continuous Medinan practice' },
      { ar: 'إرسال اليدين في الصلاة وفق رواية مشهورة في المذهب', en: 'Commonly praying with hands at the sides (sadl)' },
    ],
    majorWorks: [
      { ar: 'الموطأ للإمام مالك، والمدونة الكبرى لسحنون', en: 'al-Muwatta by Malik; al-Mudawwana by Sahnun' },
      { ar: 'مختصر خليل، والموافقات للشاطبي', en: 'Mukhtasar Khalil; al-Muwafaqat by al-Shatibi' },
    ],
    keyFigures: [
      { ar: 'ابن القاسم، سحنون، ابن رشد الجد والحفيد، الشاطبي', en: 'Ibn al-Qasim, Sahnun, Ibn Rushd (Averroes), al-Shatibi' },
    ],
    differencesNote: {
      ar: 'خلافاته مع الحنفية والشافعية فقهية أصولية ضمن الدائرة السنية.',
      en: 'Disagreements with Hanafis and Shafi‘is are strictly legal and methodological.',
    },
    academicNote: {
      ar: 'أسهم المذهب المالكي عبر الشاطبي في تأسيس نظرية مقاصد الشريعة الحديثة.',
      en: 'Via al-Shatibi, Maliki jurisprudence laid foundations for modern maqasid theory.',
    },
    citations: ['malik-muwatta'],
  },
  {
    id: 'shafii',
    religion: 'islam',
    taxonomy: 'fiqh_school',
    parentId: 'ahl-al-hadith-medina',
    name: { ar: 'المذهب الشافعي', en: 'Shafi‘i School' },
    foundedEra: '820 م / القرن 2–3 هـ',
    founder: { ar: 'محمد بن إدريس الشافعي', en: 'Muhammad ibn Idris al-Shafi‘i' },
    region: { ar: 'مصر، الشام، العراق، اليمن، شرق إفريقيا، جنوب شرق آسيا', en: 'Egypt, Levant, Yemen, East Africa, Southeast Asia (Indonesia, Malaysia)' },
    summary: {
      ar: 'يُعد الإمام الشافعي أول من قعّد علم "أصول الفقه" بصورته المنهجية في كتاب "الرسالة"، جامعاً بين مدرسة الحديث في الحجاز ومدرسة الرأي في العراق.',
      en: 'Al-Shafi‘i pioneered systematic legal theory (usul al-fiqh) in al-Risala, synthesizing Hijazi traditionism and Iraqi legal reasoning.',
    },
    coreBeliefs: [
      { ar: 'تقييد القياس وضبط حجية الخبر الواحد', en: 'Disciplined analogical reasoning and rigorous standards for solitary reports' },
      { ar: 'اقترن تاريخياً بالمدرسة الأشعرية في علم الكلام', en: 'Historically allied with Ash‘ari theology' },
    ],
    distinctivePractices: [
      { ar: 'رفض الاستحسان غير المنضبط بالقياس', en: 'Rejection of unrestricted istihsan' },
      { ar: 'وجود "القول القديم" (العراقي) و"القول الجديد" (المصري)', en: 'Preservation of both earlier Iraqi and revised Egyptian legal opinions' },
    ],
    majorWorks: [
      { ar: 'الرسالة والأم للإمام الشافعي، والمجموع للنووي', en: 'al-Risala and al-Umm; al-Majmu‘ by al-Nawawi' },
    ],
    keyFigures: [
      { ar: 'المزني، الماوردي، الغزالي، النووي، السيوطي', en: 'al-Muzani, al-Mawardi, al-Ghazali, al-Nawawi, al-Suyuti' },
    ],
    differencesNote: {
      ar: 'مذهب فقهي أصولي مؤثر جداً في ضبط المصطلح التشريعي السني.',
      en: 'A highly influential legal methodology in classical Sunni jurisprudence.',
    },
    academicNote: {
      ar: 'يرى باحثون كوائل حلاق أن صياغة الشافعي للأصول اكتملت مؤسسياً خلال القرن الرابع الهجري.',
      en: 'Scholars such as Wael Hallaq note that al-Shafi‘i’s synthesis matured institutionally in the 4th century AH.',
    },
    citations: ['shafii-risala'],
  },
  {
    id: 'hanbali',
    religion: 'islam',
    taxonomy: 'fiqh_school',
    parentId: 'ahl-al-hadith-medina',
    name: { ar: 'المذهب الحنبلي', en: 'Hanbali School' },
    foundedEra: '855 م / القرن 3 هـ',
    founder: { ar: 'أحمد بن حنبل', en: 'Ahmad ibn Hanbal' },
    region: { ar: 'بغداد تاريخياً؛ الجزيرة العربية والشام وقطاعات من مصر والعراق', en: 'Baghdad historically; Arabian Peninsula, parts of the Levant, Egypt, Iraq' },
    summary: {
      ar: 'يقوم على التمسك الوثيق بالنص القرآني والحديث النبوي وآثار الصحابة مع تقليل القياس وتوسيع باب المعاملات والعقود المباحة أصلاً.',
      en: 'Emphasizes close adherence to Quran, hadith, and companion precedents, minimizing speculative analogy while maintaining broad permissibility in civil contracts.',
    },
    coreBeliefs: [
      { ar: 'الالتزام بظاهر النصوص في باب الصفات دون تأويل كلامي (التفويض أو الإثبات بلا تكييف)', en: 'Affirmation of divine attributes from scripture without speculative reinterpretation' },
      { ar: 'الأصل في العبادات التوقيف والأصل في المعاملات الإباحة', en: 'Worship is restricted to prescription; contracts are broadly permissible' },
    ],
    distinctivePractices: [
      { ar: 'تقديم الحديث الضعيف المنجبر عند عدم وجود غيره على القياس المحض', en: 'Preferring certain non-fabricated weak reports over pure analogy when no stronger text exists' },
    ],
    majorWorks: [
      { ar: 'مسند أحمد، والمغني لابن قدامة، والإنصاف للمرداوي', en: 'Musnad Ahmad; al-Mughni by Ibn Qudama; al-Insaf by al-Mardawi' },
    ],
    keyFigures: [
      { ar: 'الخلال، ابن قدامة، ابن تيمية، ابن القيم، ابن رجب', en: 'al-Khallal, Ibn Qudama, Ibn Taymiyya, Ibn al-Qayyim, Ibn Rajab' },
    ],
    differencesNote: {
      ar: 'يجب التمييز بين المذهب الفقهي الحنبلي الكلاسيكي والحركات السلفية الحديثة المتأثرة ببعض رموزه كابن تيمية.',
      en: 'Classical Hanbali jurisprudence must be distinguished from modern Salafi movements drawing on figures like Ibn Taymiyya.',
    },
    academicNote: {
      ar: 'يمثل الحنبلة التطور الأبرز لتيار أهل الحديث بعد محنة خلق القرآن.',
      en: 'Consolidated the Ahl al-Hadith movement after the Abbasid Mihna.',
    },
    citations: ['ibn-qudama-mughni'],
  },
  {
    id: 'zahiri',
    religion: 'islam',
    taxonomy: 'fiqh_school',
    name: { ar: 'المذهب الظاهري', en: 'Zahiri School' },
    foundedEra: '884 م / القرن 3 هـ',
    founder: { ar: 'داود بن علي الأصفهاني (وبلوره ابن حزم الأندلسي)', en: 'Dawud al-Isfahani (systematized by Ibn Hazm)' },
    region: { ar: 'العراق والأندلس تاريخياً', en: 'Historically Iraq and al-Andalus' },
    summary: {
      ar: 'مذهب فقهي تاريخي يأخذ بظاهر النص القرآني والنبوي والإجماع المقطوع به، ويرفض القياس والتعليل الاجتهادي في الأحكام الشرعية.',
      en: 'Historical legal school insisting on the apparent literal sense of Quran, hadith, and absolute consensus while rejecting analogical deduction (qiyas).',
    },
    coreBeliefs: [
      { ar: 'رفض القياس الفقهي باعتباره تشريعاً بغير نص صريح', en: 'Rejects legal analogy as unwarranted human legislation' },
      { ar: 'التفريق الحاد بين ظاهر اللغة وما لا يُلزم من المقاصد المستنبطة', en: 'Strict reliance on linguistic precision over inferred rationales' },
    ],
    distinctivePractices: [
      { ar: 'نقد شديد للتقليد المذهبي والدعوة إلى الدليل النصي المباشر', en: 'Sharp critique of blind legal imitation (taqlid)' },
    ],
    majorWorks: [
      { ar: 'المحلى والإحكام في أصول الأحكام لابن حزم الأندلسي', en: 'al-Muhalla and al-Ihkam by Ibn Hazm' },
    ],
    keyFigures: [
      { ar: 'داود الظاهري، ابن حزم الأندلسي', en: 'Dawud al-Zahiri, Ibn Hazm of Córdoba' },
    ],
    differencesNote: {
      ar: 'انقرض كمذهب سائد لكنه ترك أثراً قوياً في الفكر الأندلسي ونقد التقليد.',
      en: 'No longer a mass institutional school, yet influential on literalist legal critique.',
    },
    academicNote: {
      ar: 'يدرس ابن حزم كرائد مبكر أيضاً في مقارنة الأديان من خلال كتابه "الفصل".',
      en: 'Ibn Hazm is also studied as a pioneer of comparative religion via al-Fisal.',
    },
    citations: ['ibn-hazm-fisal'],
  },

  // === ISLAM: SHIA BRANCHES (الفروع والمذاهب الشيعية) ===
  {
    id: 'twelver',
    religion: 'islam',
    taxonomy: 'shia_branch',
    parentId: 'early-imamiyya',
    name: { ar: 'الإمامية الاثنا عشرية (الجعفرية)', en: 'Twelver Shia (Imamiyyah / Ja‘fari)' },
    foundedEra: 'القرن 1–4 هـ',
    founder: { ar: 'تسلسل الأئمة الاثني عشر بدءاً من علي بن أبي طالب، وتبلور الفقه على يد جعفر الصادق', en: 'Succession of Twelve Imams beginning with Ali ibn Abi Talib; jurisprudence anchored in Ja‘far al-Sadiq' },
    region: { ar: 'إيران، العراق، لبنان، البحرين، أذربيجان، جنوب آسيا وأجزاء من الخليج', en: 'Iran, Iraq, Lebanon, Bahrain, Azerbaijan, South Asia, Gulf regions' },
    summary: {
      ar: 'أكبر الفروع الشيعية، تقوم عقيدتها على الإمامة المنصوصة للاثني عشر إماماً من ذرية علي وفاطمة، وعصمتهم، وغيبة الإمام الثاني عشر محمد بن الحسن المهدي المنتظر.',
      en: 'Largest branch of Shia Islam, centered on divinely designated, infallible Imamate of twelve Imams from Ali and Fatima’s line and the occultation (ghayba) of the twelfth Imam, Muhammad al-Mahdi.',
    },
    coreBeliefs: [
      { ar: 'الإمامة أصل من أصول الدين بنص إلهي وتعيين نبوي', en: 'Imamate as a core doctrinal pillar established by divine designation (nass)' },
      { ar: 'العدل الإلهي وحرية الإرادة (تقارب كلامي مع المعتزلة تاريخياً)', en: 'Divine justice and human free will' },
      { ar: 'الغيبة الصغرى والكبرى للمهدي المنتظر', en: 'Lesser and Greater Occultation of the Twelfth Imam' },
    ],
    distinctivePractices: [
      { ar: 'المرجعية الدينية والتقليد عند المدرسة الأصولية السائدة', en: 'Marja‘iyya system of living jurisprudential emulation in the dominant Usuli school' },
      { ar: 'إحياء ذكرى عاشوراء وواقعة كربلاء', en: 'Annual commemoration of Ashura and Karbala' },
      { ar: 'الأخذ بالعقل مصدراً رابعاً في استنباط الفقه الجعفري', en: 'Reason (aql) recognized alongside Quran, Sunnah, and consensus' },
    ],
    majorWorks: [
      { ar: 'الكتب الأربعة: الكافي، الفقيه، التهذيب، الاستبصار', en: 'The Four Books: al-Kafi, al-Faqih, al-Tahdhib, al-Istibsar' },
      { ar: 'نهج البلاغة (جمع الشريف الرضي)، والميزان للطباطبائي', en: 'Nahj al-Balagha; al-Mizan by Tabataba’i' },
    ],
    keyFigures: [
      { ar: 'المفيد، المرتضى، الطوسي، العلامة الحلي، الطباطبائي', en: 'al-Shaykh al-Mufid, al-Sharif al-Murtada, al-Tusi, al-Hilli, Tabataba’i' },
    ],
    differencesNote: {
      ar: 'تضم داخلياً تاريخياً اتجاهين منهجيين هما "الأصولية" (السائدة) و"الأخبارية".',
      en: 'Internally contains historical methodological currents, notably Usuli (dominant) and Akhbari.',
    },
    academicNote: {
      ar: 'يركز المؤرخون كحسين مدرسي على التبلور التدريجي لعقيدة الاثني عشر إماماً في القرن الثالث/الرابع الهجري.',
      en: 'Historians like Hossein Modarressi trace the gradual doctrinal crystallization of Twelver Imamate across the 3rd–4th centuries AH.',
    },
    citations: ['kulayni-kafi', 'modarressi-crisis'],
  },
  {
    id: 'zaydi',
    religion: 'islam',
    taxonomy: 'shia_branch',
    parentId: 'early-imamiyya',
    name: { ar: 'الزيدية', en: 'Zaydi Shia' },
    foundedEra: '740 م / القرن 2 هـ',
    founder: { ar: 'زيد بن علي بن الحسين', en: 'Zayd ibn Ali' },
    region: { ar: 'اليمن (تاريخياً طبرستان أيضاً)', en: 'Yemen (historically Tabaristan as well)' },
    summary: {
      ar: 'أقرب الفروع الشيعية إلى الفقه والكلام السني والمعتزلي؛ تشترط في الإمام قيامه بالعدل لا النص السري ولا العصمة المطلقة، وتجيز إمامة المفضول مع وجود الأفضل.',
      en: 'Closest Shia branch to Sunni jurisprudence and Mu‘tazili theology; requires righteous leadership and public rising rather than secret designation or absolute infallibility, and permits the leadership of the "less excellent" alongside the "most excellent."',
    },
    coreBeliefs: [
      { ar: 'الإمامة بالاختيار والبيعة من أهل البيت لا بالغيبة أو العصمة المطلقة', en: 'Imamate based on merit, learning, and public allegiance rather than occultation or infallibility' },
      { ar: 'اعتماد واسع للمبادئ الكلامية المعتزلية في العدل والتوحيد', en: 'Strong adoption of Mu‘tazili theology on divine justice and unity' },
    ],
    distinctivePractices: [
      { ar: 'قبول رواية معظم الصحابة وعدم تبني مفهوم التقية الواسعة', en: 'Greater acceptance of early companions and minimal reliance on taqiyya' },
    ],
    majorWorks: [
      { ar: 'المجموع الفقهي والحديثي المنسوب لزيد بن علي', en: 'Majmu‘ al-Fiqh attributed to Zayd ibn Ali' },
      { ar: 'البحر الزخار للمهدي أحمد بن يحيى المرتضى', en: 'al-Bahr al-Zakhkhar' },
    ],
    keyFigures: [
      { ar: 'زيد بن علي، الهادي يحيى بن الحسين، الشوكاني (الذي جمع بين التقليد والاجتهاد)', en: 'Zayd ibn Ali, al-Hadi Yahya ibn al-Husayn, al-Shawkani' },
    ],
    differencesNote: {
      ar: 'تختلف جذرياً عن الاثني عشرية في مسألتي العصمة والغيبة والنص الجلي.',
      en: 'Diverges fundamentally from Twelvers on infallibility, occultation, and explicit designation.',
    },
    academicNote: {
      ar: 'حافظت الزيدية في اليمن على تقليد كلامي معتزلي حي لقرون طويلة بعد انحساره في بغداد.',
      en: 'Preserved living Mu‘tazili theology in Yemen centuries after its decline in Baghdad.',
    },
    citations: ['shahrastani-milal'],
  },
  {
    id: 'ismaili',
    religion: 'islam',
    taxonomy: 'shia_branch',
    parentId: 'early-imamiyya',
    name: { ar: 'الإسماعيلية (النزارية والمستعلية)', en: 'Ismaili Shia (Nizari & Musta‘li)' },
    foundedEra: '765 م / القرن 2 هـ',
    founder: { ar: 'تنساب إلى إسماعيل بن جعفر الصادق', en: 'Lineage traced via Ismail ibn Ja‘far al-Sadiq' },
    region: { ar: 'تاريخياً: الدولة الفاطمية في مصر وشمال إفريقيا والشام؛ حديثاً: جنوب آسيا ووسطها وشرق إفريقيا والشتات العالمي', en: 'Historically Fatimid Egypt; today South/Central Asia, East Africa, Yemen, global diaspora' },
    summary: {
      ar: 'فرع شيعي متميز بربط الظاهر والباطن، وأسس الدولة الفاطمية (والجامع الأزهر تاريخياً). انقسمت لاحقاً إلى النزارية (الآغاخانية) والمستعلية (البهرة الداوودية والسليمانية).',
      en: 'Branch pairing exoteric law (zahir) with esoteric interpretation (batin), famed for establishing the Fatimid Caliphate and al-Azhar. Later branched into Nizari (Aga Khan) and Musta‘li (Dawoodi and Sulaymani Bohra) communities.',
    },
    coreBeliefs: [
      { ar: 'استمرارية الإمامة الظاهرة (النزارية) أو نيابة الداعي المطلق عن الإمام المستتر (المستعلية)', en: 'Continuous living Imam (Nizari) or authoritative Da‘i al-Mutlaq representing the hidden Imam (Musta‘li)' },
      { ar: 'التمييز الفلسفي بين الظاهر والباطن في تأويل النصوص', en: 'Dual exoteric/esoteric hermeneutics (ta’wil)' },
    ],
    distinctivePractices: [
      { ar: 'الجامعات والمؤسسات الخيرية والتعليمية الحديثة (النزارية)', en: 'Extensive philanthropic and educational networks globally' },
      { ar: 'حفاظ البهرة الداوودية والسليمانية على التراث الفاطمي القانوني والطقوسي', en: 'Bohra preservation of Fatimid legal texts (Da‘a’im al-Islam)' },
    ],
    majorWorks: [
      { ar: 'دعائم الإسلام للقاضي النعمان', en: 'Da‘a’im al-Islam by al-Qadi al-Nu‘man' },
      { ar: 'رسائل إخوان الصفا (متأثرة ومتداخلة تاريخياً)، وكتابات السجستاني والكرماني', en: 'Works of Abu Ya‘qub al-Sijistani and Hamid al-Din al-Kirmani' },
    ],
    keyFigures: [
      { ar: 'القاضي النعمان، ناصر خسرو، الحسن بن الصباح، الآغاخان', en: 'al-Qadi al-Nu‘man, Nasir Khusraw, Hasan-i Sabbah, the Aga Khans' },
    ],
    differencesNote: {
      ar: 'تضم فروعاً شديدة التنوع تنظيمياً بين النزارية والمستعلية الداوودية والسليمانية.',
      en: 'Encompasses distinct governance structures between Nizari, Dawoodi Bohra, and Sulaymani communities.',
    },
    academicNote: {
      ar: 'يبرز فرهاد دفتري دور الفاطميين في الفلسفة والعلوم والتسامح المؤسسي.',
      en: 'Farhad Daftary documents Fatimid achievements in science, philosophy, and architecture.',
    },
    citations: ['daftary-ismailis'],
  },

  // === ISLAM: IBADI & KALAM & MYSTICAL & HISTORICAL ===
  {
    id: 'ibadi',
    religion: 'islam',
    taxonomy: 'historical_sect',
    name: { ar: 'الإباضية', en: 'Ibadi Islam' },
    foundedEra: 'القرن 1–2 هـ',
    founder: { ar: 'تنساب تاريخياً إلى عبد الله بن إباض وأسسها فقهياً جابر بن زيد', en: 'Named after Abd Allah ibn Ibad; doctrinally anchored by Jabir ibn Zayd' },
    region: { ar: 'سلطنة عُمان، زنجبار، شمال إفريقيا (جربة، مزاب، جبل نفوسة)', en: 'Oman, Zanzibar, North Africa (Djerba, M’zab, Jabal Nafusa)' },
    summary: {
      ar: 'مدرسة إسلامية عريقة قائمة بذاتها (ليست سنية ولا شيعية)، ترفض الغلو والقتل بسبب المخالفة، وتؤمن بانتخاب الإمام بالتراضي والشورى دون اشتراط النسب القرشي.',
      en: 'A distinct classical Islamic tradition (neither Sunni nor Shia) rejecting militant extremism, affirming consensual elected leadership regardless of lineage, and emphasizing ethical accountability.',
    },
    coreBeliefs: [
      { ar: 'الإمامة بالشورى والانتخاب بين الأكفاء دون حصرها في قريش أو آل البيت', en: 'Elected Imamate open to qualified believers regardless of lineage' },
      { ar: 'التفريق بين كفر الشرك وكفر النعمة في تقييم المخالفين', en: 'Distinguishes theological polytheism from grave moral disobedience among Muslims' },
      { ar: 'تنزيه الله وخلق القرآن وتأويل بعض الصفات الخبرية', en: 'Transcendence of God, createdness of the Quran, and metaphorical reading of anthropomorphisms' },
    ],
    distinctivePractices: [
      { ar: 'تنظيم "العزّابة" ومجالس الشورى في شمال إفريقيا وعُمان', en: 'Structured scholarly councils (azzaba) and consultation traditions' },
    ],
    majorWorks: [
      { ar: 'مسند الربيع بن حبيب، وشرح النيل لأطفيش', en: 'Musnad al-Rabi‘ ibn Habib; Sharh al-Nil by Atfayyish' },
    ],
    keyFigures: [
      { ar: 'جابر بن زيد، الربيع بن حبيب، نور الدين السالمي، أحمد الخليلي', en: 'Jabir ibn Zayd, al-Rabi‘ ibn Habib, Nur al-Din al-Salimi' },
    ],
    differencesNote: {
      ar: 'يرفض الإباضية تصنيفهم كخوارج غلاة، مؤكدين أنهم افترقوا عن الأزارقة والصفارية منذ البداية.',
      en: 'Ibadis reject being equated with militant Kharijites, emphasizing their early separation from extremist factions.',
    },
    academicNote: {
      ar: 'حافظ الإباضية على أقدم توثيق لنقد تاريخي مبكر للفتنة الكبرى بعيداً عن الاستقطاب السني الشيعي.',
      en: 'Preserve valuable early historiographical perspectives independent of the Sunni-Shia binary.',
    },
    citations: ['hoffman-ibadism'],
  },
  {
    id: 'ashari-maturidi',
    religion: 'islam',
    taxonomy: 'kalam_school',
    name: { ar: 'الأشاعرة والماتريدية', en: 'Ash‘ari & Maturidi Schools' },
    foundedEra: 'القرن 4 هـ / القرن 10 م',
    founder: { ar: 'أبو الحسن الأشعري وأبو منصور الماتريدي', en: 'Abu al-Hasan al-Ash‘ari & Abu Mansur al-Maturidi' },
    region: { ar: 'مصر، الشام، المغرب، تركيا، جنوب وشرق آسيا', en: 'Historically across Egypt, Levant, Maghreb, Ottoman lands, South/Southeast Asia' },
    summary: {
      ar: 'مدرستان كلاميتان رئيسيتان مثّلتا التيار العقدي السني الأوسع تاريخياً، باستخدام البرهان العقلي للدفاع عن العقيدة النقلية في التوسط بين المعتزلة والحشوية.',
      en: 'The two dominant classical Sunni theological (kalam) schools, employing rational argumentation to mediate between strict Mu‘tazili rationalism and literalism.',
    },
    coreBeliefs: [
      { ar: 'نظرية "الكسب" عند الأشاعرة وحرية اختيار أوسع عند الماتريدية', en: 'Acquisition (kasb) theory of human acts in Ash‘arism; slightly broader rational ethics in Maturidism' },
      { ar: 'كلام الله النفسي قديم غير مخلوق', en: 'Affirmation of God’s eternal inner speech' },
    ],
    distinctivePractices: [
      { ar: 'منهجية الجدل الكلامي والتفريق بين الحسن والقبيح العقليين (خلاف شهير بينهما)', en: 'Classic debate over whether moral good and evil are discernible by unaided reason' },
    ],
    majorWorks: [
      { ar: 'الإبانة واللمع للأشعري، التوحيد للماتريدي، الاقتصاد في الاعتقاد للغزالي', en: 'al-Luma‘, Kitab al-Tawhid, al-Iqtisad fi al-I‘tiqad' },
    ],
    keyFigures: [
      { ar: 'الباقلاني، الجويني، الغزالي، الرازي، الإيجي، النسفي', en: 'al-Baqillani, al-Juwayni, al-Ghazali, al-Razi, al-Nasafi' },
    ],
    differencesNote: {
      ar: 'مدارس كلامية عقدية تتكامل مع المذاهب الفقهية الأربعة ولا تنافسها.',
      en: 'Theological schools complementing rather than competing with the four legal schools.',
    },
    academicNote: {
      ar: 'تُدرس في الفلسفة المقارنة لإسهامها العميق في نظرية الذرية والسببية (خاصة الغزالي).',
      en: 'Widely studied in global philosophy for theories of atomism and occasionalism.',
    },
    citations: ['shahrastani-milal'],
  },
  {
    id: 'mutazila',
    religion: 'islam',
    taxonomy: 'kalam_school',
    name: { ar: 'المعتزلة', en: 'Mu‘tazila' },
    foundedEra: 'القرن 2 هـ / القرن 8 م',
    founder: { ar: 'واصل بن عطاء وعمرو بن عبيد', en: 'Wasil ibn Ata & Amr ibn Ubayd' },
    region: { ar: 'البصرة وبغداد تاريخياً؛ وأثرهم مستمر في الكلام الزيدي والإمامي', en: 'Historically Basra and Baghdad; lasting influence on Zaydi and Twelver kalam' },
    summary: {
      ar: 'أشهر مدرسة كلامية عقلانية في التاريخ الإسلامي، تقوم على "الأصول الخمسة": التوحيد، والعدل، والوعد والوعيد، والمنزلة بين المنزلتين، والأمر بالمعروف والنهي عن المنكر.',
      en: 'Foremost rationalist theological school in classical Islam, structured around five principles: divine unity, divine justice, promise and threat, the intermediate position, and commanding right/forbidding wrong.',
    },
    coreBeliefs: [
      { ar: 'حرية الإرادة الإنسانية الكاملة وخلق القرآن وتنزيه الله عن التشبيه', en: 'Robust human free will, createdness of the Quran, radical transcendence' },
      { ar: 'الحسن والقبيح ذاتيان يُدركان بالعقل قبل ورود الشرع', en: 'Objective moral values knowable by reason prior to revelation' },
    ],
    distinctivePractices: [
      { ar: 'توظيف التأويل العقلي واللغوي في آيات الصفات والقدر', en: 'Systematic allegorical interpretation (ta’wil) of anthropomorphic verses' },
    ],
    majorWorks: [
      { ar: 'المغني في أبواب التوحيد والعدل للقاضي عبد الجبار، والكشاف للزمخشري', en: 'al-Mughni by Qadi Abd al-Jabbar; al-Kashshaf by al-Zamakhshari' },
    ],
    keyFigures: [
      { ar: 'أبو الهذيل العلاف، النظام، الجاحظ، القاضي عبد الجبار، الزمخشري', en: 'Abu al-Hudhayl, al-Nazzam, al-Jahiz, Qadi Abd al-Jabbar' },
    ],
    differencesNote: {
      ar: 'مدرسة كلامية فلسفية وليست مذهباً فقهياً مستقلاً.',
      en: 'A theological-rationalist school, not a standalone legal madhhab.',
    },
    academicNote: {
      ar: 'ارتبطت سياسياً بحقبة "المحنة" العباسية (833–848م) وهو ما أضر بسمعتها الشعبية لاحقاً رغم عمقها الفلسفي.',
      en: 'Politically entangled with the Abbasid Mihna inquisition (833–848), accelerating its Sunni decline while retaining enduring philosophical influence.',
    },
    citations: ['qadi-mughni'],
  },
  {
    id: 'sufism',
    religion: 'islam',
    taxonomy: 'mystical_tradition',
    name: { ar: 'التصوف والطرق الصوفية', en: 'Sufism (Tasawwuf) & Orders' },
    foundedEra: 'القرن 2–6 هـ (تبلور الطرق)',
    founder: { ar: 'تيار روحي زهدي متعدد الطرق (القادرية، الشاذلية، النقشبندية، المولوية...)', en: 'Diverse spiritual lineage culminating in orders (Qadiriyya, Shadhiliyya, Naqshbandiyya, Mevlevi)' },
    region: { ar: 'ممتد عبر العالم الإسلامي بأكمله في السياق السني والشيعي معاً', en: 'Pan-Islamic across Sunni and Shia regions' },
    summary: {
      ar: 'البعد الروحي والأخلاقي والعرفاني في الإسلام، يركز على تزكية النفس ومقام الإحسان والذكر والمحبة الإلهية، وتنظيم ذلك في مدارس وطرق تربوية.',
      en: 'The interior spiritual and mystical dimension of Islam, focusing on purification of the heart, remembrance (dhikr), divine love, and ethical refinement within organized orders (turuq).',
    },
    coreBeliefs: [
      { ar: 'مقام الإحسان وتكامل الشريعة والطريقة والحقيقة', en: 'Pursuit of ihsan uniting outward law (sharia) with inner truth (haqiqa)' },
    ],
    distinctivePractices: [
      { ar: 'مجالس الذكر، والتربية على يد شيخ مرشد، والموسيقى الروحية في بعض الطرق', en: 'Structured dhikr gatherings, spiritual mentorship, and devotional poetry' },
    ],
    majorWorks: [
      { ar: 'إحياء علوم الدين للغزالي، الرسالة القشيرية، المثنوي لجلال الدين الرومي، الفتوحات المكية', en: 'Ihya Ulum al-Din, al-Risala al-Qushayriyya, Rumi’s Masnavi, Ibn Arabi’s Futuhat' },
    ],
    keyFigures: [
      { ar: 'الحسن البصري، رابعة العدوية، الجنيد، الغزالي، ابن عربي، جلال الدين الرومي', en: 'al-Hasan al-Basri, Rabi‘a al-Adawiyya, al-Junayd, Ibn Arabi, Rumi' },
    ],
    differencesNote: {
      ar: 'ليس التصوف مذهباً فقهياً بديلاً، بل ينضوي أصحابه تحت المذاهب الفقهية المعروفة، مع وجود جدل قديم وحديث بين الصوفية وبعض التيارات السلفية حول التوسل ووحدة الوجود.',
      en: 'Sufism is a spiritual discipline crossing legal schools rather than replacing them, though debates persist over saints, intercession, and Ibn Arabi’s metaphysics.',
    },
    academicNote: {
      ar: 'أسهمت الطرق الصوفية تاريخياً بفعالية كبيرة في انتشار الإسلام سلمياً في إفريقيا وآسيا الوسطى وجنوب شرق آسيا.',
      en: 'Sufi networks historically played a major role in the peaceful spread of Islam in Africa, Central Asia, and Southeast Asia.',
    },
    citations: ['schimmel-mystical'],
  },

  // === CHRISTIANITY (الكنائس والطوائف المسيحية) ===
  {
    id: 'catholic',
    religion: 'christianity',
    taxonomy: 'christian_church',
    name: { ar: 'الكنيسة الكاثوليكية الرومانية', en: 'Roman Catholic Church' },
    foundedEra: 'القرن 1 م (والتمايز التنظيمي 1054 م)',
    founder: { ar: 'تُرجِع تأسيسها إلى الرسل خاصة بطرس وبولس في روما', en: 'Traces apostolic foundation to St. Peter and St. Paul in Rome' },
    region: { ar: 'عالمية؛ أوروبا وأمريكا اللاتينية وإفريقيا وآسيا والشرق الأوسط (الكنائس الكاثوليكية الشرقية)', en: 'Global; Europe, Latin America, Africa, Asia, plus Eastern Catholic churches' },
    summary: {
      ar: 'أكبر الكنائس المسيحية عدداً، تتحد تحت السلطة الروحية لبابا روما، وتؤمن بالأسرار السبعة، والكتاب المقدس مع التقليد الكنسي، وسلطان التعليم الكنسي (الماجستيريوم).',
      en: 'Largest Christian communion, united under the Bishop of Rome (Pope), affirming seven sacraments, Scripture alongside Sacred Tradition, and the teaching authority of the Magisterium.',
    },
    coreBeliefs: [
      { ar: 'الثالوث، التجسد، الفداء، الأسرار السبعة، والعصمة البابوية المحددة في قضايا الإيمان والأخلاق (1870م)', en: 'Trinity, seven sacraments, Marian dogmas, and narrowly defined papal infallibility (1870)' },
      { ar: 'إضافة عبارة "والابن" (Filioque) في قانون الإيمان', en: 'Inclusion of the Filioque clause in the Nicene Creed' },
    ],
    distinctivePractices: [
      { ar: 'القداس الإلهي، بتولية الكهنة في الطقس اللاتيني، الاعتراف، وتكريم القديسين ومريم العذراء', en: 'Eucharistic liturgy, clerical celibacy in the Latin Rite, confession, veneration of Mary and saints' },
    ],
    majorWorks: [
      { ar: 'الكتاب المقدس الكاثوليكي (73 سفراً)، الخلاصة اللاهوتية لتوما الأكويني، التعليم المسيحي للكنيسة الكاثوليكية', en: '73-book Catholic Bible, Aquinas’s Summa Theologiae, Catechism of the Catholic Church' },
    ],
    keyFigures: [
      { ar: 'أوغسطينوس، توما الأكويني، فرنسيس الأسيزي، البابا يوحنا الثالث والعشرون', en: 'Augustine, Thomas Aquinas, Francis of Assisi, Pope John XXIII' },
    ],
    differencesNote: {
      ar: 'تضم الكنيسة الكاثوليكية 23 كنيسة شرقية متحدة مع روما (مثل المارونية والكلدانية والملكية) بطقوس شرقية خاصة.',
      en: 'Encompasses 23 Eastern Catholic Churches (e.g., Maronite, Chaldean, Melkite) with distinct Eastern liturgies in communion with Rome.',
    },
    academicNote: {
      ar: 'شكّل المجمع الفاتيكاني الثاني (1962–1965م) تحولاً تاريخياً في الحوار مع الأديان غير المسيحية ولا سيما وثيقة "في عصرنا" (Nostra Aetate).',
      en: 'Vatican II (1962–1965) marked a landmark shift toward interfaith engagement via Nostra Aetate.',
    },
    citations: ['macculloch-christianity'],
  },
  {
    id: 'eastern-orthodox',
    religion: 'christianity',
    taxonomy: 'christian_church',
    name: { ar: 'الأرثوذكسية الشرقية', en: 'Eastern Orthodox Church' },
    foundedEra: 'القرن 1 م (الانشقاق مع روما 1054 م)',
    founder: { ar: 'الكنيسة الخلقيدونية التاريخية في الشرق (القسطنطينية، الإسكندرية، أنطاكية، أورشليم)', en: 'Historic Chalcedonian patriarchates of Constantinople, Alexandria, Antioch, Jerusalem' },
    region: { ar: 'شرق أوروبا، اليونان، روسيا، البلقان، والمشرق العربي (الروم الأرثوذكس)', en: 'Eastern Europe, Greece, Russia, Balkans, Arab Levant' },
    summary: {
      ar: 'اتحاد كنائس مستقلة إدارياً (أوتوكيفالية) تتشارك الإيمان نفسه والليتورجيا والأسرار السبعة، وتعترف ببطريرك القسطنطينية "أولاً بين متساوين" لا كسلطة مركزية مطلقة.',
      en: 'A communion of autocephalous churches sharing doctrine, seven sacraments, and liturgy, recognizing the Ecumenical Patriarch of Constantinople as "first among equals" without supreme jurisdiction.',
    },
    coreBeliefs: [
      { ar: 'قبول المجامع المسكونية السبعة الأولى ورفض إضافة "Filioque" والعصمة البابوية', en: 'Accepts the first seven ecumenical councils; rejects the Filioque and papal infallibility' },
      { ar: 'مفهوم "التأله بالنعمة" (Theosis) والجوهر والطاقات الإلهية', en: 'Theosis (union with God by grace) and essence-energies distinction' },
    ],
    distinctivePractices: [
      { ar: 'أيقونات قدسية، ليتورجيا بيزنطية غنائية، السماح بزواج الكهنة قبل الرسامة', en: 'Iconography, Byzantine chanting, married parish clergy permitted prior to ordination' },
    ],
    majorWorks: [
      { ar: 'كتابات آباء الكبادوك، يوحنا الدمشقي، الفيلوكاليا', en: 'Cappadocian Fathers, John of Damascus, the Philokalia' },
    ],
    keyFigures: [
      { ar: 'يوحنا ذهبي الفم، باسيليوس الكبير، غريغوريوس بالاماس، يوحنا الدمشقي', en: 'John Chrysostom, Basil the Great, Gregory Palamas, John of Damascus' },
    ],
    differencesNote: {
      ar: 'تختلف تنظيمياً ولاهوتياً في صياغة طبيعة المسيح عن الأرثوذكسية المشرقية غير الخلقيدونية.',
      en: 'Distinct historically from the non-Chalcedonian Oriental Orthodox family.',
    },
    academicNote: {
      ar: 'حفظت الليتورجيا البيزنطية والترجمة العربية المبكرة (يوحنا الدمشقي) حواراً فلسفياً فريداً مع العالم الإسلامي.',
      en: 'Eastern Christian centers like Damascus fostered early theological dialogue with Islamic kalam.',
    },
    citations: ['ware-orthodox'],
  },
  {
    id: 'oriental-orthodox',
    religion: 'christianity',
    taxonomy: 'christian_church',
    name: { ar: 'الأرثوذكسية المشرقية (القبطية والسريانية والأرمنية)', en: 'Oriental Orthodoxy (Coptic, Syriac, Armenian)' },
    foundedEra: '451 م (بعد مجمع خلقيدونية)',
    founder: { ar: 'تضم الكنائس القبطية، السريانية الأرثوذكسية، الأرمنية، الإثيوبية، الإريترية، والهندية', en: 'Encompasses Coptic, Syriac, Armenian, Ethiopian, Eritrean, and Malankara churches' },
    region: { ar: 'مصر، إثيوبيا، إريتريا، أرمينيا، سوريا، العراق، لبنان، جنوب الهند', en: 'Egypt, Ethiopia, Eritrea, Armenia, Syria, Iraq, Lebanon, South India' },
    summary: {
      ar: 'عائلة كنائس مشرقية عريقة لا تقبل صياغة مجمع خلقيدونية (451م)، وتتبنى صيغة القديس كيرلس الإسكندري: "طبيعة واحدة متجسدة لله الكلمة" (الميافيزية).',
      en: 'Ancient family of churches affirming the first three ecumenical councils and St. Cyril’s Miaphysite formula ("one incarnate nature of God the Word"), declining Chalcedon (451).',
    },
    coreBeliefs: [
      { ar: 'الميافيزية (الطبيعة الواحدة المتحدة من طبيعتين بغير اختلاط ولا امتزاج ولا تغيير)', en: 'Miaphysitism: united divine-human nature without confusion or separation' },
    ],
    distinctivePractices: [
      { ar: 'لغات ليتورجية عريقة (القبطية، السريانية الآرامية، الأرمنية، الجعزية)', en: 'Historic liturgical languages: Coptic, Syriac Aramaic, Armenian, Ge‘ez' },
    ],
    majorWorks: [
      { ar: 'تراث الإسكندرية والأنطاكيين (أثناسيوس، كيرلس، ساويرس الأنطاكي، أفرام السرياني)', en: 'Works of Athanasius, Cyril, Severus of Antioch, Ephrem the Syrian' },
    ],
    keyFigures: [
      { ar: 'مار مرقس (تقليدياً)، أنطونيوس الكبير رائد الرهبنة، كيرلس الكبير، أفرام السرياني', en: 'Anthony the Great, Cyril of Alexandria, Ephrem the Syrian' },
    ],
    differencesNote: {
      ar: 'يرفض أصحابها وصفهم بـ"المونوفيزية" المتطرفة، ويشرحون الميافيزية كوحدة متوازنة للطبيعتين.',
      en: 'Reject the label "Monophysite," clarifying Miaphysitism preserves both divinity and humanity fully.',
    },
    academicNote: {
      ar: 'حققت لجان الحوار الحديثة بين الأرثوذكسيتين والكاثوليكية توافقاً كبيراً على أن الخلاف الخلقيدوني كان في معظمه اصطلاحياً.',
      en: 'Modern ecumenical dialogues widely conclude the fifth-century divide was largely terminological.',
    },
    citations: ['macculloch-christianity'],
  },
  {
    id: 'protestant',
    religion: 'christianity',
    taxonomy: 'christian_church',
    name: { ar: 'البروتستانتية وتفرعاتها (اللوثرية، المعمدانية، الأنجليكانية، الميثودية، الخمسينية)', en: 'Protestantism (Lutheran, Reformed, Anglican, Baptist, Methodist, Pentecostal)' },
    foundedEra: '1517 م (الإصلاح البروتستانتي)',
    founder: { ar: 'مارتن لوثر، جان كالفن، هولدريخ زوينغلي وآخرون', en: 'Martin Luther, John Calvin, Huldrych Zwingli, and later renewal leaders' },
    region: { ar: 'عالمية؛ أوروبا الشمالية وأمريكا الشمالية واللاتينية وإفريقيا وآسيا', en: 'Global; Northern Europe, Americas, Sub-Saharan Africa, East Asia' },
    summary: {
      ar: 'تيار إصلاحي واسع شديد التنوع يرتكز على "الكتاب المقدس وحده" (Sola Scriptura) و"الخلاص بالإيمان وحده" (Sola Fide) ورفض السلطة البابوية المطلقة وتنوع الأسرار والطقوس.',
      en: 'Diverse reform movement rooted in Scripture alone (Sola Scriptura) and salvation by faith alone (Sola Fide), rejecting papal primacy and encompassing dozens of distinct church traditions.',
    },
    coreBeliefs: [
      { ar: 'كهنوت جميع المؤمنين، وتقليص الأسرار غالباً إلى المعمودية والعشاء الرباني', en: 'Priesthood of all believers; typically two ordinances/sacraments (Baptism & Lord’s Supper)' },
    ],
    distinctivePractices: [
      { ar: 'التركيز على العظة والترجمة المحلية للكتاب المقدس والمرونة الكنسية', en: 'Emphasis on vernacular Scripture, preaching, and congregational singing' },
    ],
    majorWorks: [
      { ar: 'الأطروحات الخمس والتسعون للوثر، تأسيس الديانة المسيحية لكالفن', en: 'Luther’s Ninety-Five Theses; Calvin’s Institutes' },
    ],
    keyFigures: [
      { ar: 'مارتن لوثر، جان كالفن، جون ويسلي، كارل بارت، ديتريش بونهوفر', en: 'Martin Luther, John Calvin, John Wesley, Karl Barth, Dietrich Bonhoeffer' },
    ],
    differencesNote: {
      ar: 'البروتستانتية ليست كنيسة واحدة متجانسة، بل تضم اللوثرية التقليدية والأنجليكانية القريبة ليتورجياً من الكاثوليكية والمعمدانية والخمسينية الحديثة.',
      en: 'Not a single monolith: spans liturgical Anglican/Lutheran churches to congregational Baptist and charismatic Pentecostal movements.',
    },
    academicNote: {
      ar: 'شهد القرن العشرون نمواً ديموغرافياً هائلاً للكنائس الخمسينية والإنجيلية في الجنوب العالمي.',
      en: 'The 20th century saw dramatic Pentecostal and Evangelical expansion across the Global South.',
    },
    citations: ['macculloch-christianity'],
  },

  // === JUDAISM (الطوائف والمدارس اليهودية) ===
  {
    id: 'orthodox-judaism',
    religion: 'judaism',
    taxonomy: 'jewish_movement',
    name: { ar: 'اليهودية الأرثوذكسية (والحريديم والحسيدية)', en: 'Orthodox Judaism (incl. Haredi & Hasidic)' },
    foundedEra: 'استمرار تقليدي؛ تبلورت التسمية في القرن 19 م',
    founder: { ar: 'متصلة بالتقليد الحاخامي التلمودي (والحسيدية أسسها بعل شيم طوف)', en: 'Continuous rabbinic lineage (Hasidism founded by Baal Shem Tov, 18th c.)' },
    region: { ar: 'إسرائيل، الولايات المتحدة، أوروبا، مجتمعات عالمية', en: 'Israel, United States, Europe, global communities' },
    summary: {
      ar: 'تتمسك بالوحي الإلهي المباشر للتوراة المكتوبة والشفوية (التلمود)، وبإلزامية الهلاخاه (الشريعة) في جميع تفاصيل الحياة والسبت والطعام الحلال (الكوشر).',
      en: 'Affirms divine revelation of both Written and Oral Torah (Talmud) and the binding authority of Halakha across Shabbat, dietary laws (kashrut), and daily ethics.',
    },
    coreBeliefs: [
      { ar: 'مبادئ الإيمان الثلاثة عشر لابن ميمون، وقدسية السبت، وانتظار المسيا', en: 'Maimonides’ Thirteen Principles, strict Shabbat observance, messianic expectation' },
    ],
    distinctivePractices: [
      { ar: 'الأرثوذكسية الحديثة تدمج الانخراط المهني والأكاديمي؛ والحريديم يحافظون على عزلة ثقافية أوسع؛ والحسيدية تركز على الباطنية والروحانية الفرحة', en: 'Modern Orthodoxy engages secular culture; Haredim preserve insulated study; Hasidism emphasizes joyous mysticism' },
    ],
    majorWorks: [
      { ar: 'التناخ، التلمود، شولحان عاروخ، تانيا (للحباد)', en: 'Tanakh, Talmud, Shulchan Aruch, Tanya' },
    ],
    keyFigures: [
      { ar: 'راشي، ابن ميمون، يوسف كارو، بعل شيم طوف، شمشون رفائيل هيرش', en: 'Rashi, Maimonides, Joseph Karo, Baal Shem Tov, Samson Raphael Hirsch' },
    ],
    differencesNote: {
      ar: 'تتباين داخلياً بوضوح في الموقف من الحداثة والاندماج الاجتماعي والسياسة.',
      en: 'Displays wide internal variation on modernity, secular education, and politics.',
    },
    academicNote: {
      ar: 'تطور مصطلح "الأرثوذكسية" كرد فعل تاريخي على صعود حركة التنوير والإصلاح اليهودي في أوروبا.',
      en: 'The label "Orthodox" emerged in 19th-century Europe in response to Enlightenment and Reform movements.',
    },
    citations: ['schiffman-judaism'],
  },
  {
    id: 'conservative-reform-judaism',
    religion: 'judaism',
    taxonomy: 'jewish_movement',
    name: { ar: 'اليهودية المحافظة والإصلاحية والتجديدية', en: 'Conservative, Reform & Reconstructionist Judaism' },
    foundedEra: 'القرن 19–20 م',
    founder: { ar: 'أبراهام غايغر (الإصلاح)، زكريا فرانكل (المحافظة)، مردخاي كابلان (التجديدية)', en: 'Abraham Geiger (Reform), Zecharias Frankel (Conservative), Mordecai Kaplan (Reconstructionist)' },
    region: { ar: 'الولايات المتحدة، أوروبا، كندا، أستراليا ومجتمعات في إسرائيل', en: 'Primarily North America, Europe, Australia, plus communities in Israel' },
    summary: {
      ar: 'تيارات حديثة تكيفت مع النقد التاريخي والحداثة؛ ترى "المحافظة" أن الهلاخاه ملزمة لكنها متطورة تاريخياً، بينما ترى "الإصلاحية" التركيز على القيم الأخلاقية العالمية للأنبياء وحرية الفرد في الطقوس.',
      en: 'Modern movements integrating historical scholarship and modernity: Conservative Judaism treats Halakha as binding yet evolving; Reform centers universal prophetic ethics and personal autonomy; Reconstructionism frames Judaism as an evolving religious civilization.',
    },
    coreBeliefs: [
      { ar: 'قبول المناهج التاريخية النقدية في دراسة تكوين النصوص المقدسة', en: 'Openness to historical-critical study of sacred texts' },
      { ar: 'المساواة الكاملة بين الرجال والنساء في الصلاة والحاخامية', en: 'Egalitarian prayer and ordination of women rabbis' },
    ],
    distinctivePractices: [
      { ar: 'المرونة في قوانين السبت والطعام خاصة في التيار الإصلاحي', en: 'Flexible ritual observance tailored to ethics and contemporary life' },
    ],
    majorWorks: [
      { ar: 'أدبيات العهد الإصلاحي ومنصات بيتسبرغ وكولومبوس، وكتب مردخاي كابلان', en: 'Pittsburgh & Columbus Platforms; Kaplan’s Judaism as a Civilization' },
    ],
    keyFigures: [
      { ar: 'أبراهام جوشوا هيشيل، أبراهام غايغر، سولومون شيشتر، مردخاي كابلان', en: 'Abraham Joshua Heschel, Abraham Geiger, Solomon Schechter, Mordecai Kaplan' },
    ],
    differencesNote: {
      ar: 'توجد اختلافات جوهرية بين الأرثوذكسية والإصلاحية حول تعريف "من هو اليهودي" ومشروعية التحول والزواج.',
      en: 'Significant divergences exist with Orthodoxy regarding conversion, Halakha, and matrilineal vs. patrilineal descent.',
    },
    academicNote: {
      ar: 'تمثل التيارات غير الأرثوذكسية أغلبية اليهود المنتمين دينياً في أمريكا الشمالية.',
      en: 'Non-Orthodox movements represent the majority of affiliated Jews in North America.',
    },
    citations: ['schiffman-judaism'],
  },
  {
    id: 'karaite-samaritan',
    religion: 'judaism',
    taxonomy: 'jewish_movement',
    name: { ar: 'القراؤون والسامريون (مقارنة مستقلة)', en: 'Karaites & Samaritans' },
    foundedEra: 'السامريون: قديمة جداً (العصر الفارسي/الثاني)؛ القراؤون: القرن 8 م',
    founder: { ar: 'القراؤون: عنان بن داود في بغداد؛ السامريون: تقليد بني إسرائيل الشمالي', en: 'Karaites: Anan ben David (8th c. Baghdad); Samaritans: ancient northern Israelite lineage' },
    region: { ar: 'القراؤون: تاريخياً العراق ومصر والقرم؛ السامريون: نابلس (جبل جرزيم) وحولون', en: 'Karaites: historically Iraq, Egypt, Crimea; Samaritans: Mt. Gerizim/Nablus & Holon' },
    summary: {
      ar: 'جماعتان متميزتان غير تلموديتين: يؤمن القراؤون بالتناخ المكتوب كله دون التلمود الشفوي، بينما يقتصر السامريون على "التوراة السامرية" (الأسفار الخمسة فقط) ويقدسون جبل جرزيم بدلاً من أورشليم.',
      en: 'Two distinct non-Talmudic traditions: Karaites accept the entire Written Tanakh while rejecting rabbinic Oral Law; Samaritans recognize only the Samaritan Pentateuch and revere Mount Gerizim rather than Jerusalem.',
    },
    coreBeliefs: [
      { ar: 'رفض السلطة الإلزامية للتلمود الحاخامي', en: 'Rejection of binding rabbinic Talmudic authority' },
    ],
    distinctivePractices: [
      { ar: 'استخدام تقويم قمري بصري مباشر عند القرائين، واستمرار ذبيحة الفصح عند السامريين في جبل جرزيم', en: 'Direct lunar observation among Karaites; annual Passover sacrifice preserved by Samaritans' },
    ],
    majorWorks: [
      { ar: 'التوراة السامرية (خط عبري قديم)، وكتب يعقوب القرقساني القرائي', en: 'Samaritan Pentateuch (Paleo-Hebrew); works of Jacob Qirqisani' },
    ],
    keyFigures: [
      { ar: 'عنان بن داود، يعقوب القرقساني', en: 'Anan ben David, Jacob Qirqisani' },
    ],
    differencesNote: {
      ar: 'السامريون يُصنفون أكاديمياً كمجتمع إبراهيمي شقيق ومستقل نسبياً عن اليهودية الحاخامية، لا مجرد طائفة فرعية داخلها.',
      en: 'Academics often treat Samaritans as a sister Israelite tradition rather than a subset of rabbinic Judaism.',
    },
    academicNote: {
      ar: 'كان للقرائين أثر كبير في تحفيز سعديا الفيومي على تدوين أول لاهوت يهودي منهجي باللغة العربية.',
      en: 'Karaite polemics stimulated Saadia Gaon’s pioneering systematic Jewish theology in Arabic.',
    },
    citations: ['schiffman-judaism'],
  },
];
