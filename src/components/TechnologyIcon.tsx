import {BrainCircuit,Code2,Database} from 'lucide-react'
import type {LucideIcon} from 'lucide-react'
import {
 siAngular,siApache,siBootstrap,siChatwoot,siDotnet,siGit,siGithub,siJavascript,
 siJsonwebtokens,siLinux,siMongodb,siN8n,siNextdotjs,siNginx,siNodedotjs,siPython,
 siReact,siSqlalchemy,siSqlite,siSupabase,siTailwindcss,siTypescript,siVite
} from 'simple-icons'
import type {SimpleIcon} from 'simple-icons'

const brandIcons:Record<string,SimpleIcon>={
 Angular:siAngular,Apache:siApache,Bootstrap:siBootstrap,Chatwoot:siChatwoot,
 Git:siGit,GitHub:siGithub,JavaScript:siJavascript,JWT:siJsonwebtokens,
 Linux:siLinux,MongoDB:siMongodb,n8n:siN8n,'Next.js':siNextdotjs,Nginx:siNginx,
 'Node.js':siNodedotjs,Python:siPython,React:siReact,SQLAlchemy:siSqlalchemy,
 SQLite:siSqlite,Supabase:siSupabase,Tailwind:siTailwindcss,TypeScript:siTypescript,
 Vite:siVite,'.NET MVC':siDotnet
}
const fallbackIcons:Record<string,LucideIcon>={LLM:BrainCircuit,SQL:Database}
const deviconAssets:Record<string,string>={
 'C#':`${import.meta.env.BASE_URL}images/technologies/csharp.svg`,
 Java:`${import.meta.env.BASE_URL}images/technologies/java.svg`
}

function getBrandColor(icon:SimpleIcon){
 const red=Number.parseInt(icon.hex.slice(0,2),16)
 const green=Number.parseInt(icon.hex.slice(2,4),16)
 const blue=Number.parseInt(icon.hex.slice(4,6),16)
 return red*.299+green*.587+blue*.114<80?'var(--brand-foreground)':`#${icon.hex}`
}

export function TechnologyIcon({name,className}:{name:string;className?:string}){
 const deviconAsset=deviconAssets[name]
 if(deviconAsset)return <img className={className} src={deviconAsset} alt="" aria-hidden="true"/>
 const brandIcon=brandIcons[name]
 if(brandIcon)return <svg className={className} viewBox="0 0 24 24" fill="currentColor" style={{color:getBrandColor(brandIcon)}} aria-hidden="true"><path d={brandIcon.path}/></svg>
 const FallbackIcon=fallbackIcons[name]??Code2
 return <FallbackIcon className={className} aria-hidden="true"/>
}
