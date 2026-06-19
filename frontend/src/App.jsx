import { useState, useEffect, useCallback } from 'react'
import { BabluProvider, useBablu } from './context/BabluContext'
import ThreeBackground from './components/ThreeBackground'
import TopBar, { SettingsPanel } from './components/TopBar'
import Sidebar from './components/Sidebar'
import ChatWindow from './components/ChatWindow'
import InputBar from './components/InputBar'
import { useChat } from './hooks/useChat'

function BabluApp() {
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [shaking, setShaking] = useState(false)
  const { setBabluState } = useBablu()

  const { messages, sendMessage, clearChat, downloadLog, isLoading } = useChat()

  // Greeting on first load
  useEffect(() => {
    if (messages.length === 0) {
      setTimeout(() => {
        setBabluState('happy')
        setTimeout(() => setBabluState('idle'), 3000)
      }, 800)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Clear chat with shake animation
  const handleClear = useCallback(() => {
    setShaking(true)
    setBabluState('idle')
    setTimeout(() => {
      clearChat()
      setShaking(false)
    }, 600)
  }, [clearChat, setBabluState])

  return (
    <div
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        background: 'linear-gradient(160deg, #0D0F1A 0%, #12162B 50%, #0D0F1A 100%)',
      }}
    >
      {/* Three.js background */}
      <ThreeBackground />

      {/* Content layer */}
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Top bar */}
        <TopBar
          onSettings={() => setSettingsOpen(o => !o)}
          settingsOpen={settingsOpen}
        />

        {/* Settings panel */}
        {settingsOpen && (
          <SettingsPanel onClose={() => setSettingsOpen(false)} />
        )}

        {/* Main layout: sidebar + chat */}
        <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
          {/* Sidebar — hidden on very small screens */}
          <div className="hidden md:flex">
            <Sidebar
              messages={messages}
              onClear={handleClear}
              onDownloadLog={downloadLog}
              shaking={shaking}
            />
          </div>

          {/* Main chat panel */}
          <main
            className="flex flex-col flex-1 overflow-hidden"
            style={{ background: 'rgba(13,15,26,0.4)', backdropFilter: 'blur(4px)' }}
          >
            <ChatWindow messages={messages} isLoading={isLoading} />
            <InputBar onSend={sendMessage} disabled={isLoading} />
          </main>
        </div>

        {/* Mobile: Bablu bar (when sidebar hidden) */}
        <div
          className="flex md:hidden items-center gap-3 px-4 py-2 glass-strong"
          style={{ borderTop: '1px solid rgba(255,255,255,0.07)', order: -1 }}
        >
          <span style={{ fontSize: 28 }}>🐾</span>
          <div>
            <p style={{ fontFamily: '"Press Start 2P", cursive', fontSize: '8px', background: 'linear-gradient(135deg, #C77DFF, #00F5FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Bablu.ai
            </p>
            <p style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '7px', color: 'rgba(240,244,255,0.4)', letterSpacing: '0.1em', marginTop: 2 }}>
              AI PET COMPANION
            </p>
          </div>
          <div className="ml-auto flex gap-2">
            <button
              onClick={downloadLog}
              disabled={messages.length === 0}
              className="text-xs px-2 py-1 rounded-lg disabled:opacity-30"
              style={{ background: 'rgba(0,245,255,0.1)', border: '1px solid rgba(0,245,255,0.3)', color: '#00F5FF', fontFamily: 'Orbitron, sans-serif', fontSize: '7px' }}
            >
              LOG
            </button>
            <button
              onClick={handleClear}
              disabled={messages.length === 0}
              className="text-xs px-2 py-1 rounded-lg disabled:opacity-30"
              style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#f87171', fontFamily: 'Orbitron, sans-serif', fontSize: '7px' }}
            >
              CLR
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BabluProvider>
      <BabluApp />
    </BabluProvider>
  )
}
