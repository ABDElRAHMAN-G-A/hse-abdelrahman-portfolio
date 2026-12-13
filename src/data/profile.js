/**
 * ================================================================
 *  PERSONAL PROFILE — edit this file to update your details
 * ================================================================
 *  • Text written as { en: '...', ar: '...' } is shown in the matching language.
 *  • File paths are relative to the /public folder.
 *  • Fields marked "PLACEHOLDER" must be replaced with your real information.
 */
export const profile = {
  brand: 'HSE ABD EL RAHMAN',
  name: { en: 'Abdel Rahman Gamal', ar: 'عبد الرحمن جمال' },
  role: { en: 'HSE Supervisor', ar: 'مشرف صحة وسلامة مهنية' },
  slogan: {
    en: ['Understand the Hazard.', 'Prevent the Accident.', 'Protect Yourself.'],
    ar: ['افهم الخطر.', 'امنع الحادثة.', 'احمي نفسك.'],
  },

  // Profile photo in /public/images/ (4:5 portrait, 800 x 1000).
  photo: 'images/abdel-rahman-gamal.jpg',
  photoIsPlaceholder: false,

  cv: {
    // The CV file in /public/cv/.
    file: 'cv/Abdel-Rahman-Gamal-CV.pdf',
    downloadName: 'Abdel-Rahman-Gamal-HSE-CV.pdf',
  },

  contact: {
    email: 'Frankog629@gmail.com',

    // WhatsApp number in international format, digits only
    // (country code + number without its leading 0, no "+" or spaces).
    whatsapp: '201113059906',
    whatsappLabel: '+20 1113059906',
  },
}
