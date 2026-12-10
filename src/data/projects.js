import { Flame, BatteryWarning, Zap, CircuitBoard, Factory, LayoutGrid } from 'lucide-react'

/**
 * PROJECTS — safety awareness & training projects.
 *
 * `image` is relative to /public. The included SVG artwork is a professional
 * placeholder — replace it with real photos of your sessions or materials
 * (e.g. 'images/projects/fire-safety.jpg') whenever you like.
 *
 * The "Awareness & training projects" counter updates automatically.
 */
export const projects = [
  {
    id: 'fire-safety-awareness',
    icon: Flame,
    image: 'images/projects/fire-safety.svg',
    category: { en: 'Awareness Program', ar: 'برنامج توعوي' },
    title: { en: 'Fire Safety Awareness', ar: 'التوعية بالسلامة من الحريق' },
    description: {
      en: 'An awareness program on fire prevention, the fire triangle, choosing the right extinguisher and evacuating safely.',
      ar: 'برنامج توعوي عن الوقاية من الحريق، ومثلث الحريق، واختيار الطفاية المناسبة، والإخلاء الآمن.',
    },
    topics: [
      { en: 'The fire triangle and classes of fire', ar: 'مثلث الحريق وأنواع الحرائق' },
      { en: 'Extinguisher types and the PASS technique', ar: 'أنواع الطفايات وطريقة PASS في الاستخدام' },
      { en: 'Good housekeeping to reduce fire load', ar: 'النظافة والترتيب لتقليل الحمل الحريقي' },
      { en: 'Evacuation routes and assembly points', ar: 'مسارات الإخلاء ونقاط التجمع' },
    ],
  },
  {
    id: 'lithium-battery-safety',
    icon: BatteryWarning,
    image: 'images/projects/lithium-battery.svg',
    category: { en: 'Awareness Program', ar: 'برنامج توعوي' },
    title: { en: 'Lithium Battery Safety', ar: 'سلامة بطاريات الليثيوم' },
    description: {
      en: 'Practical guidance on handling, charging, storing and disposing of lithium batteries safely, with a focus on thermal-runaway warning signs.',
      ar: 'إرشادات عملية للتعامل مع بطاريات الليثيوم وشحنها وتخزينها والتخلص منها بأمان، مع التركيز على علامات الانفلات الحراري.',
    },
    topics: [
      { en: 'How thermal runaway starts', ar: 'كيف يبدأ الانفلات الحراري (Thermal Runaway)' },
      { en: 'Safe charging and storage rules', ar: 'قواعد الشحن والتخزين الآمن' },
      { en: 'Handling damaged or swollen batteries', ar: 'التعامل مع البطاريات التالفة أو المنتفخة' },
      { en: 'Responding to battery fires', ar: 'التصرف الصحيح في حرائق البطاريات' },
    ],
  },
  {
    id: 'electrical-safety',
    icon: Zap,
    image: 'images/projects/electrical-safety.svg',
    category: { en: 'Training', ar: 'تدريب' },
    title: { en: 'Electrical Safety', ar: 'السلامة الكهربائية' },
    description: {
      en: 'Training on recognizing electrical hazards and working safely with panels, tools, cables and extension leads.',
      ar: 'تدريب على التعرف على مخاطر الكهرباء والتعامل الآمن مع اللوحات والعدد والكابلات والوصلات.',
    },
    topics: [
      { en: 'Shock, burn and arc-flash hazards', ar: 'مخاطر الصعق والحروق والقوس الكهربائي' },
      { en: 'Lockout / tagout (LOTO) basics', ar: 'أساسيات العزل والتأمين (LOTO)' },
      { en: 'Inspecting cables, plugs and tools', ar: 'فحص الكابلات والفيش والعدد قبل الاستخدام' },
      { en: 'Safe distances and reporting faults', ar: 'مسافات الأمان والإبلاغ عن الأعطال' },
    ],
  },
  {
    id: 'esd-awareness',
    icon: CircuitBoard,
    image: 'images/projects/esd-awareness.svg',
    category: { en: 'Awareness Program', ar: 'برنامج توعوي' },
    title: { en: 'ESD Awareness', ar: 'التوعية بالـ ESD' },
    description: {
      en: 'Awareness content on electrostatic discharge: why invisible static damages electronics and how EPA controls prevent it.',
      ar: 'محتوى توعوي عن التفريغ الكهروستاتيكي: لماذا تُتلف الشحنات الاستاتيكية غير المرئية المكونات الإلكترونية، وكيف تمنع ضوابط منطقة EPA ذلك.',
    },
    topics: [
      { en: 'What ESD is and how it happens', ar: 'ما هو الـ ESD وكيف يحدث' },
      { en: 'Wrist straps, heel straps and grounding', ar: 'أساور المعصم وأحزمة الكعب والتأريض' },
      { en: 'EPA rules and ESD-safe packaging', ar: 'قواعد منطقة EPA والتغليف المضاد للاستاتيك' },
      { en: 'Daily checks and testing', ar: 'الفحص والاختبار اليومي' },
    ],
  },
  {
    id: 'factory-safety-training',
    icon: Factory,
    image: 'images/projects/factory-training.svg',
    category: { en: 'Training', ar: 'تدريب' },
    title: { en: 'Factory Safety Training', ar: 'تدريب السلامة في المصنع' },
    description: {
      en: 'Structured safety training for factory workers covering the everyday risks of the production floor.',
      ar: 'تدريب منظّم لعمال المصنع يغطي المخاطر اليومية على أرض الإنتاج.',
    },
    topics: [
      { en: 'Spotting hazards on the shop floor', ar: 'اكتشاف مصادر الخطر في أرض المصنع' },
      { en: 'Required PPE for each area', ar: 'مهمات الوقاية المطلوبة في كل منطقة' },
      { en: 'Machine guarding and safe operation', ar: 'حواجز حماية الماكينات والتشغيل الآمن' },
      { en: 'Reporting near misses', ar: 'الإبلاغ عن الحوادث الوشيكة (Near Miss)' },
    ],
  },
  {
    id: '6s-safety-first',
    icon: LayoutGrid,
    image: 'images/projects/6s-safety.svg',
    category: { en: 'Workplace Organization', ar: 'تنظيم بيئة العمل' },
    title: { en: '6S Safety First', ar: '6S — السلامة أولاً' },
    description: {
      en: 'Applying 6S — Sort, Set in order, Shine, Standardize, Sustain and Safety — to build an organized, hazard-free workplace.',
      ar: 'تطبيق منهجية 6S — الفرز، والترتيب، والتنظيف، والتوحيد، والاستدامة، والسلامة — لبناء بيئة عمل منظمة وخالية من المخاطر.',
    },
    topics: [
      { en: 'Sort — remove what is not needed', ar: 'الفرز (Sort) — التخلص من غير الضروري' },
      { en: 'Set in order — a place for everything', ar: 'الترتيب (Set in Order) — مكان محدد لكل شيء' },
      { en: 'Shine — a clean area reveals problems early', ar: 'التنظيف (Shine) — المكان النظيف يكشف المشاكل مبكراً' },
      { en: 'Standardize & Sustain — make it the routine', ar: 'التوحيد والاستدامة — تحويل النظام إلى روتين' },
      { en: 'Safety — built into every step', ar: 'السلامة (Safety) — جزء من كل خطوة' },
    ],
  },
]
