import { OrderStatusBadge } from './OrderStatusBadge'
import { PaymentStatusBadge } from './PaymentStatusBadge'
import type { OrderRecord } from '../types'

type OrderDetailPanelProps = {
  order: OrderRecord | null
}

function formatAmount(value: number) {
  return new Intl.NumberFormat('uz-UZ').format(value)
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('uz-UZ', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value))
}

export function OrderDetailPanel({ order }: OrderDetailPanelProps) {
  if (!order) {
    return (
      <div className="rounded-[20px] border border-[#e3ddd3] bg-white p-6 shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
        <h3 className="text-lg font-semibold text-[#34414f]">Buyurtma tafsiloti</h3>
        <p className="mt-2 text-sm leading-6 text-[#6d7783]">Jadvaldan buyurtma tanlang, itemlar va jami summa shu yerda ko‘rinadi.</p>
      </div>
    )
  }

  return (
    <div className="rounded-[20px] border border-[#e3ddd3] bg-white p-6 shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-[#34414f]">{order.orderNumber}</h3>
          <p className="mt-1 text-sm text-[#75808c]">{order.customerName} · {order.phone}</p>
        </div>
        <div className="flex gap-2">
          <OrderStatusBadge status={order.orderStatus} />
          <PaymentStatusBadge status={order.paymentStatus} />
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Info label="Sana" value={formatDate(order.createdDate)} />
        <Info label="Jami summa" value={`${formatAmount(order.totalAmount)} so‘m`} />
      </div>

      <div className="mt-6">
        <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-[#8a95a1]">Buyurtma itemlari</h4>
        <div className="mt-3 space-y-3">
          {order.items.map((item) => (
            <div key={item.id} className="flex items-center justify-between rounded-[14px] bg-[#f7f4ef] px-4 py-3">
              <div>
                <div className="font-semibold text-[#34414f]">{item.name}</div>
                <div className="mt-1 text-xs text-[#7c8793]">{item.quantity} ta</div>
              </div>
              <div className="font-semibold text-[#34414f]">{formatAmount(item.unitPrice * item.quantity)} so‘m</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[16px] bg-[#f7f4ef] px-4 py-3">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8a95a1]">{label}</p>
      <p className="mt-2 text-sm font-medium text-[#34414f]">{value}</p>
    </div>
  )
}
