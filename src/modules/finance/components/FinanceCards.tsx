type FinanceCardsProps = {
  metrics: {
    totalIncome: number
    totalExpense: number
    profit: number
    pendingPayments: number
  }
}

function formatAmount(value: number) {
  return new Intl.NumberFormat('uz-UZ').format(value)
}

export function FinanceCards({ metrics }: FinanceCardsProps) {
  const items = [
    ['Jami kirim', `${formatAmount(metrics.totalIncome)} so‘m`, 'text-emerald-700'],
    ['Jami chiqim', `${formatAmount(metrics.totalExpense)} so‘m`, 'text-rose-700'],
    ['Foyda', `${formatAmount(metrics.profit)} so‘m`, 'text-[#2f6467]'],
    ['Kutilayotgan to‘lovlar', `${formatAmount(metrics.pendingPayments)} so‘m`, 'text-amber-700'],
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
