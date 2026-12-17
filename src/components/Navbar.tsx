import {useState} from 'react'
import {Menu,X,Github,Linkedin} from 'lucide-react'
import {profile} from '../data/portfolio'
const links=[['Sobre','#about'],['Tecnologias','#skills'],['Experiência','#experience'],['Projetos','#projects'],['Contato','#contact']]
export function Navbar(){
 const [open,setOpen]=useState(false)
 return <header className="site-header"><nav className="nav container" aria-label="Navegação principal">
 <a className="brand" href="#home" onClick={()=>setOpen(false)}>FF<span>.</span></a>
 <button className="menu-toggle" aria-label={open?'Fechar menu':'Abrir menu'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
 <div className={`nav-links ${open?'is-open':''}`}>{links.map(([label,href])=><a key={href} href={href} onClick={()=>setOpen(false)}>{label}</a>)}
 <div className="nav-social"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a></div></div>
 </nav></header>
}