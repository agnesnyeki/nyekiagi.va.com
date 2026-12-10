const BACKEND_URL = (
  process.env.JAMIE_BACKEND_URL || 'https://rag-backend-template.onrender.com/api/v1'
).replace(/\/$/, '')

interface IncomingHistoryItem {
  role?: unknown
  content?: unknown
}

function sanitizeHistory(raw: unknown): Array<{ role: 'user' | 'assistant'; content: string }> {
  if (!Array.isArray(raw)) return []

  return raw
    .slice(-6)
    .filter(
      (item): item is IncomingHistoryItem & { role: 'user' | 'assistant' } =>
        typeof item === 'object' &&
        item !== null &&
        (item.role === 'user' || item.role === 'assistant'),
    )
    .map((item) => ({
      role: item.role,
      content: typeof item.content === 'string' ? item.content.trim().slice(0, 1000) : '',
    }))
    .filter((item) => item.content.length > 0)
}

export async function POST(request: Request): Promise<Response> {
  const apiKey = process.env.JAMIE_API_KEY
  if (!apiKey) {
    return new Response(
      JSON.stringify({
        success: false,
        error: { code: 'SERVER_CONFIG_ERROR', message: 'Missing server API key.' },
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    )
  }

  let body: { question?: unknown; chatHistory?: unknown; siteLanguage?: unknown }
  try {
    body = await request.json()
  } catch {
    return new Response(
      JSON.stringify({ success: false, error: { code: 'INVALID_JSON', message: 'Invalid JSON.' } }),
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    )
  }

  const question = typeof body.question === 'string' ? body.question.trim() : ''
  if (!question || question.length > 500) {
    return new Response(
      JSON.stringify({
        success: false,
        error: { code: 'INVALID_QUESTION', message: 'Question must be 1–500 characters.' },
      }),
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    )
  }

  const siteLanguage =
    body.siteLanguage === 'en' || body.siteLanguage === 'hu' ? body.siteLanguage : null
  const chatHistory = sanitizeHistory(body.chatHistory)

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'X-API-Key': apiKey,
  }

  const forwardedFor = request.headers.get('x-forwarded-for')
  if (forwardedFor) {
    headers['X-Forwarded-For'] = forwardedFor
  }

  try {
    const upstream = await fetch(`${BACKEND_URL}/rag/query`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        question,
        chat_history: chatHistory,
        llm_provider: 'openai',
        language: 'auto',
        site_language: siteLanguage,
      }),
    })

    const responseText = await upstream.text()
    return new Response(responseText, {
      status: upstream.status,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch {
    return new Response(
      JSON.stringify({
        success: false,
        error: { code: 'UPSTREAM_UNAVAILABLE', message: 'Backend unreachable.' },
      }),
      { status: 502, headers: { 'Content-Type': 'application/json' } },
    )
  }
}