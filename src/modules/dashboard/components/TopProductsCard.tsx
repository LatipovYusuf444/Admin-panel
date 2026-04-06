import type { DashboardTopProduct } from '../types'

type TopProductsCardProps = {
  items: DashboardTopProduct[]
}

function formatAmount(value: number) {
  return new Intl.NumberFormat('uz-UZ').format(value)
}

export function TopProductsCard({ items }: TopProductsCardProps) {
  return (
    <div className="rounded-[20px] border border-[#e0ddd7] bg-white shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
      <div className="border-b border-[#ece6dc] px-5 py-4">
        <h3 className="text-lg font-semibold text-[#31404d]">Eng yaxshi mahsulotlar</h3>
      </div>
      <div className="space-y-3 px-5 py-4">
        {items.map((item, index) => (
          <div key={item.name} className="flex items-center justify-between rounded-[16px] bg-[#f6f8fb] px-4 py-4">
            <div>
              <div className="font-semibold text-[#31404d]">{index + 1}. {item.name}</div>
              <div className="mt-1 text-sm text-[#748394]">{item.sold} dona sotilgan</div>
            </div>
            <div className="font-semibold text-[#315587]">{formatAmount(item.amount)} so'm</div>
          </div>
        ))}
      </div>
    </div>
  )
}
