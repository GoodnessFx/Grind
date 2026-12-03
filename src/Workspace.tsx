import { useState } from 'react'
import { Greeting } from './Arrival'

const money = (n:number) => `₦${n.toLocaleString('en-NG')}`
const campuses = ['Oduduwa University', 'OAU', 'ABU Zaria', 'UNILORIN', 'FUTA', 'EKSU', 'Covenant', 'UNILAG']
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
]
export type Activity = {id:string; title:string; kind:'Order'|'Gig'|'Job'|'Course'|'Invite'|'Support'|'Report'|'Verification'; status:string; price?:number; parts?:number; paid?:number; date?:number}
// Marketplace filter chips
const categoryChips = [
  { label: 'All', value: 'All' },
  { label: 'Food', value: 'Food' },
  { label: 'Services', value: 'Services' },
  { label: 'Books', value: 'Books' },
  { label: 'Tech', value: 'Tech' },
  { label: 'Gig', value: 'Gig' },
  { label: 'Job', value: 'Job' },
]

const stages = ['Placed','Paid and held','Delivered','Confirmed','Released']
const gigStages = ['Applied','Worker selected','Funded and held','Submitted','Approved','Released','Rated']
const btn='inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--line)] px-5 text-sm font-semibold text-[#20301c] hover:border-current'
const act=`${btn} !border-[#214c30] !bg-[#214c30] !text-white`
const box='rounded-2xl border border-[var(--line)] bg-[var(--surface)]'
const input='min-h-12 w-full rounded-xl border border-[var(--line)] bg-transparent px-3 py-2 text-sm'
const muted='text-sm leading-relaxed text-[var(--muted)]'
const categoryBtn='inline-flex items-center gap-2 rounded-full px-2'
const eligible = (item:Item) => item.price >= 5000 && !['Gig','Job'].includes(item.category)

// Category filter state
const [filterCategory, setFilterCategory] = useState<'All'|'Food'|'Services'|'Books'|'Tech'|'Gig'|'Job'>('All')
const [searchQuery, setSearchQuery] = useState('')

