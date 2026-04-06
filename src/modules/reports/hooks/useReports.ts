import { useEffect, useState } from 'react'

import { fetchReportsData } from '../services/reportsService'
import type { ReportsFilters, ReportsResponse } from '../types'

const initialFilters: ReportsFilters = {
  reportType: 'sales',
  search: '',
  dateRange: '30d',
}

export function useReports() {
  const [filters, setFilters] = useState<ReportsFilters>(initialFilters)
  const [data, setData] = useState<ReportsResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadReports = async (nextFilters = filters) => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetchReportsData(nextFilters)
      setData(response)
    } catch {
      setError('Reports maʼlumotlarini yuklashda xatolik yuz berdi.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadReports(filters)
  }, [filters])

  const updateFilters = (partial: Partial<ReportsFilters>) => {
    setFilters((current) => ({ ...current, ...partial }))
  }

  return {
    filters,
    data,
    loading,
    error,
    updateFilters,
    reload: () => loadReports(filters),
  }
}
