export function WarehouseLoading() {
  return (
    <div className="space-y-5 animate-pulse">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="h-28 rounded-[20px] bg-white border border-[#e3ddd3]" />
        ))}
      </div>
      <div className="h-80 rounded-[20px] bg-white border border-[#e3ddd3]" />
      <div className="h-72 rounded-[20px] bg-white border border-[#e3ddd3]" />
    </div>
  )
}
