import { useEffect, useMemo, useState } from 'react'

import { fetchWarehouseData } from '../services/warehouseService'
import type { WarehouseFilters, WarehouseRecord, StockMovement } from '../types'

const initialFilters: WarehouseFilters = {
  search: '',
  status: 'all',
  category: 'all',
  movementType: 'all',
}

export function useWarehouse() {
  const [filters, setFilters] = useState<WarehouseFilters>(initialFilters)
  const [stock, setStock] = useState<WarehouseRecord[]>([])
  const [movements, setMovements] = useState<StockMovement[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadWarehouse = async (nextFilters = filters) => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetchWarehouseData(nextFilters)
      setStock(response.stock)
      setMovements(response.movements)
      setCategories(response.categories)
    } catch {
      setError('Ombor maʼlumotlarini yuklashda xatolik yuz berdi.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadWarehouse(filters)
  }, [filters])

  const updateFilters = (partial: Partial<WarehouseFilters>) => {
    setFilters((current) => ({ ...current, ...partial }))
  }

  const metrics = useMemo(() => {
    const totalProducts = stock.length
    const inStock = stock.filter((item) => item.status === 'in_stock').length
    const lowStock = stock.filter((item) => item.status === 'low_stock').length
    const outOfStock = stock.filter((item) => item.status === 'out_of_stock').length
    const recentMovements = movements.length

    return { totalProducts, inStock, lowStock, outOfStock, recentMovements }
  }, [movements.length, stock])

  const lowStockItems = useMemo(() => stock.filter((item) => item.status === 'low_stock'), [stock])
  const outOfStockItems = useMemo(() => stock.filter((item) => item.status === 'out_of_stock'), [stock])

  return {
    filters,
    stock,
    movements,
    categories,
    loading,
    error,
    metrics,
    lowStockItems,
    outOfStockItems,
    updateFilters,
    reload: () => loadWarehouse(filters),
  }
}
