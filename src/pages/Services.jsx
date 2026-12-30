import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageIntro from '../components/PageIntro'
import { services } from '../data/services'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Services() {
  usePageMeta('Services', 'Explore website development, digital marketing, professional writing, digital training and global opportunities consulting.')
  return (
    <>
      <PageIntro eyebrow="What we can build together" title={<>The right solution<br /><span>for your next step.</span></>} description="From a single creative asset to a complete digital presence, every service is tailored to your goals, audience and budget." action={{ to: '/contact', label: 'Tell us about your project' }} />
      <section className="section container services-page-grid">
        {services.map((service, index) => {
          const Icon = service.icon
          return (
            <article className="service-detail-card" key={service.id}>
              <div className="detail-card-top"><span className="service-icon"><Icon size={21} /></span><span className="service-count">0{index + 1}</span></div>
              <h2>{service.title}</h2><p className="service-detail-desc">{service.description}</p>
              <h3>How I can help</h3><ul className="offering-list">{service.offerings.map((item) => <li key={item}>{item}</li>)}</ul>
              <h3 className="benefit-heading">The benefit</h3><ul className="benefit-list">{service.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul>
              <Link className="text-link" to={`/contact?service=${encodeURIComponent(service.title)}`}>Request this service <ArrowUpRight size={15} /></Link>
            </article>
          )
        })}
      </section>
      <section className="section container service-end-note"><span>Not sure where to start?</span><p>Tell me what you're working on and I'll help you find the right fit.</p><Link className="button button-secondary" to="/contact">Let's figure it out <ArrowUpRight size={15} /></Link></section>
    </>
  )
}
