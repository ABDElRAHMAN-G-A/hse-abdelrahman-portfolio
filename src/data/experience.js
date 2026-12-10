/**
 * PROFESSIONAL EXPERIENCE — editable cards.
 *
 * Every text has an English (en) and an Arabic (ar) version — keep both.
 *
 * To add another position, copy the object below and change its `id`.
 * Cards appear in the same order as this list (put the most recent first).
 */
export const experience = [
  {
    id: 'position-1',
    current: true,
    role: { en: 'HSE Supervisor', ar: 'مشرف صحة وسلامة مهنية' },
    company: { en: 'Silicon Valley', ar: 'وادي السيليكون' },
    location: { en: 'Egypt', ar: 'مصر' },
    period: { en: 'November 2025 — Present', ar: 'نوفمبر 2025 — حتى الآن' },
    summary: {
      en: 'Responsible for occupational health and safety activities within an electronics manufacturing environment, focusing on risk assessment, workplace inspections, safety awareness, fire protection, and monitoring workplace safety procedures.',
      ar: 'مسؤول عن أنشطة الصحة والسلامة المهنية داخل بيئة تصنيع الإلكترونيات، مع التركيز على تقييم المخاطر، والتفتيش على أماكن العمل، والتوعية بالسلامة، ومتابعة أنظمة الحماية من الحريق وإجراءات السلامة المهنية.',
    },
    responsibilities: [
      {
        en: 'Conducting risk assessments and preparing risk assessment records.',
        ar: 'إجراء تقييمات المخاطر وإعداد سجلات تقييم المخاطر.',
      },
      {
        en: 'Performing daily inspections of production lines and work areas.',
        ar: 'تنفيذ التفتيش اليومي على خطوط الإنتاج ومناطق العمل.',
      },
      {
        en: 'Preparing and delivering Safety Talk sessions.',
        ar: 'إعداد وتقديم محاضرات التوعية بالسلامة (Safety Talk).',
      },
      {
        en: 'Monitoring fire protection systems and firefighting equipment.',
        ar: 'متابعة أنظمة الحماية من الحريق ومعدات مكافحة الحريق.',
      },
      {
        en: 'Monitoring the proper use of Personal Protective Equipment (PPE).',
        ar: 'متابعة الاستخدام الصحيح لمعدات الوقاية الشخصية.',
      },
      {
        en: 'Monitoring electrical, lithium battery, and Electrostatic Discharge (ESD) hazards.',
        ar: 'متابعة مخاطر الكهرباء وبطاريات الليثيوم والكهرباء الاستاتيكية (ESD).',
      },
      {
        en: 'Monitoring the implementation of the 6S system.',
        ar: 'متابعة تطبيق نظام 6S.',
      },
      {
        en: 'Monitoring contractors and work permits.',
        ar: 'متابعة المقاولين وتصاريح العمل.',
      },
      {
        en: 'Following up on emergency and evacuation plans.',
        ar: 'متابعة خطط الطوارئ والإخلاء.',
      },
      {
        en: 'Preparing periodic HSE statistics and reports.',
        ar: 'إعداد الإحصائيات والتقارير الدورية الخاصة بالسلامة والصحة المهنية.',
      },
    ],
    // Skill ids from skills.js, limited to skills named in the responsibilities above.
    tags: ['risk', 'training', 'fire', 'ppe', 'electrical', 'lithium', 'esd', 'emergency'],
  },
  {
    id: 'position-2',
    current: false,
    role: { en: 'HSE Supervisor', ar: 'مشرف صحة وسلامة مهنية' },
    company: { en: 'El-Nouran General Supplies Company', ar: 'شركة النوران للتوريدات العامة' },
    period: { en: 'February 2020 — January 2023', ar: 'فبراير 2020 — يناير 2023' },
    responsibilities: [
      {
        en: 'Supervised workplace safety procedures across multiple sites.',
        ar: 'الإشراف على إجراءات السلامة في أماكن العمل عبر عدة مواقع.',
      },
      {
        en: 'Conducted risk assessments and safety inspections.',
        ar: 'إجراء تقييمات المخاطر وعمليات التفتيش على السلامة.',
      },
      {
        en: 'Trained employees on occupational safety and emergency response.',
        ar: 'تدريب الموظفين على السلامة المهنية والاستجابة للطوارئ.',
      },
      {
        en: 'Reduced workplace hazards by implementing proactive safety measures.',
        ar: 'الحد من مخاطر بيئة العمل من خلال تطبيق إجراءات سلامة استباقية.',
      },
    ],
    // Skill ids from skills.js, limited to skills named in the responsibilities above.
    tags: ['risk', 'training', 'emergency'],
  },
]

/** The step-by-step HSE approach shown next to the experience cards. */
export const approach = [
  {
    id: 'identify',
    title: { en: 'Identify', ar: 'تحديد' },
    text: {
      en: 'Walk the site, observe tasks and spot hazards before they reach people.',
      ar: 'النزول للموقع، وملاحظة المهام، واكتشاف مصادر الخطر قبل أن تصل إلى الناس.',
    },
  },
  {
    id: 'assess',
    title: { en: 'Assess', ar: 'تقييم' },
    text: {
      en: 'Rate each risk by likelihood and severity to focus on what matters most.',
      ar: 'تقييم كل خطر حسب الاحتمالية والشدة للتركيز على الأهم أولاً.',
    },
  },
  {
    id: 'control',
    title: { en: 'Control', ar: 'تحكّم' },
    text: {
      en: 'Apply the hierarchy of controls: eliminate, substitute, engineer, administrate — then PPE.',
      ar: 'تطبيق تسلسل الضوابط: الإزالة، ثم الاستبدال، ثم الضوابط الهندسية والإدارية، وأخيراً مهمات الوقاية.',
    },
  },
  {
    id: 'train',
    title: { en: 'Train', ar: 'تدريب' },
    text: {
      en: 'Make sure every worker understands the risk and the safe way to do the job.',
      ar: 'التأكد من أن كل عامل فاهم الخطر وفاهم الطريقة الآمنة لأداء شغله.',
    },
  },
  {
    id: 'review',
    title: { en: 'Review', ar: 'مراجعة' },
    text: {
      en: 'Inspect, investigate, learn and improve — safety is a continuous cycle.',
      ar: 'التفتيش والتحقيق والتعلم والتحسين؛ فالسلامة دورة مستمرة لا تتوقف.',
    },
  },
]
