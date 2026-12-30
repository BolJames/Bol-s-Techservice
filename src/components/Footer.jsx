import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { business, socialLinks } from '../data/socialLinks'
import { getWhatsAppUrl } from '../utils/whatsapp'


export default function Footer() {
  const configuredSocials = socialLinks.filter((item) => item.url)
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-cta"> 

        </div>
        <div className="footer-main">
          <div className="footer-brand">
            <p>Thoughtful digital solutions for people with ideas worth sharing.</p>
            {configuredSocials.length > 0 && (
              <div className="social-links" aria-label="Social media links">
                {configuredSocials.map((item) => (
                  <a
                    key={item.name}
                    className="social-button"
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Visit Bol's Services on ${item.name}`}
                    title={item.name}
                  >
                    {item.name === 'Facebook' ? 'f' : item.name === 'LinkedIn' ? 'in' : item.name}
                  </a>
                ))}
              </div>
            )}
          </div>
          <div className="footer-column"><h3>Explore</h3><Link to="/about">About Bol</Link><Link to="/services">Services</Link><Link to="/portfolio">Selected work</Link><Link to="/pricing">Pricing</Link></div>
          <div className="footer-column"><h3>Keep learning</h3><Link to="/blog">Insights & guides</Link><Link to="/contact">Get in touch</Link></div>
          <div className="footer-column"><h3>Say hello</h3><a href={`mailto:${business.email}`}><Mail size={15} />{business.email}</a><a href={getWhatsAppUrl()} target="_blank" rel="noreferrer"><MessageCircle size={15} />WhatsApp Bol</a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Bol's Services. All rights reserved.</span><span>{business.tagline}</span></div>
      </div>
    </footer>
  )
}
