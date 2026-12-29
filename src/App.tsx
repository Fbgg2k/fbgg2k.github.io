import {useEffect,useRef,useState} from 'react'
import {motion,useInView,useReducedMotion} from 'motion/react'
import {ArrowDown,ArrowUpRight,Award,Code2,Download,Github,Linkedin,Mail,MapPin,ShoppingBag,Sparkles,GraduationCap,BriefcaseBusiness,Swords} from 'lucide-react'
import {Navbar} from './components/Navbar'
import {ScrollProgress} from './components/ScrollProgress'
import {SectionHeading} from './components/SectionHeading'
import {TechnologyCarousel} from './components/TechnologyCarousel'
import {TechnologyIcon} from './components/TechnologyIcon'
import {FelipeAIWidget} from './components/FelipeAIWidget'
import {profile,experiences,projects} from './data/portfolio'
import {translations,type Language} from './data/translations'

const footerTechnologies=[
 {name:'React',label:'React',url:'https://react.dev/'},
 {name:'TypeScript',label:'TypeScript',url:'https://www.typescriptlang.org/'},
 {name:'Vite',label:'Vite',url:'https://vite.dev/'},
 {name:'Tailwind',label:'Tailwind CSS',url:'https://tailwindcss.com/'}
] as const
const pixelRoomUrl='https://fbgg2k.github.io/pixel-room/'

