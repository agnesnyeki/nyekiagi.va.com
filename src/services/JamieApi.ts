import { JAMIE_PROXY_BASE } from '../config/integrations'

export interface JamieReplyResult {
  text: string
  showBookingCta: boolean
  isError?: boolean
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

export async function askJamie(question: string): Promise<JamieReplyResult> {
  try {
    const response = await fetch(`${JAMIE_PROXY_BASE}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question }),
    })

    if (response.status === 429) {
      return {
        text: 'Most túl sok kérdés érkezett rövid idő alatt. Kérlek, várj egy percet, és próbáld újra!',
        showBookingCta: false,
        isError: true,
      }
    }

    const payload = (await response.json()) as BackendQueryPayload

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
        text: 'Most nem tudtam feldolgozni a kérdést. Próbáld újra egy pillanat múlva, vagy foglalj egy rövid konzultációt!',
        showBookingCta: true,
        isError: true,
      }
    }

    return {
      text: 'Erre most nem találtam pontos választ, de egy 15 perces beszélgetésben Ági szívesen átbeszéli veled.',
      showBookingCta: true,
    }
  } catch {
    return {
      text: 'Nem sikerült elérni a szervert. Ellenőrizd az internetkapcsolatodat, és próbáld újra!',
      showBookingCta: false,
      isError: true,
    }
  }
}