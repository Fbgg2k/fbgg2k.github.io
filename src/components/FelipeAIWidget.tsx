import { useEffect, useRef, useState } from 'react'
import { Bot, LoaderCircle, Send, X } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import type { Language } from '../data/translations'

type ChatRole = 'user' | 'assistant'

type ChatMessage = {
  role: ChatRole
  content: string
}

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: {
        sitekey: string
        callback: (token: string) => void
        'expired-callback': () => void
        'error-callback': () => void
        theme?: 'light' | 'dark'
        size?: 'normal' | 'compact' | 'flexible'
        appearance?: 'always' | 'execute' | 'interaction-only'
      }) => string
      reset: (widgetId: string) => void
      remove: (widgetId: string) => void
    }
  }
}

const copy = {
  'pt-BR': {
    title: 'Felipe AI',
    open: 'Abrir conversa com o Felipe AI',
    close: 'Fechar conversa',
    placeholder: 'Pergunte sobre o Felipe...',
    send: 'Enviar mensagem',
    loading: 'Felipe AI está respondendo',
    greeting: 'Olá! Sou o Felipe AI. Posso falar sobre a trajetória, os projetos e as tecnologias do Felipe.',
    aiNotice: 'Respostas geradas por IA. Podem conter erros.',
    privacy: 'Sua mensagem será enviada ao Google Gemini para gerar a resposta.',
    unavailable: 'O assistente está temporariamente indisponível. Tente novamente em instantes.',
    empty: 'Escreva uma pergunta antes de enviar.',
    botNotConfigured: 'A proteção anti-bot ainda não está configurada.',
    turnstileUnavailable: 'Não foi possível carregar a verificação de segurança. Recarregue a página e tente novamente.',
    suggested: ['Quais tecnologias o Felipe utiliza?', 'Quais projetos ele desenvolveu?', 'Qual é a formação dele?']
  },
  en: {
    title: 'Felipe AI',
    open: 'Open conversation with Felipe AI',
    close: 'Close conversation',
    placeholder: 'Ask about Felipe...',
    send: 'Send message',
    loading: 'Felipe AI is responding',
    greeting: 'Hello! I am Felipe AI. I can talk about Felipe’s career, projects, and technologies.',
    aiNotice: 'AI-generated responses. They may contain errors.',
    privacy: 'Your message is sent to Google Gemini to generate the response.',
    unavailable: 'The assistant is temporarily unavailable. Please try again shortly.',
    empty: 'Write a question before sending.',
    botNotConfigured: 'Bot protection is not configured yet.',
    turnstileUnavailable: 'The security check could not be loaded. Reload the page and try again.',
    suggested: ['Which technologies does Felipe use?', 'Which projects has he built?', 'What is his education?']
  }
} as const

