import { useState, useEffect } from 'react'

type AIMessage = { id: string; text: string; from: 'user' | 'ai'; timestamp: number }
const AIButton = 'inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--line)] bg-[#0071e3] text-white px-4 py-2 text-sm font-semibold hover:border-current'
const ChatPanel = 'glass-surface-strong rounded-2xl p-6 max-w-[340px] mt-4 w-full'
const Input = 'min-h-12 w-full rounded-xl border border-[var(--line)] bg-transparent px-3 py-2 text-sm'
const Muted = 'text-sm leading-relaxed text-[var(--muted)]'
const Primary = 'border-[#0071e3] bg-[#0071e3] text-white hover:bg-[#0077ed]'

const kbEntries = [
  { question: 'how do I get started', answer: 'Create your profile, pick a campus, and start browsing gigs or courses.' },
  { question: 'how do I earn money', answer: 'Complete gigs and courses listed under the Market or Work modes.' },
  { question: 'how does verification work', answer: 'Verified badges are shown for trusted profiles.' },
  { question: 'can I print my profile', answer: 'Yes, use the Print or save PDF button on your profile page.' },
  { question: 'what is grind', answer: 'Grind is a student work and learning platform connecting you with gigs and courses.' },
]

export default function AIWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<AIMessage[]>([])
  const [input, setInput] = useState('')
  const [rateLimit, setRateLimit] = useState(0)

  useEffect(() => {
    if (rateLimit > Date.now()) {
      const timer = setTimeout(() => setRateLimit(0), rateLimit - Date.now())
      return () => clearTimeout(timer)
    }
  }, [rateLimit])

  const canSend = rateLimit === 0 || Date.now() >= rateLimit

  const addMessage = (from: 'user' | 'ai', text: string) => {
    setMessages(prev => [
      ...prev,
      { id: crypto.randomUUID(), text, from, timestamp: Date.now() },
    ])
  }

  const sendMessage = () => {
    const trimmed = input.trim()
    if (!trimmed || !canSend) return
    setInput('')
    setRateLimit(Date.now() + 1500)

    addMessage('user', trimmed)

    // Simple knowledge base lookup
    const answer = kbEntries.find(
      (entry: any) =>
        entry.question.toLowerCase().includes(trimmed.toLowerCase().substring(0, 30))
    )

    if (answer) {
      setTimeout(() => {
        addMessage('ai', answer.answer)
      }, 300)
    } else if (trimmed.includes('money') || trimmed.includes('pay') || trimmed.includes('dispute') || trimmed.includes('refund')) {
      // Money-related: offer human
      setTimeout(() => {
        addMessage(
          'ai',
          'I can help with general app questions, but for money-related matters like disputes, refunds, or payments, I\'ll connect you with a human. Would you like me to open a support ticket or email goodnessiyamah1@gmail.com?'
        )
      }, 300)
    } else if (trimmed.includes('password') || trimmed.includes('pin') || trimmed.includes('card')) {
      // Security: never ask for credentials
      setTimeout(() => {
        addMessage(
          'ai',
          'I never ask for passwords, PINs, or full card numbers. If anyone asks for those, it\'s a scam. Report them immediately through the support option.'
        )
      }, 300)
    } else if (
      trimmed.includes('angry') ||
      trimmed.includes('mad') ||
      trimmed.includes('frustrated')
    ) {
      // Angry user: offer human
      setTimeout(() => {
        addMessage(
          'ai',
          'I understand your frustration. For immediate help, you can open a support ticket or email goodnessiyamah1@gmail.com. A human will assist you shortly.'
        )
      }, 300)
    } else {
      setTimeout(() => {
        addMessage('ai', "I'm not sure about that. Let me connect you with human support.")
      }, 300)
    }
  }

  return (
    <div className="grind-assistant fixed right-5 bottom-20 z-50 sm:bottom-5">
      <button className={AIButton} onClick={() => setOpen((o) => !o)}>
        {open ? 'Close' : 'Ask Grind'}
      </button>
      {open && (
        <div className={ChatPanel}>
          <h3 className="font-bold mb-4">Grind Assistant</h3>
          <div className="h-64 overflow-y-auto mb-4 space-y-2 text-sm">
            {messages.map((m) => (
              <div key={m.id} className={`p-2 rounded ${m.from === 'user' ? 'bg-[#0071e3] text-white' : 'bg-white/50 text-black border border-[var(--line)]'}`}>
                {m.text}
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              className={Input}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
            />
            <button className={Primary} onClick={sendMessage} disabled={!canSend}>
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  )
}