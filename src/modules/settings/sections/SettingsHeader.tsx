type SettingsHeaderProps = {
  onSave: () => void
  saving: boolean
  saveMessage: string | null
}

export function SettingsHeader({ onSave, saving, saveMessage }: SettingsHeaderProps) {
  return (
    <div className="rounded-[24px] border border-[#e0dacf] bg-[linear-gradient(135deg,#31454b_0%,#456674_48%,#9dc5b9_100%)] px-6 py-6 text-white shadow-[0_16px_40px_rgba(36,65,72,0.24)]">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">Sozlamalar moduli</p>
          <h1 className="mt-3 text-[30px] font-semibold leading-tight">ERP ichki panel sozlamalari</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/78">
            Kompaniya, valyuta, NDS, bildirishnoma va printer sozlamalarini bir markazda boshqaring.
          </p>
          {saveMessage ? <p className="mt-3 text-sm font-medium text-[#d9fff3]">{saveMessage}</p> : null}
        </div>

        <button
          type="button"
          onClick={onSave}
          disabled={saving}
          className="rounded-[14px] bg-white px-5 py-3 text-sm font-semibold text-[#31454b] shadow-[0_10px_24px_rgba(15,35,38,0.16)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {saving ? 'Saqlanmoqda...' : 'Barchasini saqlash'}
        </button>
      </div>
    </div>
  )
}
