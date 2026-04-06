import { getFinanceTransactionsSnapshot } from '../../finance/services/financeService'
import { getProductsSnapshot } from '../../products/services/productService'
import { getSalesOrdersSnapshot } from '../../sales/services/salesService'
import { getWarehouseStockSnapshot } from '../../warehouse/services/warehouseService'
import type { DashboardSummary } from '../types'

const RESPONSE_DELAY = 240

function withDelay<T>(value: T) {
  return new Promise<T>((resolve) => {
    window.setTimeout(() => resolve(value), RESPONSE_DELAY)
  })
}

function formatCompact(value: number) {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M so'm`
  }

  return `${new Intl.NumberFormat('uz-UZ').format(value)} so'm`
}

export async function fetchDashboardSummary(): Promise<DashboardSummary> {
  const products = getProductsSnapshot()
  const warehouse = getWarehouseStockSnapshot()
  const orders = getSalesOrdersSnapshot()
  const finance = getFinanceTransactionsSnapshot()

  const todaySales = orders
    .filter((order) => order.createdDate.startsWith('2026-04-06'))
    .reduce((sum, order) => sum + order.totalAmount, 0)

  const monthlyRevenue = orders
    .filter((order) => order.createdDate.startsWith('2026-04'))
    .reduce((sum, order) => sum + order.totalAmount, 0)

  const totalIncome = finance
    .filter((item) => item.type === 'income' && item.status !== 'failed')
    .reduce((sum, item) => sum + item.amount, 0)

  const totalExpense = finance
    .filter((item) => item.type === 'expense' && item.status !== 'failed')
    .reduce((sum, item) => sum + item.amount, 0)

  const profit = totalIncome - totalExpense
  const lowStockItems = warehouse
    .filter((item) => item.status === 'low_stock' || item.status === 'out_of_stock')
    .map((item) => ({
      id: item.id,
      productName: item.productName,
      location: item.location,
      quantity: item.availableQuantity,
    }))

  const topProductsMap = new Map<string, { name: string; sold: number; amount: number }>()
  for (const order of orders) {
    for (const item of order.items) {
      const current = topProductsMap.get(item.name) ?? { name: item.name, sold: 0, amount: 0 }
      current.sold += item.quantity
      current.amount += item.quantity * item.unitPrice
      topProductsMap.set(item.name, current)
    }
  }

  const topProducts = [...topProductsMap.values()].sort((a, b) => b.sold - a.sold).slice(0, 4)
  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime())
    .slice(0, 5)
    .map((order) => ({
      id: order.id,
      orderNumber: order.orderNumber,
      customerName: order.customerName,
      totalAmount: order.totalAmount,
      status: order.orderStatus,
      createdDate: order.createdDate,
    }))

  return withDelay({
    kpis: [
      { label: 'Bugungi savdo', value: formatCompact(todaySales), tone: 'from-[#f3c772] to-[#d78954]' },
      { label: 'Oylik revenue', value: formatCompact(monthlyRevenue), tone: 'from-[#79c4b3] to-[#317c74]' },
      { label: 'Jami orders', value: String(orders.length), tone: 'from-[#9ebef6] to-[#4e73b8]' },
      { label: 'Jami products', value: String(products.length), tone: 'from-[#d4b2ef] to-[#7a5ca6]' },
      { label: 'Low stock', value: String(lowStockItems.length), tone: 'from-[#efb19a] to-[#d46a6a]' },
      { label: 'Foyda', value: formatCompact(profit), tone: 'from-[#8fd9c5] to-[#2f6467]' },
    ],
    todaySales,
    monthlyRevenue,
    totalOrders: orders.length,
    totalProducts: products.length,
    lowStockCount: lowStockItems.length,
    totalIncome,
    totalExpense,
    profit,
    recentOrders,
    topProducts,
    lowStockItems,
    incomeExpense: {
      income: totalIncome,
      expense: totalExpense,
      profit,
    },
    quickActions: [
      { label: 'Yangi mahsulot', description: 'Katalogga mahsulot qo‘shish', path: '/products' },
      { label: 'Stock tekshirish', description: 'Kam qolgan birliklarni ko‘rish', path: '/warehouse' },
      { label: 'Savdo nazorati', description: 'Yangi buyurtmalarni ochish', path: '/sales' },
      { label: 'Moliya oqimi', description: 'Pending to‘lovlarni ko‘rish', path: '/finance' },
    ],
    chartSeries: [
      { label: '1-hafta', value: 3.6 },
      { label: '2-hafta', value: 4.1 },
      { label: '3-hafta', value: 5.2 },
      { label: '4-hafta', value: 4.8 },
      { label: '5-hafta', value: 6.1 },
    ],
  })
}
