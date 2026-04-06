import type { FinanceFilters } from '../types'

type FinanceToolbarProps = {
  filters: FinanceFilters
  onFiltersChange: (partial: Partial<FinanceFilters>) => void
}

export function FinanceToolbar({ filters, onFiltersChange }: FinanceToolbarProps) {
  return (
    <div className="rounded-[20px] border border-[#e3ddd3] bg-white p-5 shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_repeat(4,minmax(0,0.68fr))]">
        <label className="space-y-2">
          <span className="text-sm font-medium text-[#55606d]">Qidiruv</span>
          <input
            value={filters.search}
            onChange={(event) => onFiltersChange({ search: event.target.value })}
            placeholder="Transaction, note, category, user"
            className="w-full rounded-[14px] border border-[#e6dfd5] bg-[#f9f7f3] px-4 py-3 text-[#44505d] outline-none transition placeholder:text-[#98a3af] focus:border-[#64bfae] focus:bg-white"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-[#55606d]">Turi</span>
          <select value={filters.type} onChange={(event) => onFiltersChange({ type: event.target.value as FinanceFilters['type'] })} className="w-full rounded-[14px] border border-[#e6dfd5] bg-[#f9f7f3] px-4 py-3 text-[#44505d] outline-none transition focus:border-[#64bfae] focus:bg-white">
            <option value="all">Hammasi</option>
            <option value="income">Kirim</option>
            <option value="expense">Chiqim</option>
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-[#55606d]">Holat</span>
          <select value={filters.status} onChange={(event) => onFiltersChange({ status: event.target.value as FinanceFilters['status'] })} className="w-full rounded-[14px] border border-[#e6dfd5] bg-[#f9f7f3] px-4 py-3 text-[#44505d] outline-none transition focus:border-[#64bfae] focus:bg-white">
            <option value="all">Hammasi</option>
            <option value="completed">Yakunlangan</option>
            <option value="pending">Kutilmoqda</option>
            <option value="failed">Xato</option>
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-[#55606d]">To‘lov usuli</span>
          <select value={filters.paymentMethod} onChange={(event) => onFiltersChange({ paymentMethod: event.target.value as FinanceFilters['paymentMethod'] })} className="w-full rounded-[14px] border border-[#e6dfd5] bg-[#f9f7f3] px-4 py-3 text-[#44505d] outline-none transition focus:border-[#64bfae] focus:bg-white">
            <option value="all">Hammasi</option>
            <option value="cash">Naqd</option>
            <option value="card">Karta</option>
            <option value="bank_transfer">Bank o‘tkazma</option>
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-[#55606d]">Sana filtri</span>
          <select value={filters.dateRange} onChange={(event) => onFiltersChange({ dateRange: event.target.value as FinanceFilters['dateRange'] })} className="w-full rounded-[14px] border border-[#e6dfd5] bg-[#f9f7f3] px-4 py-3 text-[#44505d] outline-none transition focus:border-[#64bfae] focus:bg-white">
            <option value="all">Hammasi</option>
            <option value="today">Bugun</option>
            <option value="7d">7 kun</option>
            <option value="30d">30 kun</option>
          </select>
        </label>
      </div>
    </div>
  )
}
