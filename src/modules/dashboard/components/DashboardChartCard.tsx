type DashboardChartCardProps = {
  title: string
  subtitle: string
  series: { label: string; value: number }[]
}

export function DashboardChartCard({ title, subtitle, series }: DashboardChartCardProps) {
  const maxValue = Math.max(...series.map((item) => item.value), 1)

  return (
    <div className="rounded-[20px] border border-[#e0ddd7] bg-white p-5 shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-[#31404d]">{title}</h3>
          <p className="mt-1 text-sm text-[#73808c]">{subtitle}</p>
        </div>
        <span className="rounded-full bg-[#eef8f5] px-3 py-1 text-xs font-semibold text-[#2f877d]">Grafik ko'rinishi</span>
      </div>

      <div className="mt-6 flex h-[220px] items-end gap-4 rounded-[18px] bg-[linear-gradient(180deg,#f7f5f1_0%,#fcfbf8_100%)] px-4 py-4">
        {series.map((item) => (
          <div key={item.label} className="flex flex-1 flex-col items-center justify-end gap-3">
            <div className="flex w-full items-end justify-center rounded-[14px] bg-white/60 px-2 py-2">
              <div
                className="w-full rounded-[12px] bg-[linear-gradient(180deg,#5fc2aa_0%,#2d6a63_100%)]"
                style={{ height: `${Math.max(24, (item.value / maxValue) * 150)}px` }}
              />
            </div>
            <span className="text-xs font-medium text-[#6e7c89]">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
