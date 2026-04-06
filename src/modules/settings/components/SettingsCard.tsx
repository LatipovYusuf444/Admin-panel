import type { ReactNode } from 'react'

type SettingsCardProps = {
  title: string
  description: string
  children: ReactNode
}

export function SettingsCard({ title, description, children }: SettingsCardProps) {
  return (
    <div className="rounded-[20px] border border-[#e3ddd3] bg-white p-5 shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
      <div>
        <h3 className="text-lg font-semibold text-[#31404d]">{title}</h3>
        <p className="mt-1 text-sm text-[#73808c]">{description}</p>
      </div>
      <div className="mt-5">{children}</div>
    </div>
  )
}
