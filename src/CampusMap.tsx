import { useState } from 'react'
import { campuses } from './campuses'
import Icon from './Icon'
import { workspaceNav } from './workspaceNav'

type MapItem = { id: string; title: string; category: string; campus: string; owner: string; price: number; art: number }
type NearbyPerson = { name: string; avatar: string; spot: string; distance: string; campus: string; color: string }

const people: NearbyPerson[] = [
  { name: 'Tomi', avatar: '🧑🏽‍🍳', spot: 'Food court', distance: 'Around the corner', campus: campuses[0], color: '#fde8d4' },
  { name: 'Amara', avatar: '👩🏾‍🎨', spot: 'Student centre', distance: 'A short walk', campus: campuses[0], color: '#e9e3ff' },
  { name: 'Seun', avatar: '🧑🏿‍💻', spot: 'Library steps', distance: 'On campus', campus: campuses[0], color: '#dff2e7' },
  { name: 'Zara', avatar: '👩🏽‍🎓', spot: 'Main quad', distance: 'A short walk', campus: campuses[1], color: '#fae4e6' },
  { name: 'Mide', avatar: '🧑🏾‍🎤', spot: 'Arts block', distance: 'On campus', campus: campuses[1], color: '#f9edce' },
  { name: 'Nneka', avatar: '👩🏿‍🍳', spot: 'Campus cafe', distance: 'Around the corner', campus: campuses[6], color: '#e1f3ed' },
  { name: 'Feyi', avatar: '🧑🏽‍🎨', spot: 'Design studio', distance: 'On campus', campus: campuses[7], color: '#e6e9ff' },
  { name: 'Tobi', avatar: '🧑🏿‍🎓', spot: 'Sports court', distance: 'A short walk', campus: campuses[8], color: '#f8e4d8' },
  { name: 'Mariam', avatar: '👩🏾‍💻', spot: 'Study lounge', distance: 'On campus', campus: campuses[2], color: '#f4e3d4' },
  { name: 'Dami', avatar: '🧑🏽‍🎤', spot: 'Campus cafe', distance: 'A short walk', campus: campuses[3], color: '#dcecf2' },
  { name: 'Chika', avatar: '👩🏿‍🎓', spot: 'Main quad', distance: 'On campus', campus: campuses[4], color: '#efe3f5' },
  { name: 'Yemi', avatar: '🧑🏾‍🎨', spot: 'Student centre', distance: 'A short walk', campus: campuses[5], color: '#fff0d6' },
  { name: 'Fola', avatar: '👩🏽‍🎓', spot: 'Library steps', distance: 'On campus', campus: campuses[9], color: '#e2eee0' },
  { name: 'Kene', avatar: '🧑🏿‍💻', spot: 'Sports court', distance: 'A short walk', campus: campuses[10], color: '#e8e4fb' },
  { name: 'Lola', avatar: '👩🏾‍🎨', spot: 'Arts block', distance: 'On campus', campus: campuses[11], color: '#fae4e6' },
]

