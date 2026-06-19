import { useState } from 'react'
import { Settings, X, Volume2, VolumeX } from 'lucide-react'
import { useBablu } from '../context/BabluContext'

const ACCENT_COLORS = [
  { id: 'violet', label: 'Violet', hex: '#7B2FBE' },
  { id: 'cyan',   label: 'Cyan',   hex: '#00F5FF' },
  { id: 'green',  label: 'Green',  hex: '#22c55e' },
  { id: 'orange', label: 'Orange', hex: '#f97316' },
]

export default function TopBar({ onSettings, settingsOpen }) {
  const { language, setLanguage } = useBablu()

  return (
    <header
      className="glass-strong flex items-center justify-between px-6 py-3 shrink-0"
      style={{
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        zIndex: 20,
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3">
        <span
          className="glow-text-violet"
          style={{
            fontFamily: '"Press Start 2P", cursive',
            fontSize: '13px',
            background: 'linear-gradient(135deg, #C77DFF, #00F5FF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '0.05em',
          }}
        >
          Bablu.ai
        </span>
        <span
          style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '9px',
            color: '#00F5FF',
            opacity: 0.7,
            letterSpacing: '0.15em',
            marginTop: 2,
          }}
        >
          v1.0
        </span>
      </div>

      {/* Center — status */}
      <div className="hidden md:flex items-center gap-2">
        <span style={{
          fontFamily: 'Orbitron, sans-serif',
          fontSize: '9px',
          color: 'rgba(240,244,255,0.4)',
          letterSpacing: '0.2em',
        }}>
          AI PET COMPANION
        </span>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-3">
        {/* Language Toggle */}
        <button
          onClick={() => setLanguage(l => l === 'en' ? 'ml' : 'en')}
          className="glass flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all hover:scale-105"
          style={{
            border: `1px solid ${language === 'ml' ? '#00F5FF' : 'rgba(255,255,255,0.15)'}`,
            color: language === 'ml' ? '#00F5FF' : 'rgba(240,244,255,0.8)',
            boxShadow: language === 'ml' ? '0 0 12px rgba(0,245,255,0.3)' : 'none',
            fontFamily: 'Inter, sans-serif',
          }}
          title="Toggle language / ഭാഷ മാറ്റുക"
        >
          <span>{language === 'en' ? '🇬🇧' : '🇮🇳'}</span>
          <span>{language === 'en' ? 'EN' : 'ML'}</span>
        </button>

        {/* Settings button */}
        <button
          onClick={onSettings}
          className="glass w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
          style={{
            border: '1px solid rgba(255,255,255,0.12)',
            color: settingsOpen ? '#7B2FBE' : 'rgba(240,244,255,0.6)',
          }}
          title="Settings"
        >
          {settingsOpen ? <X size={15} /> : <Settings size={15} />}
        </button>
      </div>
    </header>
  )
}

/* ── Settings Panel (slide-in from right) ──────────────────────────────── */
export function SettingsPanel({ onClose }) {
  const { settings, updateSettings } = useBablu()
  const [closing, setClosing] = useState(false)

  const handleClose = () => {
    setClosing(true)
    setTimeout(onClose, 250)
  }

  return (
    <div
      className={`glass-strong fixed right-4 top-16 w-72 rounded-2xl p-5 z-50 ${closing ? 'settings-close' : 'settings-open'}`}
      style={{ border: '1px solid rgba(255,255,255,0.12)' }}
    >
      <div className="flex items-center justify-between mb-5">
        <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '11px', letterSpacing: '0.15em', color: '#00F5FF' }}>
          SETTINGS
        </h3>
        <button onClick={handleClose} className="text-white/40 hover:text-white/80 transition-colors">
          <X size={16} />
        </button>
      </div>

      {/* Accent color */}
      <div className="mb-5">
        <p className="text-xs text-white/50 mb-3" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '9px', letterSpacing: '0.12em' }}>
          ACCENT COLOR
        </p>
        <div className="flex gap-3">
          {ACCENT_COLORS.map(c => (
            <button
              key={c.id}
              onClick={() => updateSettings({ accentColor: c.id })}
              title={c.label}
              className="w-9 h-9 rounded-full transition-all hover:scale-110"
              style={{
                background: c.hex,
                border: settings.accentColor === c.id
                  ? `3px solid white`
                  : '3px solid transparent',
                boxShadow: settings.accentColor === c.id
                  ? `0 0 16px ${c.hex}80`
                  : 'none',
              }}
            />
          ))}
        </div>
      </div>

      {/* Sound toggle */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-sm text-white/80 font-medium">Sound Effects</p>
          <p className="text-xs text-white/40">Voice output & TTS</p>
        </div>
        <button
          onClick={() => updateSettings({ soundEnabled: !settings.soundEnabled, ttsEnabled: !settings.soundEnabled })}
          className="w-12 h-6 rounded-full transition-all relative"
          style={{
            background: settings.soundEnabled ? 'var(--accent)' : 'rgba(255,255,255,0.12)',
            boxShadow: settings.soundEnabled ? '0 0 12px var(--accent-glow)' : 'none',
          }}
        >
          <span
            className="absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all"
            style={{ left: settings.soundEnabled ? '26px' : '2px' }}
          />
        </button>
      </div>

      {/* Sound icon indicator */}
      <div className="flex items-center gap-2 p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)' }}>
        {settings.soundEnabled
          ? <Volume2 size={16} style={{ color: '#00F5FF' }} />
          : <VolumeX size={16} style={{ color: 'rgba(255,255,255,0.3)' }} />
        }
        <span className="text-xs text-white/50">
          {settings.soundEnabled ? 'Bablu will speak responses aloud' : 'Silent mode active'}
        </span>
      </div>
    </div>
  )
}
