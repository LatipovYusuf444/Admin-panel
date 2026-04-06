export type ReportType = 'sales' | 'warehouse' | 'finance'

export type ReportsFilters = {
  reportType: ReportType
  search: string
  dateRange: 'all' | 'today' | '7d' | '30d'
}

export type ReportSummaryCard = {
  label: string
  value: string
  tone: string
}

export type ReportTableColumn = {
  key: string
  label: string
}

export type ReportTableRow = Record<string, string>

export type ReportsResponse = {
  title: string
  subtitle: string
  summaryCards: ReportSummaryCard[]
  columns: ReportTableColumn[]
  rows: ReportTableRow[]
  exportLabel: string
}
