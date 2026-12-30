import { useEffect, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, MoveUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import PortfolioCard from '../components/PortfolioCard'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import Testimonial from '../components/Testimonial'
import { projects } from '../data/portfolio'
import { services } from '../data/services'
import { testimonials } from '../data/testimonials'
import { usePageMeta } from '../hooks/usePageMeta'

const reasons = [
  ['One thoughtful partner', 'Work directly with Bol from the first conversation through to delivery.'],
  ['Made for your goals', 'No one-size-fits-all templates. Every project starts with what you need.'],
  ['Creative meets practical', 'A considered blend of technology, design and clear communication.'],
  ['Here for the next step', 'Support that can evolve as your business and ideas grow.'],
]

export default function Home() {
  usePageMeta('Digital solutions for growing ideas', 'Web development, digital marketing, professional writing, practical technology training and global opportunities consulting from Bol’s Services.')
  const [activeService, setActiveService] = useState(0)
  const [carouselPaused, setCarouselPaused] = useState(false)

  useEffect(() => {
    if (carouselPaused) return undefined

    const interval = window.setInterval(() => {
      setActiveService((current) => (current + 1) % services.length)
    }, 3500)

    return () => window.clearInterval(interval)
  }, [carouselPaused])

  const showPreviousService = () => {
    setActiveService((current) => (current - 1 + services.length) % services.length)
  }

  const showNextService = () => {
    setActiveService((current) => (current + 1) % services.length)
  }

  return (
    <>
      <Hero />
      <section className="section container intro-strip">
        <div className="intro-index">A LITTLE ABOUT US <span>01 — 04</span></div>
        <div className="intro-text"><p>Good work happens when <span>technology meets intention.</span> Bol's Services is an independent digital studio helping people and businesses turn promising ideas into experiences that connect.</p><Link className="text-link" to="/about">Get to know Bol <ArrowUpRight size={15} /></Link></div>
      </section>
      <section className="section section-border">
        <div className="container">
          <div className="section-head-row"><SectionHeading animated eyebrow="What we do" title="Digital, made more human." description="A flexible set of creative and technical services, shaped around where you want to go." /><Link className="text-link section-side-link" to="/services">All services <ArrowRight size={15} /></Link></div>
          <div
            className="service-carousel"
            aria-label="Services carousel"
            onMouseEnter={() => setCarouselPaused(true)}
            onMouseLeave={() => setCarouselPaused(false)}
            onFocus={() => setCarouselPaused(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setCarouselPaused(false)
            }}
          >
            <button className="carousel-arrow carousel-arrow-left" type="button" onClick={showPreviousService} aria-label="Previous service">‹</button>
            <div className="service-carousel-stage">
              {services.map((service, index) => {
                let offset = index - activeService
                if (offset > services.length / 2) offset -= services.length
                if (offset < -services.length / 2) offset += services.length
                const distance = Math.abs(offset)
                return (
                  <div
                    key={service.id}
                    className={`service-carousel-card ${offset === 0 ? 'active' : ''}`}
                    style={{
                      '--carousel-offset': offset,
                      '--carousel-distance': distance,
                      transform: `translateX(calc(-50% + ${offset * 82}%)) translateZ(${-distance * 90}px) rotateY(${-offset * 30}deg) scale(${distance === 0 ? 1 : 0.88})`,
                      zIndex: 10 - distance,
                      opacity: distance > 2 ? 0 : distance === 2 ? 0.35 : 1,
                      pointerEvents: distance > 1 ? 'none' : 'auto',
                    }}
                  >
                    <ServiceCard service={service} compact />
                  </div>
                )
              })}
            </div>
            <button className="carousel-arrow carousel-arrow-right" type="button" onClick={showNextService} aria-label="Next service">›</button>
            <div className="carousel-dots" aria-label="Choose a service">
              {services.map((service, index) => (
                <button key={service.id} className={index === activeService ? 'active' : ''} type="button" onClick={() => setActiveService(index)} aria-label={`Show ${service.title}`} aria-current={index === activeService ? 'true' : undefined} />
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section container">
        <div className="why-grid">
          <div className="why-intro"><SectionHeading animated eyebrow="Why Bol's Services" title={<>A good partner<br />changes <span>everything.</span></>} description="Your project deserves more than a quick handoff. It deserves care, clear communication and a partner who sees the bigger picture." /><Link className="button button-secondary" to="/contact">Let's talk about it <ArrowUpRight size={15} /></Link></div>
          <div className="reason-list">{reasons.map(([title, detail], i) => <div className="reason-item" key={title}><span className="reason-number">0{i + 1}</span><div><h3>{title}</h3><p>{detail}</p></div><Check size={17} /></div>)}</div>
        </div>
      </section>
      <section className="section section-border">
        <div className="container">
          <div className="section-head-row"><SectionHeading animated eyebrow="Selected projects" title="Ideas put into practice." description="Explore technology initiatives and frontend projects spanning software, AI and digital services." /><Link className="text-link section-side-link" to="/portfolio">Explore all projects <ArrowRight size={15} /></Link></div>
          <div className="portfolio-grid home-portfolio-grid">{projects.slice(0, 3).map((project) => <PortfolioCard key={project.id} project={project} />)}</div>
        </div>
      </section>
      <section className="section container">
        <div className="section-head-row"><SectionHeading animated eyebrow="Kind words" title="The work is personal." description="Sample testimonials shown for layout preview. Real client testimonials will replace these before launch." /><span className="sample-note">SAMPLE CONTENT</span></div>
        <div className="testimonial-grid">{testimonials.map((testimonial) => <Testimonial key={testimonial.role} testimonial={testimonial} />)}</div>
      </section>
      <section className="section container">
        <motion.div className="home-cta-panel" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }}>
          <div className="cta-decoration">B<span>.</span></div>
          <span className="eyebrow"><span className="eyebrow-dot" />Your next chapter starts here</span>
          <h2>Have an idea?<br /><span>Let's give it shape.</span></h2>
          <p>Tell us what you're working towards. We'll take it from there, together.</p>
          <Link className="button button-primary" to="/contact">Get a free consultation <MoveUpRight size={16} /></Link>
        </motion.div>
      </section>
    </>
  )
}
