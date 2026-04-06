import { StockStatusBadge } from '../components/StockStatusBadge'
import type { WarehouseRecord } from '../types'

type AlertSectionProps = {
  title: string
  description: string
  items: WarehouseRecord[]
}

export function AlertSection({ title, description, items }: AlertSectionProps) {
  return (
    <div className="rounded-[20px] border border-[#e3ddd3] bg-white shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
      <div className="border-b border-[#ece6dc] px-5 py-4">
        <h3 className="text-lg font-semibold text-[#34414f]">{title}</h3>
        <p className="mt-1 text-sm text-[#6d7783]">{description}</p>
      </div>
      <div className="space-y-3 px-5 py-4">
        {items.length === 0 ? (
          <div className="rounded-[14px] bg-[#f8f6f1] px-4 py-5 text-sm text-[#72808c]">Hozircha element yo‘q</div>
        ) : (
          items.map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-4 rounded-[16px] border border-[#ece6dc] px-4 py-4">
              <div>
                <div className="font-semibold text-[#34414f]">{item.productName}</div>
                <div className="mt-1 text-sm text-[#75808c]">
                  {item.location} · {item.category} · SKU: {item.sku}
                </div>
              </div>
              <div className="text-right">
                <div className="mb-2 font-semibold text-[#34414f]">{item.availableQuantity} dona</div>
                <StockStatusBadge status={item.status} />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
