import { useEffect, useMemo, useState } from 'react'

import { createProduct, fetchProducts, updateProduct } from '../services/productService'
import type { ProductFilters, ProductFormValues, ProductRecord } from '../types'

const initialFilters: ProductFilters = {
  search: '',
  status: 'all',
  category: 'all',
  stock: 'all',
  page: 1,
  pageSize: 6,
}

export function useProducts() {
  const [filters, setFilters] = useState<ProductFilters>(initialFilters)
  const [products, setProducts] = useState<ProductRecord[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [totalItems, setTotalItems] = useState(0)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const loadProducts = async (nextFilters = filters) => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetchProducts(nextFilters)
      setProducts(response.items)
      setCategories(response.categories)
      setTotalItems(response.totalItems)
      setTotalPages(response.totalPages)
    } catch {
      setError('Mahsulotlarni yuklashda xatolik yuz berdi.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadProducts(filters)
  }, [filters])

  const updateFilters = (partial: Partial<ProductFilters>) => {
    const shouldResetPage =
      'search' in partial || 'status' in partial || 'category' in partial || 'stock' in partial || 'pageSize' in partial

    setFilters((current) => ({
      ...current,
      ...partial,
      page: partial.page ?? (shouldResetPage ? 1 : current.page),
    }))
  }

  const createNewProduct = async (values: ProductFormValues) => {
    setSubmitting(true)
    setError(null)

    try {
      const product = await createProduct(values)
      setFilters((current) => ({ ...current, page: 1 }))
      return product
    } catch {
      setError('Mahsulot yaratishda xatolik yuz berdi.')
      return null
    } finally {
      setSubmitting(false)
    }
  }

  const editProduct = async (id: string, values: ProductFormValues) => {
    setSubmitting(true)
    setError(null)

    try {
      const product = await updateProduct(id, values)
      await loadProducts(filters)
      return product
    } catch {
      setError('Mahsulotni yangilashda xatolik yuz berdi.')
      return null
    } finally {
      setSubmitting(false)
    }
  }

  const summary = useMemo(
    () => ({
      totalProducts: totalItems,
      activeProducts: products.filter((product) => product.status === 'active').length,
      outOfStockProducts: products.filter((product) => product.quantity === 0).length,
    }),
    [products, totalItems],
  )

  return {
    filters,
    products,
    categories,
    totalItems,
    totalPages,
    loading,
    error,
    submitting,
    summary,
    updateFilters,
    reload: () => loadProducts(filters),
    createNewProduct,
    editProduct,
  }
}
