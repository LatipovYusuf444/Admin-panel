export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock'

export type WarehouseRecord = {
  id: string
  productName: string
  sku: string
  barcode: string
  category: string
  availableQuantity: number
  reservedQuantity: number
  location: string
  status: StockStatus
  updatedAt: string
}

export type StockMovementType = 'in' | 'out' | 'transfer'

export type StockMovement = {
  id: string
  type: StockMovementType
  product: string
  quantity: number
  date: string
  createdBy: string
  note: string
}

export type WarehouseFilters = {
  search: string
  status: 'all' | StockStatus
  category: 'all' | string
  movementType: 'all' | StockMovementType
}

export type WarehouseResponse = {
  stock: WarehouseRecord[]
  movements: StockMovement[]
  categories: string[]
}
