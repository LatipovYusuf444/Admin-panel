import type { OrderRecord, SalesFilters, SalesResponse } from '../types'

const RESPONSE_DELAY = 260

const ordersSeed: OrderRecord[] = [
  {
    id: 'S-1001',
    orderNumber: 'ORD-2401',
    customerName: 'Anvar Rustamov',
    phone: '+998 90 123 45 67',
    itemsCount: 3,
    totalAmount: 3250000,
    paymentMethod: 'card',
    paymentStatus: 'paid',
    orderStatus: 'delivered',
    createdDate: '2026-04-06T09:20:00.000Z',
    items: [
      { id: '1', name: 'Industrial Drill X120', quantity: 1, unitPrice: 1890000 },
      { id: '2', name: 'Safety Helmet Pro', quantity: 2, unitPrice: 245000 },
      { id: '3', name: 'Battery Pack 20K', quantity: 1, unitPrice: 320000 },
    ],
  },
  {
    id: 'S-1002',
    orderNumber: 'ORD-2402',
    customerName: 'Dilfuza Ergasheva',
    phone: '+998 93 444 88 22',
    itemsCount: 2,
    totalAmount: 1415000,
    paymentMethod: 'transfer',
    paymentStatus: 'partial',
    orderStatus: 'confirmed',
    createdDate: '2026-04-06T10:45:00.000Z',
    items: [
      { id: '4', name: 'Warehouse Label Printer', quantity: 1, unitPrice: 1325000 },
      { id: '5', name: 'Battery Pack 20K', quantity: 1, unitPrice: 320000 },
    ],
  },
  {
    id: 'S-1003',
    orderNumber: 'ORD-2403',
    customerName: 'Shahzod Karimov',
    phone: '+998 97 555 11 00',
    itemsCount: 1,
    totalAmount: 2750000,
    paymentMethod: 'card',
    paymentStatus: 'paid',
    orderStatus: 'pending',
    createdDate: '2026-04-05T14:10:00.000Z',
    items: [{ id: '6', name: 'POS Terminal Flex', quantity: 1, unitPrice: 2750000 }],
  },
  {
    id: 'S-1004',
    orderNumber: 'ORD-2404',
    customerName: 'Aziza Otabek',
    phone: '+998 91 111 23 90',
    itemsCount: 4,
    totalAmount: 980000,
    paymentMethod: 'cash',
    paymentStatus: 'unpaid',
    orderStatus: 'cancelled',
    createdDate: '2026-04-05T11:35:00.000Z',
    items: [
      { id: '7', name: 'Safety Helmet Pro', quantity: 4, unitPrice: 245000 },
    ],
  },
  {
    id: 'S-1005',
    orderNumber: 'ORD-2405',
    customerName: 'Sarvar Islomov',
    phone: '+998 99 808 76 54',
    itemsCount: 2,
    totalAmount: 2365000,
    paymentMethod: 'transfer',
    paymentStatus: 'paid',
    orderStatus: 'confirmed',
    createdDate: '2026-04-04T16:15:00.000Z',
    items: [
      { id: '8', name: 'Office Chair Motion', quantity: 1, unitPrice: 1499000 },
      { id: '9', name: 'Portable Scanner Mini', quantity: 1, unitPrice: 540000 },
      { id: '10', name: 'Battery Pack 20K', quantity: 1, unitPrice: 320000 },
    ],
  },
  {
    id: 'S-1006',
    orderNumber: 'ORD-2406',
    customerName: 'Nodira Xasanova',
    phone: '+998 94 707 19 19',
    itemsCount: 3,
    totalAmount: 1665000,
    paymentMethod: 'card',
    paymentStatus: 'partial',
    orderStatus: 'delivered',
    createdDate: '2026-04-03T13:05:00.000Z',
    items: [
      { id: '11', name: 'Smart Sensor Hub', quantity: 1, unitPrice: 875000 },
      { id: '12', name: 'Portable Scanner Mini', quantity: 1, unitPrice: 540000 },
      { id: '13', name: 'Battery Pack 20K', quantity: 1, unitPrice: 320000 },
    ],
  },
]

export function getSalesOrdersSnapshot() {
  return ordersSeed
}

function withDelay<T>(value: T) {
  return new Promise<T>((resolve) => {
    window.setTimeout(() => resolve(value), RESPONSE_DELAY)
  })
}

export async function fetchSalesData(filters: SalesFilters): Promise<SalesResponse> {
  const query = filters.search.trim().toLowerCase()

  const filtered = ordersSeed.filter((order) => {
    const matchesSearch =
      query.length === 0 ||
      `${order.orderNumber} ${order.customerName} ${order.phone}`.toLowerCase().includes(query)

    const matchesOrderStatus = filters.orderStatus === 'all' || order.orderStatus === filters.orderStatus
    const matchesPaymentStatus =
      filters.paymentStatus === 'all' || order.paymentStatus === filters.paymentStatus
    const matchesMethod = filters.paymentMethod === 'all' || order.paymentMethod === filters.paymentMethod

    return matchesSearch && matchesOrderStatus && matchesPaymentStatus && matchesMethod
  })

  const sorted = [...filtered].sort(
    (left, right) => new Date(right.createdDate).getTime() - new Date(left.createdDate).getTime(),
  )
  const start = (filters.page - 1) * filters.pageSize
  const orders = sorted.slice(start, start + filters.pageSize)
  const totalItems = sorted.length
  const totalPages = Math.max(1, Math.ceil(totalItems / filters.pageSize))

  const topProductsMap = new Map<string, { name: string; sold: number; amount: number }>()
  for (const order of ordersSeed) {
    for (const item of order.items) {
      const current = topProductsMap.get(item.name) ?? { name: item.name, sold: 0, amount: 0 }
      current.sold += item.quantity
      current.amount += item.quantity * item.unitPrice
      topProductsMap.set(item.name, current)
    }
  }

  const topProducts = [...topProductsMap.values()]
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 4)

  return withDelay({ orders, totalItems, totalPages, topProducts })
}
