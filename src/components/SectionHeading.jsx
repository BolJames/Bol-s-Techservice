import { motion, useReducedMotion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, description, centered = false, animated = false }) {
  const prefersReducedMotion = useReducedMotion()
  return (
    <div className={`section-heading ${centered ? 'text-center' : ''}`}>
      {eyebrow && <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>}
      {animated ? (
        <motion.h2
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          {title}
        </motion.h2>
      ) : <h2>{title}</h2>}
      {description && (animated ? (
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
        >
          {description}
        </motion.p>
      ) : <p>{description}</p>)}
    </div>
  )
}
