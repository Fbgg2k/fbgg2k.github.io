import {useEffect,useState} from 'react'
import {motion,useReducedMotion} from 'motion/react'
import {ArrowDown,ArrowUpRight,Award,Check,Code2,Copy,Download,Github,Linkedin,Mail,MapPin,ShoppingBag,Sparkles,GraduationCap,BriefcaseBusiness,Swords} from 'lucide-react'
import {Navbar} from './components/Navbar'
import {ScrollProgress} from './components/ScrollProgress'
import {SectionHeading} from './components/SectionHeading'
import {TechnologyIcon} from './components/TechnologyIcon'
import {profile,technologies,experiences,projects} from './data/portfolio'

function Reveal({children,delay=0}:{children:React.ReactNode;delay?:number}){
 const reduced=useReducedMotion()
 return <motion.div initial={reduced?false:{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.6,delay}}>{children}</motion.div>
}
export default function App(){
 const [active,setActive]=useState('home')
 const [projectFilter,setProjectFilter]=useState('Todos')
 const [emailCopied,setEmailCopied]=useState(false)
 const projectCategories=['Todos',...Array.from(new Set(projects.map(project=>project.category)))]
 const filteredProjects=projectFilter==='Todos'?projects:projects.filter(project=>project.category===projectFilter)
 async function copyEmail(){
  try{
   await navigator.clipboard.writeText(profile.email)
  }catch{
   const input=document.createElement('textarea')
   input.value=profile.email
   input.style.position='fixed'
   input.style.opacity='0'
   document.body.appendChild(input)
   input.select()
   document.execCommand('copy')
   input.remove()
  }
  setEmailCopied(true)
  window.setTimeout(()=>setEmailCopied(false),2200)
 }
 useEffect(()=>{const nodes=document.querySelectorAll<HTMLElement>('main section[id]')
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)setActive(e.target.id)}),{rootMargin:'-35% 0px -55% 0px'})
 nodes.forEach(n=>observer.observe(n));return()=>observer.disconnect()},[])
 return <>
 <ScrollProgress/><Navbar activeSection={active}/><main>
 <section className="hero section-shell" id="home"><div className="hero-grid container"><div className="hero-copy">
 <div className="availability"><i/> Disponível para oportunidades</div><p className="hero-kicker">Olá, eu sou</p>
 <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.7}}>Felipe <span>Ferreira</span></motion.h1>
 <motion.h2 initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.25}}>{profile.role}<b className="cursor">_</b></motion.h2>
 <p className="hero-description">{profile.headline} Exploro tecnologia, design e código para criar soluções úteis e experiências intuitivas.</p>
 <div className="hero-actions"><a className="button primary" href="#projects">Ver projetos <ArrowUpRight size={17}/></a><a className="button ghost" href="#contact">Vamos conversar <Mail size={17}/></a><a className="button ghost" href={`${import.meta.env.BASE_URL}assets/documents/felipe-ferreira-cv.pdf`} target="_blank" rel="noreferrer">Currículo <Download size={17}/></a></div>
 <div className="hero-location"><MapPin size={15}/> Brasil <span>•</span> Desenvolvendo o próximo passo</div></div>
 <motion.div className="hero-visual" initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1}} transition={{duration:.8,delay:.2}}>
 <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="glow"/>
 <svg className="hero-network" viewBox="0 0 420 340" fill="none" aria-hidden="true"><path d="m31 180 68-96 85 48 93-72 105 85M99 84l20 166 65-118 93 98 105-85M119 250l115-20 43 40"/><g><circle cx="31" cy="180" r="4"/><circle cx="99" cy="84" r="4"/><circle cx="119" cy="250" r="4"/><circle cx="184" cy="132" r="4"/><circle cx="277" cy="60" r="4"/><circle cx="277" cy="258" r="4"/><circle cx="382" cy="145" r="4"/></g></svg>
 <div className="portrait"><img src={`${import.meta.env.BASE_URL}images/felipe-ferreira.jpg`} alt="Felipe Ferreira" width="768" height="961"/></div>
 <div className="float-chip code-chip"><Code2 size={16}/> &lt;code /&gt;</div><div className="float-chip spark-chip"><Sparkles size={16}/> Criatividade + código</div>
 <div className="visual-caption"><i/> Construindo experiências digitais</div></motion.div></div>
 <a className="scroll-cue" href="#about">Explore <ArrowDown size={15}/></a></section>
 <section className="section-shell" id="about"><div className="container"><Reveal><SectionHeading eyebrow="01 / SOBRE" title="Um pouco sobre mim" description="Tecnologia, aprendizado contínuo e vontade de transformar problemas em soluções."/></Reveal>
 <div className="about-grid"><Reveal><article className="glass-card about-card"><span className="feature-icon"><Sparkles/></span><h3>Desenvolvimento com propósito</h3><p>{profile.summary} Gosto de aprender novas ferramentas, compreender desafios e evoluir continuamente como profissional.</p><p>Atualmente direciono meus estudos para desenvolvimento Full Stack, conectando interfaces, regras de negócio, APIs e persistência de dados.</p></article></Reveal>
 <Reveal delay={.12}><div className="facts"><div className="fact"><GraduationCap/><div><b>Formação</b><span>Engenharia de Software e Desenvolvimento de Sistemas</span></div></div><div className="fact"><BriefcaseBusiness/><div><b>Foco profissional</b><span>Desenvolvimento Full Stack</span></div></div><div className="fact"><Code2/><div><b>Interesses</b><span>Web, APIs, qualidade de software e boas práticas</span></div></div></div></Reveal></div></div></section>
 <section className="section-shell tinted" id="skills"><div className="container"><Reveal><SectionHeading eyebrow="02 / TECNOLOGIAS" title="Ferramentas que utilizo" description="Tecnologias com as quais estudo, pratico e desenvolvo projetos."/></Reveal>
 <div className="tech-grid">{technologies.map(([name,group],i)=><Reveal key={name} delay={i*.035}><motion.div className="tech-card" whileHover={{y:-6,borderColor:'rgba(146,119,255,.7)'}}><span className="tech-card-icon"><TechnologyIcon name={name}/></span><b>{name}</b><small>{group}</small></motion.div></Reveal>)}</div></div></section>
 <section className="section-shell" id="experience"><div className="container"><Reveal><SectionHeading eyebrow="03 / TRAJETÓRIA" title="Experiência & formação" description="Marcos da minha caminhada profissional e de aprendizado."/></Reveal>
 <div className="timeline">{experiences.map((item,i)=>{const TimelineIcon=item.kind==='work'?BriefcaseBusiness:item.kind==='education'?GraduationCap:Award;return <Reveal key={item.title} delay={i*.08}><article className="timeline-item"><span className="timeline-dot"><TimelineIcon size={16}/></span><small>{item.period}</small><div className="timeline-card"><h3>{item.title}</h3><p>{item.description}</p></div></article></Reveal>})}</div></div></section>
 <section className="section-shell tinted" id="projects"><div className="container"><Reveal><SectionHeading eyebrow="04 / PROJETOS" title="Projetos em destaque" description="Experimentos, desafios e aplicações que fazem parte da minha evolução como desenvolvedor."/></Reveal>
 <div className="project-filters" role="group" aria-label="Filtrar projetos por categoria">{projectCategories.map(category=><button key={category} type="button" className={projectFilter===category?'active':''} aria-pressed={projectFilter===category} onClick={()=>setProjectFilter(category)}>{category}</button>)}</div>
 <div className="projects-grid">{filteredProjects.map((p,i)=>{
  const projectNumber=String(projects.indexOf(p)+1).padStart(2,'0')
  const ProjectIcon=p.visual==='commerce'?ShoppingBag:p.visual==='battle'?Swords:Sparkles
  return <Reveal key={p.name} delay={i*.09}><motion.article className="project-card" whileHover={{y:-5}}>
   <div className={`project-art project-art--${p.visual}`} aria-hidden="true">
    <div className="project-art-orbit"/>
    <div className="project-art-header"><span>PROJETO / {projectNumber}</span><span className="project-art-category">{p.category}</span></div>
    <div className="project-art-preview"><span className="project-art-icon"><ProjectIcon size={23}/></span><span className="project-art-copy"><small>DESTAQUE</small><b>{p.previewTitle}</b></span><ArrowUpRight className="project-art-arrow" size={18}/></div>
    <span className="project-art-caption">{p.stack.slice(0,3).join(' · ')}</span>
   </div>
   <div className="project-body">
    <h3>{p.name}</h3>
    <p>{p.description}</p>
    <div className="tags">{p.stack.map(t=><span className="tech-tag" key={t}><TechnologyIcon name={t}/>{t}</span>)}</div>
    <a href={p.href} target="_blank" rel="noreferrer"><span>Ver repositório</span><ArrowUpRight size={17}/></a>
   </div>
  </motion.article></Reveal>
 })}</div></div></section>
 <section className="section-shell" id="contact"><div className="container"><Reveal><div className="contact-panel"><span className="eyebrow">05 / CONTATO</span><h2>Vamos construir algo <em>incrível?</em></h2><p>Estou aberto a trocar ideias, conhecer projetos e conversar sobre oportunidades na área de tecnologia.</p><div className="contact-email"><Mail size={17}/><span>{profile.email}</span><button type="button" aria-label={emailCopied?'E-mail copiado':'Copiar e-mail'} onClick={copyEmail}>{emailCopied?<Check size={16}/>:<Copy size={16}/>}<span>{emailCopied?'Copiado':'Copiar'}</span></button></div><div className="contact-actions"><a className="button primary" href={`mailto:${profile.email}`}><Mail size={17}/> Enviar e-mail</a><a className="button ghost" href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a className="button ghost" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a></div></div></Reveal></div></section>
 </main><footer className="footer container"><a className="brand" href="#home">FF<span>.</span></a><span>© {new Date().getFullYear()} Felipe Ferreira. Desenvolvido com React.</span><a href="#home">Voltar ao topo ↑</a></footer><span className="active-section" aria-hidden="true">{active}</span></>
}