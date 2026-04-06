import { useEffect, useState } from 'react'

import { ProductForm } from '../components/ProductForm'
import { ProductPreview } from '../components/ProductPreview'
import { ProductsEmptyState } from '../components/ProductsEmptyState'
import { ProductsErrorState } from '../components/ProductsErrorState'
import { ProductsLoadingState } from '../components/ProductsLoadingState'
import { ProductsPagination } from '../components/ProductsPagination'
import { ProductsTable } from '../components/ProductsTable'
import { ProductsToolbar } from '../components/ProductsToolbar'
import { useProducts } from '../hooks/useProducts'
import { ProductsHeader } from '../sections/ProductsHeader'
import type { ProductFormValues, ProductRecord } from '../types'

type PanelMode = 'preview' | 'create' | 'edit'

export function ProductsPage() {
  const {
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
    reload,
    createNewProduct,
    editProduct,
  } = useProducts()

  const [selectedProduct, setSelectedProduct] = useState<ProductRecord | null>(null)
  const [panelMode, setPanelMode] = useState<PanelMode>('preview')

  useEffect(() => {
    if (products.length === 0) {
      setSelectedProduct(null)
      return
    }

    setSelectedProduct((current) => products.find((product) => product.id === current?.id) ?? products[0])
  }, [products])

  const handleCreateSubmit = async (values: ProductFormValues) => {
    const product = await createNewProduct(values)
    if (product) {
      setSelectedProduct(product)
      setPanelMode('preview')
    }
  }

  const handleEditSubmit = async (values: ProductFormValues) => {
    if (!selectedProduct) {
      return
    }

    const product = await editProduct(selectedProduct.id, values)
    if (product) {
      setSelectedProduct(product)
      setPanelMode('preview')
    }
  }

  const content = error ? (
    <ProductsErrorState message={error} onRetry={reload} />
  ) : loading ? (
    <ProductsLoadingState />
  ) : products.length === 0 ? (
    <ProductsEmptyState onAddProduct={() => setPanelMode('create')} />
  ) : (
    <ProductsTable
      products={products}
      selectedProductId={selectedProduct?.id ?? null}
      onView={(product) => {
        setSelectedProduct(product)
        setPanelMode('preview')
      }}
      onEdit={(product) => {
        setSelectedProduct(product)
        setPanelMode('edit')
      }}
    />
  )

  return (
    <div className="space-y-6">
      <ProductsHeader
        totalProducts={summary.totalProducts}
        activeProducts={summary.activeProducts}
        outOfStockProducts={summary.outOfStockProducts}
        onAddProduct={() => setPanelMode('create')}
      />

      <ProductsToolbar filters={filters} categories={categories} onFiltersChange={updateFilters} />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_380px]">
        <div className="space-y-5">
          {content}
          {!loading && !error && products.length > 0 ? (
            <ProductsPagination
              page={filters.page}
              pageSize={filters.pageSize}
              totalItems={totalItems}
              totalPages={totalPages}
              onPageChange={(page) => updateFilters({ page })}
              onPageSizeChange={(pageSize) => updateFilters({ pageSize })}
            />
          ) : null}
        </div>

        <div className="space-y-5">
          {panelMode === 'create' ? (
            <ProductForm
              mode="create"
              submitting={submitting}
              onCancel={() => setPanelMode('preview')}
              onSubmit={handleCreateSubmit}
            />
          ) : null}

          {panelMode === 'edit' ? (
            <ProductForm
              mode="edit"
              product={selectedProduct}
              submitting={submitting}
              onCancel={() => setPanelMode('preview')}
              onSubmit={handleEditSubmit}
            />
          ) : null}

          {panelMode === 'preview' ? (
            <ProductPreview
              product={selectedProduct}
              onEdit={(product) => {
                setSelectedProduct(product)
                setPanelMode('edit')
              }}
              onAddProduct={() => setPanelMode('create')}
            />
          ) : null}
        </div>
      </div>
    </div>
  )
}
