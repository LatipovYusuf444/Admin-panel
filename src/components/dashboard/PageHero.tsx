type PageHeroProps = {
  badge: string
  title: string
  description: string
}

export function PageHero({ badge, title, description }: PageHeroProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-white/10 pb-5 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.35em] text-cyan-100/55">{badge}</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight lg:text-4xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">{description}</p>
      </div>
    </div>
  )
}
