import type { OrderStatus } from '../types'

type OrderStatusBadgeProps = {
  status: OrderStatus
}

const config: Record<OrderStatus, { label: string; className: string }> = {
  pending: { label: 'Kutilmoqda', className: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200' },
  confirmed: { label: 'Tasdiqlangan', className: 'bg-sky-50 text-sky-700 ring-1 ring-sky-200' },
  delivered: { label: 'Yetkazilgan', className: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200' },
  cancelled: { label: 'Bekor qilingan', className: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200' },
}

export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${config[status].className}`}>{config[status].label}</span>
}
