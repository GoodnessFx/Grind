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
      <p className="text-sm font-semibold text-[#455345]">Choose your campus</p>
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
  return <div aria-hidden="true" className="splash pointer-events-none fixed inset-0 z-50 overflow-hidden bg-[#0a0a0c]/90 text-white backdrop-blur-md">
    <div className="splash-cloud splash-cloud-one absolute left-[-6%] top-[15%] h-16 w-40 rounded-full bg-[#0071e3]/20 blur-[1px]"/>
    <div className="splash-cloud splash-cloud-two absolute right-[-4%] top-[29%] h-12 w-32 rounded-full bg-[#0071e3]/15"/>
    <div className="splash-cloud splash-cloud-three absolute left-[14%] top-[43%] h-8 w-24 rounded-full bg-[#0071e3]/10"/>
    <div className="splash-hill absolute inset-x-[-15%] bottom-[5%] h-[27%] rounded-[50%_50%_0_0] bg-[#0071e3]/30"/>
    <div className="splash-hill splash-hill-back absolute inset-x-[-10%] bottom-[13%] h-[20%] rounded-[50%_50%_0_0] bg-[#0071e3]/20"/>
    <svg aria-hidden="true" className="splash-land absolute inset-x-0 bottom-0 h-[25%] w-full" viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice">
      <path d="M0 178q120-70 240 0t240 0 240 0 240 0 240 0v82H0z" fill="#0071e3"/>
      <path d="M0 224h1200v36H0z" fill="#0a0a0c"/>
      <path d="M0 236h1200" stroke="#0071e3" strokeWidth="4" strokeDasharray="2 16" opacity=".4"/>
      {[90,270,515,790,1050].map((x,i)=><g key={x} transform={`translate(${x} ${150+(i%2)*18})`} fill={i%2?'#0071e3':'#0077ed'}><circle r="37" cy="12"/><circle r="27" cx="-25" cy="25"/><circle r="29" cx="25" cy="24"/><path d="M-5 38h10v32H-5z" fill="#1a1a2e"/></g>)}
      <g className="splash-rider" transform="translate(590 186)" fill="none" stroke="#fbbf24" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"><circle cx="-24" cy="37" r="15" stroke="#112c24"/><circle cx="29" cy="37" r="15" stroke="#112c24"/><path d="M-22 35h34l-14-23h24l10 23M-3 9l8-13 12 4M-7 12l-13 9 12 10" /><path d="M-9 12l15 2 7 11H-4z" fill="#fbbf24" stroke="#fbbf24"/><circle cx="1" cy="-8" r="7" fill="#fbbf24" stroke="#fbbf24"/></g>
    </svg>
    <div className="splash-lockup absolute inset-x-0 top-[39%] flex -translate-y-1/2 flex-col items-center text-center">
      <div className="splash-mark grid size-[76px] place-items-center rounded-[25px] bg-white/20 backdrop-blur-sm border border-white/10 shadow-[0_16px_46px_rgba(0,0,0,0.5)]"><img src="/grind.svg" className="rounded-xl" alt="" width="48" height="48"/></div>
      <p className="splash-line mt-5 text-4xl font-bold tracking-[-.075em] sm:text-5xl">grind</p>
      <p className="splash-emphasis mt-3 max-w-xs text-base font-medium text-[#a5b4fc] sm:text-lg">{quote}</p>
    </div>
    <div className="splash-progress absolute inset-x-0 bottom-0 h-1 bg-[#0071e3]"/>
  </div>
}
