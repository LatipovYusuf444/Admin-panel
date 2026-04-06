import type { DashboardLowStockItem } from '../types'

type LowStockCardProps = {
  items: DashboardLowStockItem[]
}

export function LowStockCard({ items }: LowStockCardProps) {
  return (
    <div className="rounded-[20px] border border-[#e0ddd7] bg-white shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
      <div className="border-b border-[#ece6dc] px-5 py-4">
        <h3 className="text-lg font-semibold text-[#31404d]">Kam qolgan mahsulotlar</h3>
      </div>
      <div className="space-y-3 px-5 py-4">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between rounded-[16px] border border-[#f0e4df] bg-[#fff9f6] px-4 py-4">
            <div>
              <div className="font-semibold text-[#31404d]">{item.productName}</div>
              <div className="mt-1 text-sm text-[#8b7c74]">{item.location}</div>
            </div>
            <div className={`rounded-full px-3 py-1 text-xs font-semibold ${item.quantity === 0 ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>
              {item.quantity === 0 ? 'Tugagan' : `${item.quantity} dona`}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
