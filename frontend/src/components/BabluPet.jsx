import React, { useEffect, useRef } from 'react'

/**
 * BabluPet — Animated SVG mascot with 5 states:
 * idle | listening | thinking | speaking | happy
 */
export default function BabluPet({ state = 'idle', size = 180, shake = false }) {
  const svgRef = useRef(null)

  // Apply shake class when triggered
  useEffect(() => {
    if (shake && svgRef.current) {
      svgRef.current.classList.add('bablu-shake')
      const t = setTimeout(() => svgRef.current?.classList.remove('bablu-shake'), 500)
      return () => clearTimeout(t)
    }
  }, [shake])

  return (
    <div
      ref={svgRef}
      style={{ width: size, height: size, display: 'inline-block', position: 'relative' }}
    >
      <svg
        viewBox="0 0 200 220"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: '100%', overflow: 'visible' }}
      >
        <defs>
          {/* Violet glow filter */}
          <filter id="violetGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {/* Cyan glow filter */}
          <filter id="cyanGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {/* Green glow filter */}
          <filter id="greenGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {/* Body gradient */}
          <radialGradient id="bodyGrad" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#B06FE8" />
            <stop offset="60%" stopColor="#7B2FBE" />
            <stop offset="100%" stopColor="#4A1A7A" />
          </radialGradient>
          {/* Aura gradient */}
          <radialGradient id="auraGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7B2FBE" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#7B2FBE" stopOpacity="0" />
          </radialGradient>
          {/* Cyan aura */}
          <radialGradient id="auraGradCyan" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00F5FF" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#00F5FF" stopOpacity="0" />
          </radialGradient>
          {/* Green aura */}
          <radialGradient id="auraGradGreen" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22c55e" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ─── IDLE STATE ─── slow breathing, violet aura pulse */}
        {state === 'idle' && (
          <g className="bablu-breathe">
            {/* Aura glow */}
            <circle cx="100" cy="115" r="75" fill="url(#auraGrad)" className="bablu-glow-pulse" />
            {/* Body */}
            <ellipse cx="100" cy="115" rx="55" ry="58" fill="url(#bodyGrad)" filter="url(#violetGlow)" />
            {/* Left ear */}
            <ellipse cx="65" cy="65" rx="14" ry="20" fill="#9D4EDD" />
            <ellipse cx="65" cy="65" rx="7" ry="11" fill="#C77DFF" />
            {/* Right ear */}
            <ellipse cx="135" cy="65" rx="14" ry="20" fill="#9D4EDD" />
            <ellipse cx="135" cy="65" rx="7" ry="11" fill="#C77DFF" />
            {/* Eyes — half closed (idle) */}
            <g className="bablu-eye-blink">
              <ellipse cx="82" cy="105" rx="10" ry="7" fill="#1a0a2e" />
              <ellipse cx="118" cy="105" rx="10" ry="7" fill="#1a0a2e" />
              {/* Highlights */}
              <circle cx="85" cy="103" r="3" fill="white" opacity="0.9" />
              <circle cx="121" cy="103" r="3" fill="white" opacity="0.9" />
            </g>
            {/* Closed mouth */}
            <path d="M 88 125 Q 100 130 112 125" stroke="#C77DFF" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            {/* Cheek blush */}
            <ellipse cx="72" cy="120" rx="8" ry="5" fill="#FF6B9D" opacity="0.4" />
            <ellipse cx="128" cy="120" rx="8" ry="5" fill="#FF6B9D" opacity="0.4" />
            {/* Pixel dots */}
            <rect x="55" y="145" width="4" height="4" fill="#C77DFF" opacity="0.6" />
            <rect x="140" y="140" width="4" height="4" fill="#C77DFF" opacity="0.6" />
          </g>
        )}

        {/* ─── LISTENING STATE ─── eyes wide, ears perked, green soundwave rings */}
        {state === 'listening' && (
          <g>
            {/* Sound wave rings */}
            <circle cx="100" cy="115" r="60" fill="none" stroke="#22c55e" strokeWidth="2" opacity="0">
              <animate attributeName="r" values="60;95" dur="1.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.8;0" dur="1.5s" repeatCount="indefinite" />
            </circle>
            <circle cx="100" cy="115" r="60" fill="none" stroke="#22c55e" strokeWidth="1.5" opacity="0">
              <animate attributeName="r" values="60;110" dur="1.5s" begin="0.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.6;0" dur="1.5s" begin="0.5s" repeatCount="indefinite" />
            </circle>
            {/* Aura */}
            <circle cx="100" cy="115" r="70" fill="url(#auraGradGreen)" />
            {/* Body slightly enlarged */}
            <ellipse cx="100" cy="115" rx="58" ry="61" fill="url(#bodyGrad)" filter="url(#greenGlow)" />
            {/* Ears perked */}
            <g className="bablu-ear-perk">
              <ellipse cx="65" cy="60" rx="14" ry="22" fill="#9D4EDD" />
              <ellipse cx="65" cy="60" rx="7" ry="12" fill="#C77DFF" />
            </g>
            <g className="bablu-ear-perk" style={{ animationDelay: '0.15s' }}>
              <ellipse cx="135" cy="60" rx="14" ry="22" fill="#9D4EDD" />
              <ellipse cx="135" cy="60" rx="7" ry="12" fill="#C77DFF" />
            </g>
            {/* Wide eyes */}
            <ellipse cx="82" cy="105" rx="12" ry="12" fill="#1a0a2e" />
            <ellipse cx="118" cy="105" rx="12" ry="12" fill="#1a0a2e" />
            <circle cx="86" cy="102" r="4" fill="white" opacity="0.9" />
            <circle cx="122" cy="102" r="4" fill="white" opacity="0.9" />
            {/* Green eye shine */}
            <circle cx="82" cy="109" r="2" fill="#22c55e" opacity="0.7" />
            <circle cx="118" cy="109" r="2" fill="#22c55e" opacity="0.7" />
            {/* Open, attentive mouth */}
            <path d="M 88 127 Q 100 133 112 127" stroke="#C77DFF" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <ellipse cx="72" cy="120" rx="8" ry="5" fill="#FF6B9D" opacity="0.4" />
            <ellipse cx="128" cy="120" rx="8" ry="5" fill="#FF6B9D" opacity="0.4" />
          </g>
        )}

        {/* ─── THINKING STATE ─── dots in bubble, eyes look up-left, hue rotation */}
        {state === 'thinking' && (
          <g className="bablu-hue">
            {/* Aura */}
            <circle cx="100" cy="115" r="70" fill="url(#auraGrad)" opacity="0.6" />
            {/* Body */}
            <ellipse cx="100" cy="115" rx="55" ry="58" fill="url(#bodyGrad)" filter="url(#violetGlow)" />
            {/* Ears */}
            <ellipse cx="65" cy="65" rx="14" ry="20" fill="#9D4EDD" />
            <ellipse cx="65" cy="65" rx="7" ry="11" fill="#C77DFF" />
            <ellipse cx="135" cy="65" rx="14" ry="20" fill="#9D4EDD" />
            <ellipse cx="135" cy="65" rx="7" ry="11" fill="#C77DFF" />
            {/* Eyes looking up-left */}
            <ellipse cx="82" cy="103" rx="10" ry="8" fill="#1a0a2e" />
            <ellipse cx="118" cy="103" rx="10" ry="8" fill="#1a0a2e" />
            <circle cx="80" cy="100" r="3.5" fill="white" opacity="0.9" />
            <circle cx="116" cy="100" r="3.5" fill="white" opacity="0.9" />
            {/* Squiggly thinking mouth */}
            <path d="M 88 125 Q 94 122 100 125 Q 106 128 112 125" stroke="#C77DFF" strokeWidth="2" fill="none" strokeLinecap="round" />
            {/* Speech bubble with dots */}
            <rect x="112" y="48" width="56" height="32" rx="8" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
            <rect x="116" y="77" width="10" height="6" rx="3" fill="rgba(255,255,255,0.15)" />
            {/* Bubble tail */}
            <polygon points="122,78 130,82 118,82" fill="rgba(255,255,255,0.12)" />
            {/* Three animated dots */}
            <circle cx="128" cy="64" r="4" fill="white" opacity="0.9">
              <animate attributeName="opacity" values="0.2;1;0.2" dur="1.2s" begin="0s" repeatCount="indefinite" />
              <animate attributeName="r" values="3;5;3" dur="1.2s" begin="0s" repeatCount="indefinite" />
            </circle>
            <circle cx="140" cy="64" r="4" fill="white" opacity="0.9">
              <animate attributeName="opacity" values="0.2;1;0.2" dur="1.2s" begin="0.4s" repeatCount="indefinite" />
              <animate attributeName="r" values="3;5;3" dur="1.2s" begin="0.4s" repeatCount="indefinite" />
            </circle>
            <circle cx="152" cy="64" r="4" fill="white" opacity="0.9">
              <animate attributeName="opacity" values="0.2;1;0.2" dur="1.2s" begin="0.8s" repeatCount="indefinite" />
              <animate attributeName="r" values="3;5;3" dur="1.2s" begin="0.8s" repeatCount="indefinite" />
            </circle>
            <ellipse cx="72" cy="120" rx="8" ry="5" fill="#FF6B9D" opacity="0.4" />
            <ellipse cx="128" cy="120" rx="8" ry="5" fill="#FF6B9D" opacity="0.4" />
          </g>
        )}

        {/* ─── SPEAKING STATE ─── mouth opens/closes, cyan ripples */}
        {state === 'speaking' && (
          <g className="bablu-bounce">
            {/* Cyan ripple rings */}
            <circle cx="100" cy="115" r="60" fill="none" stroke="#00F5FF" strokeWidth="2" opacity="0">
              <animate attributeName="r" values="60;100" dur="1.2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.7;0" dur="1.2s" repeatCount="indefinite" />
            </circle>
            <circle cx="100" cy="115" r="60" fill="none" stroke="#00F5FF" strokeWidth="1.5" opacity="0">
              <animate attributeName="r" values="60;120" dur="1.2s" begin="0.4s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.5;0" dur="1.2s" begin="0.4s" repeatCount="indefinite" />
            </circle>
            {/* Aura */}
            <circle cx="100" cy="115" r="72" fill="url(#auraGradCyan)" />
            {/* Body */}
            <ellipse cx="100" cy="115" rx="57" ry="60" fill="url(#bodyGrad)" filter="url(#cyanGlow)" />
            {/* Ears */}
            <ellipse cx="65" cy="65" rx="14" ry="20" fill="#9D4EDD" />
            <ellipse cx="65" cy="65" rx="7" ry="11" fill="#C77DFF" />
            <ellipse cx="135" cy="65" rx="14" ry="20" fill="#9D4EDD" />
            <ellipse cx="135" cy="65" rx="7" ry="11" fill="#C77DFF" />
            {/* Happy eyes (wide) */}
            <ellipse cx="82" cy="104" rx="11" ry="11" fill="#1a0a2e" />
            <ellipse cx="118" cy="104" rx="11" ry="11" fill="#1a0a2e" />
            <circle cx="86" cy="101" r="3.5" fill="white" opacity="0.9" />
            <circle cx="122" cy="101" r="3.5" fill="white" opacity="0.9" />
            {/* Animated mouth open/close */}
            <ellipse cx="100" cy="128" rx="12" ry="0" fill="#1a0a2e">
              <animate attributeName="ry" values="0;8;0" dur="0.4s" repeatCount="indefinite" />
            </ellipse>
            <path d="M 88 124 Q 100 120 112 124" stroke="#C77DFF" strokeWidth="2" fill="none" strokeLinecap="round" />
            <ellipse cx="72" cy="120" rx="8" ry="5" fill="#FF6B9D" opacity="0.5" />
            <ellipse cx="128" cy="120" rx="8" ry="5" fill="#FF6B9D" opacity="0.5" />
          </g>
        )}

        {/* ─── HAPPY STATE ─── ^^ eyes, hearts + stars burst */}
        {state === 'happy' && (
          <g className="bablu-bounce">
            {/* Stars */}
            {[
              { x: 30, y: 60, delay: '0s', tx: '-20px' },
              { x: 165, y: 55, delay: '0.15s', tx: '20px' },
              { x: 50, y: 160, delay: '0.3s', tx: '-15px' },
              { x: 150, y: 160, delay: '0.2s', tx: '15px' },
            ].map((s, i) => (
              <text key={i} x={s.x} y={s.y} fontSize="16" style={{
                '--tx': s.tx,
                animation: `float-heart 1.2s ease-out ${s.delay} infinite`,
              }}>⭐</text>
            ))}
            {/* Hearts */}
            {[
              { x: 20, y: 100, delay: '0.1s', tx: '-25px' },
              { x: 170, y: 90, delay: '0.25s', tx: '25px' },
            ].map((h, i) => (
              <text key={i} x={h.x} y={h.y} fontSize="14" style={{
                '--tx': h.tx,
                animation: `float-heart 1s ease-out ${h.delay} infinite`,
              }}>💜</text>
            ))}
            {/* Aura burst */}
            <circle cx="100" cy="115" r="78" fill="url(#auraGrad)" opacity="0.8">
              <animate attributeName="r" values="70;85;70" dur="0.8s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.5;1;0.5" dur="0.8s" repeatCount="indefinite" />
            </circle>
            {/* Body */}
            <ellipse cx="100" cy="115" rx="57" ry="60" fill="url(#bodyGrad)" filter="url(#violetGlow)" />
            {/* Ears bouncing */}
            <ellipse cx="65" cy="62" rx="14" ry="22" fill="#9D4EDD" />
            <ellipse cx="65" cy="62" rx="7" ry="12" fill="#C77DFF" />
            <ellipse cx="135" cy="62" rx="14" ry="22" fill="#9D4EDD" />
            <ellipse cx="135" cy="62" rx="7" ry="12" fill="#C77DFF" />
            {/* ^^ eyes (curved lines) */}
            <path d="M 72 103 Q 82 95 92 103" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M 108 103 Q 118 95 128 103" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" />
            {/* Big smile */}
            <path d="M 80 126 Q 100 142 120 126" stroke="#C77DFF" strokeWidth="3" fill="#FF6B9D" opacity="0.6" strokeLinecap="round" />
            {/* Blush extra bright */}
            <ellipse cx="70" cy="122" rx="10" ry="6" fill="#FF6B9D" opacity="0.6" />
            <ellipse cx="130" cy="122" rx="10" ry="6" fill="#FF6B9D" opacity="0.6" />
          </g>
        )}

        {/* Pixel sparkle dots around body — always present */}
        {['idle','listening','thinking','speaking','happy'].includes(state) && (
          <>
            <circle cx="48" cy="90" r="2" fill="#C77DFF" opacity="0.5">
              <animate attributeName="opacity" values="0.2;0.8;0.2" dur="2.1s" repeatCount="indefinite" />
            </circle>
            <circle cx="155" cy="95" r="2" fill="#00F5FF" opacity="0.5">
              <animate attributeName="opacity" values="0.2;0.8;0.2" dur="1.7s" repeatCount="indefinite" />
            </circle>
            <circle cx="52" cy="145" r="1.5" fill="#FF6B9D" opacity="0.4">
              <animate attributeName="opacity" values="0.1;0.7;0.1" dur="2.5s" repeatCount="indefinite" />
            </circle>
            <circle cx="150" cy="148" r="1.5" fill="#C77DFF" opacity="0.4">
              <animate attributeName="opacity" values="0.1;0.7;0.1" dur="1.9s" repeatCount="indefinite" />
            </circle>
          </>
        )}
      </svg>
    </div>
  )
}
