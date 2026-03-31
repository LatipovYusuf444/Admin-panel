import type { Language } from '../types'

type LanguageSwitcherProps = {
  language: Language
  onChange: (language: Language) => void
  variant?: 'default' | 'compact'
}

export function LanguageSwitcher({ language, onChange, variant = 'default' }: LanguageSwitcherProps) {
  const wrapperClass =
    variant === 'compact'
      ? 'inline-flex rounded-full border border-white/7 bg-white/4 p-0.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-md'
      : 'inline-flex rounded-full border border-white/10 bg-white/6 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'

  const buttonClass = (isActive: boolean) =>
    variant === 'compact'
      ? `rounded-full px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.18em] transition sm:px-2.5 sm:py-1 sm:text-[10px] ${
          isActive ? 'bg-white/90 text-slate-900 shadow-[0_4px_12px_rgba(255,255,255,0.10)]' : 'text-white/58 hover:text-white'
        }`
      : `rounded-full px-4 py-2 text-sm font-medium uppercase tracking-[0.18em] transition ${
          isActive ? 'bg-white text-slate-900 shadow-[0_8px_30px_rgba(255,255,255,0.18)]' : 'text-white/72 hover:text-white'
        }`

  return (
    <div className={wrapperClass}>
      {(['uz', 'ru', 'en'] as Language[]).map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => onChange(lang)}
          className={buttonClass(language === lang)}
        >
          {lang}
        </button>
      ))}
    </div>
  )
}