export function FelipeAIWidget({ language }: { language: Language }) {
  const text = copy[language]
  const reducedMotion = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [loading, setLoading] = useState(false)
  const [turnstileToken, setTurnstileToken] = useState('')
  const [turnstileError, setTurnstileError] = useState(false)
  const [notice, setNotice] = useState('')
  const turnstileContainer = useRef<HTMLDivElement>(null)
  const turnstileWidgetId = useRef('')
  const messagesEnd = useRef<HTMLDivElement>(null)

  const apiUrl = import.meta.env.VITE_FELIPE_AI_API_URL as string | undefined
  const turnstileSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined

  useEffect(() => {
    if (!open || !turnstileSiteKey || !turnstileContainer.current) return

    let interval: number | undefined
    const renderWidget = () => {
      if (!window.turnstile || !turnstileContainer.current) return false
      turnstileWidgetId.current = window.turnstile.render(turnstileContainer.current, {
        sitekey: turnstileSiteKey,
        callback: setTurnstileToken,
        'expired-callback': () => setTurnstileToken(''),
        'error-callback': () => setTurnstileError(true),
        size: 'compact',
        appearance: 'interaction-only',
        theme: document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
      })
      setTurnstileError(false)
      return true
    }

    if (!renderWidget()) {
      const existing = document.querySelector<HTMLScriptElement>('script[data-felipe-turnstile]')
      if (!existing) {
        const script = document.createElement('script')
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js'
        script.async = true
        script.defer = true
        script.dataset.felipeTurnstile = 'true'
        document.head.appendChild(script)
      }

      interval = window.setInterval(() => {
        if (renderWidget() && interval !== undefined) window.clearInterval(interval)
      }, 100)
    }

    return () => {
      if (interval !== undefined) window.clearInterval(interval)
      if (turnstileWidgetId.current && window.turnstile) {
        window.turnstile.remove(turnstileWidgetId.current)
        turnstileWidgetId.current = ''
      }
    }
  }, [open, turnstileSiteKey])

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
  }, [messages, loading, reducedMotion])

  const resetTurnstile = () => {
    if (window.turnstile && turnstileWidgetId.current) {
      window.turnstile.reset(turnstileWidgetId.current)
    }
    setTurnstileToken('')
  }

  const sendMessage = async (textToSend = message) => {
    const trimmed = textToSend.trim()
    if (!trimmed) {
      setNotice(text.empty)
      return
    }
    if (!apiUrl || !turnstileSiteKey) {
      setNotice(text.botNotConfigured)
      return
    }
    if (!turnstileToken) {
      setNotice(text.botNotConfigured)
      return
    }

    setNotice('')
    setLoading(true)
    setMessage('')
    setMessages(current => [...current, { role: 'user', content: trimmed }])

    try {
      const history = messages.slice(-4)
      const response = await fetch(`${apiUrl.replace(/\/$/, '')}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history,
          language,
          turnstileToken
        })
      })

      const data = await response.json() as { answer?: string }
      if (!response.ok || !data.answer) throw new Error(`Chat request failed: ${response.status}`)
      setMessages(current => [...current, { role: 'assistant', content: data.answer! }])
    } catch {
      setNotice(text.unavailable)
    } finally {
      setLoading(false)
      resetTurnstile()
    }
  }

  return (
    <>
      {open && (
        <motion.section
          className="felipe-ai-panel"
          initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          aria-label={text.title}
        >
          <header className="felipe-ai-header">
            <div className="felipe-ai-brand"><span><Bot size={18} /></span><div><strong>{text.title}</strong><small>Portfolio assistant</small></div></div>
            <button type="button" className="felipe-ai-close" aria-label={text.close} onClick={() => setOpen(false)}><X size={18} /></button>
          </header>

          <div className="felipe-ai-messages" aria-live="polite">
            <article className="felipe-ai-message assistant">{text.greeting}</article>
            {messages.map((item, index) => (
              <article className={`felipe-ai-message ${item.role}`} key={`${item.role}-${index}`}>{item.content}</article>
            ))}
            {loading && <article className="felipe-ai-message assistant felipe-ai-loading"><LoaderCircle size={16} /> {text.loading}</article>}
            <div ref={messagesEnd} />
          </div>

          {messages.length === 0 && (
            <div className="felipe-ai-suggestions">
              {text.suggested.map(item => (
                <button type="button" key={item} onClick={() => void sendMessage(item)} disabled={loading}>{item}</button>
              ))}
            </div>
          )}

          <form className="felipe-ai-form" onSubmit={event => { event.preventDefault(); void sendMessage() }}>
            <label className="sr-only" htmlFor="felipe-ai-message">{text.placeholder}</label>
            <input
              id="felipe-ai-message"
              value={message}
              maxLength={500}
              onChange={event => setMessage(event.target.value)}
              placeholder={text.placeholder}
              disabled={loading}
            />
            <button type="submit" aria-label={text.send} disabled={loading || !message.trim()}>
              {loading ? <LoaderCircle className="felipe-ai-spinner" size={18} /> : <Send size={18} />}
            </button>
          </form>

          {turnstileSiteKey && (
            <div className="felipe-ai-turnstile" ref={turnstileContainer} />
          )}
          {turnstileError && <p className="felipe-ai-notice" role="status">{text.turnstileUnavailable}</p>}
          {notice && <p className="felipe-ai-notice" role="status">{notice}</p>}
          <p className="felipe-ai-disclaimer">{text.aiNotice} {text.privacy}</p>
        </motion.section>
      )}

      <motion.button
        type="button"
        className="felipe-ai-launcher"
        aria-label={open ? text.close : text.open}
        aria-expanded={open}
        onClick={() => setOpen(current => !current)}
        whileTap={reducedMotion ? undefined : { scale: 0.94 }}
      >
        {open ? <X size={21} /> : <Bot size={22} />}
      </motion.button>
    </>
  )
}
