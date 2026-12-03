import { useState, useEffect } from 'react'

type AIMessage = { id: string; text: string; from: 'user' | 'ai'; timestamp: number }
const AIButton = 'inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--line)] bg-[#214c30] text-white px-4 py-2 text-sm font-semibold hover:border-current'
const ChatPanel = 'glass-surface rounded-2xl p-6 max-w-[340px] mt-4 w-full'
const Input = 'min-h-12 w-full rounded-xl border border-[var(--line)] bg-transparent px-3 py-2 text-sm'
const Muted = 'text-sm leading-relaxed text-[var(--muted)]'
const Primary = 'border-[#214c30] bg-[#214c30] text-white hover:bg-[#316044]'

function AIWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<AIMessage[]>([])
  const [input, setInput] = useState('')
  const [rateLimit, setRateLimit] = useState(0)

  useEffect(() => {
    const limit = rateLimit - Date.now()
    if (limit > 0) {
      setTimeout(() => setRateLimit(0), limit)
    } else {
      setRateLimit(Date.now() + 1500)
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