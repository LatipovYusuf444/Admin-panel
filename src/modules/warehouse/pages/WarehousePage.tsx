import { AlertSection } from '../sections/AlertSection'
import { WarehouseHeader } from '../sections/WarehouseHeader'
import { StockMovementList } from '../components/StockMovementList'
import { WarehouseLoading } from '../components/WarehouseLoading'
import { WarehouseMetrics } from '../components/WarehouseMetrics'
import { WarehouseState } from '../components/WarehouseState'
import { WarehouseTable } from '../components/WarehouseTable'
import { WarehouseToolbar } from '../components/WarehouseToolbar'
import { useWarehouse } from '../hooks/useWarehouse'

export function WarehousePage() {
  const {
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
    reload,
  } = useWarehouse()

  if (loading) {
    return <WarehouseLoading />
  }

  if (error) {
    return (
      <WarehouseState
        variant="error"
        title="Warehouse yuklanmadi"
        description={error}
        actionLabel="Qayta urinish"
        onAction={reload}
      />
    )
  }

  return (
    <div className="space-y-6">
      <WarehouseHeader onRefresh={reload} />
      <WarehouseMetrics metrics={metrics} />
      <WarehouseToolbar filters={filters} categories={categories} onFiltersChange={updateFilters} />

      {stock.length === 0 ? (
        <WarehouseState
          variant="empty"
          title="Warehouse bo‘sh ko‘rinyapti"
          description="Qidiruv yoki filtr natijasida stock yozuvlari topilmadi. Filtrlarni tozalab yana tekshirib ko‘ring."
          actionLabel="Qayta yuklash"
          onAction={reload}
        />
      ) : (
        <div className="space-y-6">
          <div className="grid gap-6 xl:grid-cols-2">
            <AlertSection
              title="Kam qolgan mahsulotlar"
              description="Tez orada qayta buyurtma berilishi kerak bo‘lgan birliklar"
              items={lowStockItems}
            />
            <AlertSection
              title="Tugagan mahsulotlar"
              description="Hozir omborda mavjud bo‘lmagan mahsulotlar"
              items={outOfStockItems}
            />
          </div>

          <WarehouseTable rows={stock} />
          <StockMovementList items={movements} />
        </div>
      )}
    </div>
  )
}
