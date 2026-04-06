import { useEffect, useState } from 'react'

import { fetchDashboardSummary } from '../services/dashboardService'
import type { DashboardSummary } from '../types'

export function useDashboardSummary() {
  const [data, setData] = useState<DashboardSummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadSummary = async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetchDashboardSummary()
      setData(response)
    } catch {
      setError('Dashboard maʼlumotlarini yig‘ishda xatolik yuz berdi.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadSummary()
  }, [])

  return {
    data,
    loading,
    error,
    reload: loadSummary,
  }
}
