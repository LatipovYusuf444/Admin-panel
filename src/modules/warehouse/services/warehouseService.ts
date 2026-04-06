import type { StockMovement, WarehouseFilters, WarehouseRecord, WarehouseResponse } from '../types'

const RESPONSE_DELAY = 260

const stockSeed: WarehouseRecord[] = [
  {
    id: 'W-1001',
    productName: 'Industrial Drill X120',
    sku: 'DRL-X120',
    barcode: '9780000001001',
    category: 'Uskuna',
    availableQuantity: 14,
    reservedQuantity: 2,
    location: 'A-01-03',
    status: 'in_stock',
    updatedAt: '2026-04-05T10:20:00.000Z',
  },
  {
    id: 'W-1002',
    productName: 'Smart Sensor Hub',
    sku: 'SNS-HUB-9',
    barcode: '9780000001002',
    category: 'Elektronika',
    availableQuantity: 42,
    reservedQuantity: 6,
    location: 'B-02-01',
    status: 'in_stock',
    updatedAt: '2026-04-05T14:12:00.000Z',
  },
  {
    id: 'W-1003',
    productName: 'Warehouse Label Printer',
    sku: 'WRH-LBL-4',
    barcode: '9780000001003',
    category: 'Ofis',
    availableQuantity: 4,
    reservedQuantity: 1,
    location: 'C-01-04',
    status: 'low_stock',
    updatedAt: '2026-04-04T18:40:00.000Z',
  },
  {
    id: 'W-1004',
    productName: 'Safety Helmet Pro',
    sku: 'SAFE-HLM-2',
    barcode: '9780000001004',
    category: 'Xavfsizlik',
    availableQuantity: 95,
    reservedQuantity: 10,
    location: 'A-03-02',
    status: 'in_stock',
    updatedAt: '2026-04-06T08:10:00.000Z',
  },
  {
    id: 'W-1005',
    productName: 'Portable Scanner Mini',
    sku: 'SCN-MINI-8',
    barcode: '9780000001005',
    category: 'Elektronika',
    availableQuantity: 0,
    reservedQuantity: 0,
    location: 'B-04-06',
    status: 'out_of_stock',
    updatedAt: '2026-04-03T11:30:00.000Z',
  },
  {
    id: 'W-1006',
    productName: 'Office Chair Motion',
    sku: 'CHR-MTN-3',
    barcode: '9780000001006',
    category: 'Mebel',
    availableQuantity: 3,
    reservedQuantity: 2,
    location: 'D-01-02',
    status: 'low_stock',
    updatedAt: '2026-04-06T07:25:00.000Z',
  },
]

const movementSeed: StockMovement[] = [
  {
    id: 'M-9001',
    type: 'in',
    product: 'Industrial Drill X120',
    quantity: 8,
    date: '2026-04-06T09:00:00.000Z',
    createdBy: 'Ombor Admin',
    note: 'Yangi yetkazib berish partiyasi qabul qilindi',
  },
  {
    id: 'M-9002',
    type: 'out',
    product: 'Portable Scanner Mini',
    quantity: 5,
    date: '2026-04-05T15:20:00.000Z',
    createdBy: 'Aziza Karimova',
    note: 'Savdo bo‘limiga jo‘natildi',
  },
  {
    id: 'M-9003',
    type: 'transfer',
    product: 'Smart Sensor Hub',
    quantity: 12,
    date: '2026-04-05T11:45:00.000Z',
    createdBy: 'Sarvar Islomov',
    note: 'B-02 dan B-04 lokatsiyaga ko‘chirildi',
  },
  {
    id: 'M-9004',
    type: 'out',
    product: 'Office Chair Motion',
    quantity: 2,
    date: '2026-04-04T17:10:00.000Z',
    createdBy: 'Dilshod Rahimov',
    note: 'Yangi filial ofisiga ajratildi',
  },
  {
    id: 'M-9005',
    type: 'in',
    product: 'Warehouse Label Printer',
    quantity: 3,
    date: '2026-04-04T10:40:00.000Z',
    createdBy: 'Ombor Admin',
    note: 'Qayta buyurtma qilingan partiya',
  },
]

export function getWarehouseStockSnapshot() {
  return stockSeed
}

export function getWarehouseMovementsSnapshot() {
  return movementSeed
}

function withDelay<T>(value: T) {
  return new Promise<T>((resolve) => {
    window.setTimeout(() => resolve(value), RESPONSE_DELAY)
  })
}

export async function fetchWarehouseData(filters: WarehouseFilters): Promise<WarehouseResponse> {
  const query = filters.search.trim().toLowerCase()

  const filteredStock = stockSeed.filter((item) => {
    const matchesSearch =
      query.length === 0 ||
      `${item.productName} ${item.sku} ${item.barcode} ${item.location} ${item.category}`
        .toLowerCase()
        .includes(query)

    const matchesStatus = filters.status === 'all' || item.status === filters.status
    const matchesCategory = filters.category === 'all' || item.category === filters.category

    return matchesSearch && matchesStatus && matchesCategory
  })

  const filteredMovements = movementSeed.filter((item) => {
    const matchesSearch =
      query.length === 0 ||
      `${item.product} ${item.createdBy} ${item.note}`.toLowerCase().includes(query)

    const matchesMovementType = filters.movementType === 'all' || item.type === filters.movementType
    return matchesSearch && matchesMovementType
  })

  const categories = Array.from(new Set(stockSeed.map((item) => item.category))).sort((a, b) => a.localeCompare(b))

  return withDelay({
    stock: filteredStock,
    movements: filteredMovements,
    categories,
  })
}
