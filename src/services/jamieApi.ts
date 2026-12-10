import { JAMIE_PROXY_BASE } from '../config/integrations'
import type { Language } from '../context/LanguageContext'
import { en, hu } from '../i18n/translations'

export interface HistoryTurn {
  role: 'user' | 'assistant'
  content: string
}

export interface JamieReplyResult {
  text: string
  showBookingCta: boolean
  isError?: boolean
  isPiiBlocked?: boolean
}

interface BackendQueryPayload {
  success: boolean
  data?: {
    question?: string
    answer?: string
    sources?: string[]
  } | null
  error?: {
    code?: string
    message?: string
  } | null
}

const BOOKING_ACTION_REGEX = /\[ACTION:OPEN_BOOKING\]/g

export function pingJamieHealth(): void {
  fetch(`${JAMIE_PROXY_BASE}/health`, {
    method: 'GET',
    keepalive: true,
  }).catch(() => {
    // Csendes háttér-ébresztés
  })
}

export async function askJamie(
  question: string,
  chatHistory: HistoryTurn[] = [],
  language: Language = 'hu',
): Promise<JamieReplyResult> {
  const t = language === 'en' ? en.jamie : hu.jamie

  try {
    const response = await fetch(`${JAMIE_PROXY_BASE}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question,
        chatHistory,
        siteLanguage: language,
      }),
    })

    if (response.status === 429) {
      return {
        text: t.apiRateLimit,
        showBookingCta: false,
        isError: true,
      }
    }

    const payload = (await response.json()) as BackendQueryPayload

    if (payload?.error?.code === 'PII_DETECTED') {
      return {
        text: t.apiPiiBlocked,
        showBookingCta: false,
        isError: true,
        isPiiBlocked: true,
      }
    }

    if (payload?.data?.answer) {
      const rawAnswer = payload.data.answer
      const showBookingCta = BOOKING_ACTION_REGEX.test(rawAnswer)
      const cleanText = rawAnswer.replace(BOOKING_ACTION_REGEX, '').trim()

      return {
        text: cleanText,
        showBookingCta,
        isError: !payload.success,
      }
    }

    if (!response.ok || !payload.success) {
      return {
        text: t.apiUnavailable,
        showBookingCta: true,
        isError: true,
      }
    }

    return {
      text: t.apiNoAnswer,
      showBookingCta: true,
    }
  } catch {
    return {
      text: t.apiNetworkError,
      showBookingCta: false,
      isError: true,
    }
  }
}