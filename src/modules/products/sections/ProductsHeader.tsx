type ProductsHeaderProps = {
  totalProducts: number
  activeProducts: number
  outOfStockProducts: number
  onAddProduct: () => void
}

export function ProductsHeader({
  totalProducts,
  activeProducts,
  outOfStockProducts,
  onAddProduct,
}: ProductsHeaderProps) {
  return (
    <div className="rounded-[24px] border border-[#e0dacf] bg-[linear-gradient(135deg,#1f4b4d_0%,#2b6767_58%,#6db59e_100%)] px-6 py-6 text-white shadow-[0_16px_40px_rgba(31,75,77,0.24)]">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">ERP mahsulotlar</p>
          <h1 className="mt-3 text-[30px] font-semibold leading-tight">Mahsulotlar boshqaruvi</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/78">
            Katalog, zaxira ko'rinishi, mahsulot tafsiloti va tezkor tahrirlash bir joyga jamlandi.
          </p>
        </div>

        <button
          type="button"
          onClick={onAddProduct}
          className="rounded-[14px] bg-white px-5 py-3 text-sm font-semibold text-[#235457] shadow-[0_10px_24px_rgba(15,35,38,0.16)] transition hover:brightness-105"
        >
          Mahsulot qo'shish
        </button>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <MetricCard label="Jami mahsulotlar" value={String(totalProducts)} />
        <MetricCard label="Faol mahsulotlar" value={String(activeProducts)} />
        <MetricCard label="Tugagan mahsulotlar" value={String(outOfStockProducts)} />
      </div>
    </div>
  )
}

type MetricCardProps = {
  label: string
  value: string
}

function MetricCard({ label, value }: MetricCardProps) {
  return (
    <div className="rounded-[18px] border border-white/14 bg-white/10 px-4 py-4 backdrop-blur-sm">
      <p className="text-sm text-white/68">{label}</p>
      <p className="mt-3 text-[26px] font-semibold">{value}</p>
    </div>
  )
}
