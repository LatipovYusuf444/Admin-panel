export function ProductsLoadingState() {
  return (
    <div className="overflow-hidden rounded-[20px] border border-[#e3ddd3] bg-white shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
      <div className="animate-pulse space-y-3 px-5 py-5">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="grid grid-cols-[1.8fr_1.2fr_0.8fr_0.8fr_0.7fr_0.9fr_0.9fr_0.8fr] gap-3 border-b border-[#f1ece4] pb-3">
            {Array.from({ length: 8 }).map((__, cellIndex) => (
              <div key={cellIndex} className="h-11 rounded-[12px] bg-[#f2eee7]" />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
