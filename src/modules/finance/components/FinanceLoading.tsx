export function FinanceLoading() {
  return (
    <div className="space-y-5 animate-pulse">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-28 rounded-[20px] border border-[#e3ddd3] bg-white" />
        ))}
      </div>
      <div className="h-80 rounded-[20px] border border-[#e3ddd3] bg-white" />
      <div className="h-72 rounded-[20px] border border-[#e3ddd3] bg-white" />
    </div>
  )
}
