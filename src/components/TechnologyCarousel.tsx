import {useEffect,useRef,useState} from 'react'
import {ChevronLeft,ChevronRight} from 'lucide-react'
import {motion} from 'motion/react'
import {technologies} from '../data/portfolio'
import {TechnologyIcon} from './TechnologyIcon'

export function TechnologyCarousel(){
 const trackRef=useRef<HTMLDivElement>(null)
 const [range,setRange]=useState({start:1,end:5})
 const [canScrollPrevious,setCanScrollPrevious]=useState(false)
 const [canScrollNext,setCanScrollNext]=useState(true)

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

 function scroll(direction:-1|1){
  const track=trackRef.current
  if(track)track.scrollBy({left:track.clientWidth*direction,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})
 }

 return <div className="tech-carousel" role="region" aria-label="Tecnologias do portfólio" aria-roledescription="carrossel">
  <div className="tech-carousel-controls">
   <span className="tech-carousel-position" aria-live="polite" aria-atomic="true">{range.start}–{range.end} de {technologies.length} tecnologias</span>
   <div className="tech-carousel-buttons">
    <button type="button" aria-label="Tecnologias anteriores" aria-controls="technology-carousel-track" onClick={()=>scroll(-1)} disabled={!canScrollPrevious}><ChevronLeft size={19}/></button>
    <button type="button" aria-label="Próximas tecnologias" aria-controls="technology-carousel-track" onClick={()=>scroll(1)} disabled={!canScrollNext}><ChevronRight size={19}/></button>
   </div>
  </div>
  <div className="tech-grid tech-carousel-track" id="technology-carousel-track" ref={trackRef} role="list" aria-label="Lista de tecnologias" tabIndex={0}>
   {technologies.map(([name,group])=><motion.article className="tech-card" key={name} role="listitem" aria-roledescription="item" aria-label={`${name}, ${group}`} whileHover={{y:-5,borderColor:'rgba(146,119,255,.7)'}}>
    <span className="tech-card-icon"><TechnologyIcon name={name}/></span>
    <b>{name}</b>
    <small>{group}</small>
   </motion.article>)}
  </div>
 </div>
}
