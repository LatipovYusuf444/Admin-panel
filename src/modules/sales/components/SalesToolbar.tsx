import type { SalesFilters } from '../types'

type SalesToolbarProps = {
  filters: SalesFilters
  onFiltersChange: (partial: Partial<SalesFilters>) => void
}

export function SalesToolbar({ filters, onFiltersChange }: SalesToolbarProps) {
  return (
    <div className="rounded-[20px] border border-[#e3ddd3] bg-white p-5 shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,0.7fr))]">
        <label className="space-y-2">
          <span className="text-sm font-medium text-[#55606d]">Qidiruv</span>
          <input
            value={filters.search}
            onChange={(event) => onFiltersChange({ search: event.target.value })}
            placeholder="Buyurtma, mijoz yoki telefon"
            className="w-full rounded-[14px] border border-[#e6dfd5] bg-[#f9f7f3] px-4 py-3 text-[#44505d] outline-none transition placeholder:text-[#98a3af] focus:border-[#64bfae] focus:bg-white"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-medium text-[#55606d]">Buyurtma holati</span>
          <select
            value={filters.orderStatus}
            onChange={(event) => onFiltersChange({ orderStatus: event.target.value as SalesFilters['orderStatus'] })}
            className="w-full rounded-[14px] border border-[#e6dfd5] bg-[#f9f7f3] px-4 py-3 text-[#44505d] outline-none transition focus:border-[#64bfae] focus:bg-white"
          >
            <option value="all">Barchasi</option>
            <option value="pending">Kutilmoqda</option>
            <option value="confirmed">Tasdiqlangan</option>
            <option value="delivered">Yetkazilgan</option>
            <option value="cancelled">Bekor qilingan</option>
          </select>
        </label>
        <label className="space-y-2">
          <span className="text-sm font-medium text-[#55606d]">To‘lov holati</span>
          <select
            value={filters.paymentStatus}
            onChange={(event) => onFiltersChange({ paymentStatus: event.target.value as SalesFilters['paymentStatus'] })}
            className="w-full rounded-[14px] border border-[#e6dfd5] bg-[#f9f7f3] px-4 py-3 text-[#44505d] outline-none transition focus:border-[#64bfae] focus:bg-white"
          >
            <option value="all">Barchasi</option>
            <option value="paid">To‘langan</option>
            <option value="unpaid">To‘lanmagan</option>
            <option value="partial">Qisman</option>
          </select>
        </label>
        <label className="space-y-2">
          <span className="text-sm font-medium text-[#55606d]">To‘lov usuli</span>
          <select
            value={filters.paymentMethod}
            onChange={(event) => onFiltersChange({ paymentMethod: event.target.value as SalesFilters['paymentMethod'] })}
            className="w-full rounded-[14px] border border-[#e6dfd5] bg-[#f9f7f3] px-4 py-3 text-[#44505d] outline-none transition focus:border-[#64bfae] focus:bg-white"
          >
            <option value="all">Hammasi</option>
            <option value="cash">Naqd</option>
            <option value="card">Karta</option>
            <option value="transfer">O‘tkazma</option>
          </select>
        </label>
      </div>
    </div>
  )
}
