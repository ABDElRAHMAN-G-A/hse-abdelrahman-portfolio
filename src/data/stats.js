import { skills } from './skills'
import { projects } from './projects'
import { certifications } from './certifications'

/**
 * ANIMATED COUNTERS — only real numbers.
 *
 * The first three values are calculated from the content of this website,
 * so they are always accurate. You can add your own real figures below
 * (for example the number of training sessions you have delivered) —
 * never add a number you cannot back up.
 *
 * `label` may be a string or a function of the value (for singular/plural).
 */
export const stats = [
  {
    id: 'skills',
    value: skills.length,
    label: { en: 'Core safety disciplines', ar: 'مجالات سلامة أساسية' },
  },
  {
    id: 'projects',
    value: projects.length,
    label: { en: 'Awareness & training projects', ar: 'مشروعات توعية وتدريب' },
  },
  {
    id: 'certifications',
    value: certifications.length,
    label: {
      en: (n) => (n === 1 ? 'Professional certification' : 'Professional certifications'),
      ar: (n) => (n === 1 ? 'شهادة مهنية' : 'شهادات مهنية'),
    },
  },
  // Example of a manual, real figure (uncomment and edit):
  // {
  //   id: 'sessions',
  //   value: 0,
  //   suffix: '+',
  //   label: { en: 'Safety sessions delivered', ar: 'جلسة توعية تم تقديمها' },
  // },
]
