type DashboardStateProps = {
  variant: 'empty' | 'error'
  title: string
  description: string
  actionLabel: string
  onAction: () => void
}

export function DashboardState({ variant, title, description, actionLabel, onAction }: DashboardStateProps) {
  const style =
    variant === 'error'
      ? 'border-[#f2d7d7] bg-[#fff7f7] text-[#8f4040]'
      : 'border-dashed border-[#d9d2c7] bg-white text-[#34414f]'

  return (
    <div className={`rounded-[20px] border px-6 py-14 text-center shadow-[0_8px_28px_rgba(47,58,62,0.04)] ${style}`}>
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 opacity-80">{description}</p>
      <button
        type="button"
        onClick={onAction}
        className={`mt-6 rounded-[14px] px-5 py-3 text-sm font-semibold ${variant === 'error' ? 'bg-[#8f4040] text-white' : 'bg-[#36b7a9] text-white'}`}
      >
        {actionLabel}
      </button>
    </div>
  )
}
