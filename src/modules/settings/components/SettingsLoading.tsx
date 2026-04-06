export function SettingsLoading() {
  return (
    <div className="space-y-5 animate-pulse">
      <div className="h-40 rounded-[24px] border border-[#e0ddd7] bg-white" />
      <div className="grid gap-5 xl:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-72 rounded-[20px] border border-[#e0ddd7] bg-white" />
        ))}
      </div>
    </div>
  )
}
