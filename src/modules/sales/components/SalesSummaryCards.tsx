type SalesSummaryCardsProps = {
  summary: {
    totalSales: number
    paidOrders: number
    pendingOrders: number
    deliveredOrders: number
  }
}

function formatAmount(value: number) {
  return new Intl.NumberFormat('uz-UZ').format(value)
}

export function SalesSummaryCards({ summary }: SalesSummaryCardsProps) {
  const items = [
    ['Jami savdo', `${formatAmount(summary.totalSales)} so‘m`, 'text-[#2f6467]'],
    ['To‘langan buyurtmalar', String(summary.paidOrders), 'text-emerald-700'],
    ['Kutilayotgan buyurtmalar', String(summary.pendingOrders), 'text-amber-700'],
    ['Yetkazilganlar', String(summary.deliveredOrders), 'text-sky-700'],
  ] as const

  return (
    <div className="grid gap-4 lg:grid-cols-4 md:grid-cols-2">
      {items.map(([label, value, accent]) => (
        <div key={label} className="rounded-[20px] border border-[#e3ddd3] bg-white px-5 py-5 shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
          <p className="text-sm text-[#78828e]">{label}</p>
          <p className={`mt-4 text-[28px] font-semibold ${accent}`}>{value}</p>
        </div>
      ))}
    </div>
  )
}
