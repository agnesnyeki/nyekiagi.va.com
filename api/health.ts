const BACKEND_URL = (
  process.env.JAMIE_BACKEND_URL || 'https://rag-backend-template.onrender.com/api/v1'
).replace(/\/$/, '')

export async function GET(): Promise<Response> {
  try {
    const upstream = await fetch(`${BACKEND_URL}/health`, { method: 'GET' })
    const body = await upstream.text()
    return new Response(body, {
      status: upstream.status,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch {
    return new Response(JSON.stringify({ status: 'waking_up' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}
