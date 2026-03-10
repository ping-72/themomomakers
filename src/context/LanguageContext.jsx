import React, { createContext, useContext, useState } from 'react'
import { translations } from '../i18n/translations'

const LanguageContext = createContext(null)

/**
 * Wraps the app and provides the current language and setter.
 * Usage: wrap <App /> with <LanguageProvider> in main.jsx (optional)
 * or directly in App.jsx.
 */
export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en')

  const t = translations[lang]

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

/** Hook to consume language context in any component */
export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used inside <LanguageProvider>')
  return ctx
}
