import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, ArrowRight, Wifi, Tv, Info } from 'lucide-react'
import { packages } from '../../data/packages'
import { siteData } from '../../data/siteData'
import './style.css'

const money = value => `Rs. ${value.toLocaleString('en-PK')}`

function PackageCard({ plan, index }) {
  const message = `Assalam-o-Alaikum, I am interested in the ${plan.name}. Please confirm the current price, availability and details.`
  const enquiryLink = `https://wa.me/${siteData.whatsapp}?text=${encodeURIComponent(message)}`
  return (
    <motion.article className={`package-card ${plan.id === 'family-connect' ? 'featured' : ''}`} key={plan.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .06 }}>
      <span className="package-tag">{plan.tag}</span>
      <h3>{plan.name}</h3>
      <p className="package-description">{plan.description}</p>
      <div className="package-price"><strong>{money(plan.price)}</strong><span>{plan.period}</span></div>
      <div className="package-speed">{plan.speed}</div>
      <ul>
        <li><Check size={16} /> Availability confirmation</li>
        <li><Check size={16} /> Details before purchase</li>
        <li><Check size={16} /> Local customer support</li>
      </ul>
      <a className="package-btn" href={enquiryLink} target="_blank" rel="noreferrer">Ask on WhatsApp <ArrowRight size={16} /></a>
    </motion.article>
  )
}

export default function Packages() {
  const [category, setCategory] = useState('internet')
  const visiblePackages = packages.filter(plan => plan.category === category)
  return (
    <section className="section packages" id="packages">
      <div className="container">
        <div className="section-heading">
          <span className="section-kicker">OUR PACKAGES</span>
          <h2 className="section-title">Choose what you need.</h2>
          <p className="section-copy">Explore sample internet and entertainment subscription prices. Contact us to confirm current rates and availability.</p>
        </div>
        <div className="package-tabs" role="tablist" aria-label="Package categories">
          <button type="button" className={category === 'internet' ? 'active' : ''} onClick={() => setCategory('internet')}><Wifi size={17} /> Internet Packages</button>
          <button type="button" className={category === 'subscription' ? 'active' : ''} onClick={() => setCategory('subscription')}><Tv size={17} /> Streaming Subscriptions</button>
        </div>
        <div className="package-grid">
          {visiblePackages.map((plan, index) => <PackageCard key={plan.id} plan={plan} index={index} />)}
        </div>
        <p className="package-note"><Info size={15} /> Demo prices only — these are illustrative sample amounts, not confirmed Gadgor Connect rates. Final price, plan, speed, subscription type and availability must be confirmed directly with Gadgor Connect before payment.</p>
      </div>
    </section>
  )
}
