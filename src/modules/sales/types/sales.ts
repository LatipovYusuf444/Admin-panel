export type OrderStatus = 'pending' | 'confirmed' | 'delivered' | 'cancelled'

export type PaymentStatus = 'paid' | 'unpaid' | 'partial'

export type PaymentMethod = 'cash' | 'card' | 'transfer'

export type OrderItem = {
  id: string
  name: string
  quantity: number
  unitPrice: number
}

export type OrderRecord = {
  id: string
  orderNumber: string
  customerName: string
  phone: string
  itemsCount: number
  totalAmount: number
  paymentMethod: PaymentMethod
  paymentStatus: PaymentStatus
  orderStatus: OrderStatus
  createdDate: string
  items: OrderItem[]
}

export type SalesFilters = {
  search: string
  orderStatus: 'all' | OrderStatus
  paymentStatus: 'all' | PaymentStatus
  paymentMethod: 'all' | PaymentMethod
  page: number
  pageSize: number
}

export type SalesResponse = {
  orders: OrderRecord[]
  totalItems: number
  totalPages: number
  topProducts: { name: string; sold: number; amount: number }[]
}
