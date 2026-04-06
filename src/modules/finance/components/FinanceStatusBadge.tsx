import type { FinanceStatus } from '../types'

type FinanceStatusBadgeProps = {
  status: FinanceStatus
}

const config: Record<FinanceStatus, { label: string; className: string }> = {
  completed: { label: 'Yakunlangan', className: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200' },
  pending: { label: 'Kutilmoqda', className: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200' },
  failed: { label: 'Xato', className: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200' },
}

export function FinanceStatusBadge({ status }: FinanceStatusBadgeProps) {
  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${config[status].className}`}>{config[status].label}</span>
}
