import { MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '../utils/whatsapp'

export default function WhatsAppButton() {
  return (
    <a className="whatsapp-float" href={getWhatsAppUrl()} target="_blank" rel="noreferrer" aria-label="Chat with Bol on WhatsApp">
      <MessageCircle size={21} />
      <span>Let's talk</span>
    </a>
  )
}
