import {useEffect,useRef,useState} from 'react'
import {motion} from 'motion/react'
import {technologies} from '../data/portfolio'
import {translations,type Language} from '../data/translations'
import {TechnologyIcon} from './TechnologyIcon'

function renderTechnology([name]:typeof technologies[number],isClone=false){
 return <motion.article className="tech-card" key={isClone?`clone-${name}`:name} role="listitem" aria-hidden={isClone} aria-roledescription="item" aria-label={name} whileHover={{y:-5,borderColor:'rgba(146,119,255,.7)'}}>
  <span className="tech-card-icon"><TechnologyIcon name={name}/></span>
  <b>{name}</b>
 </motion.article>
}

export function TechnologyCarousel({language}:{language:Language}){
 const carouselRef=useRef<HTMLDivElement>(null)
 const trackRef=useRef<HTMLDivElement>(null)
 const isHovering=useRef(false)
 const isFocused=useRef(false)
 const [isVisible,setIsVisible]=useState(false)
 const t=translations[language].skills

 function updatePlaybackRate(){
  const playbackRate=isHovering.current||isFocused.current?2:1
  trackRef.current?.getAnimations()[0]?.updatePlaybackRate(playbackRate)
 }

 useEffect(()=>{
  const carousel=carouselRef.current
  if(!carousel)return
  const observer=new IntersectionObserver(([entry])=>setIsVisible(entry.isIntersecting),{threshold:.25})
  observer.observe(carousel)
  return()=>observer.disconnect()
 },[])

 return <div className={`tech-carousel${isVisible?' is-visible':''}`} ref={carouselRef} role="region" aria-label={t.carouselLabel} aria-roledescription={t.carouselRoleDescription} tabIndex={0} onMouseEnter={()=>{isHovering.current=true;updatePlaybackRate()}} onMouseLeave={()=>{isHovering.current=false;updatePlaybackRate()}} onFocusCapture={()=>{isFocused.current=true;updatePlaybackRate()}} onBlurCapture={()=>{isFocused.current=false;updatePlaybackRate()}}>
  <div className="tech-grid tech-carousel-track" ref={trackRef}>
   <div className="tech-carousel-group" role="list" aria-label={t.listLabel}>
    {technologies.map(technology=>renderTechnology(technology))}
   </div>
   <div className="tech-carousel-group" aria-hidden="true">
    {technologies.map(technology=>renderTechnology(technology,true))}
   </div>
  </div>
 </div>
}
