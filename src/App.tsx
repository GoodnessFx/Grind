import { useState, useEffect } from 'react'
import { APP_NAME, APP_URL } from './config'
import Workspace, { type Activity } from './Workspace'
import PhonePreview from './PhonePreview'
import { CampusTicker, Splash } from './Arrival'
import AIWidget from './AIWidget'

const campuses = ['Oduduwa University', 'OAU', 'ABU Zaria', 'UNILORIN', 'FUTA', 'EKSU', 'Covenant', 'UNILAG']
const modes = ['Market', 'Work', 'Learn']
const quote = 'No hard-working person should ever be called lazy. Grind is the evidence.'
const button = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[var(--line)] px-5 text-sm font-semibold hover:border-current'
const primary = `${button} !border-[#214c30] bg-[#214c30] text-white hover:bg-[#316044]`
const panel = 'rounded-2xl border border-[var(--line)] bg-[var(--surface)]'
const field = 'min-h-12 w-full rounded-xl border border-[var(--line)] bg-transparent px-4'
type Profile = {name:string; campus:string; course:string; level:string; skills:string; bio:string; photo:string; verified?:boolean}
const blank: Profile = {name:'',campus:campuses[0],course:'',level:'',skills:'',bio:'',photo:'',verified:false}
function saved<T,>(key:string,fallback:T):T {try{return JSON.parse(localStorage.getItem(key) ?? sessionStorage.getItem(key) ?? 'null') ?? fallback}catch{return fallback}}
export default function App() {
  const [activity,setActivity]=useState<Activity[]>(()=>saved('grind-activity',[]))
  const [support,setSupport]=useState(false)
  const [supportKey,setSupportKey]=useState(0)
  const proof=activity.filter(a=>a.kind==='Course'||(a.kind==='Gig'&&['Released','Rated'].includes(a.status)))
  const [profile,setProfile]=useState<Profile>(()=>saved('grind-profile',blank))
  const [view,setView]=useState(profile.name?'engine':'landing')
  const [mode,setMode]=useState(()=>saved('grind-interest','Market'))
  const [campus,setCampus]=useState(campuses[0])
  const [splash,setSplash]=useState(()=>!matchMedia('(prefers-reduced-motion: reduce)').matches&&!sessionStorage.getItem('grind-open'))
  const [cookies,setCookies]=useState(()=>!saved('grind-storage-notice',false))
  function dismissCookies(){try{localStorage.setItem('grind-storage-notice','true')}catch{/* Dismiss for this visit. */}setCookies(false)}
  const [notice,setNotice]=useState('')
  const [install,setInstall]=useState<(Event & {prompt:()=>Promise<void>})|null>(null)
  useEffect(()=>{const timer=setTimeout(()=>{setSplash(false);sessionStorage.setItem('grind-open','1')},1480);return ()=>clearTimeout(timer)},[])
  useEffect(()=>{try{localStorage.setItem('grind-activity',JSON.stringify(activity.filter(a=>a.kind!=='Support')))}catch{/* Preview still works in memory. */}},[activity])
  useEffect(()=>{document.title=APP_NAME;document.documentElement.lang='en'},[])
  useEffect(()=>{const handler=(e:Event)=>{e.preventDefault();setInstall(e as Event & {prompt:()=>Promise<void>})};window.addEventListener('beforeinstallprompt',handler);return ()=>window.removeEventListener('beforeinstallprompt',handler)},[])
  useEffect(()=>{if(import.meta.env.PROD && 'serviceWorker' in navigator) void navigator.serviceWorker.register('/sw.js').catch(()=>{})},[])
  function go(next:string){setNotice('');setSupport(false);if(next==='engine')setSupportKey(k=>k+1);setView(next);window.scrollTo(0,0)}
  const signup=()=>go('welcome')
  const username=profile.name.trim().toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
  const brand=<><img src="/grind.svg" width="28" height="28" alt="" className="rounded-lg"/><span className="text-[28px] font-bold tracking-[-.07em]">{APP_NAME.toLowerCase()}</span></>
  return <div className="grind min-h-screen bg-[var(--bg)] text-[var(--ink)]">
    {splash && <Splash quote={quote}/>}
    <header className="border-b border-[var(--line)]"><div className="mx-auto max-w-[1400px] px-5 py-4 flex items-center justify-between"><div className="flex items-center gap-3">{brand}</div><div className="text-sm text-[var(--muted)]">Grind · {campus}</div></div></header><div className="flex min-h-[76px] max-w-[1280px] items-center justify-between gap-3 px-5 md:px-12">
      <button className="flex min-h-11 items-center gap-2" aria-label="Grind home" onClick={()=>go('landing')}>{brand}</button>
      <nav aria-label="Main navigation" className="glass-surface mobile-glass fixed inset-x-5 bottom-4 z-20 flex justify-center gap-1 rounded-full px-2 sm:static">{modes.map(item=><button key={item} className="min-h-11 rounded-full px-3 text-sm text-[var(--muted)] hover:text-[var(--ink)] aria-pressed:bg-[#e8f0e7] aria-pressed:font-semibold" aria-pressed={view==='engine'&&mode===item} onClick={()=>{setMode(item);go('engine')}}>{item}</button>)}<button className="min-h-11 px-3 text-sm text-[var(--muted)]" onClick={()=>go('about')}>About</button></nav>
      <div className="flex items-center gap-2"><button className={primary} onClick={profile.name?()=>go('profile'):signup}>{profile.name?'My profile':'Get started'} <span aria-hidden="true">↗</span></button></div>
    </div>
    {view==='landing'? <>
      <main className="mx-auto max-w-[1280px] px-5 md:px-12">
        <section className="grid items-center gap-10 py-12 lg:grid-cols-[1.1fr_1fr] lg:py-[72px]">
          <div><p className="mb-6 text-sm font-semibold tracking-wide text-[#315339]">Oduduwa University &amp; OAU</p>
          <h1 className="text-[clamp(3rem,6.6vw,6.5rem)] leading-[.94] font-bold tracking-[-.085em]">Your work.<br/><span className="text-[var(--muted)]">Your proof.</span></h1>
          <p className="mt-7 max-w-[400px] text-lg leading-relaxed text-[var(--muted)]">Buy and sell on campus. Find work. Learn a skill. Everything you do builds a record nobody can take away.</p>
          <div className="mt-8 flex flex-wrap gap-3"><button className={primary} onClick={signup}>Start your grind <span aria-hidden="true">↗</span></button><a className={button} href="#engines">Explore Grind <span aria-hidden="true">↓</span></a></div>
          </div><PhonePreview/>
        </section>
      </main>
      <CampusTicker campuses={campuses} open={name=>{setCampus(name);go('campus')}}/>
      <section id="engines" className="mx-auto max-w-[1280px] px-5 py-12 md:px-12"><p className="font-mono text-xs tracking-[.2em] uppercase text-[var(--muted)]">01 / The Grind ecosystem</p><h2 className="mt-3 text-4xl font-bold tracking-[-.06em]">Three ways to grind.</h2><div className="mt-7 grid gap-4 md:grid-cols-3">{modes.map((item,i)=><button key={item} className={`${panel} p-6 text-left hover:border-current`} onClick={()=>{setMode(item);go('engine')}}><span className="font-mono text-sm text-[var(--muted)]">0{i+1} <span aria-hidden="true">↗</span></span><span className="mt-5 block text-2xl font-bold">{item}</span><span className="mt-2 block text-sm text-[var(--muted)]">{['Buy and sell close to campus.','Find gigs and build your record.','Build skills and meet people.'][i]}</span></button>)}</div></section>
    </>: view==='engine'? <Workspace key={supportKey} name={profile.name} initialTab={support?'Support':'Browse'} mode={mode==='All of them'?'Market':mode} setMode={setMode} campus={profile.name?profile.campus:campus} activity={activity} save={a=>setActivity(list=>[a,...list.filter(old=>old.id!==a.id)])} profile={()=>go(profile.name?'profile':'welcome')}/>: <main className="mx-auto max-w-3xl px-5 py-12 md:py-20">
      <button className={button} onClick={()=>go(({intent:'welcome',signin:'intent',setup:'signin',edit:'profile'} as Record<string,string>)[view] || 'landing')}>← Back</button>
      <section className={`${panel} mt-6 p-6 md:p-10`}>
        <p className="mb-4 font-mono text-xs uppercase tracking-[.2em] text-[var(--muted)]">{({welcome:'01 / Welcome',intent:'02 / Your interests',signin:'03 / Sign in',setup:'Your details',edit:'Your details',profile:'The real CV',about:'About Grind',campus:'Campus preview',engine:'The Grind ecosystem'} as Record<string,string>)[view]}</p>
        <h1 className="text-4xl font-bold leading-[1.08] tracking-[-.06em] md:text-5xl">{({welcome:quote,about:quote,intent:'What brings you here?',signin:'Make it yours.',setup:'Set up your profile.',edit:'Edit your profile.',profile:profile.name,campus,engine:mode} as Record<string,string>)[view]}</h1>
        {(view==='welcome'||view==='about')&&<><p className="mt-5 text-[var(--muted)]">Built for every Nigerian student who grinds.</p><button className={`${primary} mt-7`} onClick={()=>go(view==='welcome'?'intent':'welcome')}>Continue <span aria-hidden="true">→</span></button></>}
        {view==='intent'&&<div className="mt-6 flex flex-wrap gap-2">{[...modes,'All of them'].map(option=><button className={`${button} ${mode===option?'!border-current':''}`} key={option} aria-pressed={mode===option} onClick={()=>setMode(option)}>{({Market:'Buy and sell',Work:'Find work',Learn:'Learn'})[option] || option}</button>)}<button className={primary} onClick={()=>go('signin')}>Continue →</button></div>}
        {view==='signin'&&<><p className="my-5 text-[var(--muted)]">Set up a preview profile. Grind will remember it in this browser. No online account is created.</p><button className={primary} onClick={()=>go('setup')}>Set up my profile</button></>}
        {(view==='setup'||view==='edit')&&<form className="mt-6 grid gap-4" onSubmit={e=>{e.preventDefault();if(!profile.name.trim()){setNotice('Enter your name.');return}try{localStorage.setItem('grind-profile',JSON.stringify({...profile,name:profile.name.trim()}));if(view==='setup')localStorage.setItem('grind-interest',JSON.stringify(mode));go(view==='edit'?'profile':'engine')}catch{setNotice('Could not save this profile on this device. Try removing the photo or freeing browser storage.')}}}>
          {(['name','campus','course','level','skills','bio'] as const).map(key=><label key={key} className="grid gap-2 text-sm capitalize">{key}{['skills','bio'].includes(key)?' (optional)':''}<input className={field} required={!['skills','bio'].includes(key)} list={key==='campus'?'campuses':undefined} value={profile[key]} onChange={e=>setProfile({...profile,[key]:e.target.value})}/></label>)}<datalist id="campuses">{campuses.map(c=><option key={c} value={c}/>)}</datalist>
          <label className="grid gap-2 text-sm">Profile photo (optional in preview)<input className={`${field} py-3`} type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>{const file=e.target.files?.[0];if(!file)return;if(file.size>1000000){setNotice('Choose a photo under 1 MB.');return}const reader=new FileReader();reader.onload=()=>{setProfile(p=>({...p,photo:String(reader.result)}));setNotice('Photo ready.')};reader.readAsDataURL(file)}}/></label><button className={`${primary} justify-self-start`}>Save profile</button>
        </form>}
        {view==='profile'&&<>
          <div className="mt-5 flex items-center gap-4 rounded-xl border border-[var(--line)] bg-[var(--glass)] p-4 backdrop-blur-xl"><div className="relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-full bg-[#e6efe4] text-xl font-bold">{profile.name.slice(0,1)}{profile.photo&&<img className="absolute inset-0 size-full object-cover" src={profile.photo} alt="" onError={e=>{e.currentTarget.style.display='none'}}/>}</div>
            <div>
              <p className="font-semibold">{profile.name}</p>
              <p className="text-[var(--muted)] small">@{username || 'username'}</p>
            </div>
            {profile.verified && <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-[#e6efe4] text-[#334134]">Verified</span>}
            <p className="text-[var(--muted)] mt-1">{profile.campus} · {profile.course} · {profile.level}</p>
          <p className="mt-5 text-[var(--muted)]">{profile.bio || 'Add a short bio so people know what you do.'}</p><p className="mt-2 text-sm">Skills: {profile.skills || 'None added yet'}</p>
          <div className="my-6 grid grid-cols-2 gap-3 md:grid-cols-4">{[['Completed demo gigs',proof.filter(a=>a.kind==='Gig').length],['Sales made',0],['Sample lessons finished',proof.filter(a=>a.kind==='Course').length],['Demo ratings',proof.filter(a=>a.status==='Rated').length]].map(([label,count])=><div className={`${panel} p-3`} key={label}><strong className="block text-2xl">{count}</strong><span className="text-sm">{label}</span></div>)}</div>
          <h2 className="text-xl font-bold">Work timeline</h2>{proof.length?<ul className="mt-2 list-inside list-disc">{proof.map(a=><li key={a.id}>{a.title} · {a.status}</li>)}</ul>:<p className="mt-2 text-[var(--muted)]">No work recorded yet. {quote}</p>}
          <p className="mt-4 break-all text-sm text-[var(--muted)]">Future public link: {APP_URL}/{username || 'username'} (not published)</p><div className="mt-6 flex flex-wrap gap-2"><button className={primary} onClick={()=>go('edit')}>Edit profile</button><button className={button} onClick={()=>window.print()}>Print or save PDF</button>{install&&<button className={button} onClick={()=>{void install.prompt();setInstall(null)}}>Install Grind</button>}</div>
        </div>
        </>}
        {view==='campus'&&<><p className="mt-5 text-[var(--muted)]">{campus==='OAU'||campus===campuses[0]?'One of the first two Grind campuses. Browse sample listings and work.':'Part of the Grind campus vision. Sample content is available for Oduduwa University and OAU.'} Live member and earnings totals are not connected.</p><button className={`${primary} mt-5`} onClick={()=>{setMode('Market');go('engine')}}>Browse campus market</button></>}
        <p role="status" className="mt-3 text-sm text-[var(--muted)]">{notice}</p>
      </section>
    </main>}
    <footer className="border-t border-[var(--line)] bg-[#fafbf9]"><div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 pt-5 pb-24 sm:pb-5 md:px-12"><div className="flex items-center gap-2">{brand}</div><nav aria-label="Footer" className="flex flex-wrap gap-x-5 text-sm text-[var(--muted)]"><button className="min-h-11 hover:underline" onClick={()=>go('about')}>About</button><button className="min-h-11 hover:underline" onClick={()=>setCookies(true)}>Cookies &amp; storage</button><button className="min-h-11 hover:underline" onClick={()=>{go('engine');setSupport(true)}}>Have something to offer? Talk to us.</button></nav></div></footer>
    {view!=='engine'&&!(cookies&&!splash)&&<button className={`${button} glass-surface fixed right-5 bottom-20 z-10 sm:bottom-5`} onClick={()=>{go('engine');setSupport(true);setSupportKey(k=>k+1)}}>Ask Grind</button>}

<AIWidget />
    {cookies&&!splash&&<aside aria-labelledby="storage-heading" className="glass-surface storage-entry fixed inset-x-4 bottom-20 z-30 max-h-[60dvh] overflow-y-auto rounded-[24px] p-5 sm:right-6 sm:bottom-6 sm:left-auto sm:w-[420px]"><h2 id="storage-heading" className="font-bold">Cookies and browser storage</h2><p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">Grind uses browser storage to remember your profile and preview activity on this device. This preview doesn’t set advertising or analytics cookies.</p><button className={`${primary} mt-4`} onClick={dismissCookies}>Got it</button></aside>}
  </div>
}
