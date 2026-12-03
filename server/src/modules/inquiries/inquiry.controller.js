import { env } from '../../config/env.js'

export function createWhatsAppInquiry(req, res) {
  const { name, phone, area, message = '' } = req.body || {}
  if (![name, phone, area].every(v => typeof v === 'string' && v.trim())) {
    return res.status(400).json({ message: 'Name, phone number and area are required.' })
  }
  if (name.length > 70 || phone.length > 25 || area.length > 100 || message.length > 1000) {
    return res.status(400).json({ message: 'One or more fields are too long.' })
  }
  const text = [
    'Assalam-o-Alaikum, Gadgor Connect!',
    '',
    'I would like to inquire about an internet connection.',
    `Name: ${name.trim()}`,
    `Phone: ${phone.trim()}`,
    `Village / Area: ${area.trim()}`,
    `Message: ${message.trim() || 'Please share available packages and coverage details.'}`
  ].join('\n')
  const whatsappUrl = `https://wa.me/${env.whatsappNumber}?text=${encodeURIComponent(text)}`
  return res.status(200).json({ whatsappUrl, message: 'WhatsApp inquiry prepared.' })
}
