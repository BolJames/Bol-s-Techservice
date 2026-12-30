import { business } from '../data/socialLinks'

export function getWhatsAppUrl({ name = '', email = '', phone = '', service = '', budget = '', description = '' } = {}) {
  const lines = [
    'New project enquiry from the website',
    `Name: ${name || 'Not provided'}`,
    `Email: ${email || 'Not provided'}`,
    `Phone: ${phone || 'Not provided'}`,
    `Service: ${service || 'Not specified'}`,
    `Budget: ${budget || 'Not specified'}`,
    `Project details: ${description || 'Not provided'}`,
  ].filter(Boolean)

  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`
}

export function openWhatsApp(details) {
  window.open(getWhatsAppUrl(details), '_blank', 'noopener,noreferrer')
}
