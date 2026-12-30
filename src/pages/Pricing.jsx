import { BadgeCheck } from 'lucide-react'
import PageIntro from '../components/PageIntro'
import PricingCard from '../components/PricingCard'
import { pricing } from '../data/pricing'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Pricing() {
  usePageMeta('Pricing', 'Browse estimated starting prices for websites, design, video, CV writing and social media management.')
  return (
    <>
      <PageIntro eyebrow="Clear starting points" title={<>Good work. Clear<br /><span>expectations.</span></>} description="Explore estimated starting prices for common projects. Every quote is tailored to your specific requirements." />
      <section className="section container">
        <div className="pricing-note"><BadgeCheck size={18} /><span>Prices are negotiable depending on project requirements.</span></div>
        <div className="pricing-grid">{pricing.map((plan) => <PricingCard key={plan.name} plan={plan} />)}</div>
        <p className="pricing-footnote">All figures are estimates in USD. Final scope, timelines, and pricing are confirmed together before work begins.</p>
      </section>
    </>
  )
}
