import {useEffect,useState} from 'react'
import {Menu,X,Github,Linkedin,Moon,Sun} from 'lucide-react'
import {profile} from '../data/portfolio'
const links=[['Sobre','about'],['Tecnologias','skills'],['Experiência','experience'],['Projetos','projects'],['Contato','contact']]
type NavbarProps={activeSection:string}
export function Navbar({activeSection}:NavbarProps){
 const [open,setOpen]=useState(false)
 const [theme,setTheme]=useState<'dark'|'light'>(()=>document.documentElement.dataset.theme==='light'?'light':'dark')
 useEffect(()=>{
  document.documentElement.dataset.theme=theme
  localStorage.setItem('portfolio-theme',theme)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='light'?'#f4f7fc':'#090d18')
 },[theme])
 useEffect(()=>{
  function closeOnEscape(event:KeyboardEvent){if(event.key==='Escape')setOpen(false)}
  window.addEventListener('keydown',closeOnEscape)
  return()=>window.removeEventListener('keydown',closeOnEscape)
 },[])
 return <header className="site-header"><nav className="nav container" aria-label="Navegação principal">
 <a className="brand" href="#home" aria-label="Felipe Ferreira — início" onClick={()=>setOpen(false)}><span className="brand-mark">FF<span>.</span></span><span className="brand-copy"><strong>Felipe Ferreira</strong><small>{profile.role}</small></span></a>
 <div className={`nav-links ${open?'is-open':''}`} id="portfolio-navigation">{links.map(([label,section])=><a key={section} className={activeSection===section?'is-active':''} href={`#${section}`} aria-current={activeSection===section?'location':undefined} onClick={()=>setOpen(false)}>{label}</a>)}
 <div className="nav-social"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a></div></div>
 <div className="nav-actions">
  <button className="theme-toggle" type="button" aria-label={theme==='dark'?'Ativar tema claro':'Ativar tema escuro'} title={theme==='dark'?'Tema claro':'Tema escuro'} onClick={()=>setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?<Sun/>:<Moon/>}</button>
  <button className="menu-toggle" type="button" aria-label={open?'Fechar menu':'Abrir menu'} aria-expanded={open} aria-controls="portfolio-navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
 </div>
 </nav></header>
}