import type { InvoiceRecord, SubscriptionPlan, TranslationSchema } from '../types'

type BillingPageProps = {
  translation: TranslationSchema
  invoices: InvoiceRecord[]
  onToggleInvoice: (id: number) => void
  onStatusCycle: (id: number) => void
  subscriptionPlan: SubscriptionPlan
}

export function BillingPage({ invoices, onToggleInvoice, onStatusCycle, subscriptionPlan }: BillingPageProps) {
  return (
    <div className="space-y-6">
      <div className="rounded-[18px] border border-[#e6e0d8] bg-white p-6 shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[24px] font-semibold text-[#34414f]">To'lovlar markazi</h2>
            <p className="mt-2 text-[15px] text-[#6d7783]">Obuna holati: {subscriptionPlan}</p>
          </div>
          <button type="button" className="rounded-[10px] bg-[#39b8aa] px-5 py-3 text-white">Yangi hisob-faktura</button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          ["Oylik tarif", '$490 / oy'],
          ['Yillik chegirma', '18% faol'],
          ['Yopilgan hisob-faktura', `${invoices.filter((invoice) => invoice.status === 'paid').length} ta`],
        ].map(([title, value]) => (
          <div key={title} className="rounded-[18px] border border-[#e6e0d8] bg-white p-5 shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
            <p className="text-[14px] text-[#6b7480]">{title}</p>
            <p className="mt-4 text-[28px] font-semibold text-[#31404d]">{value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-[18px] border border-[#e6e0d8] bg-white shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
        <div className="border-b border-[#ece7df] bg-[#f3efea] px-5 py-4">
          <h3 className="text-[18px] font-medium text-[#49515b]">Hisob-fakturalar boshqaruvi</h3>
        </div>
        <div className="px-5 py-4">
          {invoices.map((invoice) => (
            <div key={invoice.id} className="grid grid-cols-[40px_160px_minmax(0,1fr)_150px_130px] items-center gap-4 border-b border-[#f0ebe3] py-4 text-[15px] text-[#49515b]">
              <input type="checkbox" checked={invoice.selected} onChange={() => onToggleInvoice(invoice.id)} className="h-4 w-4 accent-[#39b8aa]" />
              <span>{invoice.code}</span>
              <span>{invoice.client}</span>
              <span>{invoice.amount}</span>
              <button type="button" onClick={() => onStatusCycle(invoice.id)} className="rounded-full bg-[#edf7f5] px-3 py-1 text-[13px] text-[#2f8c85]">
                {invoice.status}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
