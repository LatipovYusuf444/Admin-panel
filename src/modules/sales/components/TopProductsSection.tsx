type TopProductsSectionProps = {
  items: { name: string; sold: number; amount: number }[]
}

function formatAmount(value: number) {
  return new Intl.NumberFormat('uz-UZ').format(value)
}

export function TopProductsSection({ items }: TopProductsSectionProps) {
  return (
    <div className="rounded-[20px] border border-[#e3ddd3] bg-white shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
      <div className="border-b border-[#ece6dc] px-5 py-4">
        <h3 className="text-lg font-semibold text-[#34414f]">Eng ko'p sotilgan mahsulotlar</h3>
      </div>
      <div className="space-y-3 px-5 py-4">
        {items.map((item, index) => (
          <div key={item.name} className="flex items-center justify-between rounded-[14px] bg-[#fbfaf7] px-4 py-4">
            <div>
              <div className="font-semibold text-[#34414f]">{index + 1}. {item.name}</div>
              <div className="mt-1 text-sm text-[#75808c]">{item.sold} ta sotilgan</div>
            </div>
            <div className="font-semibold text-[#2f6467]">{formatAmount(item.amount)} so‘m</div>
          </div>
        ))}
      </div>
    </div>
  )
}
