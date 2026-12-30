import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function PageIntro({ eyebrow, title, description, action }) {
  return (
    <section className="page-intro container">
      <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
      {action && <Link className="button button-primary" to={action.to}>{action.label}<ArrowRight size={16} /></Link>}
    </section>
  )
}
