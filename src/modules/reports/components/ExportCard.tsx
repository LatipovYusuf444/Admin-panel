type ExportCardProps = {
  label: string
}

export function ExportCard({ label }: ExportCardProps) {
  return (
    <div className="rounded-[20px] border border-[#e0ddd7] bg-white p-5 shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
      <h3 className="text-lg font-semibold text-[#31404d]">Yuklab olish tayyorligi</h3>
      <p className="mt-2 text-sm leading-6 text-[#73808c]">
        Hozircha UI bosqichida. Keyinchalik PDF yoki Excel export shu nuqtaga ulanadi.
      </p>
      <div className="mt-4 rounded-[14px] bg-[#f4faf8] px-4 py-3 text-sm font-semibold text-[#2f877d]">
        {label}
      </div>
    </div>
  )
}
