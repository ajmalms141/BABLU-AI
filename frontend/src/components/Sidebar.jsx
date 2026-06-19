import { Trash2, Download, Clock } from 'lucide-react'
import BabluPet from './BabluPet'
import ThreeTorus from './ThreeTorus'
import { useBablu } from '../context/BabluContext'

const STATE_LABELS = {
  idle:      { label: 'IDLE',      color: '#C77DFF' },
  listening: { label: 'LISTENING', color: '#22c55e' },
  thinking:  { label: 'THINKING',  color: '#f59e0b' },
  speaking:  { label: 'SPEAKING',  color: '#00F5FF' },
  happy:     { label: 'HAPPY',     color: '#FF6B9D' },
}

export default function Sidebar({ messages, onClear, onDownloadLog, shaking }) {
  const { babluState } = useBablu()
  const stateInfo = STATE_LABELS[babluState] || STATE_LABELS.idle

  const historyItems = messages.filter(m => m.role === 'user').slice(-8).reverse()

  return (
    <aside
      className="glass-strong flex flex-col h-full"
      style={{
        borderRight: '1px solid rgba(255,255,255,0.07)',
        width: '30%',
        minWidth: 260,
        maxWidth: 340,
      }}
    >
      {/* ── Mascot area ────────────────────────────────────────────────── */}
      <div className="flex flex-col items-center pt-6 pb-4 px-4 gap-3 relative">
        {/* Three.js torus ring — floating behind Bablu */}
        <div style={{ position: 'absolute', top: 20, opacity: 0.7, pointerEvents: 'none' }}>
          <ThreeTorus size={150} />
        </div>

        {/* Bablu mascot */}
        <div style={{ position: 'relative', zIndex: 2 }}>
          <BabluPet state={babluState} size={150} shake={shaking} />
        </div>

        {/* Status chip */}
        <div
          className="flex items-center gap-2 px-3 py-1 rounded-full"
          style={{
            background: `${stateInfo.color}18`,
            border: `1px solid ${stateInfo.color}40`,
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: stateInfo.color,
              display: 'inline-block',
              boxShadow: `0 0 8px ${stateInfo.color}`,
              animation: babluState !== 'idle' ? 'glow-pulse 1s ease-in-out infinite' : 'none',
            }}
          />
          <span
            style={{
              fontFamily: 'Orbitron, sans-serif',
              fontSize: '9px',
              letterSpacing: '0.15em',
              color: stateInfo.color,
            }}
          >
            {stateInfo.label}
          </span>
        </div>

        {/* Bablu name */}
        <p className="text-white/60 text-sm text-center" style={{ fontFamily: 'DM Sans, Inter, sans-serif' }}>
          Hi, I'm <span style={{ color: '#C77DFF', fontWeight: 600 }}>Bablu</span>! 🐾
        </p>
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', margin: '0 16px' }} />

      {/* ── Conversation history ─────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-2">
        <p
          style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '8px',
            letterSpacing: '0.2em',
            color: 'rgba(240,244,255,0.3)',
            paddingLeft: 4,
            marginBottom: 6,
          }}
        >
          RECENT MESSAGES
        </p>

        {historyItems.length === 0 ? (
          <p className="text-center text-white/20 text-xs py-4" style={{ fontFamily: 'Inter, sans-serif' }}>
            No messages yet.<br />Start chatting with Bablu! 👋
          </p>
        ) : (
          historyItems.map(msg => (
            <div
              key={msg.id}
              className="glass rounded-xl px-3 py-2 text-xs text-white/60 truncate cursor-default hover:text-white/90 transition-colors"
              style={{ fontFamily: 'Inter, sans-serif', border: '1px solid rgba(255,255,255,0.06)' }}
              title={msg.content}
            >
              <div className="flex items-center gap-1.5 mb-0.5">
                <Clock size={9} style={{ color: 'rgba(240,244,255,0.3)' }} />
                <span style={{ fontSize: '9px', color: 'rgba(240,244,255,0.3)' }}>{msg.time}</span>
              </div>
              <p className="truncate">{msg.content}</p>
            </div>
          ))
        )}
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', margin: '0 16px' }} />

      {/* ── Action buttons ─────────────────────────────────────────────── */}
      <div className="flex gap-2 p-4">
        {/* Download log — Conversation Logging feature */}
        <button
          onClick={onDownloadLog}
          disabled={messages.length === 0}
          className="flex-1 flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-medium transition-all hover:scale-105 disabled:opacity-30 disabled:cursor-not-allowed"
          style={{
            background: 'rgba(0,245,255,0.1)',
            border: '1px solid rgba(0,245,255,0.25)',
            color: '#00F5FF',
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '8px',
            letterSpacing: '0.1em',
          }}
          title="Download conversation log as .txt"
        >
          <Download size={13} />
          LOG
        </button>

        {/* Clear chat */}
        <button
          onClick={onClear}
          disabled={messages.length === 0}
          className="flex-1 flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-medium transition-all hover:scale-105 disabled:opacity-30 disabled:cursor-not-allowed"
          style={{
            background: 'rgba(239,68,68,0.1)',
            border: '1px solid rgba(239,68,68,0.25)',
            color: '#f87171',
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '8px',
            letterSpacing: '0.1em',
          }}
          title="Clear all messages"
        >
          <Trash2 size={13} />
          CLEAR
        </button>
      </div>
    </aside>
  )
}
