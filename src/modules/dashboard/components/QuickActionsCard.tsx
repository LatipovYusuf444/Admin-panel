import { navigate } from '../../../hooks/usePathname'
import type { DashboardQuickAction } from '../types'

type QuickActionsCardProps = {
  items: DashboardQuickAction[]
}

export function QuickActionsCard({ items }: QuickActionsCardProps) {
  return (
    <div className="rounded-[20px] border border-[#e0ddd7] bg-white p-5 shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
      <h3 className="text-lg font-semibold text-[#31404d]">Tezkor amallar</h3>
      <div className="mt-5 grid gap-3">
        {items.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => navigate(item.path)}
            className="rounded-[16px] border border-[#e4e0d8] bg-[#faf8f4] px-4 py-4 text-left transition hover:border-[#c9ddd8] hover:bg-[#f0f8f5]"
          >
            <div className="font-semibold text-[#31404d]">{item.label}</div>
            <div className="mt-1 text-sm text-[#73808c]">{item.description}</div>
          </button>
        ))}
      </div>
    </div>
  )
}
