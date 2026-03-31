type DetailCardsProps = {
  cards: Array<{ title: string; value: string }>
}

export function DetailCards({ cards }: DetailCardsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
      {cards.map((card) => (
        <div key={card.title} className="rounded-[28px] border border-white/10 bg-white/5 p-5">
          <p className="text-sm text-slate-300">{card.title}</p>
          <p className="mt-4 text-2xl font-semibold">{card.value}</p>
        </div>
      ))}
    </div>
  )
}
