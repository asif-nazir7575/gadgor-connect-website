import { motion } from 'framer-motion'
import {
  Wifi, Router, Wrench, Headset, Laptop, RadioTower,
  Tv, Film, PlayCircle, ShieldCheck
} from 'lucide-react'
import './style.css'

const items = [
  [Wifi, 'Internet Connectivity', 'Reliable internet options for homes and local businesses in our service area.', 'internet'],
  [Router, 'Wi-Fi & Router Setup', 'Router configuration and help connecting your phones, laptops and smart devices.', 'internet'],
  [RadioTower, 'Connection Installation', 'Local installation support to help you get your connection started.', 'internet'],
  [Wrench, 'Technical Assistance', 'Help with common connectivity, router and setup issues.', 'internet'],
  [Tv, 'IPTV Subscriptions', 'Ask about available IPTV plans for live channels and entertainment.', 'streaming'],
  [Film, 'Netflix Subscriptions', 'Authorized Netflix subscription options for your entertainment needs.', 'streaming'],
  [PlayCircle, 'Amazon Prime Video', 'Ask about authorized Prime Video subscription options.', 'streaming'],
  [Laptop, 'Home & Work Use', 'Connectivity for online learning, browsing, entertainment and remote work.', 'internet'],
  [Headset, 'Local Customer Support', 'Get in touch with a local contact for package information and assistance.', 'internet'],
  [ShieldCheck, 'Authorized Subscriptions', 'Subscription services are offered through authorized access and availability confirmation.', 'streaming']
]

export default function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-heading">
          <span className="section-kicker">WHAT WE OFFER</span>
          <h2 className="section-title">Connectivity and entertainment, together.</h2>
          <p className="section-copy">From local internet support to entertainment subscriptions, Gadgor Connect helps keep you connected.</p>
        </div>
        <div className="service-group-label"><span>INTERNET & SUPPORT</span></div>
        <div className="service-grid">
          {items.filter(item => item[3] === 'internet').map(([Icon, title, desc], i) => (
            <motion.article className="service-card" key={title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .06, duration: .5 }} whileHover={{ y: -7 }}>
              <div className="service-icon"><Icon size={24} /></div>
              <h3>{title}</h3><p>{desc}</p><span className="service-number">{String(i + 1).padStart(2, '0')}</span>
            </motion.article>
          ))}
        </div>
        <div className="service-group-label streaming-label"><span>STREAMING & SUBSCRIPTIONS</span></div>
        <div className="service-grid streaming-grid">
          {items.filter(item => item[3] === 'streaming').map(([Icon, title, desc], i) => (
            <motion.article className="service-card subscription-card" key={title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .06, duration: .5 }} whileHover={{ y: -7 }}>
              <div className="service-icon"><Icon size={24} /></div>
              <h3>{title}</h3><p>{desc}</p><span className="service-number">{String(i + 1).padStart(2, '0')}</span>
            </motion.article>
          ))}
        </div>
        <p className="services-disclaimer">Subscription availability, plan type and eligibility are confirmed before purchase. Brand names belong to their respective owners.</p>
      </div>
    </section>
  )
}
