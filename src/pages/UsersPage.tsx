import type { SubscriptionPlan, TranslationSchema, UserRecord } from '../types'

type UsersPageProps = {
  translation: TranslationSchema
  users: UserRecord[]
  userQuery: string
  onUserQueryChange: (value: string) => void
  onToggleUser: (id: number) => void
  page: number
  totalItems: number
  pageSize: number
  totalPages: number
  onPageChange: (page: number) => void
  onPageSizeChange: (size: number) => void
  subscriptionPlan: SubscriptionPlan
  storageUsed: number
  userLimit: number
  onSubscriptionAction: (action: 'upgrade' | 'downgrade' | 'cancel' | 'reset') => void
}

const planText: Record<SubscriptionPlan, string> = {
  standard: 'standart',
  upgraded: 'yangilangan',
  reduced: 'pasaytirilgan',
  cancelled: 'bekor qilinmoqda',
}

export function UsersPage({
  users,
  userQuery,
  onUserQueryChange,
  onToggleUser,
  page,
  totalItems,
  pageSize,
  totalPages,
  onPageChange,
  onPageSizeChange,
  subscriptionPlan,
  storageUsed,
  userLimit,
  onSubscriptionAction,
}: UsersPageProps) {
  return (
    <>
      <div className="rounded-[18px] border border-[#e6e0d8] bg-white shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
        <div className="flex items-center justify-between border-b border-[#ece7df] bg-[#f3efea] px-5 py-4">
          <div>
            <h2 className="text-[18px] font-medium text-[#49515b]">Sizning obunangiz</h2>
            <p className="mt-1 text-[13px] text-[#7a838d]">Holat: {planText[subscriptionPlan]}</p>
          </div>
          <button
            type="button"
            onClick={() => onSubscriptionAction('reset')}
            className="text-[14px] text-[#68717a] transition hover:text-[#39b8aa]"
          >
            Obuna boshqaruvini tahrirlash
          </button>
        </div>

        <div className="px-6 py-7">
          <div className="space-y-6">
            <div className="grid grid-cols-[160px_minmax(0,1fr)] items-center gap-8">
              <span className="text-[16px] text-[#505965]">Foydalanuvchilar</span>
              <div className="relative h-11 overflow-hidden rounded-[4px] border border-[#ece7df] bg-white">
                <div className="absolute inset-y-0 left-0 bg-[#c9f0ef]" style={{ width: `${Math.min(100, (users.filter((user) => user.active).length / userLimit) * 100)}%` }} />
                <div className="absolute inset-0 flex items-center justify-end px-6 text-[16px] text-[#4d5964]">
                  {users.filter((user) => user.active).length} / {userLimit} foydalanuvchi
                </div>
              </div>
            </div>

            <div className="grid grid-cols-[160px_minmax(0,1fr)] items-center gap-8">
              <span className="text-[16px] text-[#505965]">Saqlash joyi</span>
              <div className="relative h-11 overflow-hidden rounded-[4px] border border-[#ece7df] bg-white">
                <div className="absolute inset-y-0 left-0 bg-[#c9f0ef]" style={{ width: `${Math.min(100, (storageUsed / 1000000) * 100)}%` }} />
                <div className="absolute inset-0 flex items-center justify-end px-6 text-[16px] text-[#4d5964]">
                  {storageUsed.toLocaleString()} / 1,000,000 qator
                </div>
              </div>
            </div>
          </div>

          <p className="mt-8 text-center text-[16px] text-[#4f5964]">
            Sizning obunangiz <span className="font-semibold">5 iyun 2026</span> yil kuni avtomatik yangilanadi
          </p>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button type="button" onClick={() => onSubscriptionAction('upgrade')} className="min-w-[174px] rounded-[4px] bg-[#39b8aa] px-6 py-3 text-[16px] font-medium text-white shadow-[0_10px_24px_rgba(57,184,170,0.18)]">Yangilash</button>
            <button type="button" onClick={() => onSubscriptionAction('downgrade')} className="min-w-[154px] rounded-[4px] border border-[#e8e2d8] bg-white px-6 py-3 text-[16px] text-[#57616b]">Pasaytirish</button>
            <button type="button" onClick={() => onSubscriptionAction('cancel')} className="min-w-[186px] rounded-[4px] border border-[#e8e2d8] bg-white px-6 py-3 text-[16px] text-[#57616b]">Obunani bekor qilish</button>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-[18px] border border-[#e6e0d8] bg-white shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
        <div className="flex items-center justify-between border-b border-[#ece7df] bg-[#f3efea] px-5 py-4">
          <h2 className="text-[18px] font-medium text-[#49515b]">Foydalanuvchilar boshqaruvi</h2>
          <span className="text-[#68717a]">⌄</span>
        </div>

        <div className="px-5 py-4">
          <div className="grid grid-cols-[minmax(0,1.4fr)_220px_160px] items-center gap-4 border-b border-[#ece7df] pb-4 text-[16px] text-[#55606d]">
            <input
              value={userQuery}
              onChange={(event) => onUserQueryChange(event.target.value)}
              placeholder="Foydalanuvchini qidiring"
              className="max-w-[240px] rounded-[4px] border border-[#e7e2d9] bg-white px-4 py-2.5 text-[#55606d] outline-none placeholder:text-[#9aa2ad]"
            />
            <div>Rollar</div>
            <div>Aktiv/Noaktiv</div>
          </div>

          {users.map((user) => (
            <div key={user.id} className="grid grid-cols-[minmax(0,1.4fr)_220px_160px] items-center gap-4 border-b border-[#f0ebe3] py-4 text-[15px] text-[#47515d]">
              <div>{user.email} ({user.name})</div>
              <div>{user.role}</div>
              <div>
                <button
                  type="button"
                  onClick={() => onToggleUser(user.id)}
                  className={`relative h-7 w-12 rounded-full transition ${user.active ? 'bg-[#36b7a9]' : 'bg-[#c8c7c7]'}`}
                >
                  <div className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-sm transition ${user.active ? 'right-1' : 'left-1'}`} />
                </button>
              </div>
            </div>
          ))}

          <div className="flex items-center justify-end gap-4 pt-4 text-[14px] text-[#66707d]">
            <span>Ko'rsatilmoqda {(page - 1) * pageSize + 1} - {Math.min(totalItems, page * pageSize)} / jami {totalItems}</span>
            <select
              value={pageSize}
              onChange={(event) => onPageSizeChange(Number(event.target.value))}
              className="rounded-[4px] border border-[#e8e2d8] bg-white px-4 py-2 outline-none"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={15}>15</option>
            </select>
            <div className="flex overflow-hidden rounded-[4px] border border-[#e8e2d8]">
              <button type="button" onClick={() => onPageChange(Math.max(1, page - 1))} className="bg-[#35b8a9] px-4 py-2 text-white">‹</button>
              <button type="button" onClick={() => onPageChange(Math.min(totalPages, page + 1))} className="bg-white px-4 py-2 text-[#74808e]">›</button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
