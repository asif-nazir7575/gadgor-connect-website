import { motion } from 'framer-motion'
import { ArrowRight, Play, Wifi, Signal, ShieldCheck, Zap } from 'lucide-react'
import { siteData } from '../../data/siteData'
import './style.css'
export default function Hero(){return <section className="hero" id="home"><div className="hero-glow glow-one"/><div className="hero-glow glow-two"/><div className="container hero-grid">
 <motion.div className="hero-copy" initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:.8}}>
  <div className="eyebrow"><span className="live-dot"/> YOUR LOCAL INTERNET CONNECTION</div>
  <h1>Good internet.<br/><em>Better possibilities.</em></h1>
  <p>Stay close to what matters with dependable internet connectivity from Gadgor Connect — serving Peerwana and nearby communities.</p>
  <div className="hero-actions"><a className="btn" href="#contact">Get Connected <ArrowRight size={18}/></a><a className="watch-link" href="#services"><span><Play size={14} fill="currentColor"/></span> Explore services</a></div>
  <div className="hero-proof"><div className="proof-icon"><ShieldCheck/></div><div><b>Local support you can reach</b><small>Friendly assistance from your local provider</small></div></div>
 </motion.div>
 <motion.div className="hero-visual" initial={{opacity:0,scale:.92}} animate={{opacity:1,scale:1}} transition={{duration:.9,delay:.15}}>
  <div className="hero-orbit orbit-a"/><div className="hero-orbit orbit-b"/>
  <div className="photo-frame"><video
  className="hero-video"
  autoPlay
  muted
  loop
  playsInline
  preload="metadata"
>
  <source
    src="/videos/gadgor-connect-video.mp4"
    type="video/mp4"
  />
  Your browser does not support the video tag.
</video></div>
  <div className="signal-card"><span className="signal-bars"><i/><i/><i/><i/></span><div><b>Stay connected</b><small>Peerwana & nearby areas</small></div></div>
  <div className="wifi-bubble"><Wifi size={28}/></div><div className="speed-bubble"><Zap size={17}/><span>Reliable<br/>connection</span></div>
 </motion.div>
 </div><div className="hero-bottom container"><span>LOCAL INTERNET PROVIDER</span><i/><span>PEERWANA · FAISALABAD</span><i/><span>HERE TO KEEP YOU CONNECTED</span></div></section>}
