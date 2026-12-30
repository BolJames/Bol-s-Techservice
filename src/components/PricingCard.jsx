import { Check, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function PricingCard({ plan }) {
  return (
    <article className={`pricing-card ${plan.featured ? 'pricing-featured' : ''}`}>
      {plan.featured && <span className="popular-label">Most popular</span>}
      <div className="pricing-card-heading"><h3>{plan.name}</h3><p>{plan.description}</p></div>
      <div className="price"><span className="currency">$</span>{plan.price}<small>{plan.suffix || ' starting'}</small></div>
      <Link className={`button ${plan.featured ? 'button-primary' : 'button-secondary'} button-full`} to={`/contact?service=${encodeURIComponent(plan.name)}`}>
        Request a quote <ArrowUpRight size={15} />
      </Link>
      <div className="feature-divider" />
      <span className="included-label">What's included</span>
      <ul>{plan.features.map((feature) => <li key={feature}><Check size={15} />{feature}</li>)}</ul>
    </article>
  )
}
