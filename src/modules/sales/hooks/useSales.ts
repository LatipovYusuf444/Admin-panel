import { useEffect, useMemo, useState } from 'react'

import { fetchSalesData } from '../services/salesService'
import type { OrderRecord, SalesFilters } from '../types'

const initialFilters: SalesFilters = {
  search: '',
  orderStatus: 'all',
  paymentStatus: 'all',
  paymentMethod: 'all',
  page: 1,
  pageSize: 6,
}

export function useSales() {
  const [filters, setFilters] = useState<SalesFilters>(initialFilters)
  const [orders, setOrders] = useState<OrderRecord[]>([])
  const [topProducts, setTopProducts] = useState<{ name: string; sold: number; amount: number }[]>([])
  const [totalItems, setTotalItems] = useState(0)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadSales = async (nextFilters = filters) => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetchSalesData(nextFilters)
      setOrders(response.orders)
      setTopProducts(response.topProducts)
      setTotalItems(response.totalItems)
      setTotalPages(response.totalPages)
    } catch {
      setError('Savdo maʼlumotlarini yuklashda xatolik yuz berdi.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadSales(filters)
  }, [filters])

  const updateFilters = (partial: Partial<SalesFilters>) => {
    const shouldResetPage =
      'search' in partial || 'orderStatus' in partial || 'paymentStatus' in partial || 'paymentMethod' in partial || 'pageSize' in partial

    setFilters((current) => ({
      ...current,
      ...partial,
      page: partial.page ?? (shouldResetPage ? 1 : current.page),
    }))
  }

  const summary = useMemo(() => {
    const totalSales = orders.reduce((sum, order) => sum + order.totalAmount, 0)
    const paidOrders = orders.filter((order) => order.paymentStatus === 'paid').length
    const pendingOrders = orders.filter((order) => order.orderStatus === 'pending').length
    const deliveredOrders = orders.filter((order) => order.orderStatus === 'delivered').length

    return { totalSales, paidOrders, pendingOrders, deliveredOrders }
  }, [orders])

  return {
    filters,
    orders,
    topProducts,
    totalItems,
    totalPages,
    loading,
    error,
    summary,
    updateFilters,
    reload: () => loadSales(filters),
  }
}
