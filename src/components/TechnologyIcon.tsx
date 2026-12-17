import {BrainCircuit,Coffee,Code2,Database} from 'lucide-react'
import type {LucideIcon} from 'lucide-react'
import {
 siAngular,siChatwoot,siGit,siJavascript,siJsonwebtokens,siLinux,siMongodb,
 siN8n,siNextdotjs,siNodedotjs,siPython,siReact,siSqlalchemy,siSqlite,
 siSupabase,siTailwindcss,siTypescript,siVite
} from 'simple-icons'
import type {SimpleIcon} from 'simple-icons'

const brandIcons:Record<string,SimpleIcon>={
 Angular:siAngular,Chatwoot:siChatwoot,Git:siGit,JavaScript:siJavascript,
 JWT:siJsonwebtokens,Linux:siLinux,MongoDB:siMongodb,n8n:siN8n,
 'Next.js':siNextdotjs,'Node.js':siNodedotjs,Python:siPython,React:siReact,
 SQLAlchemy:siSqlalchemy,SQLite:siSqlite,Supabase:siSupabase,Tailwind:siTailwindcss,
 TypeScript:siTypescript,Vite:siVite
}
const fallbackIcons:Record<string,LucideIcon>={
 'C#':Code2,Java:Coffee,LLM:BrainCircuit,SQL:Database
}

function getBrandColor(icon:SimpleIcon){
 const red=Number.parseInt(icon.hex.slice(0,2),16)
 const green=Number.parseInt(icon.hex.slice(2,4),16)
 const blue=Number.parseInt(icon.hex.slice(4,6),16)
 return red*.299+green*.587+blue*.114<80?'var(--brand-foreground)':`#${icon.hex}`
}

export function TechnologyIcon({name,className}:{name:string;className?:string}){
 const brandIcon=brandIcons[name]
 if(brandIcon)return <svg className={className} viewBox="0 0 24 24" fill="currentColor" style={{color:getBrandColor(brandIcon)}} aria-hidden="true"><path d={brandIcon.path}/></svg>
 const FallbackIcon=fallbackIcons[name]??Code2
 return <FallbackIcon className={className} aria-hidden="true"/>
}
