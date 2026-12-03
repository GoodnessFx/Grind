import { useEffect, useState } from 'react'

const greetings = [
  ['yo','Ẹ káàbọ̀','Yorùbá'], ['en-NG','Welcome back','English'],
  ['ha','Barka da zuwa','Hausa'], ['ig','Nnọọ','Igbo'],
  ['pcm','How you dey','Nigerian Pidgin'], ['ff-Latn','A jaaraama','Fulfulde'],
  ['tiv','M sugh u','Tiv'], ['ibb','Mesiere','Ibibio'],
]

export function Greeting({name}:{name:string}){
  const [index,setIndex]=useState(0)
  const [reduced,setReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(()=>{
    const preference=matchMedia('(prefers-reduced-motion: reduce)')
    const update=()=>setReduced(preference.matches)
    preference.addEventListener('change',update)
    return ()=>preference.removeEventListener('change',update)
  },[])
  useEffect(()=>{
    if(reduced)return
    const timer=window.setInterval(()=>{if(!document.hidden)setIndex(i=>(i+1)%greetings.length)},4200)
    return ()=>window.clearInterval(timer)
  },[reduced])
  const [lang,text]=greetings[index]
  const first=name.trim().split(/\s+/)[0]
  return <div className="mt-2">
    <h1 className="break-words text-3xl font-bold tracking-tight sm:text-5xl"><span key={lang} className="greeting-word inline-block" lang={lang}>{text}</span>, {first}!</h1>
  </div>
}

export function CampusTicker({campuses,open}:{campuses:string[];open:(name:string)=>void}){
  return <section className="border-y border-[var(--line)] bg-[#fafbf9] py-5" aria-label="Universities">
    <div className="mx-auto max-w-[1120px] px-5 text-center">
      <p className="text-sm font-semibold text-[#455345]">Students grinding at</p>
    </div>
    <div className="ticker-window mx-auto max-w-[1120px]" style={{overflowX: 'auto', overflowY: 'hidden'}}>
      <div className="ticker-track" style={{display: 'flex', width: 'max-content', animation: 'campus-drift 34s linear infinite'}}>
        {[0,1].map(copy=><div className={`ticker-set ${copy?'ticker-copy':''}`} key={copy} aria-hidden={copy===1||undefined} style={{display: 'flex', gap: '16px'}}>
          {campuses.map(name=><button className="min-h-12 shrink-0 rounded-full border border-[#dde5da] bg-white px-5 text-sm font-semibold text-[#344735] hover:border-[#586c56]" key={name} tabIndex={copy?-1:undefined} onClick={()=>open(name)}>{name}</button>)}
        </div>)}
      </div>
    </div>
  </section>
}

export function Splash({quote}:{quote:string}){
  const end='Grind is the evidence.'
  return <div aria-hidden="true" className="splash pointer-events-none fixed inset-0 z-50 grid place-items-center bg-[radial-gradient(ellipse_at_50%_44%,#e8f0e6,#fff_68%)] px-5 text-[#17271c]">
    <div className="w-full max-w-xl text-center">
      <div className="splash-mark glass-surface mx-auto grid size-[70px] place-items-center rounded-[22px]"><img src="/grind.svg" className="rounded-xl" alt="" width="44" height="44"/></div>
      <p className="splash-line mt-6 text-2xl leading-[1.15] font-bold tracking-[-.05em] sm:text-4xl">{quote.slice(0,-end.length).trim()} <span className="splash-emphasis mt-2 block text-[#315b3e]">{end}</span></p>
      <div className="mx-auto mt-7 h-0.5 w-24 overflow-hidden rounded-full bg-[#d9e4d7]"><div className="splash-progress h-full bg-[#315b3e]"/></div>
    </div>
  </div>
}
