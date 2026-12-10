import { m } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1]

const MOTION_TAGS = {
  div: m.div,
  p: m.p,
  span: m.span,
  article: m.article,
  header: m.header,
  section: m.section,
  ul: m.ul,
  ol: m.ol,
  li: m.li,
  dl: m.dl,
}

/** Fades and lifts its content into view once, when scrolled to. */
export function Reveal({ as = 'div', delay = 0, y = 28, x = 0, className, children, ...rest }) {
  const Tag = MOTION_TAGS[as] ?? m.div
  return (
    <Tag
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.15, margin: '0px 0px -40px 0px' }}
      transition={{ duration: 0.85, ease: EASE, delay }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  )
}

const containerVariants = {
  hidden: {},
  show: (stagger = 0.08) => ({ transition: { staggerChildren: stagger } }),
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
}

/** Parent that reveals its <StaggerItem> children one after another. */
export function Stagger({ as = 'div', stagger = 0.08, className, children, ...rest }) {
  const Tag = MOTION_TAGS[as] ?? m.div
  return (
    <Tag
      variants={containerVariants}
      custom={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1, margin: '0px 0px -40px 0px' }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export function StaggerItem({ as = 'div', className, children, ...rest }) {
  const Tag = MOTION_TAGS[as] ?? m.div
  return (
    <Tag variants={itemVariants} className={className} {...rest}>
      {children}
    </Tag>
  )
}
