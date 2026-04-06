type ProductsPaginationProps = {
  page: number
  pageSize: number
  totalItems: number
  totalPages: number
  onPageChange: (page: number) => void
  onPageSizeChange: (size: number) => void
}

export function ProductsPagination({
  page,
  pageSize,
  totalItems,
  totalPages,
  onPageChange,
  onPageSizeChange,
}: ProductsPaginationProps) {
  const start = totalItems === 0 ? 0 : (page - 1) * pageSize + 1
  const end = Math.min(totalItems, page * pageSize)

  return (
    <div className="flex flex-col gap-4 rounded-[20px] border border-[#e3ddd3] bg-white px-5 py-4 text-sm text-[#60707e] shadow-[0_8px_28px_rgba(47,58,62,0.06)] sm:flex-row sm:items-center sm:justify-between">
      <span>
        Ko'rsatilmoqda: {start}-{end} / {totalItems} mahsulot
      </span>

      <div className="flex items-center gap-3">
        <select
          value={pageSize}
          onChange={(event) => onPageSizeChange(Number(event.target.value))}
          className="rounded-[12px] border border-[#e2dbd0] bg-[#faf8f4] px-3 py-2 text-[#44505d] outline-none"
        >
          <option value={6}>6 / sahifa</option>
          <option value={9}>9 / sahifa</option>
          <option value={12}>12 / sahifa</option>
        </select>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onPageChange(Math.max(1, page - 1))}
            disabled={page === 1}
            className="rounded-[12px] border border-[#e2dbd0] px-3 py-2 text-[#44505d] transition disabled:cursor-not-allowed disabled:opacity-45 hover:bg-[#f4f8f7]"
          >
            Oldingi
          </button>
          <span className="min-w-20 text-center font-medium text-[#34414f]">
            {page} / {totalPages}
          </span>
          <button
            type="button"
            onClick={() => onPageChange(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
            className="rounded-[12px] border border-[#e2dbd0] px-3 py-2 text-[#44505d] transition disabled:cursor-not-allowed disabled:opacity-45 hover:bg-[#f4f8f7]"
          >
            Keyingi
          </button>
        </div>
      </div>
    </div>
  )
}
