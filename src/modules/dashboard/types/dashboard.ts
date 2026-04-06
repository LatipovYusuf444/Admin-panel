export type DashboardKpi = {
  label: string
  value: string
  tone: string
}

export type DashboardRecentOrder = {
  id: string
  orderNumber: string
  customerName: string
  totalAmount: number
  status: string
  createdDate: string
}

export type DashboardTopProduct = {
  name: string
  sold: number
  amount: number
}

export type DashboardLowStockItem = {
  id: string
  productName: string
  location: string
  quantity: number
}

export type DashboardQuickAction = {
  label: string
  description: string
  path: string
}

export type DashboardSummary = {
  kpis: DashboardKpi[]
  todaySales: number
  monthlyRevenue: number
  totalOrders: number
  totalProducts: number
  lowStockCount: number
  totalIncome: number
  totalExpense: number
  profit: number
  recentOrders: DashboardRecentOrder[]
  topProducts: DashboardTopProduct[]
  lowStockItems: DashboardLowStockItem[]
  incomeExpense: {
    income: number
    expense: number
    profit: number
  }
  quickActions: DashboardQuickAction[]
  chartSeries: {
    label: string
    value: number
  }[]
}
