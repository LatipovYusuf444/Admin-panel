type ActivityPanelProps = {
  title: string
  items: string[]
}

export function ActivityPanel({ title, items }: ActivityPanelProps) {
  return (
    <div className="rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-5">
      <p className="text-xs uppercase tracking-[0.35em] text-cyan-100/55">{title}</p>
      <div className="mt-4 space-y-3">
        {items.map((item) => (
          <div key={item} className="rounded-2xl border border-white/8 bg-white/5 px-4 py-4 text-sm text-slate-200">
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}
