import { FinanceStatusBadge } from './FinanceStatusBadge'
import { FinanceTypeBadge } from './FinanceTypeBadge'
import type { FinanceTransaction } from '../types'

type TransactionsTableProps = {
  items: FinanceTransaction[]
}

function formatAmount(value: number) {
  return new Intl.NumberFormat('uz-UZ').format(value)
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('uz-UZ', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(value))
}

const methodLabel = {
  cash: 'Naqd',
  card: 'Karta',
  bank_transfer: 'Bank o‘tkazma',
} as const

export function TransactionsTable({ items }: TransactionsTableProps) {
  return (
    <div className="overflow-hidden rounded-[20px] border border-[#e3ddd3] bg-white shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead className="bg-[#f5f1eb] text-left text-sm font-semibold text-[#52606d]">
            <tr>
              <th className="px-5 py-4">Transaction</th>
              <th className="px-5 py-4">Turi</th>
              <th className="px-5 py-4">Kategoriya</th>
              <th className="px-5 py-4">Miqdor</th>
              <th className="px-5 py-4">To‘lov usuli</th>
              <th className="px-5 py-4">Sana</th>
              <th className="px-5 py-4">Mas'ul</th>
              <th className="px-5 py-4">Holat</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-t border-[#eee7dd] text-sm text-[#465260]">
                <td className="px-5 py-4">
                  <div className="font-semibold text-[#34414f]">{item.number}</div>
                  <div className="mt-1 text-xs text-[#8b95a1]">{item.note}</div>
                </td>
                <td className="px-5 py-4"><FinanceTypeBadge type={item.type} /></td>
                <td className="px-5 py-4">{item.category}</td>
                <td className={`px-5 py-4 font-semibold ${item.type === 'income' ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {item.type === 'income' ? '+' : '-'} {formatAmount(item.amount)} so‘m
                </td>
                <td className="px-5 py-4">{methodLabel[item.paymentMethod]}</td>
                <td className="px-5 py-4 text-[#6b7480]">{formatDate(item.date)}</td>
                <td className="px-5 py-4">{item.createdBy}</td>
                <td className="px-5 py-4"><FinanceStatusBadge status={item.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
