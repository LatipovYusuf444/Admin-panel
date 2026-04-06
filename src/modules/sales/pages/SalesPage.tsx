import { useEffect, useState } from 'react'

import { OrderDetailPanel } from '../components/OrderDetailPanel'
import { OrdersTable } from '../components/OrdersTable'
import { SalesLoading } from '../components/SalesLoading'
import { SalesPagination } from '../components/SalesPagination'
import { SalesState } from '../components/SalesState'
import { SalesSummaryCards } from '../components/SalesSummaryCards'
import { SalesToolbar } from '../components/SalesToolbar'
import { TopProductsSection } from '../components/TopProductsSection'
import { useSales } from '../hooks/useSales'
import { SalesHeader } from '../sections/SalesHeader'
import type { OrderRecord } from '../types'

export function SalesPage() {
  const {
    filters,
    orders,
    topProducts,
    totalItems,
    totalPages,
    loading,
    error,
    summary,
    updateFilters,
    reload,
  } = useSales()

  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null)

  useEffect(() => {
    if (orders.length === 0) {
      setSelectedOrder(null)
      return
    }

    setSelectedOrder((current) => orders.find((item) => item.id === current?.id) ?? orders[0])
  }, [orders])

  if (loading) {
    return <SalesLoading />
  }

  if (error) {
    return (
      <SalesState
        variant="error"
        title="Savdo bo'limi yuklanmadi"
        description={error}
        actionLabel="Qayta urinish"
        onAction={reload}
      />
    )
  }

  return (
    <div className="space-y-6">
      <SalesHeader onRefresh={reload} />
      <SalesSummaryCards summary={summary} />
      <SalesToolbar filters={filters} onFiltersChange={updateFilters} />

      {orders.length === 0 ? (
        <SalesState
          variant="empty"
          title="Buyurtmalar topilmadi"
          description="Hozirgi qidiruv yoki filtr bo‘yicha hech qanday order chiqmagan. Filtrlarni o‘zgartirib qayta tekshiring."
          actionLabel="Qayta yuklash"
          onAction={reload}
        />
      ) : (
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_380px]">
          <div className="space-y-5">
            <OrdersTable orders={orders} selectedOrderId={selectedOrder?.id ?? null} onView={setSelectedOrder} />
            <SalesPagination
              page={filters.page}
              pageSize={filters.pageSize}
              totalItems={totalItems}
              totalPages={totalPages}
              onPageChange={(page) => updateFilters({ page })}
              onPageSizeChange={(pageSize) => updateFilters({ pageSize })}
            />
          </div>

          <div className="space-y-5">
            <OrderDetailPanel order={selectedOrder} />
            <TopProductsSection items={topProducts} />
          </div>
        </div>
      )}
    </div>
  )
}
