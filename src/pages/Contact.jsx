import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import PageIntro from '../components/PageIntro'
import { business, socialLinks } from '../data/socialLinks'
import { openWhatsApp } from '../utils/whatsapp'
import { usePageMeta } from '../hooks/usePageMeta'

const budgetOptions = ['Under $100', '$100 – $500', '$500 – $1,000', '$1,000 – $5,000', '$5,000+', 'Not sure yet']

export default function Contact() {
  const [searchParams] = useSearchParams()
  const [sent, setSent] = useState(false)
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm()

  useEffect(() => {
    const service = searchParams.get('service')
    if (service) setValue('service', service)
  }, [searchParams, setValue])
  usePageMeta('Contact', 'Tell Bol about your project, ask a question or request a free consultation.')

  const onSubmit = (data) => {
    setSent(false)
    openWhatsApp(data)
    setSent(true)
  }

  const configuredSocials = socialLinks.filter((social) => social.url)
  return (
    <>
      <PageIntro eyebrow="Let's create something good" title={<>Tell me what you're<br /><span>working on.</span></>} description="Have a project in mind, a question, or just want to explore an idea? I'd love to hear from you." />
      <section className="section container contact-layout">
        <div className="contact-info">
          <span className="eyebrow"><span className="eyebrow-dot" />Get in touch</span>
          <h2>One conversation<br />can start <span>something great.</span></h2>
          <p>Share a little about your project. I'll get back to you as soon as I can.</p>
          <a className="contact-detail" href={`mailto:${business.email}`}><span><Mail size={18} /></span><div><small>EMAIL</small><strong>{business.email}</strong></div><ArrowUpRight size={16} /></a>
          <a className="contact-detail" href={`tel:${business.phone.replace(/\s/g, '')}`}><span><Phone size={18} /></span><div><small>PHONE</small><strong>{business.phone}</strong></div><ArrowUpRight size={16} /></a>
          {business.location && <div className="contact-detail"><span><MapPin size={18} /></span><div><small>LOCATION</small><strong>{business.location}</strong></div></div>}
          {configuredSocials.length > 0 && <div className="contact-socials">{configuredSocials.map((social) => <a href={social.url} key={social.name} target="_blank" rel="noreferrer">{social.name}</a>)}</div>}
          <div className="contact-hours"><span className="eyebrow-dot" /> Usually replies within 1–2 business days</div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="form-heading"><span className="eyebrow"><span className="eyebrow-dot" />Project enquiry</span><h2>Let's start with the basics.</h2><p>Fields marked <span aria-hidden="true">*</span> are required.</p></div>
          <div className="form-row">
            <label>Full name <span>*</span><input type="text" autoComplete="name" placeholder="Your name" aria-invalid={Boolean(errors.name)} {...register('name', { required: 'Please enter your name.' })} />{errors.name && <small className="field-error">{errors.name.message}</small>}</label>
            <label>Email address <span>*</span><input type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={Boolean(errors.email)} {...register('email', { required: 'Please enter your email.', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Please enter a valid email address.' } })} />{errors.email && <small className="field-error">{errors.email.message}</small>}</label>
          </div>
          <div className="form-row">
            <label>Phone number <small>(optional)</small><input type="tel" autoComplete="tel" placeholder="+91 00000 00000" {...register('phone')} /></label>
            <label>Service required <span>*</span><select defaultValue="" aria-invalid={Boolean(errors.service)} {...register('service', { required: 'Please choose a service.' })}><option value="" disabled>Select a service</option>{['Website Development', 'Basic Website', 'Business Website', 'Full-Stack Website', 'Website Maintenance', 'Digital Marketing', 'Social Media Management', 'Graphic Design', 'Flyer Design', 'CV & Professional Writing', 'CV Writing', 'Digital Education & Training', 'Global Opportunities Consultant', 'Other'].map((option) => <option key={option} value={option}>{option}</option>)}</select>{errors.service && <small className="field-error">{errors.service.message}</small>}</label>
          </div>
          <label>Project budget <small>(optional)</small><select defaultValue="" {...register('budget')}><option value="">Choose a range</option>{budgetOptions.map((option) => <option key={option}>{option}</option>)}</select></label>
          <label>Tell me about your project <span>*</span><textarea rows="5" placeholder="What are you hoping to create? A few details are a great place to start." aria-invalid={Boolean(errors.description)} {...register('description', { required: 'Please share a few details about your project.', minLength: { value: 15, message: 'Please add a little more detail (at least 15 characters).' } })} />{errors.description && <small className="field-error">{errors.description.message}</small>}</label>
          {sent && <p className="form-success" role="status">WhatsApp should open with your enquiry details ready to send. Review the message and tap Send in WhatsApp.</p>}
          <button className="button button-primary button-full" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Preparing your enquiry…' : 'Send enquiry via WhatsApp'} <ArrowUpRight size={16} /></button>
          <p className="form-privacy">Your details are only used to respond to this enquiry.</p>
        </form>
      </section>
    </>
  )
}
