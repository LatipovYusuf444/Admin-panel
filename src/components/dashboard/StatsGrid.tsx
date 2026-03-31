type StatsGridProps = {
  stats: Array<{ label: string; value: string; accent: string }>
}

export function StatsGrid({ stats }: StatsGridProps) {
  return (
    <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`rounded-[28px] border border-white/10 bg-gradient-to-br ${stat.accent} p-5 shadow-[0_18px_50px_rgba(0,0,0,0.18)]`}
        >
          <p className="text-sm text-slate-200">{stat.label}</p>
          <p className="mt-4 text-3xl font-semibold tracking-tight">{stat.value}</p>
        </div>
      ))}
    </div>
  )
}
