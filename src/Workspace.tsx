import { useState } from 'react'
import { Greeting } from './Arrival'
import CampusMap from './CampusMap'
import { campuses } from './campuses'
import Icon, { type IconName } from './Icon'
import { workspaceNav } from './workspaceNav'

const money = (n:number) => `₦${n.toLocaleString('en-NG')}`
const paths = ['Price your first service','Build a portfolio','Prepare for an interview']
type Item = {id:string; title:string; category:string; campus:string; owner:string; price:number; art:number; distance?:number; duration?:string}
const items:Item[] = [
  {id:'jollof', title:'Jollof and grilled chicken',category:'Food',campus:campuses[0],owner:'Tomi’s Kitchen',price:3500,art:0,distance:2,duration:'5 min walk'},
  {id:'braids', title:'Knotless braids',category:'Services',campus:campuses[0],owner:'Braids by Dara',price:8500,art:1,distance:3,duration:'15 min walk'},
  {id:'notes', title:'Calculus study pack',category:'Books',campus:campuses[1],owner:'Ife Study Shop',price:2500,art:2,distance:1,duration:'3 min walk'},
  {id:'headphones', title:'Wireless headphones',category:'Tech',campus:campuses[1],owner:"Femi's Tech",price:15000,art:3,distance:5,duration:'8 min walk'},
  {id:'design',title:'Design a campus event flyer',category:'Gig',campus:campuses[0],owner:'Campus Creative Club',price:12000,art:2,distance:2,duration:'10 min walk'},
  {id:'tutor',title:'Tutor a first year student in calculus',category:'Gig',campus:campuses[1],owner:'Ife Study Group',price:8000,art:0,distance:1,duration:'5 min walk'},
  {id:'media', title:'Part time social media assistant',category:'Job',campus:campuses[1],owner:"Ife Studio",price:45000,art:3,distance:5,duration:'12 min walk'},
  {id:'smoothie',title:'Mango yoghurt smoothie',category:'Food',campus:campuses[2],owner:'Zee’s Fresh Blends',price:2200,art:0},
  {id:'photography',title:'Graduation portraits',category:'Services',campus:campuses[3],owner:'Lens by Tolu',price:12000,art:1},
  {id:'textbook',title:'Organic chemistry essentials',category:'Books',campus:campuses[4],owner:'The Campus Shelf',price:6800,art:2},
  {id:'phone-case',title:'Clear phone case + charm',category:'Tech',campus:campuses[5],owner:'Pocket Finds',price:4200,art:3},
  {id:'pastry',title:'Fresh cinnamon rolls · box of 4',category:'Food',campus:campuses[6],owner:'Baked by Nneka',price:3200,art:0},
  {id:'makeup',title:'Soft glam for your next event',category:'Services',campus:campuses[7],owner:'Face Card Studio',price:18000,art:1},
  {id:'hoodie',title:'Vintage varsity hoodie',category:'Tech',campus:campuses[8],owner:'Second Spin',price:9500,art:3},
  {id:'copywriting',title:'Write captions for a student brand',category:'Gig',campus:campuses[9],owner:'Ayo Creative',price:15000,art:2},
  {id:'maths-tutor',title:'First-year maths study partner',category:'Job',campus:campuses[10],owner:'Campus Learning Circle',price:10000,art:0},
  {id:'iced-coffee',title:'Iced coffee + banana bread',category:'Food',campus:campuses[1],owner:'The Daily Pour',price:2800,art:0},
  {id:'press-ons',title:'Hand-painted press-on nails',category:'Services',campus:campuses[2],owner:'Nails by Mimi',price:7500,art:1},
  {id:'laptop-stand',title:'Foldable laptop stand',category:'Tech',campus:campuses[3],owner:'Desk Buddy',price:11000,art:3},
  {id:'lecture-notes',title:'Biology lecture notes · full set',category:'Books',campus:campuses[4],owner:'Study Stack',price:1800,art:2},
  {id:'fruit-bowl',title:'Fruit bowl with honey yoghurt',category:'Food',campus:campuses[5],owner:'Good Morning Bowls',price:2500,art:0},
  {id:'wash-fold',title:'Wash & fold · 5 kg bag',category:'Services',campus:campuses[6],owner:'Fresh Press Laundry',price:6000,art:1},
  {id:'desk-lamp',title:'Rechargeable study lamp',category:'Tech',campus:campuses[7],owner:'Bright Corner',price:9200,art:3},
  {id:'novel-set',title:'Contemporary African fiction · set of 3',category:'Books',campus:campuses[8],owner:'Paperback Place',price:5200,art:2},
  {id:'shawarma',title:'Chicken shawarma · extra sauce',category:'Food',campus:campuses[9],owner:'Wrap House',price:3800,art:0},
  {id:'barber',title:'Fresh fade · book a time',category:'Services',campus:campuses[10],owner:'Cut by Kay',price:4500,art:1},
  {id:'earbuds',title:'Wireless earbuds · soft case included',category:'Tech',campus:campuses[11],owner:'Everyday Tech',price:12500,art:3},
  {id:'plantain',title:'Peppered plantain bowl',category:'Food',campus:campuses[2],owner:'Mama K’s Kitchen',price:1900,art:0},
  {id:'photocopy',title:'Print, bind & deliver lecture notes',category:'Services',campus:campuses[5],owner:'Print Spot',price:1200,art:2},
  {id:'backpack',title:'Everyday campus backpack',category:'Tech',campus:campuses[10],owner:'The Campus Shelf',price:14500,art:3},
  {id:'lasu-jollof',title:'Smoky jollof + grilled chicken',category:'Food',campus:campuses[6],owner:'Tomi’s Kitchen',price:3800,art:0},
  {id:'lasu-braids',title:'Knotless braids · student style',category:'Services',campus:campuses[6],owner:'Braids by Dara',price:8500,art:1},
]
const contacts = [...new Map(items.map(item=>[item.owner,item])).values()]
export type Activity = {id:string; title:string; kind:'Order'|'Gig'|'Job'|'Course'|'Invite'|'Support'|'Report'|'Verification'; status:string; price?:number; parts?:number; paid?:number; date?:number}
// Marketplace filter chips
const stages = ['Placed','Paid and held','Delivered','Confirmed','Released']
const gigStages = ['Applied','Worker selected','Funded and held','Submitted','Approved','Released','Rated']
const pathIcons = ['sparkles', 'book-open', 'briefcase'] as const
const btn='inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[var(--line)] px-5 text-sm font-semibold text-[#20301c] transition-[color,background-color,border-color,box-shadow,transform] duration-200 hover:border-current'
const act=`${btn} !border-[#0071e3] !bg-[#0071e3] !text-white`
const box='rounded-2xl border border-[var(--line)] bg-[var(--surface)] transition-[border-color,box-shadow,transform] duration-300'
const input='min-h-12 w-full rounded-xl border border-[var(--line)] bg-transparent px-3 py-2 text-sm transition-colors duration-200 focus:border-[#0071e3]'
const muted='text-sm leading-relaxed text-[var(--muted)]'
const eligible = (item:Item) => item.price >= 5000 && !['Gig','Job'].includes(item.category)
const categoryIcon = (category:string) => category==='Food'?'utensils':category==='Services'?'sparkles':category==='Books'?'book-open':'search'
const workspaceHeaders: Record<string,{eyebrow:string;title:string;description:string;icon:IconName;surface:string;iconSurface:string}> = {
  Activity:{eyebrow:'YOUR MOMENTUM',title:'Your progress, in motion',description:'Orders, applications and skill sessions saved on this device.',icon:'clock',surface:'bg-[#0071e3]/10',iconSurface:'bg-white text-[#0071e3]'},
  Wallet:{eyebrow:'MONEY, MADE CLEAR',title:'Your money, at a glance',description:'A clear record of what you’ve noted—never a live balance.',icon:'credit-card',surface:'bg-[#f8eee2]',iconSurface:'bg-white text-[#8a552d]'},
  Inbox:{eyebrow:'STAY IN THE LOOP',title:'Conversations, kept close',description:'Draft messages with sellers and people on campus; nothing gets sent.',icon:'mail',surface:'bg-[#edf0f7]',iconSurface:'bg-white text-[#52617d]'},
  Support:{eyebrow:'HERE TO HELP',title:'A hand when you need it',description:'Explore common questions or save a note to follow up later.',icon:'life-buoy',surface:'bg-[#f5efe5]',iconSurface:'bg-white text-[#7b5c3a]'},
  Settings:{eyebrow:'YOUR SPACE, YOUR WAY',title:'Make Grind feel like yours',description:'Tune your preferences for this visit. Notifications are not connected.',icon:'settings',surface:'bg-[#eeedf5]',iconSurface:'bg-white text-[#5b4b73]'},
  'Draft a post':{eyebrow:'MAKE THE NEXT MOVE',title:'Put an opportunity out there',description:'Write a gig or role and keep the draft on this device.',icon:'briefcase',surface:'bg-[#f7e9dc]',iconSurface:'bg-white text-[#8a552d]'},
}

