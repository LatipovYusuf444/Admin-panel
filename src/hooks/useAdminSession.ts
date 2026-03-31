import { useEffect, useState } from 'react'

import { adminAccount, sessionStorageKeys } from '../data/admin'
import type { Language } from '../types'

export function useAdminSession() {
  const [language, setLanguageState] = useState<Language>('uz')
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem(sessionStorageKeys.language) as Language | null
    if (savedLanguage === 'uz' || savedLanguage === 'ru' || savedLanguage === 'en') {
      setLanguageState(savedLanguage)
    }

    if (window.localStorage.getItem(sessionStorageKeys.session) === 'active') {
      setIsAuthenticated(true)
    }
  }, [])

  const setLanguage = (languageValue: Language) => {
    setLanguageState(languageValue)
    window.localStorage.setItem(sessionStorageKeys.language, languageValue)
  }

  const signIn = (login: string, password: string, remember: boolean) => {
    const normalizedLogin = login.trim().toLowerCase()
    const validIdentifiers = [adminAccount.username, adminAccount.email, adminAccount.name.toLowerCase()]
    const isValid = validIdentifiers.includes(normalizedLogin) && password === adminAccount.password

    if (!isValid) {
      return false
    }

    setIsAuthenticated(true)

    if (remember) {
      window.localStorage.setItem(sessionStorageKeys.session, 'active')
    } else {
      window.localStorage.removeItem(sessionStorageKeys.session)
    }

    return true
  }

  const signOut = () => {
    setIsAuthenticated(false)
    window.localStorage.removeItem(sessionStorageKeys.session)
  }

  return {
    isAuthenticated,
    language,
    setLanguage,
    signIn,
    signOut,
  }
}
