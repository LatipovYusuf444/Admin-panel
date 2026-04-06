import { DashboardChartCard } from '../components/DashboardChartCard'
import { DashboardHero } from '../components/DashboardHero'
import { DashboardKpiGrid } from '../components/DashboardKpiGrid'
import { DashboardLoading } from '../components/DashboardLoading'
import { DashboardState } from '../components/DashboardState'
import { FinanceSummaryCard } from '../components/FinanceSummaryCard'
import { LowStockCard } from '../components/LowStockCard'
import { QuickActionsCard } from '../components/QuickActionsCard'
import { RecentOrdersCard } from '../components/RecentOrdersCard'
import { TopProductsCard } from '../components/TopProductsCard'
import { useDashboardSummary } from '../hooks/useDashboardSummary'

export function DashboardPage() {
  const { data, loading, error, reload } = useDashboardSummary()

  if (loading) {
    return <DashboardLoading />
  }

  if (error) {
    return (
      <DashboardState
        variant="error"
        title="Dashboard yuklanmadi"
        description={error}
        actionLabel="Qayta urinish"
        onAction={reload}
      />
    )
  }

  if (!data) {
    return (
      <DashboardState
        variant="empty"
        title="Dashboard bo‘sh"
        description="Hozircha umumiy summary ma’lumotlari topilmadi."
        actionLabel="Qayta yuklash"
        onAction={reload}
      />
    )
  }

  return (
    <div className="space-y-6">
      <DashboardHero onRefresh={reload} />
      <DashboardKpiGrid items={data.kpis} />

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.95fr]">
        <DashboardChartCard
          title="Monthly revenue trend"
          subtitle="Oylik tushum dinamikasi uchun chart placeholder"
          series={data.chartSeries}
        />
        <QuickActionsCard items={data.quickActions} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <RecentOrdersCard items={data.recentOrders} />
        <LowStockCard items={data.lowStockItems} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr_0.9fr]">
        <TopProductsCard items={data.topProducts} />
        <FinanceSummaryCard
          income={data.incomeExpense.income}
          expense={data.incomeExpense.expense}
          profit={data.incomeExpense.profit}
        />
        <DashboardChartCard
          title="Today vs month"
          subtitle="Bugungi savdo va oylik revenue ko‘rinishi"
          series={[
            { label: 'Bugun', value: Math.max(1, data.todaySales / 1000000) },
            { label: 'Revenue', value: Math.max(1, data.monthlyRevenue / 1000000) },
            { label: 'Income', value: Math.max(1, data.totalIncome / 1000000) },
            { label: 'Expense', value: Math.max(1, data.totalExpense / 1000000) },
            { label: 'Profit', value: Math.max(1, data.profit / 1000000) },
          ]}
        />
      </div>
    </div>
  )
}
