import { useEffect, useRef, useState, type FormEvent } from 'react'
import { getCalApi } from '@calcom/embed-react'
import { ArrowUpRight, Calendar, MessageCircle, Send, X } from 'lucide-react'
import { useJamie } from '../context/JamieContext'
import { askJamie, pingJamieHealth } from '../services/jamieApi'

interface ChatMessage {
  id: string
  role: 'assistant' | 'user'
  text: string
  showBookingCta?: boolean
  isError?: boolean
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome',
    role: 'assistant',
    text: 'Szia! Jamie vagyok, Ági AI asszisztense. Kérdezz bátran a szolgáltatásokról, a közös munka menetéről vagy az árazási logikáról!',
  },
]

export function JamieMountPoint() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES)
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isWakingUp, setIsWakingUp] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading, isWakingUp])

  async function handleOpenBooking() {
    const cal = await getCalApi({ namespace: '15min' })
    cal('modal', {
      calLink: 'agnes-nyeki-e9ev9d/15min',
      config: {
        layout: 'month_view',
        useSlotsViewOnSmallScreen: 'true',
      },
    })
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = input.trim()
    if (!trimmed || isLoading) return

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsLoading(true)
    setIsWakingUp(false)

    const wakeupTimer = window.setTimeout(() => {
      setIsWakingUp(true)
    }, 4000)

    try {
      const reply = await askJamie(trimmed)
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          text: reply.text,
          showBookingCta: reply.showBookingCta,
          isError: reply.isError,
        },
      ])
    } finally {
      window.clearTimeout(wakeupTimer)
      setIsLoading(false)
      setIsWakingUp(false)
    }
  }

  return (
    <div className="jamie-mount">
      <div className="chat-messages" role="log" aria-live="polite">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`chat-bubble ${
              msg.role === 'user' ? 'chat-bubble--user' : ''
            } ${msg.isError ? 'chat-bubble--error' : ''}`.trim()}
          >
            <p className="chat-bubble__text">{msg.text}</p>
            {msg.showBookingCta && (
              <button
                type="button"
                className="chat-booking-btn"
                onClick={handleOpenBooking}
              >
                <Calendar size={13} />
                <span>15 perces konzultáció foglalása</span>
                <ArrowUpRight size={13} />
              </button>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="chat-bubble chat-bubble--typing" aria-label="Jamie válaszol">
            <span className="typing-dots">
              <i />
              <i />
              <i />
            </span>
            {isWakingUp && (
              <small className="chat-wakeup-note">
                Jamie épp ébredezik a szerveren, egy pillanat…
              </small>
            )}
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form className="chat-input-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Írd ide a kérdésed…"
          maxLength={500}
          disabled={isLoading}
          aria-label="Üzenet Jamie-nek"
        />
        <button
          type="submit"
          className="chat-send-btn"
          disabled={isLoading || !input.trim()}
          aria-label="Üzenet küldése"
        >
          <Send size={15} />
        </button>
      </form>
    </div>
  )
}

export default function JamieWidgetSlot() {
  const { isJamieOpen, openJamie, closeJamie } = useJamie()

  useEffect(() => {
    pingJamieHealth()
  }, [])

  return (
    <div className="jamie-widget">
      {isJamieOpen && (
        <section className="chat-window" aria-label="Jamie chatablak">
          <div className="chat-window__header">
            <div className="jamie-avatar">J</div>
            <div>
              <strong>Jamie</strong>
              <span>
                <i className="status-dot" /> Ági AI asszisztense
              </span>
            </div>
            <button
              type="button"
              className="icon-button chat-close"
              onClick={closeJamie}
              aria-label="Chat bezárása"
            >
              <X size={19} />
            </button>
          </div>
          <JamieMountPoint />
        </section>
      )}
      {!isJamieOpen && (
        <button
          className="chat-launcher"
          type="button"
          onClick={openJamie}
          aria-label="Chat megnyitása"
        >
          <span className="chat-launcher__pulse" />
          <MessageCircle size={23} fill="currentColor" />
          <span className="chat-launcher__label">Kérdezd Jamiet</span>
        </button>
      )}
    </div>
  )
}