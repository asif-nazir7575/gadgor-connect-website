import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, MessageCircle, Send, Instagram } from 'lucide-react'
import { siteData } from '../../data/siteData'
import './style.css'
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000'
export default function Contact() {
    const [form, setForm] = useState({ name: '', phone: '', area: '', message: '' })
    const [busy, setBusy] = useState(false), [error, setError] = useState('')
    const update = e => setForm({ ...form, [e.target.name]: e.target.value })
    async function submit(e) {
        e.preventDefault(); setBusy(true); setError(''); try {
            const res = await fetch(`${API}/api/inquiries/whatsapp`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
            const data = await res.json(); if (!res.ok) throw new Error(data.message || 'Please check your details and try again.')
            window.open(data.whatsappUrl, '_blank', 'noopener,noreferrer')
        } catch (err) { setError(err.message || 'Could not connect. Please use the WhatsApp button.') } finally { setBusy(false) }
    }
    return <section className="section contact" id="contact"><div className="container contact-wrap"><motion.div className="contact-info" initial={{ opacity: 0, x: -25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}><span className="section-kicker">LET’S GET YOU CONNECTED</span><h2 className="section-title">Have a question?<br />We’re one message away.</h2><p className="section-copy">Ask about packages, check coverage in your village, or request a new connection. Send us your details and continue in WhatsApp.</p><div className="contact-list"><a href="tel:03495297081"><Phone /><span><small>Call us</small><b>0349 5297081</b></span></a><a href="mailto:gadgorconnect@gmail.com"><Mail /><span><small>Email</small><b>gadgorconnect@gmail.com</b></span></a><a href={siteData.map} target="_blank" rel="noreferrer"><MapPin /><span><small>Visit / find us</small><b>43 JB Peerwana, Faisalabad</b></span></a><a href={siteData.instagram} target="_blank" rel="noreferrer"><Instagram /><span><small>Instagram</small><b>@gadgorconnect.pk</b></span></a></div></motion.div>
        <motion.form className="inquiry-form" onSubmit={submit} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}><div className="form-heading"><div className="form-icon"><MessageCircle /></div><div><h3>Send an inquiry</h3><p>We’ll open WhatsApp with your message.</p></div></div><label>Your name<input name="name" value={form.name} onChange={update} placeholder="Enter your name" required maxLength="70" /></label><label>Phone number<input name="phone" value={form.phone} onChange={update} placeholder="03XX XXXXXXX" required maxLength="25" /></label><label>Your village / area<input name="area" value={form.area} onChange={update} placeholder="Where do you need internet?" required maxLength="100" /></label><label>How can we help?<textarea name="message" value={form.message} onChange={update} placeholder="I want to know about internet packages..." rows="4" maxLength="1000" /></label>{error && <p className="form-error">{error}</p>}<button className="btn form-submit" type="submit" disabled={busy}>{busy ? 'Preparing WhatsApp...' : 'Continue to WhatsApp'} <Send size={17} /></button><small className="form-privacy">Your inquiry is not stored on a website database. You choose whether to send it in WhatsApp.</small></motion.form>
    </div></section>
}
