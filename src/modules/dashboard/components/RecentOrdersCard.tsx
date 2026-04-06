import type { DashboardRecentOrder } from '../types'

type RecentOrdersCardProps = {
  items: DashboardRecentOrder[]
}

function formatAmount(value: number) {
  return new Intl.NumberFormat('uz-UZ').format(value)
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('uz-UZ', { day: '2-digit', month: 'short' }).format(new Date(value))
}

export function RecentOrdersCard({ items }: RecentOrdersCardProps) {
  return (
    <div className="rounded-[20px] border border-[#e0ddd7] bg-white shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
      <div className="border-b border-[#ece6dc] px-5 py-4">
        <h3 className="text-lg font-semibold text-[#31404d]">So'nggi buyurtmalar</h3>
      </div>
      <div className="space-y-3 px-5 py-4">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between gap-4 rounded-[16px] bg-[#f9f6f1] px-4 py-4">
            <div>
              <div className="font-semibold text-[#31404d]">{item.orderNumber}</div>
              <div className="mt-1 text-sm text-[#73808c]">{item.customerName}</div>
            </div>
            <div className="text-right">
              <div className="font-semibold text-[#31404d]">{formatAmount(item.totalAmount)} so'm</div>
              <div className="mt-1 text-xs text-[#7f8b97]">{item.status} · {formatDate(item.createdDate)}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
