type FinanceSummaryCardProps = {
  income: number
  expense: number
  profit: number
}

function formatAmount(value: number) {
  return new Intl.NumberFormat('uz-UZ').format(value)
}

export function FinanceSummaryCard({ income, expense, profit }: FinanceSummaryCardProps) {
  return (
    <div className="rounded-[20px] border border-[#e0ddd7] bg-white p-5 shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
      <h3 className="text-lg font-semibold text-[#31404d]">Kirim va chiqim hisoboti</h3>
      <div className="mt-5 space-y-4">
        <SummaryRow label="Kirim" value={`${formatAmount(income)} so'm`} tone="text-emerald-700" />
        <SummaryRow label="Chiqim" value={`${formatAmount(expense)} so'm`} tone="text-rose-700" />
        <SummaryRow label="Foyda" value={`${formatAmount(profit)} so'm`} tone="text-[#2f6467]" />
      </div>
    </div>
  )
}

function SummaryRow({ label, value, tone }: { label: string; value: string; tone: string }) {
  return (
    <div className="flex items-center justify-between rounded-[14px] bg-[#f7f4ef] px-4 py-3">
      <span className="text-sm text-[#73808c]">{label}</span>
      <span className={`text-sm font-semibold ${tone}`}>{value}</span>
    </div>
  )
}
