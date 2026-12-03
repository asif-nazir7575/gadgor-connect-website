
import { motion } from 'framer-motion'
import { MapPin, LocateFixed, ArrowUpRight } from 'lucide-react'
import { siteData } from '../../data/siteData'
import './style.css'

const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d2105.149981838325!2d73.2142853!3d31.7437345!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3922113e98312b3d%3A0x55c9fd587962b299!2sGADGOR%20CONNECT!5e1!3m2!1sen!2s!4v1796323239986!5m2!1sen!2s"

const googleMapsLink = "https://maps.app.goo.gl/A7WHSPYnoxzpuYjo8"

export default function Coverage() {
  return (
    <section className="section coverage" id="coverage">
      <div className="container coverage-grid">

        <motion.div
          className="coverage-copy"
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-kicker">OUR SERVICE AREA</span>

          <h2 className="section-title">
            Local internet for our neighbourhood.
          </h2>

          <p className="section-copy">
            Gadgor Connect currently serves Peerwana and surrounding
            villages, with an approximate coverage radius of 5–10 km.
            Actual availability depends on your exact location and
            network coverage.
          </p>

          <div className="coverage-address">
            <MapPin size={21} />
            <div>
              <b>Gadgor Connect</b>
              <span>{siteData.address}</span>
            </div>
          </div>

          <a
            className="btn"
            href={googleMapsLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open Google Maps <ArrowUpRight size={17} />
          </a>

          <div className="coverage-hint">
            <LocateFixed size={16} />
            <span>
              Contact us to confirm availability at your exact address.
            </span>
          </div>
        </motion.div>

        <motion.div
          className="coverage-map"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <iframe
            title="Gadgor Connect location on Google Maps"
            src={mapEmbedUrl}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />

          <div className="map-caption">
            <MapPin size={15} />
            Gadgor Connect · Peerwana
          </div>
        </motion.div>

      </div>
    </section>
  )
}