const dateLabel = (date:number) => new Date(date).toLocaleDateString('en-NG',{day:'numeric',month:'short',year:'numeric'})
// No credit is issued or collected in this browser experience.
const planFor = (price:number,parts:number,start:number) => Array.from({length:parts},(_,i)=>{
  const payment = Math.floor(price/parts)
  const due = new Date(start)
  due.setDate(due.getDate()+i*7)
  return {amount:i===parts-1?price-payment*i:payment,due:due.getTime()}
})
function Schedule({price,parts,start,paid=0}:{price:number;parts:number;start:number;paid?:number}){
  return <ol className="divide-y divide-[#e0e5dc] rounded-xl border border-[#e0e5dc] bg-white px-4">{planFor(price,parts,start).map(({amount,due},i)=><li className="flex flex-wrap justify-between gap-x-3 gap-y-1 py-3 text-sm" key={i}><span>Part {i+1} · {dateLabel(due)}</span><span className="font-semibold">{money(amount)}{i<paid?' · Recorded':''}</span></li>)}</ol>
}
function FirstRun({step,onClose,onNext}:{step:number;onClose:()=>void;onNext:()=>void}){
  const steps=[
    ['Start with your campus','Choose a campus to find its marketplace, local spots, and community.'],
    ['Find people nearby','Pick an avatar and choose if you want to share your location. You’re always in control.'],
    ['Make a little progress','Browse, find work, or use Lock in to build a skill habit.'],
  ]
  if(step<0)return null
  const [title,detail]=steps[step]
  return <div className="fixed inset-0 z-40 grid place-items-center bg-[#10251d]/40 p-4"><section role="dialog" aria-modal="true" aria-labelledby="walkthrough-title" className="glass-surface w-full max-w-md rounded-[28px] p-6 sm:p-8"><div className="flex items-center justify-between"><span className="text-sm font-semibold text-[#315b3e]">A quick tour · {step+1} of {steps.length}</span><button aria-label="Close tour" className="grid size-10 place-items-center rounded-full transition-colors hover:bg-white" onClick={onClose}><Icon name="x" size={16}/></button></div><div className="mt-6 flex gap-1">{steps.map((_,index)=><span key={index} className={`h-1 flex-1 rounded-full ${index<=step?'bg-[#315b3e]':'bg-[#dce4da]'}`}/>)}</div><h2 id="walkthrough-title" className="mt-6 text-2xl font-bold tracking-tight">{title}</h2><p className="mt-3 leading-relaxed text-[var(--muted)]">{detail}</p><div className="mt-7 flex flex-wrap gap-2"><button className={act} onClick={step===steps.length-1?onClose:onNext}>{step===steps.length-1?'Let’s go':'Next'} <Icon name="arrow-right" size={16}/></button><button className={btn} onClick={onClose}>Skip tour</button></div></section></div>
}
function Art({i}:{i:number}){
  const colors=['#f0e4d1','#e9dfd6','#dce8d9','#e4e8ee']
  return <svg viewBox="0 0 320 145" className="h-36 w-full rounded-xl" role="img" aria-label={['Illustration of a takeaway bowl','Illustration of braided hair','Illustration of a notebook','Illustration of headphones'][i]} preserveAspectRatio="xMidYMid slice">
    <rect width="320" height="145" fill={colors[i]}/><circle cx="160" cy="73" r="57" fill="#fff" opacity=".48"/>
    {i===0?<g><ellipse cx="160" cy="76" rx="58" ry="30" fill="#a35a30"/><path d="M102 77h116l-14 27h-88Z" fill="#274836"/><ellipse cx="160" cy="73" rx="51" ry="18" fill="#d99043"/><path d="m147 69 22-12 22 12-20 14Z" fill="#874321"/><path d="m127 71 9 4m58-2 9-4" stroke="#34563b" strokeWidth="5"/></g>:i===1?<g fill="none" stroke="#594138" strokeWidth="10" strokeLinecap="round"><path d="M131 100q38-85 58-59t-17 70M115 95q36-75 52-57t-13 71M150 105q19-46 39-52t4 52"/></g>:i===2?<g transform="rotate(-12 160 73)"><rect x="124" y="29" width="74" height="88" rx="7" fill="#29513d"/><rect x="134" y="34" width="61" height="77" rx="4" fill="#faf7e8"/><path d="M144 51h40m-40 16h40m-40 16h32" stroke="#758b73" strokeWidth="3"/></g>:<g fill="none" stroke="#28394b" strokeWidth="9"><path d="M122 85V67a38 38 0 1 1 76 0v18"/><rect x="115" y="76" width="20" height="34" rx="8" fill="#62748b"/><rect x="185" y="76" width="20" height="34" rx="8" fill="#62748b"/></g>}
  </svg>
}
const lessons = ['List what the buyer will receive. Be specific about the outcome and timing.','Show what you made, how you made it, and what changed because of it.','Pick one real example. Explain the situation, your action, and the result.']
const faq = [
  ['Escrow','In the planned service, payment is held until delivery is confirmed or the dispute window closes. This preview never holds money.'],
  ['Verification','Grind plans to verify students by school email or student ID and selfie. Do not submit identity documents in this preview.'],
  ['Installments','Plans are seller approved or savings backed. Grind does not offer loans. Dates here are examples, not bills.'],
  ['Fees','Fees have not been published. No fee is charged in this preview.'],
  ['Post a gig','Open Work, select Draft a post, and describe what needs doing and how much you can pay.'],
  ['Become a seller','Use the seller introduction to describe your business. This preview saves it locally and does not send it.'],
]
export default function Workspace({mode,setMode,campus,activity,save,profile,initialTab,name}:{mode:string;setMode:(m:string)=>void;campus:string;activity:Activity[];save:(a:Activity)=>void;profile:()=>void;initialTab:string;name:string}){
  const [tab,setTab]=useState(initialTab)
  const [query,setQuery]=useState('')
  const [location,setLocation]=useState(campuses.includes(campus)?campus:'All campuses')
  const [category,setCategory]=useState('All')
  const [selected,setSelected]=useState<Item|null>(null)
  const [parts,setParts]=useState(1)
  const [plansOnly,setPlansOnly]=useState(false)
  const [drafts,setDrafts]=useState<Item[]>([])
  const [lesson,setLesson]=useState<number|null>(null)
  const [follow,setFollow]=useState<string[]>([])
  const [thread,setThread]=useState<Item|null>(null)
  const [messages,setMessages]=useState<{id:string;text:string}[]>([])
  const [inboxSearch,setInboxSearch]=useState('')
  const [feedback,setFeedback]=useState('')
  const [question,setQuestion]=useState(0)
  const [room,setRoom]=useState('')
  const [prefs,setPrefs]=useState<string[]>([])
  const [searchFocused,setSearchFocused]=useState(false)
  const [walkthroughStep,setWalkthroughStep]=useState(()=>{try{return localStorage.getItem('grind-walkthrough')?-1:0}catch{return -1}})
  const [searchTip,setSearchTip]=useState('')
  function navigate(next:string){setTab(next);setSelected(null);setThread(null);setFeedback('')}
  function changeMode(next:string){setMode(next);setCategory('All');setQuery('');setPlansOnly(false);navigate('Browse')}
  const work=mode==='Work', lockIn=mode==='Lock in'
  const pageHeader=workspaceHeaders[tab] ?? workspaceHeaders.Activity
  const current=[...items,...drafts].filter(i=>work?['Gig','Job'].includes(i.category):!['Gig','Job'].includes(i.category))
  const inboxContacts=contacts.filter(item=>`${item.owner} ${item.title}`.toLowerCase().includes(inboxSearch.trim().toLowerCase()))
  const searchSample=current.find(i=>location==='All campuses'||i.campus===location)?.title.split(/\s+/)[0].toLowerCase()||'campus finds'
  const limit=query.match(/under\s*₦?\s*([\d,.]+)\s*(k)?/i)
  const max=limit?Number(limit[1].replaceAll(',',''))*(limit[2]?1000:1):Infinity
  const term=query.replace(/under\s*₦?\s*[\d,.]+\s*k?/i,'').replace(/near me/i,'').trim().toLowerCase()
  const visible=current.filter(i=>(!plansOnly||eligible(i))&&(location==='All campuses'||i.campus===location)&&(category==='All'||i.category===category)&&i.price<=max&&`${i.title} ${i.category} ${i.owner} ${i.campus}`.toLowerCase().includes(term))
  const suggestions=query.trim()
    ? items.filter(i=>(location==='All campuses'||i.campus===location)&&`${i.title} ${i.category} ${i.owner} ${i.campus}`.toLowerCase().includes(query.toLowerCase().split(' under ')[0].trim())).slice(0,4)
    : items.filter(i=>(location==='All campuses'||i.campus===location)&&(!work||['Gig','Job'].includes(i.category))).slice(0,4)
  const pendingPlans=activity.filter(a=>a.kind==='Order'&&a.status==='Placed'&&(a.parts||1)>1)
  const partialTotal=pendingPlans.reduce((sum,a)=>sum+planFor(a.price||0,a.parts||1,a.date||Date.now()).slice(0,a.paid||0).reduce((total,p)=>total+p.amount,0),0)
  const order=selected?activity.find(a=>a.id===selected.id):undefined
  function add(item:Item,kind:Activity['kind'],status:string){save({id:item.id,title:item.title,kind,status,price:item.price,parts,paid:0,date:Date.now()});navigate('Activity')}
  function closeWalkthrough(){try{localStorage.setItem('grind-walkthrough','done')}catch{}setWalkthroughStep(-1)}
  function nextWalkthrough(){if(walkthroughStep>=2)closeWalkthrough();else setWalkthroughStep(step=>step+1)}
  if(tab==='Nearby')return <><CampusMap campus={campus} items={items} onNavigate={navigate} onOpenItem={item=>{navigate('Browse');setSelected(item)}}/><FirstRun step={walkthroughStep} onClose={closeWalkthrough} onNext={nextWalkthrough}/></>
  return <><main className="screen-arrival mx-auto max-w-[1320px] px-5 py-6 md:px-10 lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-8">
    <aside className="mb-5 self-start rounded-2xl border border-[#e0e5dc] bg-[#f6f8f4] p-3 lg:sticky lg:top-5">
      <p className="px-3 py-2 text-sm font-bold">Your workspace</p>
      <nav aria-label="Workspace" className="flex flex-wrap gap-2 lg:grid">{workspaceNav.map(({label,icon})=><button className={`${btn} lg:justify-start ${tab===label?'border-[#c6d6c3] bg-[#eaf4e7]':''}`} key={label} aria-pressed={tab===label} onClick={()=>navigate(label)}><Icon name={icon} size={16}/>{label}</button>)}<button className={`${btn} lg:justify-start`} onClick={profile}><Icon name="user" size={16}/>Profile</button></nav>
    </aside>
    <div className="min-w-0">
      <div className="mb-5 flex flex-wrap items-center gap-2">{['Market','Work','Lock in'].map(m=><button className={`${btn} ${mode===m?'border-[#c6d6c3] bg-[#eaf4e7]':''}`} key={m} aria-pressed={mode===m} onClick={()=>changeMode(m)}><Icon name={m==='Market'?'shopping-bag':m==='Work'?'briefcase':'sparkles'} size={16}/>{m}</button>)}</div>
      {tab==='Browse'?<div className="glass-surface greeting-surface mb-5 rounded-[28px] p-6 sm:p-8">
        <div className="flex items-start justify-between gap-5">
          <div className="min-w-0 flex-1"><p className="text-sm font-semibold text-[#426346]">{name?campus:'Grind campus workspace'}</p>{!selected&&name?<Greeting name={name}/>:<h1 className="mt-2 break-words text-3xl font-bold tracking-tight sm:text-5xl">{selected?.title||(work?'Find work. Build proof.':lockIn?'Make time to lock in.':'Find it on campus.')}</h1>}
            {!selected&&<p className={`mt-3 ${muted}`}>{work?'Find opportunities and build your work record.':lockIn?'Find your focus, learn together, and keep a little momentum.':'See what’s available on and around campus.'}</p>}
            {!selected&&name&&activity.length>0&&<button className={`${btn} mt-4`} onClick={()=>navigate('Activity')}>{pendingPlans.length?`Continue payment plan (${pendingPlans.length})`:'Pick up where you left off'}</button>}
          </div>
          <span className={`grid size-12 shrink-0 place-items-center rounded-2xl ${work?'bg-[#fff4e8] text-[#915b2f]':lockIn?'bg-[#f0ecf7] text-[#594c70]':'bg-[#eaf2e6] text-[#315b3e]'}`}><Icon name={work?'briefcase':lockIn?'sparkles':'shopping-bag'} size={21}/></span>
        </div>
      </div>:<div className={`relative isolate mb-5 overflow-hidden rounded-[28px] border border-[var(--line)] p-6 sm:p-8 ${pageHeader.surface}`}>
        <div className="pointer-events-none absolute -right-10 -top-14 size-40 rounded-full border border-current/10"/>
        <div className="relative flex items-start justify-between gap-5">
          <div className="min-w-0"><p className="font-mono text-xs uppercase tracking-[.18em] text-[var(--muted)]">{pageHeader.eyebrow}</p><h1 className="mt-3 max-w-2xl text-3xl font-bold leading-tight tracking-[-.05em] sm:text-4xl">{pageHeader.title}</h1><p className={`mt-3 max-w-xl ${muted}`}>{pageHeader.description}</p></div>
          <span className={`grid size-12 shrink-0 place-items-center rounded-2xl shadow-sm ${pageHeader.iconSurface}`}><Icon name={pageHeader.icon} size={21}/></span>
        </div>
      </div>}
      {tab==='Browse'&&!lockIn&&!selected&&<>
        <div className="relative z-10 mb-4 grid gap-2 sm:grid-cols-[1fr_210px]"><label className="relative block"><span className="sr-only">Search campus finds</span><Icon className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" name="search"/><input className={`${input} grind-search pl-11 pr-10`} aria-label="Search campus finds" aria-expanded={searchFocused} placeholder={`Try ${searchSample} or seller name`} value={query} onFocus={()=>setSearchFocused(true)} onBlur={()=>window.setTimeout(()=>setSearchFocused(false),150)} onChange={e=>setQuery(e.target.value)}/>{query&&<button type="button" className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-[var(--muted)] transition-colors hover:bg-white" aria-label="Clear search" onClick={()=>{setQuery('');setSearchTip('')}}><Icon name="x" size={16}/></button>}{searchFocused&&<div className="glass-surface absolute inset-x-0 top-[calc(100%+8px)] rounded-2xl p-3 shadow-xl"><p className="px-2 pb-2 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">{query?'Suggestions for you':'Try searching'}</p>{suggestions.length? suggestions.map(item=><button key={item.id} type="button" className="flex min-h-11 w-full items-center gap-3 rounded-xl px-2 text-left text-sm transition-colors hover:bg-white/80" onMouseDown={e=>e.preventDefault()} onClick={()=>{setQuery(item.id.startsWith('suggest-')?item.title:item.title);setSearchTip('Showing matches for your search');setSearchFocused(false)}}><span className="grid size-8 place-items-center rounded-lg bg-[#edf4ea] text-[#315b3e]"><Icon name={categoryIcon(item.category)} size={16}/></span><span className="min-w-0 flex-1 truncate">{item.title}</span><span className="text-xs text-[var(--muted)]">{item.category}</span></button>):<p className="px-2 py-2 text-sm text-[var(--muted)]">No quick matches yet. Keep typing to search all listings.</p>}</div>}</label><select className={input} aria-label="Campus" value={location} onChange={e=>setLocation(e.target.value)}>{['All campuses',...campuses].map(c=><option key={c}>{c}</option>)}</select></div>
        {searchTip&&<p className={`-mt-2 mb-3 ${muted}`} role="status">{searchTip}</p>}
        <div className="mb-5 flex flex-wrap gap-2">{['All',...(work?['Gig','Job']:['Food','Services','Books','Tech'])].map(c=><button key={c} aria-pressed={category===c} className={btn} onClick={()=>setCategory(c)}>{c}</button>)}{work?<button className={act} onClick={()=>navigate('Draft a post')}>Draft a post</button>:<button className={btn} aria-pressed={plansOnly} onClick={()=>setPlansOnly(!plansOnly)}>Pay small small</button>}</div>
        <p className={`mb-3 ${muted}`}>{visible.length} {work?'opportunities':'listings'} · across your campus community</p>
        <div className="grid gap-4 sm:grid-cols-2">{visible.map(item=><button key={item.id} className={`${box} text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9eae9c] hover:shadow-md`} onClick={()=>{setSelected(item);setParts(plansOnly?3:1)}}><Art i={item.art}/><span className={`mt-4 block ${muted}`}>{item.category} · {item.campus}</span><strong className="mt-1 block text-lg">{item.title}</strong><span className={`block ${muted}`}>{item.owner}</span><strong className="mt-3 block">{money(item.price)}</strong>{eligible(item)&&<span className="mt-2 inline-flex rounded-full bg-[#eaf4e7] px-3 py-1 text-sm font-semibold text-[#214c30]">Pay small small</span>}</button>)}</div>
        {!visible.length&&<p className={box}>Nothing matched. Try another search or campus.</p>}
      </>}
      {tab==='Browse'&&selected&&<section className={box}><button className={btn} onClick={()=>setSelected(null)}>Back to results</button><div className="my-4"><Art i={selected.art}/></div><p className={muted}>{selected.owner} · {selected.campus}</p><p className="my-3 text-2xl font-bold">{money(selected.price)}</p>
        {eligible(selected)&&!order&&<fieldset className="my-5 grid max-w-md gap-3 rounded-2xl bg-[#f0f5ee] p-4"><legend className="px-2 font-bold">Pay small small</legend><label className="grid gap-2 text-sm">Choose how to pay<select className={input} value={parts} onChange={e=>setParts(Number(e.target.value))}>{[1,2,3].map(n=><option value={n} key={n}>{n===1?'Pay in full':`Split into ${n} weekly payments`}</option>)}</select></label>{parts>1&&<><Schedule price={selected.price} parts={parts} start={Date.now()}/><p className={muted}>The total stays {money(selected.price)}. No loan or real charge.</p></>}</fieldset>}
        {!order&&<p className={`mb-3 ${muted}`}>{work?'Applications are saved on this device, not sent to an employer.':'This order is saved on this device. No payment will be taken.'}</p>}
        <div className="flex flex-wrap gap-2"><button className={act} onClick={()=>order?navigate('Activity'):add(selected,work?(selected.category as 'Gig'|'Job'):'Order',work?'Applied':'Placed')}>{order?'View activity':work?'Save application':'Save order'}</button><button className={btn} onClick={()=>{const item=selected;navigate('Inbox');setThread(item)}}>Message {work?'poster':'seller'}</button><button className={btn} onClick={()=>{save({id:`report-${selected.id}`,title:selected.title,kind:'Report',status:'Saved for this visit'});setFeedback('Report saved on this device. Nothing was sent.')}}>Report</button></div>
      </section>}
      {tab==='Browse'&&lockIn&&<div className="grid gap-4"><section className={`${box} p-5 sm:p-7`}><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-xl font-bold">A little progress adds up</h2><p className={`mt-1 ${muted}`}>Pick a short path and make it yours.</p></div><span className="rounded-full bg-[#eaf4e7] px-3 py-1 text-sm font-semibold text-[#214c30]">Your pace, your way</span></div><div className="mt-4 grid gap-3 sm:grid-cols-3">{paths.map((p,i)=><button key={p} className="rounded-2xl border border-[var(--line)] bg-white p-4 text-left transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-1 hover:border-[#c5d5c1] hover:shadow-lg" aria-pressed={lesson===i} onClick={()=>setLesson(i)}><span className="grid size-10 place-items-center rounded-xl bg-[#0071e3]/10 text-[#0071e3]"><Icon name={pathIcons[i]} size={18}/></span><strong className="mt-4 block">{p}</strong><span className={`mt-1 block ${muted}`}>{['10 min · Start small','15 min · Make it real','12 min · Show your value'][i]}</span>{activity.some(a=>a.id===`course-${i}`)&&<span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#0071e3]">Completed <Icon name="check" size={15}/></span>}</button>)}</div>{lesson!==null&&<div className="mt-4 rounded-2xl bg-[#0071e3]/10 p-4"><h3 className="font-bold">{paths[lesson]}</h3><p className={`my-3 ${muted}`}>{lessons[lesson]}</p><button className={act} onClick={()=>save({id:`course-${lesson}`,title:paths[lesson],kind:'Course',status:'Finished'})}>{activity.some(a=>a.id===`course-${lesson}`)?'Completed':'Mark as complete'}</button></div>}</section><section className={`${box} p-5`}><h2 className="text-xl font-bold">Find your people</h2><div className="mt-3 flex flex-wrap gap-2">{['Campus study group','Design skill swap','First year maths'].map(s=><button key={s} className={btn} aria-pressed={follow.includes(s)} onClick={()=>setFollow(follow.includes(s)?follow.filter(f=>f!==s):[...follow,s])}>{follow.includes(s)?'Following: ': 'Join: '}{s}</button>)}</div><label className="mt-4 grid max-w-sm gap-2 text-sm">Study rooms<select className={input} value={room} onChange={e=>setRoom(e.target.value)}><option value="">Choose a room</option><option>Calculus practice</option><option>Portfolio feedback</option></select></label>{room&&<p className={`mt-2 ${muted}`}>{room} is a campus room concept. Live audio is not connected.</p>}</section></div>}
      {tab==='Draft a post'&&<form className={`${box} grid gap-3`} onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);setDrafts([...drafts,{id:crypto.randomUUID(),title:String(f.get('title')),price:Number(f.get('price')),category:String(f.get('type')),campus:String(f.get('campus')),owner:'Your local draft',art:2}]);setCategory('All');setLocation('All campuses');setQuery('');navigate('Browse')}}><label>Title<input className={input} name="title" required/></label><label>Budget in naira<input className={input} name="price" type="number" min="1" max="100000000" required/></label><label>Type<select className={input} name="type"><option>Gig</option><option>Job</option></select></label><label>Campus<select className={input} name="campus">{campuses.map(c=><option key={c}>{c}</option>)}</select></label><button className={act}>Save post to this device</button></form>}
      {tab==='Activity'&&<div className="grid gap-3">
        {activity.some(a=>a.kind==='Order'||a.kind==='Gig')&&<p className={muted}>These records stay on this device. No money is held or released.</p>}
        {!activity.length&&<p className={box}>Nothing on your record yet. Try an order, application, or lesson.</p>}
        {activity.map(a=>{
          const steps=a.kind==='Order'?stages:a.kind==='Gig'?gigStages:[]
          const next=steps[steps.indexOf(a.status)+1]
          const count=a.parts||1
          const paid=a.paid||0
          const start=a.date||Date.now()
          const plan=a.kind==='Order'&&count>1
          const due=plan&&a.status==='Placed'?planFor(a.price||0,count,start)[paid]:undefined
          return <section className={box} key={a.id}>
            <p className={muted}>{a.kind} · {a.status}{a.price?` · ${money(a.price)}`:''}</p>
            <h2 className="my-2 break-words font-bold">{a.title}</h2>
            {plan&&<div className="mb-3 grid gap-2"><p className={muted}>Pay small small · {paid} of {count} parts recorded</p><Schedule price={a.price||0} parts={count} start={start} paid={paid}/></div>}
            <div className="flex flex-wrap gap-2">
              {steps.includes(a.status)&&next&&<button className={btn} onClick={()=>save({...a,status:due&&paid+1<count?a.status:next,paid:due?paid+1:a.paid})}>{due?`Record ${money(due.amount)} locally`:`Record: ${next}`}</button>}
              {['Paid and held','Delivered','Funded and held','Submitted'].includes(a.status)&&<button className={btn} onClick={()=>save({...a,status:'Disputed'})}>Record a dispute</button>}
            </div>
          </section>
        })}
      </div>}
      {tab==='Wallet'&&<section className={box}><h2 className="text-xl font-bold">Payment records</h2><div className="mt-4 grid gap-3 sm:grid-cols-2">{[['Recorded as held',activity.filter(a=>['Paid and held','Delivered','Confirmed','Funded and held','Submitted','Approved','Disputed'].includes(a.status))],['Recorded as released',activity.filter(a=>['Released','Rated'].includes(a.status))]].map(([label,entries],i)=><div className="rounded-xl bg-[#f0f4ec] p-4" key={String(label)}><p>{String(label)}</p><strong className="text-2xl">{money((i===0?partialTotal:0)+(entries as Activity[]).reduce((sum,a)=>sum+(a.price||0),0))}</strong></div>)}</div><p className={`mt-3 ${muted}`}>These totals are based on local records, not a live balance.</p></section>}
      {tab==='Nearby'&&<section className={box}><h2 className="text-xl font-bold">Find vendors near campus</h2><label className="my-3 grid max-w-sm gap-2 text-sm">Campus<select className={input} value={location} onChange={e=>setLocation(e.target.value)}>{['All campuses',...campuses].map(c=><option key={c}>{c}</option>)}</select></label><p className={muted}>Sample results. Distance, travel times, and opening status are not live.</p>{items.filter(i=>['Food','Services','Books'].includes(i.category)&&(location==='All campuses'||location===i.campus)).map(i=><div key={i.id} className="mt-4 border-t border-[#e0e5dc] pt-4"><p className="font-bold">{i.owner}</p><p className={muted}>{i.campus} · Sample: {i.art+1} km · {(i.art+1)*12} min on foot</p><a className={btn} href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(i.campus)}`} target="_blank" rel="noreferrer">Open campus in Maps</a></div>)}<form className="mt-5 flex flex-wrap gap-2" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);save({id:crypto.randomUUID(),title:String(f.get('vendor')),kind:'Invite',status:'Draft only'});setFeedback('Invite drafted. No vendor was contacted.');e.currentTarget.reset()}}><label className="grid gap-1 text-sm">Vendor not on Grind<input className={input} name="vendor" required/></label><button className={`${btn} self-end`}>Draft invite</button></form></section>}
      {tab==='Inbox'&&<section className={`${box} overflow-hidden`}>
        <div className="grid md:grid-cols-[minmax(260px,0.82fr)_1.18fr]">
          <div className="border-b border-[var(--line)] p-4 md:border-r md:border-b-0">
            <div className="flex items-start justify-between gap-3"><div><h2 className="font-bold">Campus contacts</h2><p className={`mt-1 ${muted}`}>Start with a seller or opportunity.</p></div><span className="rounded-full bg-[#edf0f7] px-2.5 py-1 text-xs font-semibold text-[#52617d]">{contacts.length}</span></div>
            <label className="relative mt-4 block"><span className="sr-only">Search campus contacts</span><Icon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" name="search" size={16}/><input className={`${input} pl-9`} aria-label="Search campus contacts" placeholder="Find a person or listing" value={inboxSearch} onChange={e=>setInboxSearch(e.target.value)}/></label>
            <div className="mt-3 grid max-h-[430px] gap-1 overflow-y-auto pr-1">
              {inboxContacts.map(item=><button type="button" key={item.owner} className={`flex min-h-[68px] items-center gap-3 rounded-xl px-2.5 text-left transition-colors hover:bg-[#f5f7f3] ${thread?.owner===item.owner?'bg-[#edf4ea]':''}`} aria-pressed={thread?.owner===item.owner} onClick={()=>setThread(item)}>
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#e7e2d9] text-sm font-bold text-[#425448]">{item.owner.slice(0,1)}</span>
                <span className="min-w-0 flex-1"><strong className="block truncate text-sm">{item.owner}</strong><span className="block truncate text-xs text-[var(--muted)]">{item.title}</span></span><Icon name="chevron-right" size={16} className="shrink-0 text-[var(--muted)]"/>
              </button>)}
              {!inboxContacts.length&&<p className={`rounded-xl bg-[#f7f8f5] p-4 ${muted}`}>No contacts match. Try another search.</p>}
            </div>
          </div>
          <div className="min-w-0 p-4 sm:p-6">
            {thread?<><div className="flex items-center gap-3 border-b border-[var(--line)] pb-4"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#e7e2d9] font-bold text-[#425448]">{thread.owner.slice(0,1)}</span><div className="min-w-0"><h2 className="truncate font-bold">{thread.owner}</h2><p className={`truncate ${muted}`}>{thread.title}</p></div><span className="ml-auto rounded-full bg-[#0071e3]/10 px-2.5 py-1 text-xs font-semibold text-[#0071e3]">Preview</span></div>
              <div role="log" aria-live="polite" className="mt-4 grid min-h-[180px] content-start gap-2 rounded-2xl bg-[#f7f8f5] p-4">{messages.filter(message=>message.id===thread.id).map((message,index)=><p key={index} className="ml-auto max-w-[85%] break-words rounded-2xl rounded-br-md bg-[#0071e3] px-4 py-2.5 text-sm text-white">{message.text}</p>)}{!messages.some(message=>message.id===thread.id)&&<p className={`self-center text-center ${muted}`}>No messages yet. Your note will stay on this device.</p>}</div>
              <p className={`my-3 ${muted}`}>Preview only · messages are not delivered.</p>
              <form className="flex flex-wrap gap-2" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);const text=String(f.get('message')).trim();if(!text)return;setMessages([...messages,{id:thread.id,text}]);e.currentTarget.reset()}}><input className={`${input} min-w-0 flex-1`} name="message" aria-label="Message" placeholder="Write a note..." maxLength={500} required/><button className={`${act} shrink-0`}>Save note</button></form>
            </>:<div className="grid min-h-[300px] place-items-center rounded-2xl bg-[#f7f8f5] p-6 text-center"><div><span className="mx-auto grid size-12 place-items-center rounded-2xl bg-white text-[#52617d] shadow-sm"><Icon name="mail" size={21}/></span><h2 className="mt-4 font-bold">Your next conversation starts here</h2><p className={`mx-auto mt-2 max-w-xs ${muted}`}>Choose a contact to draft a note. Nothing is sent from this preview.</p></div></div>}
          </div>
        </div>
      </section>}
      {tab==='Support'&&<section className={box}><h2 className="text-xl font-bold">Ask Grind</h2><p className={muted}>Answers from the preview guide. No AI service is connected.</p><div className="my-4 flex flex-wrap gap-2">{faq.map(([q],i)=><button className={btn} aria-pressed={question===i} key={q} onClick={()=>setQuestion(i)}>{q}</button>)}</div><p className="rounded-xl bg-[#0071e3]/10 p-4">{faq[question][1]}</p><form className="mt-4 grid gap-3" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);save({id:crypto.randomUUID(),title:`${f.get('kind')}: ${String(f.get('summary')).trim()}`,kind:'Support',status:'Draft only'});setFeedback('Draft saved. Nothing was sent.');e.currentTarget.reset()}}><label className="grid gap-1 text-sm">Topic<select className={input} name="kind"><option>Support ticket</option><option>Seller introduction</option></select></label><label className="grid gap-1 text-sm">What should we know? Do not include private or payment details.<textarea name="summary" className={input} required maxLength={300}/></label><div className="flex flex-wrap gap-2"><button className={act}>Save draft</button><a className={btn} href="mailto:goodnessiyamah1@gmail.com">Email a person</a></div></form></section>}
      {tab==='Settings'&&<section className={box}><h2 className="mb-3 text-xl font-bold">Preferences</h2><div className="flex flex-wrap gap-2">{['Data saver','Push updates','WhatsApp updates','Email updates','Hide earnings'].map(p=><button key={p} className={btn} aria-pressed={prefs.includes(p)} onClick={()=>setPrefs(prefs.includes(p)?prefs.filter(x=>x!==p):[...prefs,p])}>{p}</button>)}</div><p className={`my-4 ${muted}`}>Preference controls are saved for this visit. Notifications are not sent.</p><button className={btn} onClick={()=>{save({id:'student-check',title:'Student verification',kind:'Verification',status:'Draft only'});setFeedback('Verification interest saved on this device. Do not upload an ID or selfie here.')}}>Register interest in verification</button></section>}
      {tab==='Admin preview'&&<section className={box}><h2 className="text-xl font-bold">Activity overview</h2><p className={`my-3 ${muted}`}>Private activity saved on this device.</p>
        {['Order','Gig','Report','Verification','Invite','Support'].map(k=><div className="flex justify-between border-t border-[#e0e5dc] py-3" key={k}><span>{k}</span><strong>{activity.filter(a=>a.kind===k).length}</strong></div>)}
      </section>}
      <p className={`mt-4 ${muted}`} role="status">{feedback}</p>
    </div>
  </main><FirstRun step={walkthroughStep} onClose={closeWalkthrough} onNext={nextWalkthrough}/></>
}