// Filtered items
const filteredItems = items.filter(item => {
  const categoryMatch = filterCategory === 'All' || item.category === filterCategory
  const searchMatch = item.title.toLowerCase().includes(searchQuery.toLowerCase())
  return categoryMatch && searchMatch
})
const dateLabel = (date:number) => new Date(date).toLocaleDateString('en-NG',{day:'numeric',month:'short',year:'numeric'})
// Seller-approved plans only. No credit is issued or collected in the preview.
const planFor = (price:number,parts:number,start:number) => Array.from({length:parts},(_,i)=>{
  const payment = Math.floor(price/parts)
  const due = new Date(start)
  due.setDate(due.getDate()+i*7)
  return {amount:i===parts-1?price-payment*i:payment,due:due.getTime()}
})
function Schedule({price,parts,start,paid=0}:{price:number;parts:number;start:number;paid?:number}){
  return <ol className="divide-y divide-[#e0e5dc] rounded-xl border border-[#e0e5dc] bg-white px-4">{planFor(price,parts,start).map(({amount,due},i)=><li className="flex flex-wrap justify-between gap-x-3 gap-y-1 py-3 text-sm" key={i}><span>Part {i+1} · {dateLabel(due)}</span><span className="font-semibold">{money(amount)}{i<paid?' · Recorded':''}</span></li>)}</ol>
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
  const [feedback,setFeedback]=useState('')
  const [question,setQuestion]=useState(0)
  const [room,setRoom]=useState('')
  const [prefs,setPrefs]=useState<string[]>([])
  function navigate(next:string){setTab(next);setSelected(null);setThread(null);setFeedback('')}
  function changeMode(next:string){setMode(next);setCategory('All');setQuery('');setPlansOnly(false);navigate('Browse')}
  const work=mode==='Work', learn=mode==='Learn'
  const current=[...items,...drafts].filter(i=>work?['Gig','Job'].includes(i.category):!['Gig','Job'].includes(i.category))
  const limit=query.match(/under\s*₦?\s*([\d,.]+)\s*(k)?/i)
  const max=limit?Number(limit[1].replaceAll(',',''))*(limit[2]?1000:1):Infinity
  const term=query.replace(/under\s*₦?\s*[\d,.]+\s*k?/i,'').replace(/near me/i,'').trim().toLowerCase()
  const visible=current.filter(i=>(!plansOnly||eligible(i))&&(location==='All campuses'||i.campus===location)&&(category==='All'||i.category===category)&&i.price<=max&&`${i.title} ${i.category} ${i.owner}`.toLowerCase().includes(term))
  const pendingPlans=activity.filter(a=>a.kind==='Order'&&a.status==='Placed'&&(a.parts||1)>1)
  const partialTotal=pendingPlans.reduce((sum,a)=>sum+planFor(a.price||0,a.parts||1,a.date||Date.now()).slice(0,a.paid||0).reduce((total,p)=>total+p.amount,0),0)
  const order=selected?activity.find(a=>a.id===selected.id):undefined
  function add(item:Item,kind:Activity['kind'],status:string){save({id:item.id,title:item.title,kind,status,price:item.price,parts,paid:0,date:Date.now()});navigate('Activity')}
  return <main className="mx-auto max-w-[1320px] px-5 py-6 md:px-10 lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-8">
    <aside className="mb-5 self-start rounded-2xl border border-[#e0e5dc] bg-[#f6f8f4] p-3 lg:sticky lg:top-5">
      <p className="px-3 py-2 text-sm font-bold">Your workspace</p>
      <nav aria-label="Workspace" className="flex flex-wrap gap-2 lg:grid">{['Browse','Activity','Wallet','Inbox','Nearby','Support','Settings','Admin preview'].map(t=><button className={`${btn} lg:justify-start`} key={t} aria-pressed={tab===t} onClick={()=>navigate(t)}>{t}</button>)}<button className={`${btn} lg:justify-start`} onClick={profile}>Profile</button></nav>
    </aside>
    <div className="min-w-0">
      <div className="mb-5 flex flex-wrap items-center gap-2">{['Market','Work','Learn'].map(m=><button className={btn} key={m} aria-pressed={mode===m} onClick={()=>changeMode(m)}>{m}</button>)}</div>
      <div className="glass-surface greeting-surface mb-5 rounded-[28px] p-6 sm:p-8"><p className="text-sm font-semibold text-[#426346]">{name?campus:'Grind campus workspace'}</p>{tab==='Browse'&&!selected&&name?<Greeting name={name}/>:<h1 className="mt-2 break-words text-3xl font-bold tracking-tight sm:text-5xl">{tab==='Browse'?(selected?.title||(work?'Find work. Build proof.':learn?'Make time to learn.':'Find it on campus.')):tab}</h1>}{tab==='Browse'&&!selected&&<p className={`mt-3 ${muted}`}>{work?'Find opportunities and build your work record.':learn?'Pick up a skill at your own pace.':'See what’s available on and around campus.'}</p>}{tab==='Browse'&&!selected&&name&&activity.length>0&&<button className={`${btn} mt-4`} onClick={()=>navigate('Activity')}>{pendingPlans.length?`Continue payment plan (${pendingPlans.length})`:'Pick up where you left off'}</button>}</div>
      {tab==='Browse'&&!learn&&!selected&&<>
        <div className="mb-4 grid gap-2 sm:grid-cols-[1fr_180px]"><input className={input} aria-label="Search" placeholder={work?'Try calculus or design':'Try braids under 10k'} value={query} onChange={e=>setQuery(e.target.value)}/><select className={input} aria-label="Campus" value={location} onChange={e=>setLocation(e.target.value)}>{['All campuses',...campuses].map(c=><option key={c}>{c}</option>)}</select></div>
        <div className="mb-5 flex flex-wrap gap-2">{['All',...(work?['Gig','Job']:['Food','Services','Books','Tech'])].map(c=><button key={c} aria-pressed={category===c} className={btn} onClick={()=>setCategory(c)}>{c}</button>)}{work?<button className={act} onClick={()=>navigate('Draft a post')}>Draft a post</button>:<button className={btn} aria-pressed={plansOnly} onClick={()=>setPlansOnly(!plansOnly)}>Pay small small</button>}</div>
        <p className={`mb-3 ${muted}`}>{visible.length} {work?'opportunities':'listings'} · Campus examples</p>
        <div className="grid gap-4 sm:grid-cols-2">{visible.map(item=><button key={item.id} className={`${box} text-left hover:border-[#63805b]`} onClick={()=>{setSelected(item);setParts(plansOnly?3:1)}}><Art i={item.art}/><span className={`mt-4 block ${muted}`}>{item.category} · {item.campus}</span><strong className="mt-1 block text-lg">{item.title}</strong><span className={`block ${muted}`}>{item.owner}</span><strong className="mt-3 block">{money(item.price)}</strong>{eligible(item)&&<span className="mt-2 inline-flex rounded-full bg-[#eaf4e7] px-3 py-1 text-sm font-semibold text-[#214c30]">Pay small small</span>}</button>)}</div>
        {!visible.length&&<p className={box}>Nothing matched. Try another search or campus.</p>}
      </>}
      {tab==='Browse'&&selected&&<section className={box}><button className={btn} onClick={()=>setSelected(null)}>Back to results</button><div className="my-4"><Art i={selected.art}/></div><p className={muted}>{selected.owner} · {selected.campus} · Sample profile</p><p className="my-3 text-2xl font-bold">{money(selected.price)}</p>
        {eligible(selected)&&!order&&<fieldset className="my-5 grid max-w-md gap-3 rounded-2xl bg-[#f0f5ee] p-4"><legend className="px-2 font-bold">Pay small small</legend><label className="grid gap-2 text-sm">Choose how to pay<select className={input} value={parts} onChange={e=>setParts(Number(e.target.value))}>{[1,2,3].map(n=><option value={n} key={n}>{n===1?'Pay in full':`Split into ${n} weekly payments`}</option>)}</select></label>{parts>1&&<><Schedule price={selected.price} parts={parts} start={Date.now()}/><p className={muted}>Sample seller-approved plan. The total stays {money(selected.price)}. No loan or real charge.</p></>}</fieldset>}
        {!order&&<p className={`mb-3 ${muted}`}>{work?'Applications are saved on this device, not sent to an employer.':'This order is saved on this device. No payment will be taken.'}</p>}
        <div className="flex flex-wrap gap-2"><button className={act} onClick={()=>order?navigate('Activity'):add(selected,work?(selected.category as 'Gig'|'Job'):'Order',work?'Applied':'Placed')}>{order?'View activity':work?'Save application':'Save order'}</button><button className={btn} onClick={()=>{const item=selected;navigate('Inbox');setThread(item)}}>Message {work?'poster':'seller'}</button><button className={btn} onClick={()=>{save({id:`report-${selected.id}`,title:selected.title,kind:'Report',status:'Saved for this visit'});setFeedback('Report saved on this device. Nothing was sent.')}}>Report</button></div>
      </section>}
      {tab==='Browse'&&learn&&<div className="grid gap-4"><section className={box}><h2 className="text-xl font-bold">Skill paths</h2><div className="mt-3 flex flex-wrap gap-2">{paths.map((p,i)=><button key={p} className={btn} aria-pressed={lesson===i} onClick={()=>setLesson(i)}>{p}{activity.some(a=>a.id===`course-${i}`)?' · Finished':''}</button>)}</div>{lesson!==null&&<div className="mt-4"><h3 className="font-bold">{paths[lesson]}</h3><p className={`my-3 ${muted}`}>{lessons[lesson]}</p><button className={act} onClick={()=>save({id:`course-${lesson}`,title:paths[lesson],kind:'Course',status:'Finished'})}>{activity.some(a=>a.id===`course-${lesson}`)?'Finished':'Mark lesson finished'}</button></div>}</section><section className={box}><h2 className="text-xl font-bold">Communities</h2><div className="mt-3 flex flex-wrap gap-2">{['Campus study group','Design skill swap','First year maths'].map(s=><button key={s} className={btn} aria-pressed={follow.includes(s)} onClick={()=>setFollow(follow.includes(s)?follow.filter(f=>f!==s):[...follow,s])}>{follow.includes(s)?'Following: ': 'Follow: '}{s}</button>)}</div><label className="mt-4 grid max-w-sm gap-2 text-sm">Study rooms<select className={input} value={room} onChange={e=>setRoom(e.target.value)}><option value="">Choose a room</option><option>Calculus practice</option><option>Portfolio feedback</option></select></label>{room&&<p className={`mt-2 ${muted}`}>{room} is a sample room. Live audio is not connected.</p>}</section></div>}
      {tab==='Draft a post'&&<form className={`${box} grid gap-3`} onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);setDrafts([...drafts,{id:crypto.randomUUID(),title:String(f.get('title')),price:Number(f.get('price')),category:String(f.get('type')),campus:String(f.get('campus')),owner:'Your local draft',art:2}]);setCategory('All');setLocation('All campuses');setQuery('');navigate('Browse')}}><label>Title<input className={input} name="title" required/></label><label>Budget in naira<input className={input} name="price" type="number" min="1" max="100000000" required/></label><label>Type<select className={input} name="type"><option>Gig</option><option>Job</option></select></label><label>Campus<select className={input} name="campus">{campuses.map(c=><option key={c}>{c}</option>)}</select></label><button className={act}>Save sample post</button></form>}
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
      {tab==='Inbox'&&<section className={box}><p className={muted}>Messages stay in this preview and are never delivered.</p>{!thread?<div className="mt-3 flex flex-wrap gap-2">{items.map(i=><button key={i.id} className={btn} onClick={()=>setThread(i)}>{i.owner}</button>)}</div>:<><h2 className="my-3 font-bold">{thread.owner}</h2>{messages.filter(m=>m.id===thread.id).map((m,i)=><p key={i} className="mb-2 rounded-xl bg-[#edf4ea] p-3 break-words">{m.text}</p>)}<form className="flex flex-wrap gap-2" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);const text=String(f.get('message')).trim();if(!text)return;setMessages([...messages,{id:thread.id,text}]);e.currentTarget.reset()}}><input className={`${input} flex-1`} name="message" aria-label="Message" maxLength={500} required/><button className={act}>Save message</button></form></>}</section>}
      {tab==='Support'&&<section className={box}><h2 className="text-xl font-bold">Ask Grind</h2><p className={muted}>Answers from the preview guide. No AI service is connected.</p><div className="my-4 flex flex-wrap gap-2">{faq.map(([q],i)=><button className={btn} aria-pressed={question===i} key={q} onClick={()=>setQuestion(i)}>{q}</button>)}</div><p className="rounded-xl bg-[#edf4ea] p-4">{faq[question][1]}</p><form className="mt-4 grid gap-3" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);save({id:crypto.randomUUID(),title:`${f.get('kind')}: ${String(f.get('summary')).trim()}`,kind:'Support',status:'Draft only'});setFeedback('Draft saved. Nothing was sent.');e.currentTarget.reset()}}><label className="grid gap-1 text-sm">Topic<select className={input} name="kind"><option>Support ticket</option><option>Seller introduction</option></select></label><label className="grid gap-1 text-sm">What should we know? Do not include private or payment details.<textarea name="summary" className={input} required maxLength={300}/></label><div className="flex flex-wrap gap-2"><button className={act}>Save draft</button><a className={btn} href="mailto:goodnessiyamah1@gmail.com">Email a person</a></div></form></section>}
      {tab==='Settings'&&<section className={box}><h2 className="mb-3 text-xl font-bold">Preview preferences</h2><div className="flex flex-wrap gap-2">{['Data saver','Push updates','WhatsApp updates','Email updates','Hide earnings'].map(p=><button key={p} className={btn} aria-pressed={prefs.includes(p)} onClick={()=>setPrefs(prefs.includes(p)?prefs.filter(x=>x!==p):[...prefs,p])}>{p}</button>)}</div><p className={`my-4 ${muted}`}>These controls preview preference settings. No notifications are sent.</p><button className={btn} onClick={()=>{save({id:'student-check',title:'Student verification',kind:'Verification',status:'Demo request'});setFeedback('Sample request created. Do not upload ID or a selfie here.')}}>Try verification request</button></section>}
      {tab==='Admin preview'&&<section className={box}><h2 className="text-xl font-bold">Sample operations queue</h2><p className={`my-3 ${muted}`}>This open preview has no privileges and shows only sample activity. Real admin access requires server authentication and a second factor.</p>{MARKETPLACE}

{['Order','Gig','Report','Verification','Invite','Support'].map(k=><div className="flex justify-between border-t border-[#e0e5dc] py-3" key={k}><span>{k}</span><strong>{activity.filter(a=>a.kind===k).length}</strong></div>)}{activity.filter(a=>['Disputed','Demo request','Draft only'].includes(a.status)).map(a=><p key={a.id} className={`border-t border-[#e0e5dc] py-3 break-words ${muted}`}>{a.kind}: {a.title} · {a.status}</p>)}</section>}
      <p className={`mt-4 ${muted}`} role="status">{feedback}</p>
    </div>
  </main>
}
