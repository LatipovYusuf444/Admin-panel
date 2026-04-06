import { SettingsCard } from '../components/SettingsCard'
import { SettingsField, settingsInputClassName } from '../components/SettingsField'
import { SettingsLoading } from '../components/SettingsLoading'
import { SettingsState } from '../components/SettingsState'
import { ToggleRow } from '../components/ToggleRow'
import { useSettings } from '../hooks/useSettings'
import { SettingsHeader } from '../sections/SettingsHeader'

export function SettingsPage() {
  const { settings, loading, saving, error, saveMessage, updateSettings, reload, persistSettings } = useSettings()

  if (loading) {
    return <SettingsLoading />
  }

  if (error && !settings) {
    return (
      <SettingsState
        variant="error"
        title="Sozlamalar yuklanmadi"
        description={error}
        actionLabel="Qayta urinish"
        onAction={reload}
      />
    )
  }

  if (!settings) {
    return (
      <SettingsState
        variant="empty"
        title="Sozlamalar bo'sh"
        description="Hozircha sozlamalar topilmadi."
        actionLabel="Qayta yuklash"
        onAction={reload}
      />
    )
  }

  return (
    <div className="space-y-6">
      <SettingsHeader onSave={persistSettings} saving={saving} saveMessage={saveMessage} />

      <div className="grid gap-6 xl:grid-cols-2">
        <SettingsCard title="Kompaniya ma'lumotlari" description="Kompaniya identifikatsiyasi va aloqa ma'lumotlari">
          <div className="grid gap-4">
            <SettingsField label="Kompaniya nomi">
              <input
                value={settings.company.companyName}
                onChange={(event) =>
                  updateSettings((current) => ({
                    ...current,
                    company: { ...current.company, companyName: event.target.value },
                  }))
                }
                className={settingsInputClassName}
              />
            </SettingsField>
            <SettingsField label="Kompaniya telefoni">
              <input
                value={settings.company.companyPhone}
                onChange={(event) =>
                  updateSettings((current) => ({
                    ...current,
                    company: { ...current.company, companyPhone: event.target.value },
                  }))
                }
                className={settingsInputClassName}
              />
            </SettingsField>
            <SettingsField label="Kompaniya manzili">
              <input
                value={settings.company.companyAddress}
                onChange={(event) =>
                  updateSettings((current) => ({
                    ...current,
                    company: { ...current.company, companyAddress: event.target.value },
                  }))
                }
                className={settingsInputClassName}
              />
            </SettingsField>
            <SettingsField label="Logo joyi">
              <input
                value={settings.company.companyLogo}
                onChange={(event) =>
                  updateSettings((current) => ({
                    ...current,
                    company: { ...current.company, companyLogo: event.target.value },
                  }))
                }
                placeholder="Logo URL yoki vaqtinchalik joy"
                className={settingsInputClassName}
              />
            </SettingsField>
          </div>
        </SettingsCard>

        <SettingsCard title="Valyuta va NDS" description="Asosiy valyuta va soliq sozlamalari">
          <div className="grid gap-4">
            <SettingsField label="Asosiy valyuta">
              <select
                value={settings.finance.currency}
                onChange={(event) =>
                  updateSettings((current) => ({
                    ...current,
                    finance: { ...current.finance, currency: event.target.value as typeof current.finance.currency },
                  }))
                }
                className={settingsInputClassName}
              >
                <option value="UZS">UZS</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
              </select>
            </SettingsField>
            <SettingsField label="NDS foizi">
              <input
                value={settings.finance.taxPercent}
                onChange={(event) =>
                  updateSettings((current) => ({
                    ...current,
                    finance: { ...current.finance, taxPercent: event.target.value },
                  }))
                }
                className={settingsInputClassName}
              />
            </SettingsField>
            <ToggleRow
              label="NDS ni standart qo'llash"
              description="Yangi hisob-faktura va buyurtmalarda NDS avtomatik belgilansin"
              checked={settings.finance.includeVat}
              onChange={(checked) =>
                updateSettings((current) => ({
                  ...current,
                  finance: { ...current.finance, includeVat: checked },
                }))
              }
            />
          </div>
        </SettingsCard>

        <SettingsCard title="Bildirishnoma sozlamalari" description="Ichki panel ogohlantirishlari va xizmat xabarlari">
          <div className="grid gap-3">
            <ToggleRow
              label="Email ogohlantirishlari"
              description="Muhim holatlar email orqali yuborilsin"
              checked={settings.notifications.emailAlerts}
              onChange={(checked) =>
                updateSettings((current) => ({
                  ...current,
                  notifications: { ...current.notifications, emailAlerts: checked },
                }))
              }
            />
            <ToggleRow
              label="SMS ogohlantirishlari"
              description="Shoshilinch bildirishnomalar SMS orqali yuborilsin"
              checked={settings.notifications.smsAlerts}
              onChange={(checked) =>
                updateSettings((current) => ({
                  ...current,
                  notifications: { ...current.notifications, smsAlerts: checked },
                }))
              }
            />
            <ToggleRow
              label="Telegram ogohlantirishlari"
              description="Telegram kanal yoki botga bildirishnoma yuborish"
              checked={settings.notifications.telegramAlerts}
              onChange={(checked) =>
                updateSettings((current) => ({
                  ...current,
                  notifications: { ...current.notifications, telegramAlerts: checked },
                }))
              }
            />
            <ToggleRow
              label="Kam qolgan zaxira ogohlantirishlari"
              description="Kam qolgan mahsulotlar uchun avtomatik ogohlantirish"
              checked={settings.notifications.lowStockAlerts}
              onChange={(checked) =>
                updateSettings((current) => ({
                  ...current,
                  notifications: { ...current.notifications, lowStockAlerts: checked },
                }))
              }
            />
          </div>
        </SettingsCard>

        <SettingsCard title="Printer va chek sozlamalari" description="Chek formati va printer uchun asosiy sozlamalar">
          <div className="grid gap-4">
            <SettingsField label="Printer nomi">
              <input
                value={settings.printer.printerName}
                onChange={(event) =>
                  updateSettings((current) => ({
                    ...current,
                    printer: { ...current.printer, printerName: event.target.value },
                  }))
                }
                className={settingsInputClassName}
              />
            </SettingsField>
            <SettingsField label="Chek pastki matni">
              <textarea
                value={settings.printer.receiptFooter}
                onChange={(event) =>
                  updateSettings((current) => ({
                    ...current,
                    printer: { ...current.printer, receiptFooter: event.target.value },
                  }))
                }
                rows={4}
                className={`${settingsInputClassName} resize-none`}
              />
            </SettingsField>
            <ToggleRow
              label="Chekni avtomatik chop etish"
              description="Savdo yakunlangach chek avtomatik chop etilsin"
              checked={settings.printer.autoPrintReceipt}
              onChange={(checked) =>
                updateSettings((current) => ({
                  ...current,
                  printer: { ...current.printer, autoPrintReceipt: checked },
                }))
              }
            />
          </div>
        </SettingsCard>
      </div>

      <SettingsCard title="Integratsiyalar" description="Telegram, SMS va buxgalteriya integratsiyalari uchun tayyor bo'lim">
        <div className="grid gap-4 md:grid-cols-3">
          <SettingsField label="Telegram integratsiyasi">
            <input
              value={settings.integrations.telegramBot}
              onChange={(event) =>
                updateSettings((current) => ({
                  ...current,
                  integrations: { ...current.integrations, telegramBot: event.target.value },
                }))
              }
              className={settingsInputClassName}
            />
          </SettingsField>
          <SettingsField label="SMS xizmati">
            <input
              value={settings.integrations.smsProvider}
              onChange={(event) =>
                updateSettings((current) => ({
                  ...current,
                  integrations: { ...current.integrations, smsProvider: event.target.value },
                }))
              }
              className={settingsInputClassName}
            />
          </SettingsField>
          <SettingsField label="Buxgalteriya sinxronizatsiyasi">
            <input
              value={settings.integrations.accountingSync}
              onChange={(event) =>
                updateSettings((current) => ({
                  ...current,
                  integrations: { ...current.integrations, accountingSync: event.target.value },
                }))
              }
              className={settingsInputClassName}
            />
          </SettingsField>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={persistSettings}
            disabled={saving}
            className="rounded-[14px] bg-[#36b7a9] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(54,183,169,0.18)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {saving ? 'Saqlanmoqda...' : "Bo'limni saqlash"}
          </button>
        </div>
      </SettingsCard>
    </div>
  )
}
