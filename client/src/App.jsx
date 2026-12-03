import { useEffect } from 'react'
import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Packages from './sections/Packages'
import Coverage from './sections/Coverage'
import WhyChooseUs from './sections/WhyChooseUs'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import { siteData } from './data/siteData'

export default function App() {
  useEffect(() => { document.title = `${siteData.name} | Fast, dependable internet` }, [])
  return <>
    <Navbar />
    <main>
      <Hero />
      <About />
      <Services />
      <Packages />
      <Coverage />
      <WhyChooseUs />
      <Contact />
    </main>
    <Footer />
    <a className="floating-wa" href={siteData.whatsappLink} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
      <span className="wa-dot" /> WhatsApp
    </a>
  </>
}
