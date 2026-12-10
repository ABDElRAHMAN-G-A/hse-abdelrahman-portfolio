/**
 * CERTIFICATIONS — editable list.
 *
 * Optional fields (issuer, date, credentialId, credentialUrl) are only shown
 * when they are filled in, so you can add details whenever you are ready.
 *
 * To add another certificate, copy the object below, give it a new `id`
 * and update the text. The "Professional certification(s)" counter updates
 * automatically.
 */
export const certifications = [
  {
    id: 'osha',
    badge: 'OSHA', // short label shown on the emblem
    title: { en: 'OSHA Certification', ar: 'شهادة OSHA' },
    description: {
      en: 'Occupational safety and health certification based on OSHA standards — the foundation for recognizing workplace hazards and applying safe work practices.',
      ar: 'شهادة في السلامة والصحة المهنية وفق معايير OSHA، وهي الأساس للتعرف على مخاطر بيئة العمل وتطبيق ممارسات العمل الآمن.',
    },
    focus: [
      { en: 'Occupational safety & health standards', ar: 'معايير السلامة والصحة المهنية' },
      { en: 'Hazard recognition & control', ar: 'التعرف على المخاطر والتحكم فيها' },
      { en: 'Safe work practices', ar: 'ممارسات العمل الآمن' },
    ],
    // Optional — fill in when available (leave '' to hide):
    issuer: { en: 'Master International Academy', ar: 'Master International Academy' }, // training provider
    date: '', // e.g. '2025'
    credentialId: '', // e.g. certificate number
    credentialUrl: '', // e.g. verification link
  },
]
