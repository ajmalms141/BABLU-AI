import { useState, useCallback, useRef, useEffect } from 'react'
import { Send, Mic, MicOff, Globe } from 'lucide-react'
import { useBablu } from '../context/BabluContext'
import { useSpeechRecognition } from '../hooks/useSpeechRecognition'

const PLACEHOLDERS = {
  en: 'Talk to Bablu... or press 🎤',
  ml: 'ബബ്ലുവിനോട് സംസാരിക്കൂ... അല്ലെങ്കിൽ 🎤 അമർത്തുക',
}

export default function InputBar({ onSend, disabled }) {
  const { language, setLanguage, setBabluState } = useBablu()
  const [text, setText] = useState('')
  const inputRef = useRef(null)

  // When STT gives a final result, fill input
  const handleSTTResult = useCallback((transcript) => {
    setText(transcript)
  }, [])

  // When mic stops, auto-send if we have text
  const handleSTTEnd = useCallback(() => {
    setBabluState('idle')
    // auto-send on voice — handled via useEffect below
  }, [setBabluState])

  const { isListening, transcript, start, stop, reset, supported } = useSpeechRecognition({
    language,
    onResult: handleSTTResult,
    onEnd: handleSTTEnd,
  })

  // Auto-send when transcription is complete
  useEffect(() => {
    if (!isListening && transcript.trim() && !disabled) {
      const t = transcript.trim()
      reset()
      setText('')
      onSend(t)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isListening])

  const handleSend = useCallback(() => {
    const msg = text.trim()
    if (!msg || disabled) return
    setText('')
    onSend(msg)
    inputRef.current?.focus()
  }, [text, disabled, onSend])

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleMic = () => {
    if (isListening) {
      stop()
    } else {
      setBabluState('listening')
      reset()
      setText('')
      start()
    }
  }

  return (
    <div
      className="shrink-0 px-4 py-4"
      style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
    >
      {/* Language toggle pill (inline) */}
      <div className="flex items-center justify-end mb-2 gap-2">
        <Globe size={11} style={{ color: 'rgba(240,244,255,0.35)' }} />
        <button
          onClick={() => setLanguage(l => l === 'en' ? 'ml' : 'en')}
          className="flex items-center gap-1.5 text-xs transition-all hover:scale-105"
          style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '8px',
            letterSpacing: '0.12em',
            color: language === 'ml' ? '#00F5FF' : 'rgba(240,244,255,0.4)',
          }}
        >
          <span className={`px-2 py-0.5 rounded-full transition-all ${language === 'en' ? 'text-white' : 'text-white/30'}`}
            style={{ background: language === 'en' ? 'rgba(123,47,190,0.4)' : 'transparent', border: language === 'en' ? '1px solid rgba(123,47,190,0.5)' : '1px solid transparent' }}>
            EN
          </span>
          <span>/</span>
          <span className={`px-2 py-0.5 rounded-full transition-all ${language === 'ml' ? 'text-cyan-300' : 'text-white/30'}`}
            style={{ background: language === 'ml' ? 'rgba(0,245,255,0.15)' : 'transparent', border: language === 'ml' ? '1px solid rgba(0,245,255,0.4)' : '1px solid transparent' }}>
            മലയാളം
          </span>
        </button>
      </div>

      {/* Input row */}
      <div className="flex items-center gap-3">
        {/* Text input */}
        <div className="flex-1 relative">
          <input
            ref={inputRef}
            type="text"
            value={isListening ? (transcript || '') : text}
            onChange={(e) => !isListening && setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={PLACEHOLDERS[language]}
            disabled={disabled}
            className="input-glow w-full glass rounded-2xl px-5 py-3.5 text-sm text-white/90 placeholder-white/25 transition-all"
            style={{
              fontFamily: 'Inter, DM Sans, sans-serif',
              border: isListening
                ? '1px solid rgba(34,197,94,0.5)'
                : '1px solid rgba(255,255,255,0.1)',
              background: isListening
                ? 'rgba(34,197,94,0.06)'
                : 'rgba(255,255,255,0.04)',
              outline: 'none',
              fontSize: language === 'ml' ? '15px' : '14px',
            }}
          />
          {isListening && (
            <div
              className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1"
            >
              {[0,1,2].map(i => (
                <span key={i} style={{
                  display: 'inline-block',
                  width: 4, height: 4,
                  borderRadius: '50%',
                  background: '#22c55e',
                  animation: `typing-dot 1s ease-in-out ${i * 0.2}s infinite`,
                }} />
              ))}
            </div>
          )}
        </div>

        {/* Mic button */}
        {supported && (
          <button
            onClick={handleMic}
            disabled={disabled}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110 shrink-0 ${isListening ? 'mic-active' : ''}`}
            style={{
              background: isListening
                ? 'rgba(34,197,94,0.2)'
                : 'rgba(255,255,255,0.06)',
              border: isListening
                ? '2px solid #22c55e'
                : '1px solid rgba(255,255,255,0.15)',
              color: isListening ? '#22c55e' : 'rgba(240,244,255,0.7)',
              boxShadow: isListening ? '0 0 20px rgba(34,197,94,0.4)' : 'none',
            }}
            title={isListening ? 'Stop recording' : 'Start voice input'}
          >
            {isListening ? <MicOff size={20} /> : <Mic size={20} />}
          </button>
        )}

        {/* Send button */}
        <button
          onClick={handleSend}
          disabled={disabled || (!text.trim() && !transcript.trim())}
          className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110 shrink-0 disabled:opacity-30 disabled:cursor-not-allowed"
          style={{
            background: 'linear-gradient(135deg, var(--accent), #5A189A)',
            border: '1px solid rgba(255,255,255,0.15)',
            color: 'white',
            boxShadow: '0 4px 20px var(--accent-glow)',
          }}
          title="Send message"
        >
          <Send size={18} />
        </button>
      </div>

      {/* STT notice */}
      {!supported && (
        <p className="text-center text-xs mt-2 text-white/25" style={{ fontFamily: 'Inter, sans-serif' }}>
          Voice input not supported in this browser. Try Chrome.
        </p>
      )}
    </div>
  )
}
