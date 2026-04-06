type ProductsErrorStateProps = {
  message: string
  onRetry: () => void
}

export function ProductsErrorState({ message, onRetry }: ProductsErrorStateProps) {
  return (
    <div className="rounded-[20px] border border-[#f2d7d7] bg-[#fff7f7] px-6 py-12 text-center shadow-[0_8px_28px_rgba(47,58,62,0.04)]">
      <h3 className="text-xl font-semibold text-[#8f4040]">Mahsulotlar yuklanmadi</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#8d6a6a]">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-5 rounded-[14px] bg-[#8f4040] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-105"
      >
        Qayta urinish
      </button>
    </div>
  )
}
