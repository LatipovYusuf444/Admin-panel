type WarehouseMetricsProps = {
  metrics: {
    totalProducts: number
    inStock: number
    lowStock: number
    outOfStock: number
    recentMovements: number
  }
}

export function WarehouseMetrics({ metrics }: WarehouseMetricsProps) {
  const items = [
    ['Jami mahsulot', metrics.totalProducts, 'text-[#2f6467]'],
    ['Mavjud stock', metrics.inStock, 'text-emerald-700'],
    ['Kam qolganlar', metrics.lowStock, 'text-amber-700'],
    ['Tugaganlar', metrics.outOfStock, 'text-rose-700'],
    ['So‘nggi harakatlar', metrics.recentMovements, 'text-[#315587]'],
  ] as const

  return (
    <div className="grid gap-4 xl:grid-cols-5 md:grid-cols-2">
      {items.map(([label, value, accent]) => (
        <div key={label} className="rounded-[20px] border border-[#e3ddd3] bg-white px-5 py-5 shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
          <p className="text-sm text-[#78828e]">{label}</p>
          <p className={`mt-4 text-[30px] font-semibold ${accent}`}>{value}</p>
        </div>
      ))}
    </div>
  )
}
