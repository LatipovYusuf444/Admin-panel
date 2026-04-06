type ProductsEmptyStateProps = {
  onAddProduct: () => void
}

export function ProductsEmptyState({ onAddProduct }: ProductsEmptyStateProps) {
  return (
    <div className="rounded-[20px] border border-dashed border-[#d9d2c7] bg-white px-6 py-14 text-center shadow-[0_8px_28px_rgba(47,58,62,0.04)]">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#eef8f5] text-2xl text-[#36b7a9]">
        P
      </div>
      <h3 className="mt-5 text-xl font-semibold text-[#34414f]">Mahsulot topilmadi</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#6c7682]">
        Qidiruv yoki filtr natijasida mahsulot topilmadi. Yangi mahsulot qo&apos;shing yoki filtrlarni qayta ko&apos;rib chiqing.
      </p>
      <button
        type="button"
        onClick={onAddProduct}
        className="mt-6 rounded-[14px] bg-[#36b7a9] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(54,183,169,0.18)] transition hover:brightness-105"
      >
        Mahsulot qo'shish
      </button>
    </div>
  )
}
