import type { ReactNode } from 'react'

import { navigate } from '../../hooks/usePathname'
import type { Language, SectionId, TranslationSchema } from '../../types'
import { LanguageSwitcher } from '../LanguageSwitcher'
import { LogoutIcon } from '../icons'

type DashboardShellProps = {
  language: Language
  onLanguageChange: (language: Language) => void
  onSignOut: () => void
  translation: TranslationSchema
  activeSection: SectionId
  headerActionOpen: 'none' | 'notifications' | 'settings'
  onToggleHeaderAction: (action: 'notifications' | 'settings') => void
  notificationsCount: number
  children: ReactNode
}

export function DashboardShell({
  language,
  onLanguageChange,
  onSignOut,
  translation,
  activeSection,
  headerActionOpen,
  onToggleHeaderAction,
  notificationsCount,
  children,
}: DashboardShellProps) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.78),transparent_14%),linear-gradient(135deg,#294546_0%,#2f4c4d_38%,#6c7a79_100%)] px-7 py-8 text-slate-800">
      <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-[1680px] overflow-hidden rounded-[28px] border border-white/35 bg-[#f4f1eb] shadow-[0_24px_80px_rgba(15,35,38,0.28)]">
        <aside className="flex w-[238px] flex-col bg-[linear-gradient(180deg,#20393b_0%,#23383a_52%,#223437_100%)] text-white">
          <div className="border-b border-white/10 px-6 py-5">
            <div className="text-[18px] font-semibold tracking-tight">
              <span className="text-white">service</span>
              <span className="text-emerald-300">NO</span>
            </div>
          </div>

          <div className="px-6 py-4">
            <div className="rounded-full border border-white/14 bg-white/6 px-4 py-2.5 text-sm text-white/60">
              Menu boyicha filter
            </div>
          </div>

          <div className="grid grid-cols-3 border-y border-white/10 bg-white/4">
            <button type="button" onClick={() => navigate('/overview')} className="flex items-center justify-center border-r border-white/10 py-4 text-white/80 transition hover:bg-white/7">▤</button>
            <button type="button" onClick={() => navigate('/users')} className="flex items-center justify-center border-r border-white/10 py-4 text-[#a8efe6] transition hover:bg-white/7">★</button>
            <button type="button" onClick={() => navigate('/security')} className="flex items-center justify-center py-4 text-white/80 transition hover:bg-white/7">◔</button>
          </div>

          <nav className="flex-1 px-4 py-5">
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => navigate('/overview')}
                className={`flex w-full items-center gap-3 rounded-[14px] px-4 py-3 text-left text-[15px] transition ${
                  activeSection === 'overview' ? 'bg-white/10 text-white' : 'text-white/85 hover:bg-white/7'
                }`}
              >
                <span className="text-sm">⌂</span>
                <span>Asosiy</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/users')}
                className={`flex w-full items-center gap-3 rounded-[14px] px-4 py-3 text-left text-[15px] transition ${
                  activeSection === 'users' ? 'bg-[#3f7d74] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]' : 'text-white/88 hover:bg-white/7'
                }`}
              >
                <span className="text-sm text-[#8cf0d0]">❧</span>
                <span>Mening ERP Plus</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/products')}
                className={`flex w-full items-center gap-3 rounded-[14px] px-4 py-3 text-left text-[15px] transition ${
                  activeSection === 'products' ? 'bg-[#3f7d74] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]' : 'text-white/88 hover:bg-white/7'
                }`}
              >
                <span className="text-sm text-[#f4e28c]">#</span>
                <span>Products</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/warehouse')}
                className={`flex w-full items-center gap-3 rounded-[14px] px-4 py-3 text-left text-[15px] transition ${
                  activeSection === 'warehouse' ? 'bg-[#3f7d74] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]' : 'text-white/88 hover:bg-white/7'
                }`}
              >
                <span className="text-sm text-[#8fd1ff]">O</span>
                <span>Warehouse</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/sales')}
                className={`flex w-full items-center gap-3 rounded-[14px] px-4 py-3 text-left text-[15px] transition ${
                  activeSection === 'sales' ? 'bg-[#3f7d74] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]' : 'text-white/88 hover:bg-white/7'
                }`}
              >
                <span className="text-sm text-[#ffb7a3]">S</span>
                <span>Sales</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/finance')}
                className={`flex w-full items-center gap-3 rounded-[14px] px-4 py-3 text-left text-[15px] transition ${
                  activeSection === 'finance' ? 'bg-[#3f7d74] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]' : 'text-white/88 hover:bg-white/7'
                }`}
              >
                <span className="text-sm text-[#98f0c9]">F</span>
                <span>Finance</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/reports')}
                className={`flex w-full items-center gap-3 rounded-[14px] px-4 py-3 text-left text-[15px] transition ${
                  activeSection === 'reports' ? 'bg-[#3f7d74] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]' : 'text-white/88 hover:bg-white/7'
                }`}
              >
                <span className="text-sm text-[#d5b7ff]">R</span>
                <span>Reports</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/settings')}
                className={`flex w-full items-center gap-3 rounded-[14px] px-4 py-3 text-left text-[15px] transition ${
                  activeSection === 'settings' ? 'bg-[#3f7d74] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]' : 'text-white/88 hover:bg-white/7'
                }`}
              >
                <span className="text-sm text-[#f2d59f]">G</span>
                <span>Settings</span>
              </button>

              <div className="rounded-[14px] px-4 py-3 text-white/88">
                <div className="flex items-center gap-3 text-[15px]">
                  <span className="text-xs">⌄</span>
                  <span>Tizimni boshqarish</span>
                </div>
                <div className="mt-4 space-y-3 pl-6 text-[14px] text-white/78">
                  <button type="button" onClick={() => navigate('/products')} className="flex w-full items-center gap-3 text-left hover:text-white">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#f0d56f]/60 text-[11px] text-[#f0d56f]">P</span>
                    <span>Mahsulotlar</span>
                  </button>
                  <button type="button" onClick={() => navigate('/warehouse')} className="flex w-full items-center gap-3 text-left hover:text-white">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#8fd1ff]/60 text-[11px] text-[#8fd1ff]">O</span>
                    <span>Ombor</span>
                  </button>
                  <button type="button" onClick={() => navigate('/sales')} className="flex w-full items-center gap-3 text-left hover:text-white">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#ffb7a3]/60 text-[11px] text-[#ffb7a3]">S</span>
                    <span>Savdo</span>
                  </button>
                  <button type="button" onClick={() => navigate('/finance')} className="flex w-full items-center gap-3 text-left hover:text-white">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#98f0c9]/60 text-[11px] text-[#98f0c9]">F</span>
                    <span>Moliya</span>
                  </button>
                  <button type="button" onClick={() => navigate('/reports')} className="flex w-full items-center gap-3 text-left hover:text-white">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#d5b7ff]/60 text-[11px] text-[#d5b7ff]">R</span>
                    <span>Hisobotlar</span>
                  </button>
                  <button type="button" onClick={() => navigate('/settings')} className="flex w-full items-center gap-3 text-left hover:text-white">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#f2d59f]/60 text-[11px] text-[#f2d59f]">G</span>
                    <span>Sozlamalar</span>
                  </button>
                  <button type="button" onClick={() => navigate('/billing')} className="flex w-full items-center gap-3 text-left hover:text-white">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#d47fe8]/60 text-[11px] text-[#d47fe8]">5</span>
                    <span>Obuna</span>
                  </button>
                  <button type="button" onClick={() => navigate('/users')} className="flex w-full items-center gap-3 text-left hover:text-white">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#ff9db3]/60 text-[11px] text-[#ff9db3]">A</span>
                    <span>Adminlar biriktirish</span>
                  </button>
                  <button type="button" onClick={() => navigate('/security')} className="flex w-full items-center gap-3 text-left hover:text-white">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#78d3ff]/60 text-[11px] text-[#78d3ff]">Z</span>
                    <span>Sinxronizatsiya</span>
                  </button>
                </div>
              </div>

              <div className="pt-3 space-y-2 text-[15px] text-white/85">
                <div className="flex items-center gap-3 rounded-[14px] px-4 py-3 hover:bg-white/7">
                  <span className="text-[#caf8f1]">?</span>
                  <span>Yordam hujjatlari</span>
                </div>
                <div className="flex items-center gap-3 rounded-[14px] px-4 py-3 hover:bg-white/7">
                  <span className="text-[#f5a8d7]">◔</span>
                  <span>Yordam markazi</span>
                </div>
              </div>
            </div>
          </nav>

          <button
            type="button"
            onClick={() => navigate('/settings')}
            className="mt-auto flex items-center justify-between border-t border-white/10 px-6 py-5 text-white/88 transition hover:bg-white/5"
          >
            <span className="text-[15px]">Sozlamalar</span>
            <span>✎</span>
          </button>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col bg-[#f6f4f0]">
          <header className="flex items-center justify-between border-b border-[#e4dfd6] bg-white px-7 py-6">
            <div className="flex items-center gap-3 text-[26px] font-semibold text-[#2a3340]">
              <span>Mening ERP</span>
              <span className="text-[28px] text-[#55c29b]">❦</span>
              <span className="font-medium text-[#718099]">Plus</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 text-[#4e5661]">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[linear-gradient(180deg,#d8b079,#a16e45)] text-sm font-semibold text-white">
                  NI
                </div>
                <span className="text-[15px] font-medium">Navruzov I. Ismoil</span>
              </div>

              <LanguageSwitcher language={language} onChange={onLanguageChange} variant="default" />

              <div className="relative">
                <button
                  type="button"
                  onClick={() => onToggleHeaderAction('notifications')}
                  className="relative flex h-11 w-11 items-center justify-center rounded-[10px] border border-[#e5dfd7] bg-white text-[#61707e] transition hover:bg-[#f7f5f1]"
                >
                  🔔
                  {notificationsCount > 0 ? (
                    <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#ff6a6a] px-1 text-[11px] font-semibold text-white">
                      {notificationsCount}
                    </span>
                  ) : null}
                </button>

                {headerActionOpen === 'notifications' ? (
                  <div className="absolute right-0 top-14 z-20 w-[260px] rounded-[14px] border border-[#e6e0d8] bg-white p-4 shadow-[0_14px_34px_rgba(31,40,44,0.12)]">
                    <p className="text-sm font-semibold text-[#44505d]">Bildirishnomalar</p>
                    <div className="mt-3 space-y-2 text-[13px] text-[#61707e]">
                      <div className="rounded-[10px] bg-[#f5f8f8] px-3 py-2">2 ta yangi foydalanuvchi tasdiq kutmoqda</div>
                      <div className="rounded-[10px] bg-[#f5f8f8] px-3 py-2">Sinxronizatsiya 6 daqiqa oldin yakunlandi</div>
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => onToggleHeaderAction('settings')}
                  className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-[#e5dfd7] bg-white text-[#61707e] transition hover:bg-[#f7f5f1]"
                >
                  ⚙
                </button>

                {headerActionOpen === 'settings' ? (
                  <div className="absolute right-0 top-14 z-20 w-[220px] rounded-[14px] border border-[#e6e0d8] bg-white p-4 shadow-[0_14px_34px_rgba(31,40,44,0.12)]">
                    <p className="text-sm font-semibold text-[#44505d]">Tez sozlamalar</p>
                    <div className="mt-3 space-y-2 text-[13px] text-[#61707e]">
                      <button type="button" className="w-full rounded-[10px] bg-[#f5f8f8] px-3 py-2 text-left transition hover:bg-[#eef4f4]">Panel ko‘rinishi</button>
                      <button type="button" className="w-full rounded-[10px] bg-[#f5f8f8] px-3 py-2 text-left transition hover:bg-[#eef4f4]">Xavfsizlik holati</button>
                    </div>
                  </div>
                ) : null}
              </div>

              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center gap-2 rounded-[10px] bg-[#35b8a9] px-5 py-3 text-[15px] font-medium text-white shadow-[0_10px_28px_rgba(53,184,169,0.22)] transition hover:brightness-105"
              >
                <LogoutIcon />
                {translation.signOut}
              </button>
            </div>
          </header>

          <main className="min-w-0 flex-1 overflow-auto bg-[#f6f4f0] px-7 py-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}
