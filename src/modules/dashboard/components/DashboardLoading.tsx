export function DashboardLoading() {
  return (
    <div className="space-y-5 animate-pulse">
      <div className="h-44 rounded-[28px] border border-[#e0ddd7] bg-white" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="h-28 rounded-[20px] border border-[#e0ddd7] bg-white" />
        ))}
      </div>
      <div className="grid gap-5 xl:grid-cols-[1.35fr_0.95fr]">
        <div className="h-96 rounded-[20px] border border-[#e0ddd7] bg-white" />
        <div className="h-96 rounded-[20px] border border-[#e0ddd7] bg-white" />
      </div>
    </div>
  )
}
