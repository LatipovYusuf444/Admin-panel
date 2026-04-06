type CashflowSummaryProps = {
  income: number
  expense: number
  profit: number
}

export function CashflowSummary({ income, expense, profit }: CashflowSummaryProps) {
  return (
    <div className="rounded-[20px] border border-[#e3ddd3] bg-white p-6 shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
      <h3 className="text-lg font-semibold text-[#34414f]">Cashflow summary</h3>
      <div className="mt-5 space-y-4">
        <BarRow label="Kirim" value={income} tone="bg-emerald-400" />
        <BarRow label="Chiqim" value={expense} tone="bg-rose-400" />
        <BarRow label="Foyda" value={profit} tone="bg-sky-400" />
      </div>
    </div>
  )
}

function BarRow({ label, value, tone }: { label: string; value: number; tone: string }) {
  const normalized = Math.min(100, Math.max(8, Math.round(value / 60000)))

  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm text-[#55606d]">
        <span>{label}</span>
        <span className="font-semibold text-[#34414f]">{new Intl.NumberFormat('uz-UZ').format(value)} so‘m</span>
      </div>
      <div className="h-3 rounded-full bg-[#eef1ef]">
        <div className={`h-3 rounded-full ${tone}`} style={{ width: `${normalized}%` }} />
      </div>
    </div>
  )
}
