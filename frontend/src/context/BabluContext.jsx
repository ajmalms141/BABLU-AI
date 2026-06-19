import React, { createContext, useContext, useState, useEffect } from 'react'

const BabluContext = createContext(null)

export function BabluProvider({ children }) {
  const [babluState, setBabluState] = useState('idle') // idle|listening|thinking|speaking|happy
  const [language, setLanguage] = useState('en')        // 'en' | 'ml'
  const [settings, setSettings] = useState({
    accentColor: 'violet',   // violet|cyan|green|orange
    soundEnabled: true,
    ttsEnabled: true,
  })

  // Apply accent color to document root
  useEffect(() => {
    document.documentElement.setAttribute('data-accent', settings.accentColor)
  }, [settings.accentColor])

  const updateSettings = (patch) => setSettings(prev => ({ ...prev, ...patch }))

  return (
    <BabluContext.Provider value={{
      babluState, setBabluState,
      language, setLanguage,
      settings, updateSettings,
    }}>
      {children}
    </BabluContext.Provider>
  )
}

export const useBablu = () => {
  const ctx = useContext(BabluContext)
  if (!ctx) throw new Error('useBablu must be used inside BabluProvider')
  return ctx
}
