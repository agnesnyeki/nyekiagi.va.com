import { forwardRef, useEffect, useImperativeHandle, useRef, useState, type FormEvent } from 'react'
import { getCalApi } from '@calcom/embed-react'
import { ArrowUpRight, Calendar, MessageCircle, Minus, Send, X } from 'lucide-react'
import { useJamie } from '../context/JamieContext'
import { useLanguage } from '../context/LanguageContext'
import { askJamie, pingJamieHealth, type HistoryTurn } from '../services/jamieApi'

interface ChatMessage {
  id: string
  role: 'assistant' | 'user'
  text: string
  showBookingCta?: boolean
  isError?: boolean
  excludeFromHistory?: boolean
  pendingValidation?: boolean
}

const SESSION_STORAGE_KEY = 'jamie_chat_session_v1'
const SESSION_TTL_MS = 30 * 60 * 1000

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: '',
  excludeFromHistory: true,
}

function loadSessionMessages(): ChatMessage[] {
  try {
    const raw = sessionStorage.getItem(SESSION_STORAGE_KEY)
    if (!raw) return [WELCOME_MESSAGE]

    const parsed = JSON.parse(raw) as { expiresAt?: number; messages?: ChatMessage[] }
    if (!parsed.expiresAt || Date.now() > parsed.expiresAt || !Array.isArray(parsed.messages)) {
      sessionStorage.removeItem(SESSION_STORAGE_KEY)
      return [WELCOME_MESSAGE]
    }

    const validStored = parsed.messages.filter(
      (m) => m.id !== 'welcome' && !m.excludeFromHistory && !m.pendingValidation,
    )

    return [WELCOME_MESSAGE, ...validStored]
  } catch {
    return [WELCOME_MESSAGE]
  }
}

function saveSessionMessages(messages: ChatMessage[]): void {
  try {
    // Csak a szerver által már ellenőrzött, PII-tiszta fordulók kerülnek be
    const safeMessages = messages.filter(
      (m) => m.id !== 'welcome' && !m.excludeFromHistory && !m.pendingValidation,
    )

    if (safeMessages.length === 0) {
      sessionStorage.removeItem(SESSION_STORAGE_KEY)
      return
    }

    sessionStorage.setItem(
      SESSION_STORAGE_KEY,
      JSON.stringify({
        expiresAt: Date.now() + SESSION_TTL_MS,
        messages: safeMessages,
      }),
    )
  } catch {
    // Privát böngészési módban csendben továbblépünk
  }
}

export interface JamieMountHandle {
  requestDelete: () => void
}

interface JamieMountProps {
  isJamieOpen: boolean
  closeJamie: () => void
}

