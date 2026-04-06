import type { SecurityItem, TranslationSchema } from '../types'

type SecurityPageProps = {
  translation: TranslationSchema
  items: SecurityItem[]
  onToggleItem: (id: number) => void
}

export function SecurityPage({ items, onToggleItem }: SecurityPageProps) {
  return (
    <div className="space-y-6">
      <div className="rounded-[18px] border border-[#e6e0d8] bg-white p-6 shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
        <h2 className="text-[24px] font-semibold text-[#34414f]">Xavfsizlik paneli</h2>
        <p className="mt-2 text-[15px] text-[#6d7783]">Checkbox, switch va himoya boshqaruvi shu sahifada ishlaydi.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          ['Faol sessiya', '18 ta'],
          ['Himoya darajasi', 'Yuqori'],
          ['Oxirgi audit', '2 soat oldin'],
        ].map(([title, value]) => (
          <div key={title} className="rounded-[18px] border border-[#e6e0d8] bg-white p-5 shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
            <p className="text-[14px] text-[#6b7480]">{title}</p>
            <p className="mt-4 text-[28px] font-semibold text-[#31404d]">{value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-[18px] border border-[#e6e0d8] bg-white shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
        <div className="border-b border-[#ece7df] bg-[#f3efea] px-5 py-4">
          <h3 className="text-[18px] font-medium text-[#49515b]">Xavfsizlik sozlamalari</h3>
        </div>
        <div className="space-y-4 px-5 py-4">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between rounded-[14px] border border-[#ece7df] px-4 py-4">
              <div>
                <p className="text-[15px] font-medium text-[#45515c]">{item.label}</p>
                <p className="mt-1 text-[13px] text-[#78818c]">{item.description}</p>
              </div>
              <div className="flex items-center gap-4">
                <input type="checkbox" checked={item.enabled} onChange={() => onToggleItem(item.id)} className="h-4 w-4 accent-[#39b8aa]" />
                <button
                  type="button"
                  onClick={() => onToggleItem(item.id)}
                  className={`relative h-7 w-12 rounded-full transition ${item.enabled ? 'bg-[#36b7a9]' : 'bg-[#c8c7c7]'}`}
                >
                  <div className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-sm transition ${item.enabled ? 'right-1' : 'left-1'}`} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
