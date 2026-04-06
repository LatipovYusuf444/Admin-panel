import type { ProductStatus } from '../types'

type ProductStatusBadgeProps = {
  status: ProductStatus
}

const statusMap: Record<ProductStatus, { label: string; className: string }> = {
  active: {
    label: 'Active',
    className: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
  },
  draft: {
    label: 'Draft',
    className: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
  },
  out_of_stock: {
    label: 'Out of stock',
    className: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200',
  },
  archived: {
    label: 'Archived',
    className: 'bg-slate-100 text-slate-600 ring-1 ring-slate-200',
  },
}

export function ProductStatusBadge({ status }: ProductStatusBadgeProps) {
  const config = statusMap[status]

  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${config.className}`}>
      {config.label}
    </span>
  )
}
