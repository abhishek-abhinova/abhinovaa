import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Bot, X, Send, Sparkles } from 'lucide-react'
import { NOVA_SUGGESTIONS, getNovaResponse, WELCOME } from '../data/nova'
import { useLockBodyScroll } from '../hooks/useHooks'

function Message({ role, text, typing }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.25 }}
      className={`flex ${role === 'user' ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-snug ${
          role === 'user'
            ? 'rounded-br-md bg-royal-500 text-white'
            : 'rounded-bl-md bg-navy-50 text-navy-800'
        }`}
      >
        {typing ? <TypingDots /> : text}
      </div>
    </motion.div>
  )
}

function TypingDots() {
  return (
    <span className="inline-flex items-center gap-1" aria-label="Nova is typing">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
          className="h-1.5 w-1.5 rounded-full bg-navy-400"
        />
      ))}
    </span>
  )
}

export default function NovaAssistant() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [messages, setMessages] = useState([{ role: 'ai', text: WELCOME }])
  const scrollRef = useRef(null)
  useLockBodyScroll(open)
  const inputRef = useRef(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing, open])

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 50)
      return () => clearTimeout(t)
    }
    return undefined
  }, [open])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const ask = (text) => {
    const clean = text.trim()
    if (!clean || typing) return
    setMessages((m) => [...m, { role: 'user', text: clean }])
    setInput('')
    setTyping(true)
    // Architecture note: swap this for a real AI API call later, e.g.
    // const answer = await fetch('/api/nova', { method: 'POST', body: JSON.stringify({ text: clean }) })
    setTimeout(() => {
      const answer = getNovaResponse(clean)
      setMessages((m) => [...m, { role: 'ai', text: answer }])
      setTyping(false)
    }, 900)
  }

  return (
    <>
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 18 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close Nova assistant' : 'Ask Nova AI assistant'}
        aria-expanded={open}
        className="fixed bottom-24 right-4 z-[90] flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-royal-500 to-navy-900 text-white shadow-glow transition focus:outline-none focus-visible:ring-4 focus-visible:ring-royal-500/50 sm:right-6"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X className="h-5 w-5" size={22} />
            </motion.span>
          ) : (
            <motion.span key="bot" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <Bot className="h-5 w-5" size={22} />
            </motion.span>
          )}
        </AnimatePresence>
        {!open && (
          <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-70" />
            <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-accent-500 ring-2 ring-white" />
          </span>
        )}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-40 right-4 z-[95] flex h-[560px] max-h-[calc(100vh-180px)] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-card sm:right-6"
            role="dialog"
            aria-modal="true"
            aria-label="Nova AI assistant"
          >
            <div className="flex items-center gap-3 border-b border-navy-100 bg-gradient-to-r from-royal-500 to-navy-800 px-5 py-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25">
                <Sparkles className="h-5 w-5 text-accent-400" />
              </span>
              <div>
                <p className="font-display text-sm font-bold text-white">Nova</p>
                <p className="flex items-center gap-1.5 text-[11px] text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  AI Assistant — demo
                </p>
              </div>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m, i) => (
                <Message key={i} role={m.role} text={m.text} />
              ))}
              {typing && <Message role="ai" text="" typing />}
              {messages.length <= 1 && (
                <div className="pt-2">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-navy-400">Try asking</p>
                  <div className="flex flex-wrap gap-2">
                    {NOVA_SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        onClick={() => ask(s)}
                        className="rounded-full border border-royal-500/25 bg-royal-500/5 px-3 py-1.5 text-[11px] font-semibold text-royal-600 transition hover:bg-royal-500 hover:text-white"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                ask(input)
              }}
              className="flex items-center gap-2 border-t border-navy-100 p-3"
            >
              <label htmlFor="nova-input" className="sr-only">
                Ask Nova a question
              </label>
              <input
                id="nova-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Nova…"
                className="flex-1 rounded-full border border-navy-100 bg-navy-50/60 px-4 py-2.5 text-sm text-navy-900 placeholder:text-navy-400 focus:border-royal-500 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-royal-500 text-white transition hover:bg-royal-600 disabled:opacity-40"
                disabled={!input.trim() || typing}
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
            
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}