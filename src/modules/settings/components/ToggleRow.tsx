type ToggleRowProps = {
  label: string
  description: string
  checked: boolean
  onChange: (checked: boolean) => void
}

export function ToggleRow({ label, description, checked, onChange }: ToggleRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-[16px] bg-[#f8f5f0] px-4 py-4">
      <div>
        <div className="font-semibold text-[#31404d]">{label}</div>
        <div className="mt-1 text-sm text-[#73808c]">{description}</div>
      </div>

      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative h-7 w-12 rounded-full transition ${checked ? 'bg-[#36b7a9]' : 'bg-[#c8c7c7]'}`}
      >
        <div className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-sm transition ${checked ? 'right-1' : 'left-1'}`} />
      </button>
    </div>
  )
}
