/**
 * PROFESSIONAL EXPERIENCE — editable cards.
 *
 * PLACEHOLDER values (company, location, period) must be replaced with your
 * real information. Responsibilities are written from your listed skills —
 * adjust them to match what you actually do in each role.
 *
 * To add another position, copy the object below and change its `id`.
 * Cards appear in the same order as this list (put the most recent first).
 */
export const experience = [
  {
    id: 'position-1',
    current: true,
    role: { en: 'HSE Professional', ar: 'أخصائي صحة وسلامة مهنية' },
    company: { en: 'Company Name', ar: 'اسم الشركة' }, // PLACEHOLDER
    location: { en: 'City, Country', ar: 'المدينة، الدولة' }, // PLACEHOLDER
    period: { en: 'Start date — Present', ar: 'تاريخ البدء — حتى الآن' }, // PLACEHOLDER
    summary: {
      en: 'Supporting a safe and healthy workplace through hazard prevention, worker awareness and emergency readiness.',
      ar: 'المساهمة في بيئة عمل آمنة وصحية من خلال الوقاية من المخاطر، وتوعية العاملين، والاستعداد للطوارئ.',
    },
    responsibilities: [
      {
        en: 'Hazard identification and risk assessment for workplace activities.',
        ar: 'تحديد مصادر الخطر وتقييم المخاطر لأنشطة العمل المختلفة.',
      },
      {
        en: 'Delivering safety awareness sessions and toolbox talks for workers.',
        ar: 'تقديم جلسات توعية بالسلامة ولقاءات Toolbox Talks للعاملين.',
      },
      {
        en: 'Supporting fire safety, emergency preparedness and evacuation readiness.',
        ar: 'دعم السلامة من الحريق والاستعداد للطوارئ وجاهزية الإخلاء.',
      },
      {
        en: 'Promoting PPE compliance and safe practices for electrical, chemical, lithium battery and ESD hazards.',
        ar: 'متابعة الالتزام بمهمات الوقاية الشخصية وممارسات العمل الآمن مع المخاطر الكهربائية والكيميائية وبطاريات الليثيوم والـ ESD.',
      },
      {
        en: 'Investigating incidents and near misses, and following up on corrective actions.',
        ar: 'التحقيق في الحوادث والحوادث الوشيكة، ومتابعة تنفيذ الإجراءات التصحيحية.',
      },
    ],
    tags: ['risk', 'training', 'fire', 'emergency', 'ppe', 'investigation'], // skill ids from skills.js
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
