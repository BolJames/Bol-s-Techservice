import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ServiceCard({ service, compact = false }) {
  const Icon = service.icon
  return (
    <article className={`service-card ${compact ? 'service-card-compact' : ''}`}>
      <div className="service-icon"><Icon size={21} strokeWidth={1.7} /></div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <ul className="service-benefits">
        {service.benefits.slice(0, compact ? 2 : 3).map((benefit) => <li key={benefit}>{benefit}</li>)}
      </ul>
      <Link className="text-link" to={`/contact?service=${encodeURIComponent(service.title)}`}>
        Request this service <ArrowUpRight size={15} />
      </Link>
    </article>
  )
}
