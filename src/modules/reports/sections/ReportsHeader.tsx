type ReportsHeaderProps = {
  title: string
  subtitle: string
  onRefresh: () => void
}

export function ReportsHeader({ title, subtitle, onRefresh }: ReportsHeaderProps) {
  return (
    <div className="rounded-[24px] border border-[#e0dacf] bg-[linear-gradient(135deg,#3b3558_0%,#53508a_52%,#7ea4d4_100%)] px-6 py-6 text-white shadow-[0_16px_40px_rgba(42,40,72,0.24)]">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">Hisobotlar moduli</p>
          <h1 className="mt-3 text-[30px] font-semibold leading-tight">{title}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/78">{subtitle}</p>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          className="rounded-[14px] bg-white px-5 py-3 text-sm font-semibold text-[#403f6f] shadow-[0_10px_24px_rgba(15,35,38,0.16)] transition hover:brightness-105"
        >
          Hisobotni yangilash
        </button>
      </div>
    </div>
  )
}
