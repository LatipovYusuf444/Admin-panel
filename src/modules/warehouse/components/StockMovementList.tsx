import type { StockMovement } from '../types'

type StockMovementListProps = {
  items: StockMovement[]
}

const movementLabel: Record<StockMovement['type'], string> = {
  in: 'Kirim',
  out: 'Chiqim',
  transfer: 'Ko‘chirish',
}

const movementClass: Record<StockMovement['type'], string> = {
  in: 'bg-emerald-50 text-emerald-700',
  out: 'bg-rose-50 text-rose-700',
  transfer: 'bg-sky-50 text-sky-700',
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('uz-UZ', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value))
}

export function StockMovementList({ items }: StockMovementListProps) {
  return (
    <div className="rounded-[20px] border border-[#e3ddd3] bg-white shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
      <div className="border-b border-[#ece6dc] px-5 py-4">
        <h3 className="text-lg font-semibold text-[#34414f]">Zaxira harakatlari</h3>
        <p className="mt-1 text-sm text-[#6d7783]">Kirim, chiqim va ichki ko‘chirish tarixi</p>
      </div>
      <div className="space-y-3 px-5 py-4">
        {items.map((item) => (
          <div key={item.id} className="rounded-[16px] border border-[#ece6dc] bg-[#fbfaf7] px-4 py-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-semibold text-[#34414f]">{item.product}</div>
                <div className="mt-1 text-sm text-[#75808c]">{item.note}</div>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${movementClass[item.type]}`}>
                {movementLabel[item.type]}
              </span>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-3 text-sm text-[#5c6671]">
              <div>Miqdor: <span className="font-semibold text-[#34414f]">{item.quantity}</span></div>
              <div>Sana: <span className="font-semibold text-[#34414f]">{formatDate(item.date)}</span></div>
              <div>Mas'ul: <span className="font-semibold text-[#34414f]">{item.createdBy}</span></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
