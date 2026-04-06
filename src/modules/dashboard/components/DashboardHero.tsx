type DashboardHeroProps = {
  onRefresh: () => void
}

export function DashboardHero({ onRefresh }: DashboardHeroProps) {
  return (
    <div className="rounded-[28px] border border-[#d8d6cf] bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.22),transparent_28%),linear-gradient(135deg,#223f4f_0%,#2d5766_38%,#7eb2aa_100%)] px-6 py-7 text-white shadow-[0_18px_48px_rgba(21,40,48,0.22)]">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">ERP boshqaruv markazi</p>
          <h1 className="mt-3 max-w-3xl text-[32px] font-semibold leading-tight">
            Kompaniya operatsiyalari uchun yagona premium nazorat paneli
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/78">
            Savdo, ombor, mahsulot va moliya bo'yicha asosiy signal va trendlar shu joyda birlashtirildi.
          </p>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          className="rounded-[14px] bg-white px-5 py-3 text-sm font-semibold text-[#264752] shadow-[0_10px_24px_rgba(15,35,38,0.16)] transition hover:brightness-105"
        >
          Bosh sahifani yangilash
        </button>
      </div>
    </div>
  )
}