const markerPositions = [
  { left: '12%', top: '29%' },
  { left: '30%', top: '65%' },
  { left: '48%', top: '30%' },
  { left: '68%', top: '59%' },
  { left: '84%', top: '29%' },
  { left: '54%', top: '73%' },
]
const avatars = ['🧑🏽‍🎓', '👩🏾‍🎨', '🧑🏿‍💻', '👩🏽‍🚀', '🧑🏾‍🎤', '🐈']
const button = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[var(--line)] px-4 text-sm font-semibold text-[#20301c] transition-[color,background-color,border-color,box-shadow,transform] duration-200 hover:border-current'
const primary = `${button} !border-[#0071e3] !bg-[#0071e3] !text-white`
const muted = 'text-sm leading-relaxed text-[var(--muted)]'

export default function CampusMap({ campus, onNavigate, onOpenItem, items }: {
  campus: string
  onNavigate: (tab: string) => void
  onOpenItem: (item: MapItem) => void
  items: MapItem[]
}) {
  const [selectedCampus, setSelectedCampus] = useState(campuses.includes(campus) ? campus : 'All campuses')
  const [avatar, setAvatar] = useState(() => {
    try { return localStorage.getItem('grind-avatar') || avatars[0] } catch { return avatars[0] }
  })
  const [locationEnabled, setLocationEnabled] = useState(false)
  const [locationLoading, setLocationLoading] = useState(false)
  const [notice, setNotice] = useState('')
  const [selectedPerson, setSelectedPerson] = useState<NearbyPerson | null>(null)
  const peopleHere = people.filter(person => selectedCampus === 'All campuses' || person.campus === selectedCampus)
  const listings = items.filter(item => ['Food', 'Services', 'Books'].includes(item.category)
    && (selectedCampus === 'All campuses' || item.campus === selectedCampus)).slice(0, 6)

  function requestLocation() {
    if (!navigator.geolocation) {
      setNotice('Location services are not available in this browser.')
      return
    }
    setLocationLoading(true)
    navigator.geolocation.getCurrentPosition(
      () => {
        setLocationEnabled(true)
        setLocationLoading(false)
        setNotice('Location permission is active on this device. Precise coordinates are not sent or stored.')
      },
      () => {
        setLocationLoading(false)
        setNotice('Location access was not enabled. You can still explore campus places.')
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 },
    )
  }

  function chooseAvatar(next: string) {
    setAvatar(next)
    try { localStorage.setItem('grind-avatar', next) } catch { setNotice('Avatar changed for this visit.') }
  }

  return <main className="screen-arrival mx-auto max-w-[1320px] px-5 py-6 pb-28 md:px-10 lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-8">
    <aside className="mb-5 self-start rounded-2xl border border-[#e0e5dc] bg-[#f6f8f4] p-3 lg:sticky lg:top-5">
      <p className="px-3 py-2 text-sm font-bold">Your workspace</p>
      <nav aria-label="Workspace" className="flex flex-wrap gap-2 lg:grid">
        {workspaceNav.map(({label, icon}) =>
          <button className={`${button} lg:justify-start ${label === 'Nearby' ? 'border-[#c6d6c3] bg-[#eaf4e7]' : ''}`} key={label} aria-pressed={label === 'Nearby'} onClick={() => onNavigate(label)}><Icon name={icon} size={16}/>{label}</button>)}
      </nav>
    </aside>
    <div className="min-w-0 space-y-4">
      <div className="glass-surface overflow-hidden rounded-[28px] p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#0071e3]">{selectedCampus === 'All campuses' ? campus : selectedCampus}</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">Find your people</h1>
            <p className={`mt-2 max-w-xl ${muted}`}>Explore campus spots and the people who choose to be around. Your exact location stays private.</p>
          </div>
          <button className={locationEnabled ? button : primary} disabled={locationLoading} onClick={requestLocation}>
            {locationLoading ? <><Icon name="clock" size={16}/>Checking location…</> : locationEnabled ? <><Icon name="check" size={16}/>Location access enabled</> : <><Icon name="map-pin" size={16}/>Use my location</>}
          </button>
        </div>
        <label className="mt-5 grid max-w-sm gap-2 text-sm">Your campus
          <select className="min-h-12 w-full rounded-xl border border-[var(--line)] bg-white px-3 py-2 text-sm" value={selectedCampus} onChange={event => setSelectedCampus(event.target.value)}>
            {['All campuses', ...campuses].map(name => <option key={name}>{name}</option>)}
          </select>
        </label>
        <div className="campus-map relative mt-5 min-h-[280px] overflow-hidden rounded-[24px] border border-[#d6e5d7] bg-[#eaf3e9] sm:min-h-[350px]" aria-label="Illustrated campus map">
          <svg aria-hidden="true" className="absolute inset-0 size-full" viewBox="0 0 760 340" preserveAspectRatio="xMidYMid slice">
            <path d="M-20 240C110 180 130 200 206 130S360 112 432 153s157 61 351-80" fill="none" stroke="#fff" strokeWidth="35" strokeLinecap="round"/>
            <path d="M90-20c50 130 93 164 161 205s130 17 177 66 66 84 127 119" fill="none" stroke="#fff" strokeWidth="24" strokeLinecap="round"/>
            <path d="M-10 82c96-11 138 47 218 30s137-61 211-36 107 102 161 91 119-29 195 7" fill="none" stroke="#d2e6d3" strokeWidth="12" strokeLinecap="round"/>
            <path d="M0 292h760M342 0v340" stroke="#fff" strokeWidth="3" strokeDasharray="8 12" opacity=".8"/>
            <g fill="#cfe5d2"><rect x="36" y="34" width="104" height="46" rx="14"/><rect x="254" y="42" width="110" height="44" rx="14"/><rect x="522" y="227" width="128" height="48" rx="14"/><rect x="68" y="179" width="104" height="50" rx="14"/></g>
          </svg>
          <span className="absolute left-[8%] top-[8%] rounded-full border border-white/80 bg-white/90 px-3 py-1 text-xs font-semibold shadow-sm">Library</span>
          <span className="absolute right-[8%] top-[18%] rounded-full border border-white/80 bg-white/90 px-3 py-1 text-xs font-semibold shadow-sm">Student centre</span>
          <span className="absolute bottom-[13%] left-[39%] rounded-full border border-white/80 bg-white/90 px-3 py-1 text-xs font-semibold shadow-sm">Main quad</span>
          {peopleHere.slice(0, 6).map((person, index) =>
            <button key={`${person.name}-${person.campus}`} className="campus-map-pin absolute grid size-12 place-items-center rounded-full border-[3px] border-white text-2xl shadow-lg transition-transform duration-200 hover:z-10 hover:scale-110" style={{ ...markerPositions[index], backgroundColor: person.color }} aria-label={`${person.name} at ${person.spot}, ${person.distance}`} title={`${person.name} · ${person.spot}`} onClick={() => setSelectedPerson(person)}>{person.avatar}</button>)}
          {locationEnabled && <span className="absolute left-1/2 top-1/2 z-10 grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] border-white bg-[#277be3] shadow-[0_0_0_8px_#277be344]" aria-label="Illustrative campus area"/>}
          {peopleHere.length === 0 && <div className="absolute inset-0 grid place-items-center"><p className="rounded-2xl bg-white/90 px-4 py-3 text-sm font-semibold">Your campus map is ready to explore.</p></div>}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <p className={muted}>Campus profiles and areas are illustrative; live location sharing isn’t connected here.</p>
          {locationEnabled && <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0071e3]"><span className="size-2 rounded-full bg-[#0071e3]"/>Location permission active on this device</span>}
        </div>
        {selectedPerson && <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl bg-white p-3">
          <span className="grid size-12 place-items-center rounded-full text-2xl" style={{ backgroundColor: selectedPerson.color }}>{selectedPerson.avatar}</span>
          <span className="min-w-0 flex-1"><strong className="block">{selectedPerson.name}</strong><span className="text-sm text-[var(--muted)]">{selectedPerson.spot} · {selectedPerson.distance}</span></span>
          <button className={button} onClick={() => setNotice('Profiles appear here when members choose to share their campus area.')}>View profile</button>
          <button className="grid size-10 place-items-center rounded-full text-[var(--muted)] transition-colors hover:bg-[#f0f5ee]" aria-label="Close profile card" onClick={() => setSelectedPerson(null)}><Icon name="x" size={16}/></button>
        </div>}
      </div>
      <div className="grid gap-4 lg:grid-cols-[.8fr_1.2fr]">
        <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
          <h2 className="text-lg font-bold">Make it your map</h2>
          <p className={`mt-1 ${muted}`}>Choose an avatar that feels like you.</p>
          <div className="mt-4 flex flex-wrap gap-2">{avatars.map(option =>
            <button key={option} className={`grid size-12 place-items-center rounded-2xl border text-2xl ${avatar === option ? 'border-[#0071e3] bg-[#0071e3]/10' : 'border-[var(--line)] bg-white'}`} aria-label={`Choose ${option} avatar`} aria-pressed={avatar === option} onClick={() => chooseAvatar(option)}>{option}</button>)}</div>
          <div className="mt-5 flex items-center gap-3 rounded-2xl bg-[#f0f5ee] p-3"><span className="grid size-12 place-items-center rounded-full bg-white text-2xl">{avatar}</span><p className="text-sm"><strong className="block">Your avatar</strong><span className="text-[var(--muted)]">Saved on this device.</span></p></div>
        </section>
        <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2"><div><h2 className="text-lg font-bold">Around campus</h2><p className={`mt-1 ${muted}`}>Illustrative profiles · campus areas</p></div><span className="rounded-full bg-[#0071e3]/10 px-3 py-1 text-xs font-semibold text-[#0071e3]">People first</span></div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">{peopleHere.slice(0, 6).map(person =>
            <button key={person.name} className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-white p-3 text-left" onClick={() => setSelectedPerson(person)}>
              <span className="grid size-12 shrink-0 place-items-center rounded-full text-2xl" style={{ backgroundColor: person.color }}>{person.avatar}</span>
              <span className="min-w-0 flex-1"><strong className="block">{person.name}</strong><span className="block truncate text-xs text-[var(--muted)]">{person.spot} · {person.distance}</span></span>
              <Icon name="arrow-up-right" size={16} className="text-[var(--muted)]"/>
            </button>)}</div>
          {peopleHere.length === 0 && <p className={`mt-3 ${muted}`}>Profiles will appear here as people join.</p>}
        </section>
      </div>
      <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-lg font-bold">Good things close by</h2><p className={`mt-1 ${muted}`}>Food, services, and finds around your campus.</p></div>
          <a className={button} href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedCampus === 'All campuses' ? campus : selectedCampus)}`} target="_blank" rel="noreferrer">Open campus in Maps <Icon name="arrow-up-right" size={16}/></a></div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{listings.map(item =>
          <button key={item.id} className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-white p-3 text-left hover:border-[#0071e3]" onClick={() => onOpenItem(item)}>
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#0071e3]/10 text-[#0071e3]">{item.category === 'Food' ? <Icon name="utensils"/> : item.category === 'Services' ? <Icon name="sparkles"/> : <Icon name="book-open"/>}</span>
            <span className="min-w-0 flex-1"><strong className="block truncate">{item.title}</strong><span className="block truncate text-xs text-[var(--muted)]">{item.owner} · ₦{item.price.toLocaleString('en-NG')}</span></span><Icon name="chevron-right" size={16} className="text-[var(--muted)]"/>
          </button>)}</div>
      </section>
      <p className="min-h-6 text-sm text-[var(--muted)]" role="status">{notice}</p>
    </div>
  </main>
}
