import {useEffect,useRef,useState} from 'react'
import {motion} from 'motion/react'
import {technologies} from '../data/portfolio'
import {TechnologyIcon} from './TechnologyIcon'

function renderTechnology([name,group]:typeof technologies[number],isClone=false){
 return <motion.article className="tech-card" key={isClone?`clone-${name}`:name} role="listitem" aria-hidden={isClone} aria-roledescription="item" aria-label={`${name}, ${group}`} whileHover={{y:-5,borderColor:'rgba(146,119,255,.7)'}}>
  <span className="tech-card-icon"><TechnologyIcon name={name}/></span>
  <b>{name}</b>
  <small>{group}</small>
 </motion.article>
}

export function TechnologyCarousel(){
 const carouselRef=useRef<HTMLDivElement>(null)
 const [isVisible,setIsVisible]=useState(false)

 useEffect(()=>{
  const carousel=carouselRef.current
  if(!carousel)return
  const observer=new IntersectionObserver(([entry])=>setIsVisible(entry.isIntersecting),{threshold:.25})
  observer.observe(carousel)
  return()=>observer.disconnect()
 },[])

 return <div className={`tech-carousel${isVisible?' is-visible':''}`} ref={carouselRef} role="region" aria-label="Tecnologias do portfólio" aria-roledescription="carrossel" tabIndex={0}>
  <div className="tech-grid tech-carousel-track">
   <div className="tech-carousel-group" role="list" aria-label="Lista de tecnologias">
    {technologies.map(technology=>renderTechnology(technology))}
   </div>
   <div className="tech-carousel-group" aria-hidden="true">
    {technologies.map(technology=>renderTechnology(technology,true))}
   </div>
  </div>
 </div>
}
