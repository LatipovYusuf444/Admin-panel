import { useEffect, useMemo, useState } from 'react'

import { fetchFinanceData } from '../services/financeService'
import type { FinanceFilters, FinanceTransaction } from '../types'

const initialFilters: FinanceFilters = {
  search: '',
  type: 'all',
  status: 'all',
  paymentMethod: 'all',
  dateRange: 'all',
}

export function useFinance() {
  const [filters, setFilters] = useState<FinanceFilters>(initialFilters)
  const [transactions, setTransactions] = useState<FinanceTransaction[]>([])
  const [pendingPayments, setPendingPayments] = useState<FinanceTransaction[]>([])
  const [cashflow, setCashflow] = useState({
    income: 0,
    expense: 0,
    profit: 0,
    pendingPayments: 0,
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadFinance = async (nextFilters = filters) => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetchFinanceData(nextFilters)
      setTransactions(response.transactions)
      setPendingPayments(response.pendingPayments)
      setCashflow(response.cashflow)
    } catch {
      setError('Finance maʼlumotlarini yuklashda xatolik yuz berdi.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadFinance(filters)
  }, [filters])

  const updateFilters = (partial: Partial<FinanceFilters>) => {
    setFilters((current) => ({ ...current, ...partial }))
  }

  const metrics = useMemo(
    () => ({
      totalIncome: cashflow.income,
      totalExpense: cashflow.expense,
      profit: cashflow.profit,
      pendingPayments: cashflow.pendingPayments,
    }),
    [cashflow],
  )

  return {
    filters,
    transactions,
    pendingPayments,
    cashflow,
    metrics,
    loading,
    error,
    updateFilters,
    reload: () => loadFinance(filters),
  }
}
