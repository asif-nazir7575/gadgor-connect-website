import { useState } from 'react'
import { Menu, X, Wifi } from 'lucide-react'
import { siteData } from '../../data/siteData'
import './style.css'
const links=[['Home','#home'],['About','#about'],['Services','#services'],['Packages','#packages'],['Coverage','#coverage'],['Contact','#contact']]
export default function Navbar(){
 const [open,setOpen]=useState(false)
 return <header className="navbar"><div className="nav-inner container">
  <a className="brand" href="#home"><img
  src="/images/gadgor-connect-logo.svg"
  alt="Gadgor Connect"
/></a>
  <nav className={open?'nav-links open':'nav-links'}>{links.map(([t,h])=><a key={h} href={h} onClick={()=>setOpen(false)}>{t}</a>)}</nav>
  <a className="nav-cta" href={siteData.whatsappLink} target="_blank" rel="noreferrer">Get Connected <Wifi size={16}/></a>
  <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
 </div></header>
}
