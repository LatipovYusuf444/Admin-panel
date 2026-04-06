import type { FinanceTransactionType } from '../types'

type FinanceTypeBadgeProps = {
  type: FinanceTransactionType
}

const config: Record<FinanceTransactionType, { label: string; className: string }> = {
  income: { label: 'Kirim', className: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200' },
  expense: { label: 'Chiqim', className: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200' },
}

export function FinanceTypeBadge({ type }: FinanceTypeBadgeProps) {
  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${config[type].className}`}>{config[type].label}</span>
}
