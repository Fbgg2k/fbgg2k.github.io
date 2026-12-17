import {useEffect,useRef,useState} from 'react'
import {motion,useReducedMotion} from 'motion/react'
import {technologies} from '../data/portfolio'
import {TechnologyIcon} from './TechnologyIcon'

const LOOP_CLONE_COUNT=5

function getCardStep(track:HTMLDivElement){
 const firstCard=track.querySelector<HTMLElement>('.tech-card')
 if(!firstCard)return 0
 const gap=Number.parseFloat(getComputedStyle(track).columnGap)||0
 return firstCard.getBoundingClientRect().width+gap
}

export function TechnologyCarousel(){
 const carouselRef=useRef<HTMLDivElement>(null)
 const trackRef=useRef<HTMLDivElement>(null)
 const prefersReducedMotion=useReducedMotion()
 const [isHovering,setIsHovering]=useState(false)
 const [isFocused,setIsFocused]=useState(false)
 const [isTouching,setIsTouching]=useState(false)
 const [isVisible,setIsVisible]=useState(false)
 const shouldAutoPlay=prefersReducedMotion===false&&!isHovering&&!isFocused&&!isTouching&&isVisible

 useEffect(()=>{
  const element=trackRef.current
  if(!element)return
  const track:HTMLDivElement=element
  function handleScroll(){
   const step=getCardStep(track)
   if(step&&track.scrollLeft>=step*technologies.length-1){
    track.scrollTo({left:0,behavior:'instant'})
   }
  }
  track.addEventListener('scroll',handleScroll,{passive:true})
  return()=>track.removeEventListener('scroll',handleScroll)
 },[])

 useEffect(()=>{
  const carousel=carouselRef.current
  if(!carousel)return
  const observer=new IntersectionObserver(([entry])=>setIsVisible(entry.isIntersecting),{threshold:.25})
  observer.observe(carousel)
  return()=>observer.disconnect()
 },[])

 useEffect(()=>{
  if(!shouldAutoPlay)return
  const interval=window.setInterval(()=>{
   const track=trackRef.current
   if(!track||document.visibilityState!=='visible')return
   const step=getCardStep(track)
   if(step)track.scrollBy({left:step,behavior:'smooth'})
  },3000)
  return()=>window.clearInterval(interval)
 },[shouldAutoPlay])

 function renderTechnology([name,group]:typeof technologies[number],isClone=false){
  return <motion.article className="tech-card" key={isClone?`clone-${name}`:name} role="listitem" aria-hidden={isClone} aria-roledescription="item" aria-label={`${name}, ${group}`} whileHover={{y:-5,borderColor:'rgba(146,119,255,.7)'}}>
   <span className="tech-card-icon"><TechnologyIcon name={name}/></span>
   <b>{name}</b>
   <small>{group}</small>
  </motion.article>
 }

 return <div className="tech-carousel" ref={carouselRef} role="region" aria-label="Tecnologias do portfólio" aria-roledescription="carrossel" onMouseEnter={()=>setIsHovering(true)} onMouseLeave={()=>setIsHovering(false)} onFocusCapture={()=>setIsFocused(true)} onBlurCapture={()=>setIsFocused(false)}>
  <div className="tech-grid tech-carousel-track" id="technology-carousel-track" ref={trackRef} role="list" aria-label="Lista de tecnologias" tabIndex={0} onTouchStart={()=>setIsTouching(true)} onTouchEnd={()=>setIsTouching(false)} onTouchCancel={()=>setIsTouching(false)}>
   {technologies.map(technology=>renderTechnology(technology))}
   {technologies.slice(0,LOOP_CLONE_COUNT).map(technology=>renderTechnology(technology,true))}
  </div>
 </div>
}