function Reveal({children,delay=0}:{children:React.ReactNode;delay?:number}){
 const reduced=useReducedMotion()
 return <motion.div initial={reduced?false:{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.6,delay}}>{children}</motion.div>
}
function FooterName(){
 const nameRef=useRef<HTMLSpanElement>(null)
 const isInView=useInView(nameRef)
 return <p className="footer-signature"><span className="footer-name"><span ref={nameRef} className={`footer-name-text${isInView?' is-visible':''}`}>Felipe Ferreira</span><span className={`footer-caret${isInView?' is-visible':''}`} aria-hidden="true"/></span></p>
}
function CoffeePixelIcon({label}:{label:string}){
 return <svg className="footer-coffee-icon" viewBox="0 0 16 16" shapeRendering="crispEdges" role="img" aria-label={label}>
  <rect x="4" y="2" width="2" height="2" fill="#48dfd0"/><rect x="9" y="1" width="2" height="2" fill="#48dfd0"/><rect x="7" y="4" width="2" height="2" fill="#48dfd0"/>
  <rect x="3" y="6" width="9" height="2" fill="#48dfd0"/><rect x="4" y="8" width="8" height="2" fill="#e5edf8"/><rect x="5" y="10" width="6" height="1" fill="#e5edf8"/><rect x="6" y="11" width="4" height="1" fill="#b9c6dc"/>
  <rect x="12" y="7" width="2" height="2" fill="#9277ff"/><rect x="13" y="9" width="1" height="2" fill="#9277ff"/><rect x="12" y="11" width="2" height="1" fill="#9277ff"/>
  <rect x="5" y="13" width="7" height="1" fill="#9277ff"/><rect x="4" y="14" width="9" height="1" fill="#48dfd0"/>
 </svg>
}
export default function App(){
 const [active,setActive]=useState('home')
 const [language,setLanguage]=useState<Language>(()=>localStorage.getItem('portfolio-language')==='en'?'en':'pt-BR')
 const [projectFilter,setProjectFilter]=useState('all')
 const t=translations[language]
 const profileText=language==='en'?profile.translations.en:profile
 const projectCategories=[{id:'all',label:t.projects.all},...projects.filter((project,index)=>projects.findIndex(item=>item.category===project.category)===index).map(project=>({id:project.category,label:language==='en'?project.translations.en.category:project.category}))]
 const filteredProjects=projectFilter==='all'?projects:projects.filter(project=>project.category===projectFilter)
 useEffect(()=>{
  localStorage.setItem('portfolio-language',language)
  document.documentElement.lang=language
  document.title=t.pageTitle
  document.querySelector('meta[name="description"]')?.setAttribute('content',t.pageDescription)
 },[language,t.pageDescription,t.pageTitle])
 useEffect(()=>{const nodes=document.querySelectorAll<HTMLElement>('main section[id]')
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)setActive(e.target.id)}),{rootMargin:'-35% 0px -55% 0px'})
 nodes.forEach(n=>observer.observe(n));return()=>observer.disconnect()},[])
 return <>
 <ScrollProgress/><Navbar activeSection={active} language={language} onToggleLanguage={()=>setLanguage(language==='pt-BR'?'en':'pt-BR')}/><main>
 <section className="hero section-shell" id="home"><div className="hero-grid container"><div className="hero-copy">
 <div className="availability"><i/> {t.hero.availability}</div><p className="hero-kicker">{t.hero.greeting}</p>
 <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.7}}>Felipe <span>Ferreira</span></motion.h1>
 <motion.h2 initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.25}}>{profileText.role}<b className="cursor">_</b></motion.h2>
 <p className="hero-description">{profileText.headline} {t.hero.description}</p>
 <div className="hero-actions"><a className="button primary" href={`${import.meta.env.BASE_URL}assets/documents/9ce5321-0eb6-48aa-827a-17Te493.pdf`} target="_blank" rel="noreferrer">{t.hero.resume} <Download size={17}/></a></div>
 <div className="hero-location"><MapPin size={15}/> {t.hero.country} <span>•</span> {t.hero.nextStep}</div></div>
 <motion.div className="hero-visual" initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1}} transition={{duration:.8,delay:.2}}>
 <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="glow"/>
 <svg className="hero-network" viewBox="0 0 420 340" fill="none" aria-hidden="true"><path d="m31 180 68-96 85 48 93-72 105 85M99 84l20 166 65-118 93 98 105-85M119 250l115-20 43 40"/><g><circle cx="31" cy="180" r="4"/><circle cx="99" cy="84" r="4"/><circle cx="119" cy="250" r="4"/><circle cx="184" cy="132" r="4"/><circle cx="277" cy="60" r="4"/><circle cx="277" cy="258" r="4"/><circle cx="382" cy="145" r="4"/></g></svg>
 <div className="portrait"><img src={`${import.meta.env.BASE_URL}images/felipe-ferreira.jpg`} alt="Felipe Ferreira" width="768" height="961"/></div>
 <div className="float-chip code-chip"><Code2 size={16}/> &lt;code /&gt;</div><div className="float-chip spark-chip"><Sparkles size={16}/> {t.hero.creativity}</div>
 <div className="visual-caption"><i/> {t.hero.visualCaption}</div></motion.div></div>
 <a className="scroll-cue" href="#about">{t.hero.scrollCue} <ArrowDown size={15}/></a></section>
 <section className="section-shell" id="about"><div className="container"><Reveal><SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} description={t.about.description}/></Reveal>
 <div className="about-grid"><Reveal><article className="glass-card about-card"><span className="feature-icon"><Sparkles/></span><h3>{t.about.cardTitle}</h3><p>{profileText.summary} {t.about.summarySuffix}</p><p>{t.about.currentFocus}</p></article></Reveal>
 <Reveal delay={.12}><div className="facts"><div className="fact"><GraduationCap/><div><b>{t.about.education}</b><span>{t.about.educationValue}</span></div></div><div className="fact"><BriefcaseBusiness/><div><b>{t.about.professionalFocus}</b><span>{t.about.professionalFocusValue}</span></div></div><div className="fact"><Code2/><div><b>{t.about.interests}</b><span>{t.about.interestsValue}</span></div></div></div></Reveal></div></div></section>
 <section className="section-shell tinted" id="skills"><div className="container"><Reveal><SectionHeading eyebrow={t.skills.eyebrow} title={t.skills.title} description={t.skills.description}/></Reveal>
 <TechnologyCarousel language={language}/></div></section>
 <section className="section-shell" id="experience"><div className="container"><Reveal><SectionHeading eyebrow={t.experience.eyebrow} title={t.experience.title} description={t.experience.description}/></Reveal>
 <div className="timeline">{experiences.map((item,i)=>{const TimelineIcon=item.kind==='work'?BriefcaseBusiness:item.kind==='education'?GraduationCap:Award;const content=language==='en'?item.translations.en:item;return <Reveal key={item.kind} delay={i*.08}><article className="timeline-item"><span className="timeline-dot"><TimelineIcon size={16}/></span><small>{content.period}</small><div className="timeline-card"><h3>{content.title}</h3><p>{content.description}</p></div></article></Reveal>})}</div></div></section>
 <section className="section-shell tinted" id="projects"><div className="container"><Reveal><SectionHeading eyebrow={t.projects.eyebrow} title={t.projects.title} description={t.projects.description}/></Reveal>
 <div className="project-filters" role="group" aria-label={t.projects.filterLabel}>{projectCategories.map(({id,label})=><button key={id} type="button" className={projectFilter===id?'active':''} aria-pressed={projectFilter===id} onClick={()=>setProjectFilter(id)}>{label}</button>)}</div>
 <div className="projects-grid">{filteredProjects.map((p,i)=>{
  const projectNumber=String(projects.indexOf(p)+1).padStart(2,'0')
  const ProjectIcon=p.visual==='commerce'?ShoppingBag:p.visual==='battle'?Swords:Sparkles
  const content=language==='en'?p.translations.en:p
  return <Reveal key={p.name} delay={i*.09}><motion.article className="project-card" whileHover={{y:-5}}>
   <div className={`project-art project-art--${p.visual}`} aria-hidden="true">
    <div className="project-art-orbit"/>
    <div className="project-art-header"><span>{t.projects.projectLabel} / {projectNumber}</span><span className="project-art-category">{content.category}</span></div>
    <div className="project-art-preview"><span className="project-art-icon"><ProjectIcon size={23}/></span><span className="project-art-copy"><small>{t.projects.featured}</small><b>{content.previewTitle}</b></span><ArrowUpRight className="project-art-arrow" size={18}/></div>
    <span className="project-art-caption">{p.stack.slice(0,3).join(' · ')}</span>
   </div>
   <div className="project-body">
    <h3>{content.name}</h3>
    <p>{content.description}</p>
    <div className="tags">{p.stack.map(t=><span className="tech-tag" key={t}><TechnologyIcon name={t}/>{t}</span>)}</div>
    <a href={p.href} target="_blank" rel="noreferrer"><span>{t.projects.repository}</span><ArrowUpRight size={17}/></a>
   </div>
  </motion.article></Reveal>
 })}</div></div></section>
 <section className="section-shell" id="contact"><div className="container"><Reveal><div className="contact-panel"><span className="eyebrow">{t.contact.eyebrow}</span><h2>{t.contact.title} <em>{t.contact.emphasizedTitle}</em></h2><p>{t.contact.description}</p><div className="contact-actions"><a className="button primary contact-icon-button" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`} target="_blank" rel="noopener noreferrer" aria-label="Gmail"><Mail size={20}/></a><a className="button ghost contact-icon-button" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20}/></a><a className="button ghost contact-icon-button" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20}/></a></div></div></Reveal></div></section>
 </main><footer className="site-footer"><div className="footer container"><FooterName/><div className="footer-tech" role="group" aria-label={t.footer.techStack}><span className="footer-tech-label">{t.footer.builtWith}</span>{footerTechnologies.map(technology=><a className="footer-tech-item" key={technology.name} href={technology.url} target="_blank" rel="noopener noreferrer" aria-label={`${technology.label} — ${t.footer.officialSite}`}><TechnologyIcon name={technology.name} className="footer-tech-icon"/></a>)}<a className="footer-tech-item footer-coffee-link" href={pixelRoomUrl} target="_blank" rel="noopener noreferrer" aria-label={`${t.footer.coffee} — Felipe's Pixel Room`} title={`${t.footer.coffee} — Felipe's Pixel Room`}><CoffeePixelIcon label={t.footer.coffee}/></a></div></div></footer><FelipeAIWidget language={language}/></>
}