import { useCallback, useRef, useState } from 'react'

export function useSpeechSynthesis({ language = 'en' } = {}) {
  const [speaking, setSpeaking] = useState(false)
  const utteranceRef = useRef(null)
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window

  const getVoice = useCallback(() => {
    const voices = window.speechSynthesis.getVoices()
    if (language === 'ml') {
      const mlVoice = voices.find(v => v.lang.startsWith('ml'))
      if (mlVoice) return mlVoice
      // fallback: any Indian English voice
      return voices.find(v => v.lang === 'en-IN') || voices[0]
    }
    return (
      voices.find(v => v.lang === 'en-IN') ||
      voices.find(v => v.lang.startsWith('en')) ||
      voices[0]
    )
  }, [language])

  const speak = useCallback((text, { onStart, onEnd } = {}) => {
    if (!supported || !text) return
    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = language === 'ml' ? 'ml-IN' : 'en-IN'
    utterance.rate = 1.0
    utterance.pitch = 1.1
    utterance.volume = 1.0

    // Wait for voices to load
    const setVoiceAndSpeak = () => {
      utterance.voice = getVoice()
      utterance.onstart = () => { setSpeaking(true); onStart?.() }
      utterance.onend = () => { setSpeaking(false); onEnd?.() }
      utterance.onerror = () => setSpeaking(false)
      window.speechSynthesis.speak(utterance)
    }

    if (window.speechSynthesis.getVoices().length) {
      setVoiceAndSpeak()
    } else {
      window.speechSynthesis.onvoiceschanged = setVoiceAndSpeak
    }

    utteranceRef.current = utterance
  }, [supported, language, getVoice])

  const cancel = useCallback(() => {
    window.speechSynthesis.cancel()
    setSpeaking(false)
  }, [])

  return { speak, cancel, speaking, supported }
}
