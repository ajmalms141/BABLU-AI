import { useState, useCallback, useEffect } from 'react'
import { sendChat } from '../utils/api'
import { useBablu } from '../context/BabluContext'
import { useSpeechSynthesis } from './useSpeechSynthesis'

const STORAGE_KEY = 'bablu_conversation'
const MAX_HISTORY  = 20  // keep last 20 turns for Gemini context

function timestamp() {
  return new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
}

function isoTimestamp() {
  return new Date().toISOString()
}

export function useChat() {
  const { setBabluState, language, settings } = useBablu()
  const { speak } = useSpeechSynthesis({ language })

  // Load persisted messages from localStorage
  const [messages, setMessages] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : []
    } catch { return [] }
  })

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  // Persist messages to localStorage whenever they change
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(messages)) }
    catch { /* storage quota exceeded – silently ignore */ }
  }, [messages])

  /** Build Gemini history array from messages (exclude greeting) */
  const buildHistory = useCallback((msgs) => {
    return msgs
      .slice(-MAX_HISTORY * 2)
      .map(m => ({ role: m.role, content: m.content }))
  }, [])

  /** Send a message (text or transcribed voice) */
  const sendMessage = useCallback(async (text) => {
    if (!text.trim() || isLoading) return

    const userMsg = {
      id: Date.now(),
      role: 'user',
      content: text.trim(),
      time: timestamp(),
      isoTime: isoTimestamp(),
    }

    setMessages(prev => [...prev, userMsg])
    setIsLoading(true)
    setError(null)
    setBabluState('thinking')

    try {
      const history = buildHistory(messages)
      const { reply, emotion } = await sendChat(text.trim(), language, history)

      const babluMsg = {
        id: Date.now() + 1,
        role: 'model',
        content: reply,
        emotion,
        time: timestamp(),
        isoTime: isoTimestamp(),
      }

      setMessages(prev => [...prev, babluMsg])
      setBabluState(emotion === 'happy' ? 'happy' : 'speaking')

      // Text-to-speech output
      if (settings.ttsEnabled && settings.soundEnabled) {
        speak(reply, {
          onEnd: () => setBabluState('idle'),
        })
      } else {
        setTimeout(() => setBabluState('idle'), 2000)
      }

    } catch (err) {
      setError(err.message)
      setBabluState('idle')
      const errMsg = {
        id: Date.now() + 2,
        role: 'model',
        content: `Oops! I couldn't reach my brain just now. 😅 (${err.message})`,
        emotion: 'neutral',
        time: timestamp(),
        isoTime: isoTimestamp(),
        isError: true,
      }
      setMessages(prev => [...prev, errMsg])
    } finally {
      setIsLoading(false)
    }
  }, [messages, isLoading, language, settings, setBabluState, speak, buildHistory])

  /** Clear all messages */
  const clearChat = useCallback(() => {
    setMessages([])
    localStorage.removeItem(STORAGE_KEY)
    setBabluState('idle')
  }, [setBabluState])

  /**
   * Download conversation log as .txt file with timestamps
   * Requirement: "Save the complete conversation with timestamps in a .txt file"
   */
  const downloadLog = useCallback(() => {
    if (messages.length === 0) return

    const lines = [
      '╔══════════════════════════════════════════════════════════╗',
      '║             BABLU.AI — CONVERSATION LOG                  ║',
      '╚══════════════════════════════════════════════════════════╝',
      `Exported: ${new Date().toLocaleString('en-IN')}`,
      `Language: ${language === 'ml' ? 'Malayalam (ml-IN)' : 'English (en-US)'}`,
      `Total messages: ${messages.length}`,
      '──────────────────────────────────────────────────────────',
      '',
    ]

    messages.forEach((msg, idx) => {
      const speaker = msg.role === 'user' ? '👤 YOU' : '🐾 BABLU'
      const time = msg.isoTime
        ? new Date(msg.isoTime).toLocaleString('en-IN')
        : msg.time || ''
      lines.push(`[${time}] ${speaker}`)
      lines.push(msg.content)
      if (idx < messages.length - 1) lines.push('')
    })

    lines.push('')
    lines.push('──────────────────────────────────────────────────────────')
    lines.push('End of conversation log — Bablu.ai')

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `bablu-chat-${Date.now()}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }, [messages, language])

  return { messages, sendMessage, clearChat, downloadLog, isLoading, error }
}
