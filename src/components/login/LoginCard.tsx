import { useState } from 'react'

import { EyeIcon, EyeOffIcon, LockIcon, UserIcon } from '../icons'
import { LanguageSwitcher } from '../LanguageSwitcher'
import type { Language, TranslationSchema } from '../../types'

type LoginCardProps = {
  language: Language
  onLanguageChange: (language: Language) => void
  onSubmit: (login: string, password: string, remember: boolean) => boolean
  translation: TranslationSchema
}

export function LoginCard({ language, onLanguageChange, onSubmit, translation }: LoginCardProps) {
  const [loginValue, setLoginValue] = useState('')
  const [passwordValue, setPasswordValue] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberSession, setRememberSession] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = () => {
    const success = onSubmit(loginValue, passwordValue, rememberSession)
    if (!success) {
      setError(translation.invalidCredentials)
      return
    }

    setError('')
  }

  return (
    <div
      className="relative z-10 w-full max-w-[940px] overflow-hidden rounded-[28px] border border-cyan-300/28 bg-[rgba(11,18,23,0.78)] shadow-[0_0_0_1px_rgba(103,232,249,0.08),0_0_34px_rgba(59,210,234,0.22),0_0_80px_rgba(12,23,28,0.54)] backdrop-blur-xl"
    >
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] border border-white/8" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_24%)]" />
      <div className="absolute right-2 top-2 z-20 sm:right-3 sm:top-3">
        <LanguageSwitcher language={language} onChange={onLanguageChange} variant="compact" />
      </div>
      <div className="relative grid min-h-[520px] lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative z-10 flex flex-col justify-center px-8 py-10 sm:px-12 lg:px-14">
          <div className="max-w-[360px]">
            <div className="mb-8 flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-cyan-100/52">
                  {translation.interfaceBadge}
                </p>
                <div className="mt-2 text-[24px] font-semibold tracking-tight text-white sm:text-[28px]">
                  <span className="text-white">Our</span>
                  <span className="text-emerald-300">SYSTEM</span>
                </div>
              </div>
            </div>

            <h1 className="text-[38px] font-semibold leading-none text-white sm:text-[44px]">
              {translation.loginHeading}
            </h1>

            <div className="mt-10 space-y-7">
              <label className="block">
                <div className="mb-3 flex items-center gap-2 text-[15px] text-white/82">
                  <UserIcon />
                  <span>{translation.loginLabel}</span>
                </div>
                <div className="h-px bg-gradient-to-r from-white/75 via-white/60 to-white/10" />
                <div className="mt-3 flex items-center gap-3">
                  <span className="text-white/58">
                    <UserIcon />
                  </span>
                  <input
                    type="text"
                    name="admin_user_login"
                    autoComplete="off"
                    value={loginValue}
                    onChange={(event) => {
                      setLoginValue(event.target.value)
                      if (error) setError('')
                    }}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') handleSubmit()
                    }}
                    placeholder={translation.loginPlaceholder}
                    className="auth-input w-full bg-transparent text-[15px] text-white outline-none placeholder:text-white/28"
                  />
                </div>
              </label>

              <label className="block">
                <div className="mb-3 flex items-center gap-2 text-[15px] text-white/82">
                  <LockIcon />
                  <span>{translation.passwordLabel}</span>
                </div>
                <div className="h-px bg-gradient-to-r from-white/75 via-white/60 to-white/10" />
                <div className="relative mt-3 flex items-center gap-3">
                  <span className="text-white/58">
                    <LockIcon />
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="admin_user_password"
                    autoComplete="new-password"
                    value={passwordValue}
                    onChange={(event) => {
                      setPasswordValue(event.target.value)
                      if (error) setError('')
                    }}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') handleSubmit()
                    }}
                    placeholder={translation.passwordPlaceholder}
                    className="auth-input w-full bg-transparent pr-10 text-[15px] text-white outline-none placeholder:text-white/28"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    className="absolute right-0 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-white/60 transition hover:text-white"
                    aria-label={showPassword ? translation.hidePassword : translation.showPassword}
                  >
                    {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                  </button>
                </div>
              </label>
            </div>

            <label className="mt-8 flex items-center gap-2 text-[13px] text-white/72">
              <input
                type="checkbox"
                checked={rememberSession}
                onChange={(event) => setRememberSession(event.target.checked)}
                className="h-4 w-4 rounded border-white/30 bg-transparent accent-cyan-300"
              />
              <span>{translation.remember}</span>
            </label>

            {error ? (
              <div className="mt-5 rounded-2xl border border-red-400/24 bg-red-400/10 px-4 py-3 text-sm text-red-100">
                {error}
              </div>
            ) : null}

            <button
              type="button"
              onClick={handleSubmit}
              className="mt-8 h-12 w-full max-w-[260px] rounded-full border border-cyan-300/32 bg-[linear-gradient(180deg,#53d7ee_0%,#1686a4_100%)] text-[15px] font-semibold text-white shadow-[0_0_24px_rgba(91,216,235,0.36)] transition hover:brightness-105"
            >
              {translation.submit}
            </button>

            <div className="mt-8 text-center text-[14px] text-white/74 lg:max-w-[260px]">
              <p>
                {translation.noAccount}{' '}
                <span className="font-semibold text-cyan-300">{translation.signUp}</span>
              </p>
              <p className="mt-1 text-white/54">{translation.forgotPassword}</p>
            </div>
          </div>
        </div>

        <div className="relative hidden overflow-hidden lg:block">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(49,214,235,0.16),rgba(20,119,141,0.10))]" />
          <div
            className="absolute inset-0 bg-[linear-gradient(135deg,rgba(78,220,241,0.82)_0%,rgba(22,132,158,0.78)_52%,rgba(13,72,89,0.82)_100%)]"
            style={{ clipPath: 'polygon(18% 0, 100% 0, 100% 100%, 62% 100%)' }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_28%,rgba(255,255,255,0.16),transparent_22%)]" />
          <div className="absolute left-[-10%] top-0 h-full w-px rotate-[-38deg] bg-cyan-200/85 shadow-[0_0_18px_rgba(182,246,255,0.55)]" />
          <div className="relative flex h-full items-center justify-center px-10">
            <div className="max-w-[250px] text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-cyan-100/85">
                {translation.loginCaption}
              </p>
              <h2 className="mt-4 text-[34px] font-semibold leading-none text-white">
                {translation.welcomeBack}
              </h2>
              <p className="mx-auto mt-4 max-w-[20ch] text-[15px] leading-7 text-white/82">
                {translation.welcomeHint}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
