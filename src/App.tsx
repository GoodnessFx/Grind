import { useState, useEffect } from 'react'
import { APP_NAME, APP_URL } from './config'
import { campuses } from './campuses'
import Icon, { type IconName } from './Icon'
import Workspace, { type Activity } from './Workspace'
import PhonePreview from './PhonePreview'
import { CampusTicker, Splash } from './Arrival'
import AIWidget from './AIWidget'

const modes = ['Market', 'Work', 'Lock in']
const quote = 'Good things happen to those who lock in.'
const button = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[var(--line)] px-5 text-sm font-semibold transition-colors duration-200 hover:border-current'
const primary = `${button} !border-[#214c30] bg-[#214c30] text-white hover:bg-[#316044]`
const panel = 'rounded-2xl border border-[var(--line)] bg-[var(--surface)] transition-[border-color,box-shadow,transform] duration-300'
const field = 'min-h-12 w-full rounded-xl border border-[var(--line)] bg-transparent px-4 transition-colors duration-200 focus:border-[#315b3e]'
const pageHeaders: Record<string,{eyebrow:string;icon:IconName;tone:string}> = {
  welcome:{eyebrow:'WELCOME TO GRIND',icon:'sparkles',tone:'bg-[#eaf2e6]'},
  intent:{eyebrow:'MAKE IT YOURS · STEP 02',icon:'sparkles',tone:'bg-[#f7eadb]'},
  signin:{eyebrow:'YOUR SPACE · STEP 03',icon:'user',tone:'bg-[#eeeaf4]'},
  setup:{eyebrow:'BUILD YOUR PROFILE',icon:'user',tone:'bg-[#e8eef0]'},
  edit:{eyebrow:'MAKE IT YOURS',icon:'settings',tone:'bg-[#f7eadb]'},
  profile:{eyebrow:'YOUR STORY, IN ONE PLACE',icon:'user',tone:'bg-[#eaf2e6]'},
  about:{eyebrow:'A LITTLE ABOUT US',icon:'sparkles',tone:'bg-[#f7eadb]'},
  campus:{eyebrow:'YOUR CAMPUS',icon:'map',tone:'bg-[#e8eef0]'},
}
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
  const [mode,setMode]=useState<string>(()=>{const initial=saved<string>('grind-interest','Market');return initial==='Learn'?'Lock in':initial})
  const [campus,setCampus]=useState(campuses[0])
  const [splash,setSplash]=useState(()=>!matchMedia('(prefers-reduced-motion: reduce)').matches&&!sessionStorage.getItem('grind-open'))
  const [cookies,setCookies]=useState(()=>!saved('grind-storage-notice',false))
  function dismissCookies(){try{localStorage.setItem('grind-storage-notice','true')}catch{/* Dismiss for this visit. */}setCookies(false)}
  const [notice,setNotice]=useState('')
  const [install,setInstall]=useState<(Event & {prompt:()=>Promise<void>})|null>(null)
  const [installPrompt,setInstallPrompt]=useState(false)
  const [iosInstallHelp,setIosInstallHelp]=useState(false)
  const [iosDevice]=useState(()=>/iPhone|iPad|iPod/i.test(navigator.userAgent))
  const [installDismissed,setInstallDismissed]=useState(()=>{try{return localStorage.getItem('grind-install-dismissed')==='true'}catch{return false}})
  const [notificationOpen,setNotificationOpen]=useState(false)
  useEffect(()=>{const timer=setTimeout(()=>{setSplash(false);sessionStorage.setItem('grind-open','1')},1480);return ()=>clearTimeout(timer)},[])
  useEffect(()=>{try{localStorage.setItem('grind-activity',JSON.stringify(activity.filter(a=>a.kind!=='Support')))}catch{/* Preview still works in memory. */}},[activity])
  useEffect(()=>{document.title=APP_NAME;document.documentElement.lang='en'},[])
  useEffect(()=>{const handler=(e:Event)=>{e.preventDefault();setInstall(e as Event & {prompt:()=>Promise<void>})};window.addEventListener('beforeinstallprompt',handler);return ()=>window.removeEventListener('beforeinstallprompt',handler)},[])
  useEffect(()=>{if(splash||cookies||installDismissed||view!=='landing')return;const timer=window.setTimeout(()=>setInstallPrompt(true),1800);return()=>window.clearTimeout(timer)},[splash,cookies,installDismissed,view])
  useEffect(()=>{if(import.meta.env.PROD && 'serviceWorker' in navigator) void navigator.serviceWorker.register('/sw.js').catch(()=>{})},[])
  function go(next:string){setNotice('');setSupport(false);setNotificationOpen(false);if(next==='engine')setSupportKey(k=>k+1);setView(next);window.scrollTo(0,0)}
  const signup=()=>go('welcome')
  const username=profile.name.trim().toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
  const brand=<><img src="/grind.svg" width="28" height="28" alt="" className="rounded-lg"/><span className="text-[28px] font-bold tracking-[-.07em]">{APP_NAME.toLowerCase()}</span></>
  function dismissInstall(){try{localStorage.setItem('grind-install-dismissed','true')}catch{}setInstallDismissed(true);setInstallPrompt(false)}
  return <div className="grind min-h-screen bg-[var(--bg)] text-[var(--ink)]">
    {splash && <Splash quote={quote}/>}
    <div className="mx-auto flex min-h-[76px] max-w-[1280px] items-center justify-between gap-3 px-5 md:px-12">
      <button className="flex min-h-11 items-center gap-2" aria-label="Grind home" onClick={()=>go('landing')}>{brand}</button>
      <nav aria-label="Main navigation" className={`glass-surface mobile-glass ${view==='engine'?'fixed inset-x-5 bottom-4 z-20 flex':'hidden'} justify-center gap-1 rounded-full px-2 sm:static sm:flex`}>{modes.map(item=><button key={item} className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full px-3 text-sm text-[var(--muted)] transition-colors hover:text-[var(--ink)] aria-pressed:bg-[#e8f0e7] aria-pressed:font-semibold" aria-pressed={view==='engine'&&mode===item} onClick={()=>{setMode(item);go('engine')}}><Icon name={item==='Market'?'shopping-bag':item==='Work'?'briefcase':'sparkles'} size={15}/>{item}</button>)}<button className="min-h-11 whitespace-nowrap rounded-full px-3 text-sm text-[var(--muted)] transition-colors hover:text-[var(--ink)]" onClick={()=>go('about')}>About</button></nav>
      <div className="relative flex items-center gap-2"><button className="relative grid size-11 place-items-center rounded-full border border-[var(--line)] transition-colors hover:bg-[var(--surface)]" aria-label="Notifications" aria-expanded={notificationOpen} onClick={()=>setNotificationOpen(!notificationOpen)}><Icon name="bell"/><span className="absolute right-2 top-2 size-2 rounded-full bg-[#39a96b]"/></button><button className={primary} onClick={profile.name?()=>go('profile'):signup}>{profile.name?'My profile':'Get started'} <Icon name="arrow-up-right" size={16}/></button>
        {notificationOpen&&<section aria-label="Notifications" className="glass-surface absolute right-0 top-14 z-30 w-[min(360px,calc(100vw-32px))] rounded-2xl p-4 shadow-xl"><div className="flex items-center justify-between"><h2 className="font-bold">Your campus updates</h2><button className="grid size-9 place-items-center rounded-full text-sm text-[var(--muted)] transition-colors hover:bg-white" aria-label="Close notifications" onClick={()=>setNotificationOpen(false)}><Icon name="x"/></button></div><button className="mt-3 flex w-full items-start gap-3 rounded-xl bg-[#edf4ea] p-3 text-left transition-colors hover:bg-[#e3efe1]" onClick={()=>{setNotificationOpen(false);setMode('Market');go('engine')}}><span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-[#315b3e]"><Icon name="shopping-bag" size={17}/></span><span><strong className="block text-sm">Find something close</strong><span className="text-sm text-[var(--muted)]">Explore food, services, and new campus finds.</span></span></button><button className="mt-2 flex w-full items-start gap-3 rounded-xl p-3 text-left transition-colors hover:bg-white/70" onClick={()=>{setNotificationOpen(false);go('engine');setSupport(false)}}><span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#f7e9d8] text-[#7b4a2d]"><Icon name="briefcase" size={17}/></span><span><strong className="block text-sm">Make your next move</strong><span className="text-sm text-[var(--muted)]">Browse campus opportunities and build something new.</span></span></button></section>}
      </div>
    </div>
    {view==='landing'? <>
      <main className="screen-arrival mx-auto max-w-[1280px] px-5 md:px-12">
        <section className="grid items-center gap-10 py-12 lg:grid-cols-[1.1fr_1fr] lg:py-[72px]">
          <div><p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#dce3da] bg-white/70 px-3 py-1.5 text-xs font-semibold tracking-[.12em] text-[#315b3e]"><span className="size-1.5 rounded-full bg-[#c88345]"/>MARKET · WORK · LOCK IN</p>
          <h1 className="text-[clamp(3.2rem,7vw,7.2rem)] leading-[.91] font-bold tracking-[-.09em]">Campus life,<br/><span className="hero-accent">closer.</span></h1>
          <p className="mt-7 max-w-[450px] text-lg leading-relaxed text-[var(--muted)]">Find your people, discover what’s close, and make campus life work for you. Shop, find work, or lock in with a new skill.</p>
          <div className="mt-8 flex flex-wrap gap-3"><button className={primary} onClick={signup}>Get started <Icon name="arrow-up-right" size={16}/></button><a className={button} href="#engines">Explore Grind <Icon name="arrow-right" size={16}/></a></div>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--muted)]"><span className="inline-flex items-center gap-2"><Icon name="map-pin" size={15} className="text-[#315b3e]"/>Explore {campuses.length} campuses</span><span className="h-4 w-px bg-[var(--line)]"/><span>One place to start</span></div>
          </div><PhonePreview/>
        </section>
      </main>
      <CampusTicker campuses={campuses} open={name=>{setCampus(name);go('campus')}}/>
      <section id="engines" className="mx-auto max-w-[1280px] px-5 py-16 md:px-12 md:py-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div><p className="font-mono text-xs tracking-[.2em] uppercase text-[var(--muted)]">Three ways to make it yours</p><h2 className="mt-3 text-4xl font-bold tracking-[-.07em] sm:text-5xl">Campus, on your terms.</h2></div>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--muted)]">A marketplace for student finds, opportunities to earn, and room to focus.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">{modes.map((item,i)=><button key={item} className={`${panel} group rounded-[24px] p-6 text-left hover:-translate-y-1 hover:border-[#b9c9b5] hover:shadow-[0_20px_50px_#263b2814] sm:p-7`} onClick={()=>{setMode(item);go('engine')}}>
          <span className="flex items-center justify-between"><span className={`grid size-12 place-items-center rounded-2xl ${['bg-[#eaf2e6] text-[#315b3e]','bg-[#f7eadb] text-[#8a552d]','bg-[#eeeaf4] text-[#5b4b73]'][i]}`}><Icon name={item==='Market'?'shopping-bag':item==='Work'?'briefcase':'sparkles'} size={20}/></span><span className="font-mono text-xs tracking-[.15em] text-[var(--muted)]">0{i+1} / 03 <Icon className="ml-1 inline-block transition-transform group-hover:translate-x-1" name="arrow-right" size={15}/></span></span>
          <span className="mt-7 block text-2xl font-bold tracking-tight">{item}</span>
          <span className="mt-2 block max-w-xs text-sm leading-relaxed text-[var(--muted)]">{['Shop what’s close, and find your next favourite spot.','Find gigs, share your skills, and make something happen.','Build a routine, learn together, and stay in motion.'][i]}</span>
        </button>)}</div>
      </section>
    </>: view==='engine'? <Workspace key={supportKey} name={profile.name} initialTab={support?'Support':'Browse'} mode={mode==='All of them'?'Market':mode} setMode={setMode} campus={profile.name?profile.campus:campus} activity={activity} save={a=>setActivity(list=>[a,...list.filter(old=>old.id!==a.id)])} profile={()=>go(profile.name?'profile':'welcome')}/>: <main className="screen-arrival mx-auto max-w-3xl px-5 py-12 md:py-20">
      <button className={button} onClick={()=>go(({intent:'welcome',signin:'intent',setup:'signin',edit:'profile'} as Record<string,string>)[view] || 'landing')}><Icon name="arrow-left" size={16}/>Back</button>
      <section className={`${panel} mt-6 p-6 md:p-10`}>
        <div className={`mb-7 flex items-start justify-between gap-5 rounded-[22px] p-5 md:p-7 ${pageHeaders[view]?.tone ?? 'bg-[#eaf2e6]'}`}>
          <div className="min-w-0"><p className="font-mono text-xs uppercase tracking-[.2em] text-[var(--muted)]">{pageHeaders[view]?.eyebrow}</p>
          <h1 className="mt-4 break-words text-4xl font-bold leading-[1.08] tracking-[-.06em] md:text-5xl">{({welcome:quote,about:quote,intent:'What brings you here?',signin:'Make it yours.',setup:'Set up your profile.',edit:'Edit your profile.',profile:profile.name,campus,engine:mode} as Record<string,string>)[view]}</h1></div>
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/80 text-[#315b3e] shadow-sm"><Icon name={pageHeaders[view]?.icon ?? 'sparkles'} size={21}/></span>
        </div>
        {(view==='welcome'||view==='about')&&<><p className="mt-5 text-[var(--muted)]">Built for every Nigerian student who grinds.</p><button className={`${primary} mt-7`} onClick={()=>go(view==='welcome'?'intent':'welcome')}>Continue <Icon name="arrow-right" size={16}/></button></>}
        {view==='intent'&&<div className="mt-6 flex flex-wrap gap-2">{[...modes,'All of them'].map(option=><button className={`${button} ${mode===option?'!border-current':''}`} key={option} aria-pressed={mode===option} onClick={()=>setMode(option)}>{({'Market':'Buy and sell','Work':'Find work','Lock in':'Build a routine'})[option] || option}</button>)}<button className={primary} onClick={()=>go('signin')}>Continue <Icon name="arrow-right" size={16}/></button></div>}
        {view==='signin'&&<><p className="my-5 text-[var(--muted)]">Set up a preview profile. Grind will remember it in this browser. No online account is created.</p><button className={primary} onClick={()=>go('setup')}>Set up my profile</button></>}
        {(view==='setup'||view==='edit')&&<form className="mt-6 grid gap-4" onSubmit={e=>{e.preventDefault();if(!profile.name.trim()){setNotice('Enter your name.');return}try{localStorage.setItem('grind-profile',JSON.stringify({...profile,name:profile.name.trim()}));if(view==='setup')localStorage.setItem('grind-interest',JSON.stringify(mode));go(view==='edit'?'profile':'engine')}catch{setNotice('Could not save this profile on this device. Try removing the photo or freeing browser storage.')}}}>
          {(['name','campus','course','level','skills','bio'] as const).map(key=><label key={key} className="grid gap-2 text-sm capitalize">{key}{['skills','bio'].includes(key)?' (optional)':''}<input className={field} required={!['skills','bio'].includes(key)} list={key==='campus'?'campuses':undefined} value={profile[key]} onChange={e=>setProfile({...profile,[key]:e.target.value})}/></label>)}<datalist id="campuses">{campuses.map(c=><option key={c} value={c}/>)}</datalist>
          <label className="grid gap-2 text-sm">Profile photo (optional in preview)<input className={`${field} py-3`} type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>{const file=e.target.files?.[0];if(!file)return;if(file.size>1000000){setNotice('Choose a photo under 1 MB.');return}const reader=new FileReader();reader.onload=()=>{setProfile(p=>({...p,photo:String(reader.result)}));setNotice('Photo ready.')};reader.readAsDataURL(file)}}/></label><button className={`${primary} justify-self-start`}>Save profile</button>
        </form>}
        {view==='profile'&&<>
          <div className="mt-5 flex items-center gap-4 rounded-xl border border-[var(--line)] bg-[var(--glass)] p-4 backdrop-blur-xl">          <div className="relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-full bg-[#e6efe4] text-2xl font-bold">{profile.name.slice(0,1)}{profile.photo&&<img className="absolute inset-0 size-full object-cover" src={profile.photo} alt="" onError={e=>{e.currentTarget.style.display='none'}}/>}</div>
            <div>
              <p className="font-semibold">{profile.name}</p>
              <p className="text-[var(--muted)] small">@{username || 'username'}</p>
            </div>
            {profile.verified && <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-[#e6efe4] text-[#334134]">Verified</span>}
            <p className="text-[var(--muted)] mt-1">{profile.campus} · {profile.course} · {profile.level}</p>
          <p className="mt-5 text-[var(--muted)]">{profile.bio || 'Add a short bio so people know what you do.'}</p><p className="mt-2 text-sm">Skills: {profile.skills || 'None added yet'}</p>
          <div className="my-6 grid grid-cols-2 gap-3 md:grid-cols-4">{[['Gigs completed',proof.filter(a=>a.kind==='Gig').length],['Sales made',0],['Sessions finished',proof.filter(a=>a.kind==='Course').length],['Ratings',proof.filter(a=>a.status==='Rated').length]].map(([label,count])=><div className={`${panel} p-3`} key={label}><strong className="block text-2xl">{count}</strong><span className="text-sm">{label}</span></div>)}</div>
          <h2 className="text-xl font-bold">Work timeline</h2>{proof.length?<ul className="mt-2 list-inside list-disc">{proof.map(a=><li key={a.id}>{a.title} · {a.status}</li>)}</ul>:<p className="mt-2 text-[var(--muted)]">No work recorded yet. {quote}</p>}
          <p className="mt-4 break-all text-sm text-[var(--muted)]">Future public link: {APP_URL}/{username || 'username'} (not published)</p><div className="mt-6 flex flex-wrap gap-2"><button className={primary} onClick={()=>go('edit')}>Edit profile</button><button className={button} onClick={()=>window.print()}>Print or save PDF</button>{install&&<button className={button} onClick={()=>{void install.prompt();setInstall(null)}}>Install Grind</button>}</div>
        </div>
        </>}
        {view==='campus'&&<><p className="mt-5 text-[var(--muted)]">Explore food, services, campus finds, and opportunities around {campus}.</p><button className={`${primary} mt-5`} onClick={()=>{setMode('Market');go('engine')}}>Browse campus market</button></>}
        <p role="status" className="mt-3 text-sm text-[var(--muted)]">{notice}</p>
      </section>
    </main>}
    <footer className="border-t border-[var(--line)] bg-[#fafbf9]"><div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 pt-5 pb-24 sm:pb-5 md:px-12"><p className="text-sm font-semibold text-[#315b3e]">Good things happen when we lock in.</p><nav aria-label="Footer" className="flex flex-wrap gap-x-5 text-sm text-[var(--muted)]"><button className="min-h-11 hover:underline" onClick={()=>go('about')}>About</button><button className="min-h-11 hover:underline" onClick={()=>setCookies(true)}>Cookies &amp; storage</button><button className="min-h-11 hover:underline" onClick={()=>{go('engine');setSupport(true)}}>Have something to offer? Talk to us.</button></nav></div></footer>
{view==='engine'&&<AIWidget/>}

    {installPrompt&&!splash&&<div className="fixed inset-0 z-40 grid place-items-end bg-[#101a16]/35 p-4 sm:place-items-center" onClick={e=>{if(e.target===e.currentTarget)dismissInstall()}}><section role="dialog" aria-modal="true" aria-labelledby="install-title" className="glass-surface w-full max-w-md rounded-[28px] p-6 sm:p-7"><div className="flex items-start justify-between"><div><p className="text-sm font-semibold text-[#315b3e]">A little closer</p><h2 id="install-title" className="mt-2 text-2xl font-bold tracking-tight">Add Grind to your home screen</h2></div><button className="grid size-10 place-items-center rounded-full transition-colors hover:bg-white" aria-label="Close install prompt" onClick={dismissInstall}><Icon name="x"/></button></div><p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">Open your campus feed in one tap, just like an app.</p>
        {iosInstallHelp?<ol className="mt-4 grid gap-2 text-sm text-[var(--ink)]">{iosDevice?<><li><span className="font-semibold">1.</span> Tap the Share button <span aria-hidden="true">↑</span> in Safari.</li><li><span className="font-semibold">2.</span> Choose <strong>Add to Home Screen</strong>.</li><li><span className="font-semibold">3.</span> Tap <strong>Add</strong> to finish.</li></>:<><li><span className="font-semibold">1.</span> Open your browser menu or address-bar install icon.</li><li><span className="font-semibold">2.</span> Choose <strong>Install Grind</strong> or <strong>Add to Home Screen</strong>.</li><li><span className="font-semibold">3.</span> Confirm to add Grind to your device.</li></>}</ol>:<div className="mt-5 flex flex-wrap gap-2"><button className={primary} onClick={()=>{if(install){void install.prompt();setInstallPrompt(false)}else setIosInstallHelp(true)}}>{install?'Install Grind':'How to install'} <Icon name="arrow-up-right" size={16}/></button><button className={button} onClick={dismissInstall}>Maybe later</button></div>}
        {iosInstallHelp&&<button className={`${button} mt-4`} onClick={dismissInstall}>Got it</button>}</section></div>}
    {notificationOpen&&<button aria-label="Close notifications" className="fixed inset-0 z-20 cursor-default" onClick={()=>setNotificationOpen(false)}/>}

{cookies&&!splash&&<aside aria-labelledby="storage-heading" className="glass-surface storage-entry fixed inset-x-4 bottom-20 z-30 max-h-[60dvh] overflow-y-auto rounded-[24px] p-5 sm:right-6 sm:bottom-6 sm:left-auto sm:w-[420px]"><h2 id="storage-heading" className="font-bold">Cookies and browser storage</h2><p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">Grind uses browser storage to remember your profile and preview activity on this device. This preview doesn’t set advertising or analytics cookies.</p><button className={`${primary} mt-4`} onClick={dismissCookies}>Got it</button></aside>}
  </div>
}
