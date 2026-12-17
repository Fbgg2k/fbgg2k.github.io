import {useEffect,useState} from 'react'
import {Menu,X,Github,Home,Linkedin,Moon,Sun} from 'lucide-react'
import {profile} from '../data/portfolio'
import {translations,type Language} from '../data/translations'
import {TechnologyIcon} from './TechnologyIcon'

const technologyLinks=[
 {name:'React',label:'React',url:'https://react.dev/'},
 {name:'TypeScript',label:'TypeScript',url:'https://www.typescriptlang.org/'},
 {name:'Vite',label:'Vite',url:'https://vite.dev/'},
 {name:'Tailwind',label:'Tailwind CSS',url:'https://tailwindcss.com/'}
] as const

function LanguageFlag({language}:{language:Language}){
 return <svg viewBox="0 0 36 36" aria-hidden="true">
  <defs><clipPath id="language-flag-circle"><circle cx="18" cy="18" r="17"/></clipPath></defs>
  <g clipPath="url(#language-flag-circle)">
   {language==='pt-BR'?<>
    <rect width="36" height="36" fill="#009b3a"/>
    <path d="M18 5 31 18 18 31 5 18Z" fill="#ffdf00"/>
    <circle cx="18" cy="18" r="7" fill="#002776"/>
    <path d="M11 16.8c4.4-1.4 9.4-.8 14 1.5" fill="none" stroke="#fff" strokeWidth="1.1"/>
   </>:<>
    <rect width="36" height="36" fill="#fff"/>
    <path d="M0 0h36v2.77H0zM0 5.54h36v2.77H0zM0 11.08h36v2.77H0zM0 16.62h36v2.77H0zM0 22.16h36v2.77H0zM0 27.7h36v2.77H0zM0 33.24h36V36H0z" fill="#b22234"/>
    <rect width="15" height="19.4" fill="#3c3b6e"/>
    <path d="M2.4 2h1v1h-1zm4 0h1v1h-1zm4 0h1v1h-1zm-6 3h1v1h-1zm4 0h1v1h-1zm4 0h1v1h-1zm-6 3h1v1h-1zm4 0h1v1h-1zm-6 3h1v1h-1zm4 0h1v1h-1zm4 0h1v1h-1zm-6 3h1v1h-1zm4 0h1v1h-1zm-6 3h1v1h-1zm4 0h1v1h-1zm4 0h1v1h-1z" fill="#fff"/>
   </>}
  </g>
  <circle cx="18" cy="18" r="17" fill="none" stroke="currentColor" strokeOpacity=".25"/>
 </svg>
}

type NavbarProps={activeSection:string;language:Language;onToggleLanguage:()=>void}
export function Navbar({activeSection,language,onToggleLanguage}:NavbarProps){
 const [open,setOpen]=useState(false)
 const [theme,setTheme]=useState<'dark'|'light'>(()=>document.documentElement.dataset.theme==='light'?'light':'dark')
 const t=translations[language]
 const role=language==='en'?profile.translations.en.role:profile.role
 const links=[[t.nav.about,'about'],[t.nav.skills,'skills'],[t.nav.experience,'experience'],[t.nav.projects,'projects'],[t.nav.contact,'contact']]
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
 return <header className="site-header"><nav className="nav container" aria-label={t.nav.label}>
 <a className="brand" href="#home" aria-label={t.nav.home} onClick={()=>setOpen(false)}><span className="brand-mark"><Home className="brand-home" aria-hidden="true"/></span><span className="brand-copy"><strong className="brand-name"><span className="brand-name-text">Felipe Ferreira</span><span className="brand-caret" aria-hidden="true"/></strong><small>{role}</small></span></a>
 <div className={`nav-links ${open?'is-open':''}`} id="portfolio-navigation">{links.map(([label,section])=><a key={section} className={activeSection===section?'is-active':''} href={`#${section}`} aria-current={activeSection===section?'location':undefined} onClick={()=>setOpen(false)}>{label}</a>)}
 <div className="nav-social"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a></div>
 <div className="nav-tech" role="group" aria-label={t.nav.techSites}>{technologyLinks.map(technology=><a key={technology.name} href={technology.url} target="_blank" rel="noopener noreferrer" aria-label={`${technology.label} — ${t.nav.officialSite}`} title={technology.label}><TechnologyIcon name={technology.name}/></a>)}</div></div>
 <div className="nav-actions">
  <button className="theme-toggle" type="button" aria-label={theme==='dark'?t.nav.enableLightTheme:t.nav.enableDarkTheme} title={theme==='dark'?t.nav.lightTheme:t.nav.darkTheme} onClick={()=>setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?<Sun/>:<Moon/>}</button>
  <button className="language-toggle" type="button" aria-label={language==='pt-BR'?t.nav.switchToEnglish:t.nav.switchToPortuguese} title={language==='pt-BR'?t.nav.switchToEnglish:t.nav.switchToPortuguese} onClick={onToggleLanguage}><LanguageFlag language={language}/></button>
  <button className="menu-toggle" type="button" aria-label={open?t.nav.closeMenu:t.nav.openMenu} aria-expanded={open} aria-controls="portfolio-navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
 </div>
 </nav></header>
}