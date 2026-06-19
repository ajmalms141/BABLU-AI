import { useRef, useState, useCallback } from 'react'

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition

export function useSpeechRecognition({ language = 'en', onResult, onEnd } = {}) {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const recognitionRef = useRef(null)
  const supported = !!SpeechRecognition

  const start = useCallback(() => {
    if (!supported || isListening) return
    const recognition = new SpeechRecognition()
    recognition.lang = language === 'ml' ? 'ml-IN' : 'en-US'
    recognition.interimResults = true
    recognition.maxAlternatives = 1
    recognition.continuous = false

    recognition.onstart = () => setIsListening(true)

    recognition.onresult = (e) => {
      let interim = ''
      let final = ''
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const t = e.results[i][0].transcript
        if (e.results[i].isFinal) final += t
        else interim += t
      }
      const combined = final || interim
      setTranscript(combined)
      if (final && onResult) onResult(final.trim())
    }

    recognition.onerror = (e) => {
      console.warn('SpeechRecognition error:', e.error)
      setIsListening(false)
    }

    recognition.onend = () => {
      setIsListening(false)
      if (onEnd) onEnd()
    }

    recognitionRef.current = recognition
    recognition.start()
  }, [supported, isListening, language, onResult, onEnd])

  const stop = useCallback(() => {
    recognitionRef.current?.stop()
    setIsListening(false)
  }, [])

  const reset = useCallback(() => setTranscript(''), [])

  return { isListening, transcript, start, stop, reset, supported }
}
