// POST /chat  —  wraps the FastAPI backend
const API_BASE = import.meta.env.VITE_API_URL || ''

/**
 * Send a message to Bablu's backend.
 * @param {string} message
 * @param {'en'|'ml'} language
 * @param {Array<{role:string,content:string}>} history
 * @returns {Promise<{reply:string, emotion:string}>}
 */
export async function sendChat(message, language = 'en', history = []) {
  const res = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, language, history }),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: 'Unknown error' }))
    throw new Error(err.detail || `HTTP ${res.status}`)
  }
  return res.json()
}
