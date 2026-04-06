import { getFinanceTransactionsSnapshot } from '../../finance/services/financeService'
import { getSalesOrdersSnapshot } from '../../sales/services/salesService'
import { getWarehouseStockSnapshot } from '../../warehouse/services/warehouseService'
import type { ReportsFilters, ReportsResponse } from '../types'

const RESPONSE_DELAY = 260

function withDelay<T>(value: T) {
  return new Promise<T>((resolve) => {
    window.setTimeout(() => resolve(value), RESPONSE_DELAY)
  })
}

function formatAmount(value: number) {
  return `${new Intl.NumberFormat('uz-UZ').format(value)} so'm`
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('uz-UZ', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(value))
}

function matchesDateRange(date: string, range: ReportsFilters['dateRange']) {
  if (range === 'all') return true

  const now = new Date('2026-04-06T23:59:59.000Z').getTime()
  const time = new Date(date).getTime()
  const diffDays = (now - time) / (1000 * 60 * 60 * 24)

  if (range === 'today') return diffDays <= 1
  if (range === '7d') return diffDays <= 7
  return diffDays <= 30
}

function buildSalesReport(filters: ReportsFilters): ReportsResponse {
  const orders = getSalesOrdersSnapshot()
  const query = filters.search.trim().toLowerCase()
  const filtered = orders.filter((item) => {
    const matchesSearch =
      query.length === 0 ||
      `${item.orderNumber} ${item.customerName} ${item.phone}`.toLowerCase().includes(query)
    return matchesSearch && matchesDateRange(item.createdDate, filters.dateRange)
  })

  const totalAmount = filtered.reduce((sum, item) => sum + item.totalAmount, 0)

  return {
    title: 'Sales report',
    subtitle: 'Buyurtmalar, mijozlar va savdo summalari kesimida hisobot',
    summaryCards: [
      { label: 'Jami buyurtma', value: String(filtered.length), tone: 'from-[#9ebef6] to-[#4e73b8]' },
      { label: 'Jami savdo', value: formatAmount(totalAmount), tone: 'from-[#79c4b3] to-[#317c74]' },
      { label: 'Paid orders', value: String(filtered.filter((item) => item.paymentStatus === 'paid').length), tone: 'from-[#8fd9c5] to-[#2f6467]' },
    ],
    columns: [
      { key: 'order', label: 'Order' },
      { key: 'customer', label: 'Mijoz' },
      { key: 'items', label: 'Items' },
      { key: 'amount', label: 'Jami summa' },
      { key: 'payment', label: 'To‘lov' },
      { key: 'status', label: 'Holat' },
      { key: 'date', label: 'Sana' },
    ],
    rows: filtered.map((item) => ({
      order: item.orderNumber,
      customer: item.customerName,
      items: `${item.itemsCount} ta`,
      amount: formatAmount(item.totalAmount),
      payment: item.paymentStatus,
      status: item.orderStatus,
      date: formatDate(item.createdDate),
    })),
    exportLabel: 'Sales report export',
  }
}

function buildWarehouseReport(filters: ReportsFilters): ReportsResponse {
  const stock = getWarehouseStockSnapshot()
  const query = filters.search.trim().toLowerCase()
  const filtered = stock.filter((item) => {
    const matchesSearch =
      query.length === 0 ||
      `${item.productName} ${item.sku} ${item.location} ${item.category}`.toLowerCase().includes(query)
    return matchesSearch && matchesDateRange(item.updatedAt, filters.dateRange)
  })

  return {
    title: 'Warehouse report',
    subtitle: 'Stock holati, lokatsiya va mavjud birliklar kesimidagi hisobot',
    summaryCards: [
      { label: 'Jami stock yozuvlari', value: String(filtered.length), tone: 'from-[#8fd1ff] to-[#436da8]' },
      { label: 'Low stock', value: String(filtered.filter((item) => item.status === 'low_stock').length), tone: 'from-[#f0c46f] to-[#d89b45]' },
      { label: 'Out of stock', value: String(filtered.filter((item) => item.status === 'out_of_stock').length), tone: 'from-[#efb19a] to-[#d46a6a]' },
    ],
    columns: [
      { key: 'product', label: 'Mahsulot' },
      { key: 'sku', label: 'SKU' },
      { key: 'category', label: 'Kategoriya' },
      { key: 'available', label: 'Mavjud' },
      { key: 'reserved', label: 'Band' },
      { key: 'location', label: 'Lokatsiya' },
      { key: 'status', label: 'Holat' },
      { key: 'date', label: 'Yangilangan' },
    ],
    rows: filtered.map((item) => ({
      product: item.productName,
      sku: item.sku,
      category: item.category,
      available: String(item.availableQuantity),
      reserved: String(item.reservedQuantity),
      location: item.location,
      status: item.status,
      date: formatDate(item.updatedAt),
    })),
    exportLabel: 'Warehouse report export',
  }
}

function buildFinanceReport(filters: ReportsFilters): ReportsResponse {
  const transactions = getFinanceTransactionsSnapshot()
  const query = filters.search.trim().toLowerCase()
  const filtered = transactions.filter((item) => {
    const matchesSearch =
      query.length === 0 ||
      `${item.number} ${item.category} ${item.note} ${item.createdBy}`.toLowerCase().includes(query)
    return matchesSearch && matchesDateRange(item.date, filters.dateRange)
  })

  const income = filtered.filter((item) => item.type === 'income').reduce((sum, item) => sum + item.amount, 0)
  const expense = filtered.filter((item) => item.type === 'expense').reduce((sum, item) => sum + item.amount, 0)

  return {
    title: 'Finance report',
    subtitle: 'Kirim, chiqim va pending transactionlar kesimidagi hisobot',
    summaryCards: [
      { label: 'Kirim', value: formatAmount(income), tone: 'from-[#79c4b3] to-[#317c74]' },
      { label: 'Chiqim', value: formatAmount(expense), tone: 'from-[#efb19a] to-[#d46a6a]' },
      { label: 'Pending', value: String(filtered.filter((item) => item.status === 'pending').length), tone: 'from-[#f0c46f] to-[#d89b45]' },
    ],
    columns: [
      { key: 'number', label: 'Transaction' },
      { key: 'type', label: 'Turi' },
      { key: 'category', label: 'Kategoriya' },
      { key: 'amount', label: 'Miqdor' },
      { key: 'method', label: 'Usul' },
      { key: 'user', label: "Mas'ul" },
      { key: 'status', label: 'Holat' },
      { key: 'date', label: 'Sana' },
    ],
    rows: filtered.map((item) => ({
      number: item.number,
      type: item.type,
      category: item.category,
      amount: formatAmount(item.amount),
      method: item.paymentMethod,
      user: item.createdBy,
      status: item.status,
      date: formatDate(item.date),
    })),
    exportLabel: 'Finance report export',
  }
}

export async function fetchReportsData(filters: ReportsFilters): Promise<ReportsResponse> {
  const report =
    filters.reportType === 'sales'
      ? buildSalesReport(filters)
      : filters.reportType === 'warehouse'
        ? buildWarehouseReport(filters)
        : buildFinanceReport(filters)

  return withDelay(report)
}
