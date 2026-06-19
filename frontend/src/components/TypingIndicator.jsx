export default function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 px-4 py-2">
      {/* Bablu avatar thumbnail */}
      <div className="w-8 h-8 rounded-full glass flex items-center justify-center text-sm shrink-0">
        🐾
      </div>
      {/* Bouncing dots bubble */}
      <div className="glass rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5"
        style={{ border: '1px solid rgba(0,245,255,0.25)', borderLeft: '3px solid #00F5FF' }}>
        {[0, 1, 2].map(i => (
          <span
            key={i}
            style={{
              display: 'inline-block',
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: '#00F5FF',
              animation: `typing-dot 1.4s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
