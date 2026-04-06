import { OrderStatusBadge } from './OrderStatusBadge'
import { PaymentStatusBadge } from './PaymentStatusBadge'
import type { OrderRecord } from '../types'

type OrdersTableProps = {
  orders: OrderRecord[]
  selectedOrderId: string | null
  onView: (order: OrderRecord) => void
}

function formatAmount(value: number) {
  return new Intl.NumberFormat('uz-UZ').format(value)
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('uz-UZ', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(value))
}

const paymentMethodLabel = {
  cash: 'Naqd',
  card: 'Karta',
  transfer: "O'tkazma",
} as const

export function OrdersTable({ orders, selectedOrderId, onView }: OrdersTableProps) {
  return (
    <div className="overflow-hidden rounded-[20px] border border-[#e3ddd3] bg-white shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead className="bg-[#f5f1eb] text-left text-sm font-semibold text-[#52606d]">
            <tr>
              <th className="px-5 py-4">Buyurtma</th>
              <th className="px-5 py-4">Mijoz</th>
              <th className="px-5 py-4">Mahsulotlar soni</th>
              <th className="px-5 py-4">Jami summa</th>
              <th className="px-5 py-4">To'lov</th>
              <th className="px-5 py-4">Buyurtma holati</th>
              <th className="px-5 py-4">Sana</th>
              <th className="px-5 py-4 text-right">Amal</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className={`border-t border-[#eee7dd] text-sm text-[#465260] ${selectedOrderId === order.id ? 'bg-[#f7fbfa]' : 'bg-white'}`}>
                <td className="px-5 py-4 font-semibold text-[#34414f]">{order.orderNumber}</td>
                <td className="px-5 py-4">
                  <div>{order.customerName}</div>
                  <div className="mt-1 text-xs text-[#8b95a1]">{order.phone}</div>
                </td>
                <td className="px-5 py-4">{order.itemsCount} ta</td>
                <td className="px-5 py-4 font-semibold text-[#34414f]">{formatAmount(order.totalAmount)} so'm</td>
                <td className="px-5 py-4">
                  <div className="mb-2 text-xs text-[#7a8592]">{paymentMethodLabel[order.paymentMethod]}</div>
                  <PaymentStatusBadge status={order.paymentStatus} />
                </td>
                <td className="px-5 py-4"><OrderStatusBadge status={order.orderStatus} /></td>
                <td className="px-5 py-4 text-[#6b7480]">{formatDate(order.createdDate)}</td>
                <td className="px-5 py-4 text-right">
                  <button
                    type="button"
                    onClick={() => onView(order)}
                    className="rounded-[10px] bg-[#36b7a9] px-3 py-2 text-xs font-semibold text-white transition hover:brightness-105"
                  >
                    Ko'rish
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
