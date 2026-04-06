import type { ReportsFilters } from '../types'

type ReportsToolbarProps = {
  filters: ReportsFilters
  onFiltersChange: (partial: Partial<ReportsFilters>) => void
}

export function ReportsToolbar({ filters, onFiltersChange }: ReportsToolbarProps) {
  return (
    <div className="rounded-[20px] border border-[#e3ddd3] bg-white p-5 shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_1.2fr_1fr_220px]">
        <label className="space-y-2">
          <span className="text-sm font-medium text-[#55606d]">Report turi</span>
          <select
            value={filters.reportType}
            onChange={(event) => onFiltersChange({ reportType: event.target.value as ReportsFilters['reportType'] })}
            className="w-full rounded-[14px] border border-[#e6dfd5] bg-[#f9f7f3] px-4 py-3 text-[#44505d] outline-none transition focus:border-[#64bfae] focus:bg-white"
          >
            <option value="sales">Sales report</option>
            <option value="warehouse">Warehouse report</option>
            <option value="finance">Finance report</option>
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-[#55606d]">Qidiruv</span>
          <input
            value={filters.search}
            onChange={(event) => onFiltersChange({ search: event.target.value })}
            placeholder="Order, transaction, product, user"
            className="w-full rounded-[14px] border border-[#e6dfd5] bg-[#f9f7f3] px-4 py-3 text-[#44505d] outline-none transition placeholder:text-[#98a3af] focus:border-[#64bfae] focus:bg-white"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-[#55606d]">Date range</span>
          <select
            value={filters.dateRange}
            onChange={(event) => onFiltersChange({ dateRange: event.target.value as ReportsFilters['dateRange'] })}
            className="w-full rounded-[14px] border border-[#e6dfd5] bg-[#f9f7f3] px-4 py-3 text-[#44505d] outline-none transition focus:border-[#64bfae] focus:bg-white"
          >
            <option value="all">Hammasi</option>
            <option value="today">Bugun</option>
            <option value="7d">7 kun</option>
            <option value="30d">30 kun</option>
          </select>
        </label>

        <div className="space-y-2">
          <span className="text-sm font-medium text-[#55606d]">Export</span>
          <button
            type="button"
            className="w-full rounded-[14px] bg-[#36b7a9] px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(54,183,169,0.18)] transition hover:brightness-105"
          >
            Export UI
          </button>
        </div>
      </div>
    </div>
  )
}
