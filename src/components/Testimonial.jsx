import { Quote } from 'lucide-react'

export default function Testimonial({ testimonial }) {
  return (
    <article className="testimonial-card">
      <div className="testimonial-mark"><Quote size={18} /></div>
      <p className="testimonial-quote">“{testimonial.quote}”</p>
      <div className="testimonial-person">
        <div className="avatar-placeholder">{testimonial.name.charAt(0)}</div>
        <div><strong>{testimonial.name}</strong><span>{testimonial.role} · Sample testimonial</span></div>
      </div>
    </article>
  )
}
