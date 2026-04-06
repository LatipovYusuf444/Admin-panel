import { useEffect, useState } from 'react'

import { fetchSettings, saveSettings } from '../services/settingsService'
import type { ErpSettings } from '../types'

export function useSettings() {
  const [settings, setSettings] = useState<ErpSettings | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [saveMessage, setSaveMessage] = useState<string | null>(null)

  const loadSettings = async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetchSettings()
      setSettings(response)
    } catch {
      setError('Settings maʼlumotlarini yuklashda xatolik yuz berdi.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadSettings()
  }, [])

  const updateSettings = (updater: (current: ErpSettings) => ErpSettings) => {
    setSettings((current) => {
      if (!current) return current
      return updater(current)
    })
    setSaveMessage(null)
  }

  const persistSettings = async () => {
    if (!settings) return

    setSaving(true)
    setError(null)
    setSaveMessage(null)

    try {
      const response = await saveSettings(settings)
      setSettings(response)
      setSaveMessage('Sozlamalar muvaffaqiyatli saqlandi.')
    } catch {
      setError('Sozlamalarni saqlashda xatolik yuz berdi.')
    } finally {
      setSaving(false)
    }
  }

  return {
    settings,
    loading,
    saving,
    error,
    saveMessage,
    updateSettings,
    reload: loadSettings,
    persistSettings,
  }
}
