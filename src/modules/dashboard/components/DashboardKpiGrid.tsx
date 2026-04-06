import type { DashboardKpi } from '../types'

type DashboardKpiGridProps = {
  items: DashboardKpi[]
}

export function DashboardKpiGrid({ items }: DashboardKpiGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="overflow-hidden rounded-[20px] border border-[#e0ddd7] bg-white shadow-[0_8px_28px_rgba(47,58,62,0.06)]"
        >
          <div className={`h-1.5 bg-gradient-to-r ${item.tone}`} />
          <div className="px-5 py-5">
            <p className="text-sm text-[#73808c]">{item.label}</p>
            <p className="mt-4 text-[28px] font-semibold text-[#31404d]">{item.value}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
