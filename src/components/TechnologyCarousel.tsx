import {useEffect,useRef,useState} from 'react'
import {ChevronLeft,ChevronRight,Pause,Play} from 'lucide-react'
import {motion,useReducedMotion} from 'motion/react'
import {technologies} from '../data/portfolio'
import {TechnologyIcon} from './TechnologyIcon'

export function TechnologyCarousel(){
 const carouselRef=useRef<HTMLDivElement>(null)
 const trackRef=useRef<HTMLDivElement>(null)
 const pointerActivationRef=useRef(false)
 const pointerPlaybackStateRef=useRef<boolean|null>(null)
 const prefersReducedMotion=useReducedMotion()
 const [range,setRange]=useState({start:1,end:5})
 const [canScrollPrevious,setCanScrollPrevious]=useState(false)
 const [canScrollNext,setCanScrollNext]=useState(true)
 const [isAutoPlaying,setIsAutoPlaying]=useState(false)
 const [isHovering,setIsHovering]=useState(false)
 const [isVisible,setIsVisible]=useState(false)

 useEffect(()=>{
  const element=trackRef.current
  if(!element)return
  const track:HTMLDivElement=element
  let scrollTimeout=0
  function updatePosition(){
   const firstCard=track.querySelector<HTMLElement>('.tech-card')
   if(!firstCard)return
   const gap=Number.parseFloat(getComputedStyle(track).columnGap)||0
   const step=firstCard.getBoundingClientRect().width+gap
   const visibleCount=Math.max(1,Math.floor((track.clientWidth+gap)/step))
   const start=Math.min(technologies.length,Math.max(1,Math.round(track.scrollLeft/step)+1))
   const end=Math.min(technologies.length,start+visibleCount-1)
   const hasPrevious=track.scrollLeft>4
   const hasNext=track.scrollLeft<track.scrollWidth-track.clientWidth-1
   setRange(current=>current.start===start&&current.end===end?current:{start,end})
   setCanScrollPrevious(current=>current===hasPrevious?current:hasPrevious)
   setCanScrollNext(current=>current===hasNext?current:hasNext)
  }
  function schedulePositionUpdate(){
   window.clearTimeout(scrollTimeout)
   scrollTimeout=window.setTimeout(updatePosition,120)
  }
  track.addEventListener('scroll',schedulePositionUpdate,{passive:true})
  window.addEventListener('resize',updatePosition)
  const resizeObserver=typeof ResizeObserver==='undefined'?null:new ResizeObserver(updatePosition)
  resizeObserver?.observe(track)
  updatePosition()
  return ()=>{
   track.removeEventListener('scroll',schedulePositionUpdate)
   window.removeEventListener('resize',updatePosition)
   window.clearTimeout(scrollTimeout)
   resizeObserver?.disconnect()
  }
 },[])

 useEffect(()=>{
  const carousel=carouselRef.current
  if(!carousel)return
  const observer=new IntersectionObserver(([entry])=>setIsVisible(entry.isIntersecting),{threshold:.25})
  observer.observe(carousel)
  return()=>observer.disconnect()
 },[])

 useEffect(()=>{
  if(prefersReducedMotion!==null)setIsAutoPlaying(!prefersReducedMotion)
 },[prefersReducedMotion])

 useEffect(()=>{
  if(!isAutoPlaying||isHovering||!isVisible)return
  const interval=window.setInterval(()=>{
   const track=trackRef.current
   const firstCard=track?.querySelector<HTMLElement>('.tech-card')
   if(!track||!firstCard||document.visibilityState!=='visible')return
   const gap=Number.parseFloat(getComputedStyle(track).columnGap)||0
   const step=firstCard.getBoundingClientRect().width+gap
   const visibleCount=Math.max(1,Math.floor((track.clientWidth+gap)/step))
   const start=Math.min(technologies.length,Math.max(1,Math.round(track.scrollLeft/step)+1))
   const end=Math.min(technologies.length,start+visibleCount-1)
   const behavior=window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'
   if(end===technologies.length)track.scrollTo({left:0,behavior})
   else track.scrollBy({left:step,behavior})
  },3000)
  return()=>window.clearInterval(interval)
 },[isAutoPlaying,isHovering,isVisible])

 function toggleAutoPlaying(){
  const pointerPlaybackState=pointerPlaybackStateRef.current
  pointerPlaybackStateRef.current=null
  setIsAutoPlaying(pointerPlaybackState===null?current=>!current:!pointerPlaybackState)
 }

 function handlePointerDown(){
  pointerActivationRef.current=true
  pointerPlaybackStateRef.current=isAutoPlaying
 }

 function handlePointerEnd(){
  window.setTimeout(()=>{
   pointerActivationRef.current=false
   pointerPlaybackStateRef.current=null
  },0)
 }

 function scroll(direction:-1|1){
  setIsAutoPlaying(false)
  const track=trackRef.current
  if(track)track.scrollBy({left:track.clientWidth*direction,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})
 }

 return <div className="tech-carousel" ref={carouselRef} role="region" aria-label="Tecnologias do portfólio" aria-roledescription="carrossel" onMouseEnter={()=>setIsHovering(true)} onMouseLeave={()=>setIsHovering(false)} onFocusCapture={()=>{if(!pointerActivationRef.current)setIsAutoPlaying(false)}}>
  <div className="tech-carousel-controls">
   <span className="tech-carousel-position" aria-live={isAutoPlaying&&!isHovering?'off':'polite'} aria-atomic="true">{range.start}–{range.end} de {technologies.length} tecnologias</span>
   <div className="tech-carousel-buttons">
    <button type="button" aria-label={isAutoPlaying?'Pausar rotação automática':'Iniciar rotação automática'} title={isAutoPlaying?'Pausar rotação automática':'Iniciar rotação automática'} aria-controls="technology-carousel-track" onPointerDown={handlePointerDown} onPointerUp={handlePointerEnd} onPointerCancel={handlePointerEnd} onClick={toggleAutoPlaying}>{isAutoPlaying?<Pause size={17}/>:<Play size={17}/>}</button>
    <button type="button" aria-label="Tecnologias anteriores" aria-controls="technology-carousel-track" onClick={()=>scroll(-1)} disabled={!canScrollPrevious}><ChevronLeft size={19}/></button>
    <button type="button" aria-label="Próximas tecnologias" aria-controls="technology-carousel-track" onClick={()=>scroll(1)} disabled={!canScrollNext}><ChevronRight size={19}/></button>
   </div>
  </div>
  <div className="tech-grid tech-carousel-track" id="technology-carousel-track" ref={trackRef} role="list" aria-label="Lista de tecnologias" tabIndex={0} onTouchStart={()=>setIsAutoPlaying(false)}>
   {technologies.map(([name,group])=><motion.article className="tech-card" key={name} role="listitem" aria-roledescription="item" aria-label={`${name}, ${group}`} whileHover={{y:-5,borderColor:'rgba(146,119,255,.7)'}}>
    <span className="tech-card-icon"><TechnologyIcon name={name}/></span>
    <b>{name}</b>
    <small>{group}</small>
   </motion.article>)}
  </div>
 </div>
}
