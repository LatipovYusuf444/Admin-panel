import type { StockStatus } from '../types'

type StockStatusBadgeProps = {
  status: StockStatus
}

const badgeMap: Record<StockStatus, { label: string; className: string }> = {
  in_stock: {
    label: 'Mavjud',
    className: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
  },
  low_stock: {
    label: 'Kam qoldi',
    className: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
  },
  out_of_stock: {
    label: 'Tugagan',
    className: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200',
  },
}

export function StockStatusBadge({ status }: StockStatusBadgeProps) {
  const config = badgeMap[status]
  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${config.className}`}>{config.label}</span>
}