export const JamieMountPoint = forwardRef<JamieMountHandle, JamieMountProps>(function JamieMountPoint(
  { isJamieOpen, closeJamie },
  ref,
) {
  const { language, t } = useLanguage()
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadSessionMessages())
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isWakingUp, setIsWakingUp] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement | null>(null)
  const conversationGenerationRef = useRef(0)

  useEffect(() => {
    if (!isJamieOpen) setShowDeleteConfirm(false)
  }, [isJamieOpen])

  function hasConversation(): boolean {
    if (messages.some((message) => message.id !== 'welcome')) return true

    try {
      const raw = sessionStorage.getItem(SESSION_STORAGE_KEY)
      if (!raw) return false
      const parsed = JSON.parse(raw) as { expiresAt?: number; messages?: ChatMessage[] }
      return Boolean(
        parsed.expiresAt &&
        Date.now() <= parsed.expiresAt &&
        Array.isArray(parsed.messages) &&
        parsed.messages.some((message) => message.id !== 'welcome'),
      )
    } catch {
      return false
    }
  }

  function clearConversation() {
    conversationGenerationRef.current += 1
    try {
      sessionStorage.removeItem(SESSION_STORAGE_KEY)
    } catch {
      // The UI reset and chat close should still complete in restricted storage contexts.
    }
    setMessages([WELCOME_MESSAGE])
    setInput('')
    setIsLoading(false)
    setIsWakingUp(false)
    setShowDeleteConfirm(false)
    closeJamie()
  }

  useImperativeHandle(ref, () => ({
    requestDelete: () => {
      if (hasConversation()) {
        setShowDeleteConfirm(true)
      } else {
        closeJamie()
      }
    },
  }))

  useEffect(() => {
    saveSessionMessages(messages)
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (isLoading || isWakingUp) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [isLoading, isWakingUp])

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

    const userMsgId = `user-${Date.now()}`
    const userMessage: ChatMessage = {
      id: userMsgId,
      role: 'user',
      text: trimmed,
      pendingValidation: true,
    }

    const historyToSend: HistoryTurn[] = messages
      .filter((m) => !m.excludeFromHistory && !m.isError && !m.pendingValidation)
      .slice(-6)
      .map((m) => ({ role: m.role, content: m.text }))

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsLoading(true)
    setIsWakingUp(false)
    const generation = conversationGenerationRef.current

    const wakeupTimer = window.setTimeout(() => {
      setIsWakingUp(true)
    }, 4000)

    try {
      const reply = await askJamie(trimmed, historyToSend, language)
      if (generation !== conversationGenerationRef.current) return
      setMessages((prev) => {
        const updated = prev.map((m) => {
          if (m.id !== userMsgId) return m

          if (reply.isPiiBlocked) {
            return {
              ...m,
              text: t.jamie.piiRedacted,
              pendingValidation: false,
              excludeFromHistory: true,
            }
          }

          return {
            ...m,
            pendingValidation: false,
            excludeFromHistory: Boolean(reply.isError),
          }
        })

        return [
          ...updated,
          {
            id: `assistant-${Date.now()}`,
            role: 'assistant',
            text: reply.text,
            showBookingCta: reply.showBookingCta,
            isError: reply.isError,
            excludeFromHistory: Boolean(reply.isError),
          },
        ]
      })
    } finally {
      window.clearTimeout(wakeupTimer)
      if (generation === conversationGenerationRef.current) {
        setIsLoading(false)
        setIsWakingUp(false)
      }
    }
  }

  return (
    <div className="jamie-mount">
      {showDeleteConfirm && (
        <div className="chat-confirm-bar" role="alert">
          <p>{t.jamie.confirmDeleteText}</p>
          <div className="chat-confirm-bar__actions">
            <button
              type="button"
              className="chat-confirm-bar__delete"
              onClick={clearConversation}
            >
              {t.jamie.confirmDeleteYes}
            </button>
            <button
              type="button"
              className="chat-confirm-bar__cancel"
              onClick={() => setShowDeleteConfirm(false)}
            >
              {t.jamie.confirmDeleteCancel}
            </button>
          </div>
        </div>
      )}
      <div
        className={`chat-messages ${showDeleteConfirm ? 'chat-messages--confirming' : ''}`}
        role="log"
        aria-live="polite"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`chat-bubble ${
              msg.role === 'user' ? 'chat-bubble--user' : ''
            } ${msg.isError ? 'chat-bubble--error' : ''}`.trim()}
          >
            <p className="chat-bubble__text">
              {msg.id === 'welcome' ? t.jamie.welcome : msg.text}
            </p>
            {msg.showBookingCta && (
              <button
                type="button"
                className="chat-booking-btn"
                onClick={handleOpenBooking}
              >
                <Calendar size={13} />
                <span>{t.jamie.booking}</span>
                <ArrowUpRight size={13} />
              </button>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="chat-bubble chat-bubble--typing" aria-label={t.jamie.typing}>
            <span className="typing-dots">
              <i />
              <i />
              <i />
            </span>
            {isWakingUp && <small className="chat-wakeup-note">{t.jamie.waking}</small>}
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form className="chat-input-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.jamie.inputPlaceholder}
          maxLength={500}
          disabled={isLoading}
          aria-label={t.jamie.inputLabel}
        />
        <button
          type="submit"
          className="chat-send-btn"
          disabled={isLoading || !input.trim()}
          aria-label={t.jamie.send}
        >
          <Send size={15} />
        </button>
      </form>
    </div>
  )
})

export default function JamieWidgetSlot() {
  const { isJamieOpen, openJamie, closeJamie } = useJamie()
  const { t } = useLanguage()
  const mountRef = useRef<JamieMountHandle | null>(null)

  useEffect(() => {
    pingJamieHealth()
  }, [])

  return (
    <div className="jamie-widget">
      <section
        className="chat-window"
        aria-label={t.jamie.windowLabel}
        hidden={!isJamieOpen}
      >
        <div className="chat-window__header">
          <div className="jamie-avatar">J</div>
          <div>
            <strong>Jamie</strong>
            <span>
              <i className="status-dot" /> {t.jamie.subtitle}
            </span>
          </div>
          <div className="chat-window__actions">
            <button
              type="button"
              className="icon-button chat-minimize"
              onClick={closeJamie}
              aria-label={t.jamie.minimizeChat}
              title={t.jamie.minimizeChat}
            >
              <Minus size={19} />
            </button>
            <button
              type="button"
              className="icon-button chat-close"
              onClick={() => mountRef.current?.requestDelete()}
              aria-label={t.jamie.deleteAndCloseChat}
              title={t.jamie.deleteAndCloseChat}
            >
              <X size={19} />
            </button>
          </div>
        </div>
        <JamieMountPoint ref={mountRef} isJamieOpen={isJamieOpen} closeJamie={closeJamie} />
      </section>
      {!isJamieOpen && (
        <button
          className="chat-launcher"
          type="button"
          onClick={openJamie}
          aria-label={t.jamie.openChat}
        >
          <span className="chat-launcher__pulse" />
          <MessageCircle size={23} fill="currentColor" />
          <span className="chat-launcher__label">{t.jamie.launcher}</span>
        </button>
      )}
    </div>
  )
}