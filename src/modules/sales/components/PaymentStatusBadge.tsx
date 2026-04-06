import type { PaymentStatus } from '../types'

type PaymentStatusBadgeProps = {
  status: PaymentStatus
}

const config: Record<PaymentStatus, { label: string; className: string }> = {
  paid: { label: 'To‘langan', className: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200' },
  unpaid: { label: 'To‘lanmagan', className: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200' },
  partial: { label: 'Qisman', className: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200' },
}

export function PaymentStatusBadge({ status }: PaymentStatusBadgeProps) {
  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${config[status].className}`}>{config[status].label}</span>
}
