import {
  Flame,
  ScanSearch,
  Zap,
  BatteryWarning,
  FlaskConical,
  HardHat,
  Siren,
  Presentation,
  FileSearch,
  CircuitBoard,
} from 'lucide-react'

/**
 * PROFESSIONAL SKILLS — add, remove or reorder items freely.
 * The "Core safety disciplines" counter in the About section is
 * calculated automatically from the length of this list.
 */
export const skills = [
  {
    id: 'fire',
    icon: Flame,
    title: { en: 'Fire Safety', ar: 'السلامة من الحريق' },
    text: {
      en: 'Fire prevention, extinguisher types and correct use, evacuation routes and fire-drill readiness.',
      ar: 'الوقاية من الحريق، أنواع طفايات الحريق وطريقة استخدامها الصحيحة، مسارات الإخلاء والاستعداد لتجارب الإخلاء.',
    },
  },
  {
    id: 'risk',
    icon: ScanSearch,
    title: { en: 'Risk Assessment', ar: 'تقييم المخاطر' },
    text: {
      en: 'Hazard identification, risk rating and practical control measures based on the hierarchy of controls.',
      ar: 'تحديد مصادر الخطر، وتقدير درجة المخاطرة، ووضع إجراءات تحكم عملية حسب تسلسل الضوابط.',
    },
  },
  {
    id: 'electrical',
    icon: Zap,
    title: { en: 'Electrical Safety', ar: 'السلامة الكهربائية' },
    text: {
      en: 'Safe work around electrical equipment, lockout/tagout awareness and prevention of shock and arc hazards.',
      ar: 'العمل الآمن بالقرب من المعدات الكهربائية، والتوعية بنظام العزل والتأمين (LOTO)، والوقاية من الصعق والقوس الكهربائي.',
    },
  },
  {
    id: 'lithium',
    icon: BatteryWarning,
    title: { en: 'Lithium Battery Safety', ar: 'سلامة بطاريات الليثيوم' },
    text: {
      en: 'Safe handling, charging and storage of lithium batteries, and control of thermal-runaway and fire risks.',
      ar: 'التعامل الآمن مع بطاريات الليثيوم وشحنها وتخزينها، والسيطرة على خطر الانفلات الحراري والحريق.',
    },
  },
  {
    id: 'chemical',
    icon: FlaskConical,
    title: { en: 'Chemical Safety', ar: 'السلامة الكيميائية' },
    text: {
      en: 'Safe handling and storage of chemicals, reading SDS and labels, and spill-response awareness.',
      ar: 'التداول والتخزين الآمن للمواد الكيميائية، وقراءة صحائف بيانات السلامة (SDS) والملصقات، والتعامل مع الانسكابات.',
    },
  },
  {
    id: 'ppe',
    icon: HardHat,
    title: { en: 'PPE', ar: 'مهمات الوقاية الشخصية (PPE)' },
    text: {
      en: 'Choosing the right personal protective equipment for each task, correct use, care and compliance.',
      ar: 'اختيار مهمات الوقاية المناسبة لكل مهمة، واستخدامها والعناية بها بالشكل الصحيح، ومتابعة الالتزام بها.',
    },
  },
  {
    id: 'emergency',
    icon: Siren,
    title: { en: 'Emergency Response', ar: 'الاستجابة للطوارئ' },
    text: {
      en: 'Emergency preparedness, first-response actions, assembly points and clear communication under pressure.',
      ar: 'الاستعداد للطوارئ، وخطوات التصرف الأولى، ونقاط التجمع، والتواصل الواضح وقت الضغط.',
    },
  },
  {
    id: 'training',
    icon: Presentation,
    title: { en: 'Safety Training', ar: 'التدريب على السلامة' },
    text: {
      en: 'Engaging awareness sessions and toolbox talks that turn safety rules into everyday habits.',
      ar: 'جلسات توعية ولقاءات سلامة قصيرة (Toolbox Talks) تحوّل قواعد السلامة إلى عادات يومية.',
    },
  },
  {
    id: 'investigation',
    icon: FileSearch,
    title: { en: 'Accident Investigation', ar: 'التحقيق في الحوادث' },
    text: {
      en: 'Root-cause analysis of incidents and near misses, followed by corrective and preventive actions.',
      ar: 'تحليل الأسباب الجذرية للحوادث والحوادث الوشيكة (Near Miss)، ثم وضع الإجراءات التصحيحية والوقائية.',
    },
  },
  {
    id: 'esd',
    icon: CircuitBoard,
    title: { en: 'ESD Safety', ar: 'السلامة من الكهرباء الاستاتيكية (ESD)' },
    text: {
      en: 'Electrostatic discharge control: grounding, wrist straps, EPA rules and protecting sensitive electronics.',
      ar: 'التحكم في التفريغ الكهروستاتيكي: التأريض، وأساور المعصم، وقواعد منطقة الحماية (EPA)، وحماية المكونات الإلكترونية الحساسة.',
    },
  },
]
