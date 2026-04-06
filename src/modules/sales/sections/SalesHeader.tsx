type SalesHeaderProps = {
  onRefresh: () => void
}

export function SalesHeader({ onRefresh }: SalesHeaderProps) {
  return (
    <div className="rounded-[24px] border border-[#e0dacf] bg-[linear-gradient(135deg,#4a2c59_0%,#7a476d_54%,#d38f7c_100%)] px-6 py-6 text-white shadow-[0_16px_40px_rgba(74,44,89,0.24)]">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">Sales module</p>
          <h1 className="mt-3 text-[30px] font-semibold leading-tight">Savdo buyurtmalari va tushum nazorati</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/78">
            Buyurtmalar ro‘yxati, to‘lov holati va top sotuvlar bir joyda ko‘rinadi.
          </p>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          className="rounded-[14px] bg-white px-5 py-3 text-sm font-semibold text-[#5c3558] shadow-[0_10px_24px_rgba(15,35,38,0.16)] transition hover:brightness-105"
        >
          Yangilash
        </button>
      </div>
    </div>
  )
}
