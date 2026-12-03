import { motion } from 'framer-motion'
import { ArrowUpRight, MapPin, UserRound } from 'lucide-react'
import { siteData } from '../../data/siteData'
import './style.css'
export default function About(){return <section className="section about" id="about"><div className="container about-grid">
 <motion.div className="about-photo" initial={{opacity:0,x:-35}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.2}} transition={{duration:.7}}><img src="/images/ali-sikandar-gadgor.jpg" alt="Ali Sikandar Gadgor"/><div className="owner-label"><UserRound size={18}/><span><b>{siteData.owner}</b><small>Owner · Gadgor Connect</small></span></div></motion.div>
 <motion.div className="about-copy" initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.7}}><span className="section-kicker">A LOCAL CONNECTION</span><h2 className="section-title">Connecting our community, one home at a time.</h2><p className="section-copy">Gadgor Connect is your local internet service provider in Peerwana. Led by {siteData.owner}, our goal is simple: make it easier for homes, students and businesses in our area to stay connected.</p><p className="section-copy">From getting your connection set up to helping when you need support, we’re here to make your internet experience straightforward and dependable.</p><div className="about-location"><MapPin size={19}/><span>{siteData.address}</span></div><a className="text-link" href={siteData.map} target="_blank" rel="noreferrer">Find our location <ArrowUpRight size={17}/></a></motion.div>
 </div></section>}
