import { ArrowDown, ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'

const visualServices = [
  { number: '01', title: 'Web experiences', detail: 'Built to make an impression' },
  { number: '02', title: 'Creative direction', detail: 'Ideas, shaped with intention' },
  { number: '03', title: 'Digital growth', detail: 'A smarter way to move forward' },
]

export default function Hero() {
  const prefersReducedMotion = useReducedMotion()
  const headingVariants = {
    hidden: { opacity: 0, y: 18, filter: 'blur(5px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.65, ease: 'easeOut', staggerChildren: 0.16, delayChildren: 0.12 },
    },
  }
  const headingLineVariants = {
    hidden: { opacity: 0, y: 14 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
  }

  return (
    <section className="hero-section">
      <div className="hero-glow hero-glow-one" /><div className="hero-glow hero-glow-two" />
      <div className="container hero-grid">
        <motion.div
          className="hero-copy"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <span className="hero-kicker"><Sparkles size={14} /> Independent Tech Services</span>
          <motion.h1
            variants={headingVariants}
            initial={prefersReducedMotion ? false : 'hidden'}
            animate={prefersReducedMotion ? undefined : 'visible'}
          >
            <motion.span className="hero-heading-line" variants={headingLineVariants}>Building digital experiences.</motion.span>
            <motion.span className="hero-heading-line" variants={headingLineVariants}>Growing businesses.</motion.span>
          </motion.h1>
          <p>From thoughtful websites to creative content and digital growth, we turn your next big idea into something real.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/services">Explore our services <ArrowRight size={16} /></Link>
            <Link className="button button-quiet" to="/portfolio">View our work <ArrowUpRight size={16} /></Link>
          </div>
          <div className="hero-proof"><div className="proof-avatars"><span>B</span><span>✦</span><span>+</span></div><p><strong>Good ideas deserve</strong><br />a thoughtful digital home.</p></div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.75, delay: 0.12 }}>
          <div className="hero-feature-grid">
            {visualServices.map((item) => (
              <article className="hero-feature-card" key={item.number}>
                <span className="hero-feature-number">{item.number}</span>
                <h2>{item.title}</h2>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
      <div className="container hero-bottom-line"><span>TECHNOLOGY</span><i /><span>CREATIVITY</span><i /><span>EDUCATION</span><i /><span>INNOVATION</span><span className="hero-scroll">Scroll to discover <ArrowDown size={13} /></span></div>
    </section>
  )
}
