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
  role: { en: 'HSE Professional', ar: 'أخصائي صحة وسلامة مهنية' },
  slogan: {
    en: ['Understand the Hazard.', 'Prevent the Accident.', 'Protect Life.'],
    ar: ['افهم الخطر.', 'امنع الحادثة.', 'احمِ الحياة.'],
  },

  // PLACEHOLDER — put your photo in /public/images/ and update the path,
  // e.g. 'images/abdelrahman.jpg', then set photoIsPlaceholder to false.
  photo: 'images/profile-placeholder.svg',
  photoIsPlaceholder: true,

  cv: {
    // PLACEHOLDER — replace /public/cv/Abdel-Rahman-Gamal-CV.pdf with your real CV.
    file: 'cv/Abdel-Rahman-Gamal-CV.pdf',
    downloadName: 'Abdel-Rahman-Gamal-HSE-CV.pdf',
  },

  contact: {
    // PLACEHOLDER — your real e-mail address.
    email: 'abdelrahman.hse@example.com',

    // PLACEHOLDER — full LinkedIn profile URL, e.g. 'https://www.linkedin.com/in/your-id'
    linkedin: 'https://www.linkedin.com/',
    linkedinLabel: 'linkedin.com/in/your-profile',

    // PLACEHOLDER — WhatsApp number in international format, digits only
    // (country code + number, no "+" or spaces), e.g. '2010XXXXXXXX'.
    whatsapp: '',
    whatsappLabel: '+20 1XX XXX XXXX',
  },
}
