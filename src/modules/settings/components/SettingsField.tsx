import type { ReactNode } from 'react'

type SettingsFieldProps = {
  label: string
  children: ReactNode
}

export function SettingsField({ label, children }: SettingsFieldProps) {
  return (
    <label className="space-y-2">
      <span className="text-sm font-medium text-[#55606d]">{label}</span>
      {children}
    </label>
  )
}

export const settingsInputClassName =
  'w-full rounded-[14px] border border-[#e6dfd5] bg-[#faf8f4] px-4 py-3 text-[#44505d] outline-none transition focus:border-[#64bfae] focus:bg-white'
