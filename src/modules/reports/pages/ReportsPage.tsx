import { ExportCard } from '../components/ExportCard'
import { ReportsLoading } from '../components/ReportsLoading'
import { ReportsState } from '../components/ReportsState'
import { ReportsSummaryCards } from '../components/ReportsSummaryCards'
import { ReportsTable } from '../components/ReportsTable'
import { ReportsToolbar } from '../components/ReportsToolbar'
import { useReports } from '../hooks/useReports'
import { ReportsHeader } from '../sections/ReportsHeader'

export function ReportsPage() {
  const { filters, data, loading, error, updateFilters, reload } = useReports()

  if (loading) {
    return <ReportsLoading />
  }

  if (error) {
    return (
      <ReportsState
        variant="error"
        title="Hisobotlar yuklanmadi"
        description={error}
        actionLabel="Qayta urinish"
        onAction={reload}
      />
    )
  }

  if (!data || data.rows.length === 0) {
    return (
      <div className="space-y-6">
        <ReportsHeader title="Hisobotlar sahifasi" subtitle="Savdo, ombor va moliya hisobotlari bir markazda." onRefresh={reload} />
        <ReportsToolbar filters={filters} onFiltersChange={updateFilters} />
        <ReportsState
          variant="empty"
          title="Hisobot bo'sh"
          description="Hozirgi filter bo'yicha hisobot satrlari topilmadi."
          actionLabel="Qayta yuklash"
          onAction={reload}
        />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <ReportsHeader title={data.title} subtitle={data.subtitle} onRefresh={reload} />
      <ReportsToolbar filters={filters} onFiltersChange={updateFilters} />
      <ReportsSummaryCards items={data.summaryCards} />

      <div className="grid gap-6 xl:grid-cols-[1.45fr_0.85fr]">
        <ReportsTable columns={data.columns} rows={data.rows} />
        <ExportCard label={data.exportLabel} />
      </div>
    </div>
  )
}
