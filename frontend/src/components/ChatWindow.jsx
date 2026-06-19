import { useEffect, useRef } from 'react'
import TypingIndicator from './TypingIndicator'
import { useBablu } from '../context/BabluContext'

function MessageBubble({ msg }) {
  const isUser = msg.role === 'user'

  return (
    <div
      className={`flex items-end gap-2 msg-pop-in ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
      style={{ maxWidth: '82%', alignSelf: isUser ? 'flex-end' : 'flex-start' }}
    >
      {/* Avatar */}
      {!isUser && (
        <div
          className="w-8 h-8 rounded-full glass flex items-center justify-center text-sm shrink-0"
          style={{ border: '1px solid rgba(0,245,255,0.2)' }}
        >
          🐾
        </div>
      )}

      <div className="group relative">
        {/* Bubble */}
        <div
          style={isUser ? {
            background: 'linear-gradient(135deg, #7B2FBE 0%, #9D4EDD 60%, #5A189A 100%)',
            borderRadius: '20px 20px 4px 20px',
            padding: '12px 16px',
            color: '#F0F4FF',
            fontSize: '14px',
            lineHeight: '1.55',
            fontFamily: 'Inter, DM Sans, sans-serif',
            boxShadow: '0 4px 24px rgba(123,47,190,0.35)',
            maxWidth: '100%',
            wordBreak: 'break-word',
          } : {
            background: 'rgba(255,255,255,0.04)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderLeft: '3px solid #00F5FF',
            borderRadius: '4px 20px 20px 20px',
            padding: '12px 16px',
            color: '#F0F4FF',
            fontSize: '14px',
            lineHeight: '1.55',
            fontFamily: 'Inter, DM Sans, sans-serif',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3), 0 0 0 1px rgba(0,245,255,0.08)',
            maxWidth: '100%',
            wordBreak: 'break-word',
          }}
        >
          {msg.isError ? (
            <span style={{ color: '#f87171' }}>{msg.content}</span>
          ) : (
            msg.content
          )}
        </div>

        {/* Timestamp on hover */}
        <div
          className="opacity-0 group-hover:opacity-100 transition-opacity absolute pointer-events-none"
          style={{
            [isUser ? 'right' : 'left']: 0,
            bottom: -20,
            fontSize: '10px',
            color: 'rgba(240,244,255,0.35)',
            whiteSpace: 'nowrap',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          {msg.time}
        </div>
      </div>

      {/* User avatar initial */}
      {isUser && (
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
          style={{
            background: 'linear-gradient(135deg, #7B2FBE, #5A189A)',
            border: '1px solid rgba(123,47,190,0.4)',
            color: '#F0F4FF',
            fontFamily: 'Orbitron, sans-serif',
          }}
        >
          U
        </div>
      )}
    </div>
  )
}

export default function ChatWindow({ messages, isLoading }) {
  const { babluState } = useBablu()
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  return (
    <div
      className="flex-1 overflow-y-auto py-6 px-4 flex flex-col gap-5"
      style={{ scrollBehavior: 'smooth' }}
    >
      {messages.length === 0 && (
        <div className="flex-1 flex flex-col items-center justify-center gap-3 opacity-30 select-none">
          <span style={{ fontSize: 48 }}>🐾</span>
          <p style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '10px', letterSpacing: '0.2em', color: 'rgba(240,244,255,0.7)' }}>
            START A CONVERSATION
          </p>
        </div>
      )}

      {messages.map(msg => (
        <MessageBubble key={msg.id} msg={msg} />
      ))}

      {/* Typing indicator */}
      {(isLoading || babluState === 'thinking') && (
        <div className="self-start">
          <TypingIndicator />
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  )
}
